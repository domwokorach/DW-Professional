// The "Continue with LinkedIn" routes: start, callback (state, code exchange, ID-token checks), me and disconnect.
// LinkedIn itself is replaced by a stubbed fetch with a freshly generated signing key.
import assert from 'node:assert/strict';
import { createSign, generateKeyPairSync } from 'node:crypto';
import { after, before, describe, test } from 'node:test';

const SITE = 'https://www.dominicwokorach.me';
const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
const jwk = { ...publicKey.export({ format: 'jwk' }), kid: 'k1', use: 'sig', alg: 'RS256' };
const real = { fetch: globalThis.fetch, env: { ...process.env } };
let tokenResponse: () => Response = () => Response.json({ id_token: 'unset' });
let nonceUnderTest = '';

const idToken = (claims: Record<string, unknown> = {}) => {
  const now = Math.floor(Date.now() / 1000);
  const enc = (v: unknown) => Buffer.from(JSON.stringify(v)).toString('base64url');
  const body = `${enc({ alg: 'RS256', kid: 'k1' })}.${enc({ iss: 'https://linkedin-oidc.test', aud: 'cid', sub: 'member-9', iat: now, exp: now + 300, nonce: nonceUnderTest, name: 'Ada Lovelace', email: 'ada@example.com', picture: 'https://img.example/a.png', ...claims })}`;
  return `${body}.${createSign('RSA-SHA256').update(body).sign(privateKey).toString('base64url')}`;
};

