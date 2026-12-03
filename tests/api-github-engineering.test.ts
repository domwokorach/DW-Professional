// The public GitHub contributions and engineering status routes: validation, rate limiting, caching headers and how
// upstream failures are reported (short codes only, never details). Their server libraries are replaced with fakes.
import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, mock, test } from 'node:test';

class GitHubError extends Error {
  constructor(public code: string, message = 'upstream detail that must not leak', public retryAfter?: number) { super(message); }
}
let contributions: (year: number | null) => Promise<unknown> = async () => ({});
let engineering: (options?: { forceDeploymentRefresh?: boolean }) => Promise<unknown> = async () => ({});
const engineeringOptions: Array<{ forceDeploymentRefresh?: boolean } | undefined> = [];
const revalidatedTags: Array<{ tag: string; profile: string | { expire?: number } }> = [];
const years: Array<number | null> = [];
const mockModule = (name: string, exports: Record<string, unknown>) => mock.module(name, { exports } as unknown as Parameters<typeof mock.module>[1]);

describe('public status routes', () => {
  let gh: typeof import('../src/app/api/github/contributions/route');
  let eng: typeof import('../src/app/api/engineering/status/route');

  before(async () => {
    process.env.TRUST_PROXY_HEADERS = 'true';
    mockModule('../src/lib/github/contributions.server.ts', { GitHubError, REVALIDATE_SECONDS: 900, getContributions: (y: number | null) => { years.push(y); return contributions(y); } });
    mockModule('../src/lib/engineering/status.server.ts', { GITHUB_CACHE_TAG: 'engineering-github-actions', REVALIDATE_SECONDS: 300, getEngineeringStatus: (options?: { forceDeploymentRefresh?: boolean }) => { engineeringOptions.push(options); return engineering(options); }, unavailableStatus: () => ({ fetchedAt: 'now', stale: true, ci: { state: 'unavailable' } }) });
    mockModule('next/cache', { revalidateTag: (tag: string, profile: string | { expire?: number }) => revalidatedTags.push({ tag, profile }) });
    gh = await import('../src/app/api/github/contributions/route');
    eng = await import('../src/app/api/engineering/status/route');
  });
  after(() => mock.reset());
  beforeEach(() => { years.length = 0; engineeringOptions.length = 0; revalidatedTags.length = 0; });

  let ip = 0;
  const get = (handler: (r: Request) => Promise<Response>, path: string, address?: string) =>
    handler(new Request(`https://www.dominicwokorach.me${path}`, { headers: { 'x-real-ip': address ?? `198.51.100.${(ip++ % 250) + 1}`, 'x-forwarded-for': address ?? `198.51.100.${(ip % 250) + 1}` } }));

  describe('/api/github/contributions', () => {
    test('returns the calendar with a shared-cache header, for the rolling year and for a given year', async () => {
      contributions = async (y) => ({ login: 'x', stale: false, year: y });
      const res = await get(gh.GET, '/api/github/contributions');
      assert.equal(res.status, 200);
      assert.equal(res.headers.get('cache-control'), 'public, s-maxage=900, stale-while-revalidate=86400');
      assert.deepEqual(await res.json(), { login: 'x', stale: false, year: null });
      await get(gh.GET, '/api/github/contributions?year=2024');
      assert.deepEqual(years, [null, 2024]);
    });
    test('stale data is cached only briefly', async () => {
      contributions = async () => ({ stale: true });
      assert.equal((await get(gh.GET, '/api/github/contributions')).headers.get('cache-control'), 'public, s-maxage=60');
    });
    test('only four-digit years are accepted, and nothing is fetched otherwise', async () => {
      for (const q of ['year=abc', 'year=20245', 'year=24', 'year=2024-01', 'year=', 'year=%20']) {
        const res = await get(gh.GET, `/api/github/contributions?${q}`);
        assert.equal(res.status, 400, q);
        assert.equal(((await res.json()) as { error: { code: string } }).error.code, 'invalid_request');
      }
      assert.equal(years.length, 0);
    });
    test('each upstream failure maps to its status with a short message, never the upstream detail', async () => {
      for (const [code, status] of [['not_configured', 503], ['rate_limited', 429], ['unauthorized', 502], ['not_found', 404], ['year_unavailable', 404], ['upstream', 502]] as Array<[string, number]>) {
        contributions = async () => { throw new GitHubError(code, 'token ghp_SECRET rejected', code === 'rate_limited' ? 120 : undefined); };
        const res = await get(gh.GET, '/api/github/contributions');
        assert.equal(res.status, status, code);
        assert.equal(res.headers.get('cache-control'), 'no-store');
        const text = await res.text();
        assert.ok(JSON.parse(text).error.code === code);
        if (code === 'rate_limited') assert.equal(res.headers.get('retry-after'), '120');
      }
    });
    test('an unexpected error becomes a generic upstream failure', async () => {
      contributions = async () => { throw new TypeError('boom ghp_SECRET'); };
      const res = await get(gh.GET, '/api/github/contributions');
      assert.equal(res.status, 502);
      const body = (await res.json()) as { error: { code: string; message: string } };
      assert.deepEqual([body.error.code, body.error.message], ['upstream', 'GitHub activity is unavailable.']);
    });
    test('thirty requests a minute per address are allowed, then a Retry-After of 60', async () => {
      contributions = async () => ({ stale: false });
      for (let i = 0; i < 30; i++) assert.equal((await get(gh.GET, '/api/github/contributions', '203.0.113.30')).status, 200);
      const limited = await get(gh.GET, '/api/github/contributions', '203.0.113.30');
      assert.equal(limited.status, 429);
      assert.equal(limited.headers.get('retry-after'), '60');
    });
  });

  describe('/api/engineering/status', () => {
    test('returns the live status with caching that depends on freshness', async () => {
      engineering = async () => ({ stale: false, ci: { state: 'passed' } });
      const fresh = await get(eng.GET, '/api/engineering/status');
      assert.equal(fresh.status, 200);
      assert.equal(fresh.headers.get('cache-control'), 'public, s-maxage=300, stale-while-revalidate=600');
      engineering = async () => ({ stale: true });
      assert.equal((await get(eng.GET, '/api/engineering/status')).headers.get('cache-control'), 'public, s-maxage=60');
    });
    test('a manual refresh bypasses shared caching and requests fresh deployment evidence', async () => {
      engineering = async () => ({ stale: false, ci: { state: 'passed' } });
      const token = process.env.GITHUB_TOKEN;
      delete process.env.GITHUB_TOKEN;
      try {
        const res = await get(eng.GET, '/api/engineering/status?refresh=1');
        assert.equal(res.headers.get('cache-control'), 'no-store');
        assert.deepEqual(engineeringOptions.at(-1), { forceDeploymentRefresh: true });
        assert.equal(revalidatedTags.length, 0, 'anonymous GitHub API calls remain cached to respect the lower rate limit');
      } finally {
        if (token === undefined) delete process.env.GITHUB_TOKEN;
        else process.env.GITHUB_TOKEN = token;
      }
    });
    test('a manual refresh invalidates cached GitHub evidence when a server token is configured', async () => {
      engineering = async () => ({ stale: false, ci: { state: 'passed' } });
      const token = process.env.GITHUB_TOKEN;
      process.env.GITHUB_TOKEN = 'test-token';
      try {
        const res = await get(eng.GET, '/api/engineering/status?refresh=1');
        assert.equal(res.status, 200);
        assert.deepEqual(revalidatedTags, [{ tag: 'engineering-github-actions', profile: { expire: 0 } }]);
      } finally {
        if (token === undefined) delete process.env.GITHUB_TOKEN;
        else process.env.GITHUB_TOKEN = token;
      }
    });
    test('when GitHub has never answered it reports "unavailable" honestly, as a 200 the dashboard can render', async () => {
      engineering = async () => { throw new Error('ECONNRESET token=abc'); };
      const res = await get(eng.GET, '/api/engineering/status');
      assert.equal(res.status, 200);
      const text = await res.text();
      assert.ok(JSON.parse(text).ci.state === 'unavailable' && !text.includes('abc'));
      assert.equal(res.headers.get('cache-control'), 'public, s-maxage=30');
    });
    test('requests are rate limited per address', async () => {
      engineering = async () => ({ stale: false });
      for (let i = 0; i < 30; i++) assert.equal((await get(eng.GET, '/api/engineering/status', '203.0.113.31')).status, 200);
      const limited = await get(eng.GET, '/api/engineering/status', '203.0.113.31');
      assert.equal(limited.status, 429);
      assert.deepEqual(await limited.json(), { error: 'Too many requests.' });
    });
  });
});
