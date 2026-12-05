// The public comments feed: an unavailable feed (no database configured) is still publicly cacheable, but only briefly.
import assert from 'node:assert/strict';
import { before, describe, test } from 'node:test';

describe('GET /api/comments without a database', () => {
  let route: typeof import('../src/app/api/comments/route');

  before(async () => {
    delete process.env.DATABASE_URL;
    delete process.env.PORTFOLIO_DATABASE_URL;
    route = await import('../src/app/api/comments/route');
  });

  test('answers an empty, unavailable feed', async () => {
    const response = await route.GET();
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { comments: [], available: false });
  });

  test('is publicly cacheable for a few seconds, never uncacheable or cached for long', async () => {
    const cacheControl = (await route.GET()).headers.get('cache-control') ?? '';
    assert.match(cacheControl, /\bpublic\b/);
    assert.doesNotMatch(cacheControl, /no-store/);
    const maxAge = Number(/s-maxage=(\d+)/.exec(cacheControl)?.[1]);
    assert.ok(maxAge > 0 && maxAge <= 30, `s-maxage ${maxAge} should be short`);
  });
});