describe('LinkedIn routes', () => {
  let start: typeof import('../src/app/api/auth/linkedin/start/route');
  let callback: typeof import('../src/app/api/auth/linkedin/callback/route');
  let me: typeof import('../src/app/api/auth/linkedin/me/route');
  let disconnect: typeof import('../src/app/api/auth/linkedin/disconnect/route');
  let lib: typeof import('../src/lib/linkedin.server');

  before(async () => {
    process.env.TRUST_PROXY_HEADERS = 'true';
    process.env.LINKEDIN_CLIENT_ID = 'cid';
    process.env.LINKEDIN_CLIENT_SECRET = 'a-long-enough-test-secret-value';
    process.env.LINKEDIN_OIDC_BASE_URL = 'https://linkedin-oidc.test';
    (process.env as Record<string, string>).NODE_ENV = 'test';
    globalThis.fetch = (async (url: string | URL | Request) => {
      const u = String(url);
      if (u.includes('jwks') || u.endsWith('/keys')) return Response.json({ keys: [jwk] });
      return tokenResponse();
    }) as typeof fetch;
    start = await import('../src/app/api/auth/linkedin/start/route');
    callback = await import('../src/app/api/auth/linkedin/callback/route');
    me = await import('../src/app/api/auth/linkedin/me/route');
    disconnect = await import('../src/app/api/auth/linkedin/disconnect/route');
    lib = await import('../src/lib/linkedin.server');
  });
  after(() => { globalThis.fetch = real.fetch; for (const k of ['LINKEDIN_CLIENT_ID', 'LINKEDIN_CLIENT_SECRET', 'LINKEDIN_OIDC_BASE_URL']) { if (real.env[k] === undefined) delete process.env[k]; else process.env[k] = real.env[k]; } });

  const get = (path: string, cookie?: string, ip = '203.0.113.50') =>
    new Request(`${SITE}${path}`, { headers: { ...(cookie ? { cookie } : {}), 'x-real-ip': ip } });
  const setCookies = (res: Response) => res.headers.getSetCookie();
  const begin = async () => {
    const res = await start.GET(get('/api/auth/linkedin/start', undefined, '203.0.113.51'));
    const sealed = /pa_li_oauth=([^;]+)/.exec(setCookies(res).join('\n'))![1];
    const loc = new URL(res.headers.get('location')!);
    nonceUnderTest = loc.searchParams.get('nonce')!;
    return { res, sealed, state: loc.searchParams.get('state')!, loc };
  };

  describe('start', () => {
    test('redirects to LinkedIn with state and nonce, and keeps them in a sealed HttpOnly cookie', async () => {
      const { res, sealed, state, loc } = await begin();
      assert.equal(res.status, 302);
      assert.equal(loc.searchParams.get('client_id'), 'cid');
      assert.ok(state.length >= 40 && nonceUnderTest.length >= 40);
      assert.match(setCookies(res)[0], /HttpOnly; SameSite=Lax/);
      assert.deepEqual(Object.keys(lib.unseal<Record<string, string>>(sealed)!).sort(), ['exp', 'nonce', 'redirect', 'state']);
      assert.equal(res.headers.get('cache-control'), 'no-store');
    });
    test('sends the visitor back to the form when LinkedIn is not configured, and when rate limited', async () => {
      const id = process.env.LINKEDIN_CLIENT_ID; delete process.env.LINKEDIN_CLIENT_ID;
      assert.match(start.GET(get('/s')).headers.get('location')!, /linkedin=unavailable/);
      process.env.LINKEDIN_CLIENT_ID = id;
      let last: Response | undefined;
      for (let i = 0; i < 22; i++) last = start.GET(get('/s', undefined, '203.0.113.99'));
      assert.match(last!.headers.get('location')!, /linkedin=error/);
    });
  });

  describe('callback', () => {
    const land = async (query: string, cookie?: string) => callback.GET(get(`/api/auth/linkedin/callback?${query}`, cookie));
    const status = (res: Response) => new URL(res.headers.get('location')!).searchParams.get('linkedin');

    test('a valid code stores a signed 1-hour identity cookie and reports connected', async () => {
      const { sealed, state } = await begin();
      tokenResponse = () => Response.json({ id_token: idToken() });
      const res = await land(`code=abc&state=${state}`, `pa_li_oauth=${sealed}`);
      assert.equal(res.status, 303);
      assert.equal(status(res), 'connected');
      const cookies = setCookies(res).join('\n');
      assert.match(cookies, /pa_li_oauth=;.*Max-Age=0/);
      const identity = lib.unseal<Record<string, any>>(/pa_li=([^;]+)/.exec(cookies)![1]);
      assert.equal(identity?.memberId, 'member-9');
      assert.equal(identity?.email, 'ada@example.com');
    });
    test('a missing, forged, expired or mismatched state is refused as expired', async () => {
      const { sealed, state } = await begin();
      assert.equal(status(await land(`code=abc&state=${state}`)), 'expired');
      assert.equal(status(await land(`code=abc&state=${state}`, 'pa_li_oauth=forged.value')), 'expired');
      assert.equal(status(await land(`code=abc&state=${'x'.repeat(state.length)}`, `pa_li_oauth=${sealed}`)), 'expired');
      assert.equal(status(await land('code=abc&state=short', `pa_li_oauth=${sealed}`)), 'expired');
      const old = lib.seal({ state, nonce: 'n', redirect: 'r' }, -10);
      assert.equal(status(await land(`code=abc&state=${state}`, `pa_li_oauth=${old}`)), 'expired');
    });
    test('the visitor cancelling, a LinkedIn error and a missing or huge code are reported without details', async () => {
      const { sealed, state } = await begin();
      const c = `pa_li_oauth=${sealed}`;
      assert.equal(status(await land(`error=user_cancelled_login&state=${state}`, c)), 'cancelled');
      assert.equal(status(await land(`error=access_denied&state=${state}`, c)), 'cancelled');
      assert.equal(status(await land(`error=server_error&state=${state}`, c)), 'error');
      assert.equal(status(await land(`state=${state}`, c)), 'error');
      assert.equal(status(await land(`code=${'a'.repeat(2001)}&state=${state}`, c)), 'error');
    });
    test('a failed code exchange or an invalid ID token ends in an error and no identity cookie', async () => {
      const { sealed, state } = await begin();
      const c = `pa_li_oauth=${sealed}`;
      tokenResponse = () => new Response('nope', { status: 400 });
      const res = await land(`code=abc&state=${state}`, c);
      assert.equal(status(res), 'error');
      assert.doesNotMatch(setCookies(res).join('\n'), /pa_li=[^;]+;/);
      tokenResponse = () => Response.json({ id_token: idToken({ nonce: 'someone-elses-nonce' }) });
      assert.equal(status(await land(`code=abc&state=${state}`, c)), 'error');
      tokenResponse = () => Response.json({});
      assert.equal(status(await land(`code=abc&state=${state}`, c)), 'error');
    });
    test('unconfigured LinkedIn is reported as unavailable', async () => {
      const id = process.env.LINKEDIN_CLIENT_ID; delete process.env.LINKEDIN_CLIENT_ID;
      assert.equal(status(await land('code=a&state=b')), 'unavailable');
      process.env.LINKEDIN_CLIENT_ID = id;
    });
  });

  describe('me and disconnect', () => {
    test('me reports availability and only display fields of a valid connection', async () => {
      const sealed = lib.seal({ memberId: 'm', name: 'Ada', givenName: null, familyName: null, email: 'ada@example.com', picture: null, locale: null, connectedAt: '2026-01-01T00:00:00.000Z' }, 600);
      const body = await me.GET(get('/me', `pa_li=${sealed}`)).json() as Record<string, any>;
      assert.deepEqual(body, { enabled: true, connection: { name: 'Ada', picture: null, email: 'ada@example.com', connectedAt: '2026-01-01T00:00:00.000Z' } });
      assert.equal((await me.GET(get('/me', 'pa_li=forged.value')).json() as Record<string, any>).connection, null);
      const id = process.env.LINKEDIN_CLIENT_ID; delete process.env.LINKEDIN_CLIENT_ID;
      assert.deepEqual(await me.GET(get('/me', `pa_li=${sealed}`)).json(), { enabled: false, connection: null });
      process.env.LINKEDIN_CLIENT_ID = id;
    });
    test('disconnect clears the identity cookie, for same-site requests only', async () => {
      const ok = disconnect.POST(new Request(`${SITE}/d`, { method: 'POST', headers: { origin: SITE, host: 'www.dominicwokorach.me' } }));
      assert.equal(ok.status, 200);
      assert.match(ok.headers.get('set-cookie')!, /pa_li=;.*Max-Age=0/);
      assert.equal(disconnect.POST(new Request(`${SITE}/d`, { method: 'POST', headers: { origin: 'https://evil.example', host: 'www.dominicwokorach.me' } })).status, 403);
    });
  });
});
