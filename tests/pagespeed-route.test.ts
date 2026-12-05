import assert from 'node:assert/strict';
import { test } from 'node:test';
import { GET } from '../src/app/api/engineering/pagespeed/route';
import { PAGE_SPEED_URL } from '../src/lib/engineering/pagespeed';

test('the public route validates input, coalesces requests, caches per device and backs off on errors', async (t) => {
  const original = process.env.PAGESPEED_API_KEY;
  t.after(() => {
    if (original === undefined) delete process.env.PAGESPEED_API_KEY;
    else process.env.PAGESPEED_API_KEY = original;
  });
  let now = Date.parse('2026-12-03T15:00:00Z');
  t.mock.method(Date, 'now', () => now);
  const seen: string[] = [];
  let outage = true;
  t.mock.method(globalThis, 'fetch', async (url: URL, options: RequestInit) => {
    assert.equal(url.origin + url.pathname, 'https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
    assert.equal(url.searchParams.get('url'), PAGE_SPEED_URL);
    assert.deepEqual(url.searchParams.getAll('category'), ['performance', 'accessibility', 'best-practices', 'seo']);
    assert.equal(url.searchParams.has('key'), false);
    assert.equal(new Headers(options.headers).get('x-goog-api-key'), 'test-private-key');
    const device = url.searchParams.get('strategy') ?? '';
    seen.push(device);
    if (outage && device === 'desktop') return Response.json({ error: 'test-private-key' }, { status: 429 });
    if (outage && seen.length > 2) throw new Error('test-private-key');
    return Response.json({
      lighthouseResult: {
        requestedUrl: PAGE_SPEED_URL, fetchTime: new Date(now).toISOString(),
        categories: { performance: { score: 0.82 } },
      },
    });
  });
  const get = (query = '', ip = '192.0.2.10') => GET(new Request(
    `https://www.dominicwokorach.me/api/engineering/pagespeed${query}`, { headers: { 'x-forwarded-for': ip } },
  ));
  delete process.env.PAGESPEED_API_KEY;
  assert.equal((await (await get()).json()).mobile.state, 'not_configured');
  process.env.PAGESPEED_API_KEY = 'test-private-key';
  assert.equal((await get('?url=https://example.com')).status, 400);
  assert.deepEqual(seen, []);

  const [first, concurrent] = await Promise.all([get(), get()]);
  assert.equal(first.headers.get('Cache-Control'), 'no-store');
  const json = await first.json();
  assert.deepEqual(await concurrent.json(), json);
  assert.equal(json.mobile.state, 'fresh');
  assert.deepEqual(json.desktop, { state: 'unavailable', run: null });
  assert.ok(!JSON.stringify(json).includes('test-private-key'));
  assert.deepEqual(seen, ['mobile', 'desktop']);

  assert.equal((await (await get()).json()).mobile.state, 'cached');
  assert.deepEqual(seen, ['mobile', 'desktop']);
  now += 60 * 60 * 1000;
  const stale = await (await get()).json();
  assert.deepEqual(stale.mobile, { state: 'stale', run: json.mobile.run });
  assert.equal((await (await get()).json()).desktop.state, 'unavailable');
  assert.equal(seen.length, 4);
  const limited = await get();
  // The hour reset the address window, so use a fixed second address for a burst.
  assert.equal(limited.status, 200);
  for (let i = 0; i < 6; i++) assert.equal((await get('', '192.0.2.11')).status, 200);
  const blocked = await get('', '192.0.2.11');
  assert.equal(blocked.status, 429);
  assert.equal(blocked.headers.get('Retry-After'), '60');
  outage = false;
  now += 5 * 60 * 1000;
  const recovered = await (await get()).json();
  assert.equal(recovered.mobile.state, 'fresh');
  assert.equal(recovered.desktop.state, 'fresh');
  assert.equal(seen.length, 6);
});
