// Company-website import: the SSRF guard (private addresses, ports, credentials, redirects, DNS answers), the HTML
// reading (names, descriptions, entities, caps) and the route in front of it. No real network: http, https and DNS
// are replaced with fakes that serve scripted pages.
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { Readable } from 'node:stream';
import { after, before, beforeEach, describe, mock, test } from 'node:test';

type Page = { status?: number; headers?: Record<string, string>; body?: string | Buffer; error?: string };
let pages: (url: URL) => Page = () => ({ status: 404 });
const requested: string[] = [];
let lastOptions: { lookup?: (...a: unknown[]) => void } = {};
let dnsAnswer: Array<{ address: string; family: number }> | Error = [{ address: '93.184.216.34', family: 4 }];

function fakeGet(url: URL, options: typeof lastOptions) {
  lastOptions = options;
  requested.push(url.href);
  const req = new EventEmitter();
  setImmediate(() => {
    const page = pages(url);
    if (page.error) return req.emit('error', Object.assign(new Error(page.error), { code: page.error }));
    const res = Readable.from([Buffer.isBuffer(page.body) ? page.body : Buffer.from(page.body ?? '')]) as Readable & { statusCode: number; headers: Record<string, string> };
    res.statusCode = page.status ?? 200;
    res.headers = { 'content-type': 'text/html; charset=utf-8', ...page.headers };
    req.emit('response', res);
  });
  return req;
}
const mockModule = (name: string, exports: Record<string, unknown>) => mock.module(name, { exports } as unknown as Parameters<typeof mock.module>[1]);

describe('site preview', () => {
  let lib: typeof import('../src/lib/site-preview.server');
  let route: typeof import('../src/app/api/portfolio-access/site-preview/route');

  before(async () => {
    process.env.TRUST_PROXY_HEADERS = 'true';
    mockModule('node:https', { default: { get: fakeGet }, get: fakeGet });
    mockModule('node:http', { default: { get: fakeGet }, get: fakeGet });
    const realDns = await import('node:dns');
    mockModule('node:dns', {
      ...realDns,
      lookup: (_host: string, _opts: unknown, cb: (e: Error | null, a?: unknown) => void) => (dnsAnswer instanceof Error ? cb(dnsAnswer) : cb(null, dnsAnswer)),
    });
    lib = await import('../src/lib/site-preview.server');
    route = await import('../src/app/api/portfolio-access/site-preview/route');
  });
  after(() => mock.reset());
  beforeEach(() => { requested.length = 0; pages = () => ({ status: 404 }); dnsAnswer = [{ address: '93.184.216.34', family: 4 }]; });

  const page = (head: string, extra: Page = {}): Page => ({ body: `<!doctype html><html><head>${head}</head><body>hi</body></html>`, ...extra });
  const code = async (href: string) => { try { await lib.fetchSitePreview(href); return 'fetched'; } catch (err) { return err instanceof lib.PreviewError ? err.code : `other:${(err as Error).message}`; } };

  describe('isPrivateAddress', () => {
    test('refuses loopback, private, link-local (cloud metadata), carrier-grade NAT, benchmarking and multicast IPv4', () => {
      for (const ip of ['0.0.0.0', '10.1.2.3', '127.0.0.1', '100.64.0.1', '100.127.255.255', '169.254.169.254', '172.16.0.1', '172.31.255.255', '192.168.1.1', '192.0.0.1', '198.18.0.1', '198.19.9.9', '224.0.0.1', '255.255.255.255']) {
        assert.equal(lib.isPrivateAddress(ip), true, ip);
      }
    });
    test('allows ordinary public IPv4 addresses, including the edges next to private ranges', () => {
      for (const ip of ['93.184.216.34', '8.8.8.8', '172.15.0.1', '172.32.0.1', '100.63.0.1', '100.128.0.1', '192.169.0.1', '198.17.0.1', '223.255.255.255']) {
        assert.equal(lib.isPrivateAddress(ip), false, ip);
      }
    });
    test('refuses loopback, unique-local, link-local, multicast, NAT64 and documentation IPv6, and IPv4-mapped private ones', () => {
      for (const ip of ['::', '::1', 'fc00::1', 'fd12:3456::1', 'fe80::1', 'febf::1', 'ff02::1', '64:ff9b::1', '2001:db8::1', '::ffff:127.0.0.1', '::ffff:10.0.0.1', '::FFFF:192.168.0.1', '::ffff:7f00:1', '::ffff:a00:1', '::ffff:c0a8:101', '::ffff:a9fe:a9fe', '::7f00:1']) {
        assert.equal(lib.isPrivateAddress(ip), true, ip);
      }
    });
    test('allows public IPv6 and IPv4-mapped public addresses', () => {
      for (const ip of ['2606:4700:4700::1111', '2a00:1450:4009:81f::200e', '::ffff:8.8.8.8', '::ffff:808:808']) assert.equal(lib.isPrivateAddress(ip), false, ip);
    });
  });

  describe('which URLs may be fetched', () => {
    test('refuses other schemes, credentials, non-standard ports, literal private IPs and internal host names before any request', async () => {
      for (const href of [
        'ftp://example.com/', 'file:///etc/passwd', 'javascript:alert(1)', 'https://user:pw@example.com/', 'https://user@example.com/', 'http://example.com:8080/', 'https://example.com:22/',
        'http://127.0.0.1/', 'http://10.0.0.5/', 'http://169.254.169.254/latest/meta-data/', 'http://[::1]/', 'http://[fd00::1]/', 'http://[::ffff:127.0.0.1]/',
        'http://localhost/', 'http://app.localhost/', 'https://db.internal/', 'http://printer.local/',
      ]) assert.equal(await code(href), 'blocked', href);
      assert.equal(requested.length, 0, 'nothing was requested');
    });
    test('allows the standard ports explicitly', async () => {
      pages = () => page('<title>Ok</title>');
      assert.equal(await code('http://example.com:80/'), 'fetched');
      assert.equal(await code('https://example.com:443/'), 'fetched');
    });
  });

  describe('the connection itself (DNS answers)', () => {
    const lookup = (hostname = 'example.com', all = false) => new Promise<{ err: Error | null; result: unknown }>((resolve) => {
      pages = () => page('<title>x</title>');
      void lib.fetchSitePreview('https://example.com/').then(() => {
        lastOptions.lookup!(hostname, { all }, (err: Error | null, ...result: unknown[]) => resolve({ err, result: result.length > 1 ? result : result[0] }));
      });
    });
    test('a public answer is used, as a list when asked for all addresses and as a single address otherwise', async () => {
      assert.deepEqual((await lookup('example.com', true)).result, [{ address: '93.184.216.34', family: 4 }]);
      assert.deepEqual((await lookup('example.com', false)).result, ['93.184.216.34', 4]);
    });
    test('any private answer, even among public ones (DNS rebinding), an empty answer and a DNS failure are all refused', async () => {
      dnsAnswer = [{ address: '93.184.216.34', family: 4 }, { address: '10.0.0.1', family: 4 }];
      const mixed = await lookup();
      assert.equal((mixed.err as NodeJS.ErrnoException).code, 'EBLOCKED');
      dnsAnswer = [];
      assert.equal(((await lookup()).err as NodeJS.ErrnoException).code, 'EBLOCKED');
      dnsAnswer = new Error('ENOTFOUND');
      assert.equal(((await lookup()).err as Error).message, 'ENOTFOUND');
    });
    test('a connection error from a blocked address is "blocked"; any other network error is "unreachable"', async () => {
      pages = () => ({ error: 'EBLOCKED' });
      assert.equal(await code('https://example.com/'), 'blocked');
      pages = () => ({ error: 'ECONNREFUSED' });
      assert.equal(await code('https://example.com/'), 'unreachable');
    });
  });

  describe('redirects and responses', () => {
    test('follows a relative redirect, and reports the final address', async () => {
      pages = (u) => (u.pathname === '/' ? { status: 301, headers: { location: '/careers' } } : page('<title>Careers</title>'));
      const preview = await lib.fetchSitePreview('https://www.acme.com/');
      assert.deepEqual(requested, ['https://www.acme.com/', 'https://www.acme.com/careers']);
      assert.equal(preview.url, 'https://www.acme.com/careers');
      assert.equal(preview.host, 'acme.com', 'the www. prefix is dropped');
    });
    test('a redirect to a private address is refused on the next hop', async () => {
      pages = (u) => (u.hostname === 'public.example' ? { status: 302, headers: { location: 'http://169.254.169.254/latest' } } : page('<title>secret</title>'));
      assert.equal(await code('https://public.example/'), 'blocked');
      assert.deepEqual(requested, ['https://public.example/'], 'the private address was never requested');
    });
    test('more than three redirects is unreachable', async () => {
      pages = (u) => ({ status: 302, headers: { location: `/n${u.pathname.length}` } });
      assert.equal(await code('https://loop.example/'), 'unreachable');
      assert.equal(requested.length, 4);
    });
    test('error statuses are unreachable, and non-HTML content is refused', async () => {
      for (const status of [404, 500, 199, 304]) { pages = () => ({ status }); assert.equal(await code('https://example.com/'), 'unreachable', String(status)); }
      pages = () => ({ headers: { 'content-type': 'application/pdf' }, body: '%PDF' });
      assert.equal(await code('https://example.com/'), 'not_html');
      pages = () => ({ headers: { 'content-type': 'application/xhtml+xml' }, body: '<html><head><title>X</title></head></html>' });
      assert.equal(await code('https://example.com/'), 'fetched');
    });
  });

  describe('reading the page', () => {
    const read = async (head: string) => { pages = () => page(head); return lib.fetchSitePreview('https://example.com/'); };
    test('prefers the site name, then the page title, and reads the description', async () => {
      const a = await read('<title>Fallback</title><meta property="og:site_name" content="Acme"><meta property="og:title" content="Acme | Home"><meta name="description" content="We make things.">');
      assert.deepEqual([a.name, a.description], ['Acme', 'We make things.']);
      assert.equal((await read('<title>Fallback</title><meta property="og:title" content="OG Title">')).name, 'OG Title');
      assert.equal((await read('<title> Just a title </title>')).name, 'Just a title');
      assert.equal((await read('<meta name="application-name" content="App Name"><title>t</title>')).name, 'App Name');
      assert.equal((await read('<meta name="twitter:description" content="Tweet text">')).description, 'Tweet text');
    });
    test('handles quoting styles, attribute order and case', async () => {
      assert.equal((await read("<META CONTENT='Single' NAME='description'>")).description, 'Single');
      assert.equal((await read('<meta name=description content=Bare>')).description, 'Bare');
      assert.equal((await read('<meta content="Reordered" property="og:description">')).description, 'Reordered');
    });
    test('returns plain text only: tags stripped, entities decoded, control characters and whitespace cleaned', async () => {
      const p = await read('<title><b>Acme</b> &amp; Sons &#8211; &#x1F600; &quot;Ltd&quot; &unknown; &nbsp;x</title><meta name="description" content="line\u0007one\n\ttwo   three">');
      assert.equal(p.name, 'Acme & Sons – 😀 "Ltd" &unknown; x');
      assert.equal(p.description, 'line one two three');
      assert.ok(!/[<>]/.test(p.name!), 'markup in the title never survives');
    });
    test('caps long names at 120 and descriptions at 220 characters, with an ellipsis', async () => {
      const p = await read(`<title>${'N'.repeat(300)}</title><meta name="description" content="${'D'.repeat(500)}">`);
      assert.equal(p.name!.length, 120);
      assert.equal(p.description!.length, 220);
      assert.ok(p.name!.endsWith('…') && p.description!.endsWith('…'));
    });
    test('a page with nothing useful gives nulls rather than invented text', async () => {
      const p = await read('<meta name="description" content="   "><title>  </title>');
      assert.deepEqual([p.name, p.description], [null, null]);
    });
    test('only the <head> is used, and a huge page is cut off without failing', async () => {
      pages = () => ({ body: `<html><head><title>Head Title</title></head><body><title>Body</title>${'x'.repeat(700 * 1024)}</body></html>` });
      assert.equal((await lib.fetchSitePreview('https://example.com/')).name, 'Head Title');
      pages = () => ({ body: `<html><head><title>Still Fine</title>${'y'.repeat(700 * 1024)}` });
      assert.equal((await lib.fetchSitePreview('https://example.com/')).name, 'Still Fine');
    });
  });

  describe('the import route', () => {
    let ip = 0;
    const post = (body: unknown, headers: Record<string, string> = {}, raw?: string) => route.POST(new Request('https://www.dominicwokorach.me/api/portfolio-access/site-preview', {
      method: 'POST', body: raw ?? JSON.stringify(body),
      headers: { origin: 'https://www.dominicwokorach.me', host: 'www.dominicwokorach.me', 'content-type': 'application/json', 'x-real-ip': `198.51.100.${(ip++ % 200) + 1}`, ...headers },
    }));
    test('returns the preview for a public site, normalising a bare domain, with no caching', async () => {
      pages = () => page('<title>Acme</title><meta name="description" content="Hello">');
      const res = await post({ url: 'acme.com/careers' });
      assert.equal(res.status, 200);
      assert.equal(res.headers.get('cache-control'), 'no-store');
      assert.deepEqual(await res.json(), { preview: { url: 'https://acme.com/careers', host: 'acme.com', name: 'Acme', description: 'Hello' } });
    });
    test('refuses cross-site posts, wrong content types, bad JSON, missing, oversized and non-web addresses', async () => {
      assert.equal((await post({ url: 'acme.com' }, { origin: 'https://evil.example' })).status, 403);
      assert.equal((await post({ url: 'acme.com' }, { 'content-type': 'text/plain' })).status, 400);
      assert.equal((await post(null, {}, '{nope')).status, 400);
      for (const url of ['', 'javascript:alert(1)', 'not a url', 42, `https://acme.com/${'a'.repeat(400)}`]) {
        const res = await post({ url });
        assert.equal(res.status, 400, String(url));
        assert.deepEqual(await res.json(), { error: 'invalid_url' });
      }
      assert.equal(requested.length, 0);
    });
    test('blocked targets and unreachable sites both come back as a generic 422 without any detail', async () => {
      assert.equal((await post({ url: 'http://127.0.0.1/' })).status, 400, 'a bare IP is not accepted as a web address at all');
      const blocked = await post({ url: 'https://db.internal/' });
      assert.equal(blocked.status, 422);
      assert.deepEqual(await blocked.json(), { error: 'invalid_url' });
      pages = () => ({ status: 500 });
      const down = await post({ url: 'https://down.example/' });
      assert.equal(down.status, 422);
      assert.deepEqual(await down.json(), { error: 'unreachable' });
      pages = () => ({ error: 'ECONNRESET' });
      assert.deepEqual(await (await post({ url: 'https://reset.example/' })).json(), { error: 'unreachable' });
    });
    test('imports are rate limited per address', async () => {
      pages = () => page('<title>x</title>');
      const headers = { 'x-real-ip': '203.0.113.77' };
      for (let i = 0; i < 15; i++) assert.equal((await post({ url: 'acme.com' }, headers)).status, 200);
      assert.equal((await post({ url: 'acme.com' }, headers)).status, 429);
    });
  });
});
