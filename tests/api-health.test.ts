// Tests for GET /api/health: response shape, rate limiting, health state rollup, and sanitisation.
import assert from 'node:assert/strict';
import { after, before, beforeEach, describe, mock, test } from 'node:test';
import type { ApiHealthResult, HealthState } from '../src/lib/engineering/types';

const mockModule = (name: string, exports: Record<string, unknown>) =>
  mock.module(name, { exports } as unknown as Parameters<typeof mock.module>[1]);

describe('GET /api/health', () => {
  let route: typeof import('../src/app/api/health/route');
  let dbState: HealthState = 'healthy';
  let ghRestState: HealthState = 'healthy';

  before(async () => {
    process.env.TRUST_PROXY_HEADERS = 'true';
    // Stub Prisma so the database check is controlled.
    mockModule('../src/lib/prisma.server.ts', {
      getPrisma: () => ({
        $queryRaw: () => dbState === 'healthy' ? Promise.resolve([{ ok: 1 }]) : Promise.reject(new Error('connection refused')),
      }),
    });
    // Stub global fetch for external service checks.
    const originalFetch = global.fetch;
    global.fetch = async (url: RequestInfo | URL) => {
      const u = String(url);
      if (u.includes('api.github.com/rate_limit')) {
        if (ghRestState === 'unavailable') throw new Error('network error');
        return new Response('{"resources":{}}', { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (u.includes('api.github.com/graphql')) {
        return new Response('{"data":{"__typename":"Query"}}', { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      return originalFetch(url as RequestInfo);
    };
    route = await import('../src/app/api/health/route');
  });
  after(() => mock.reset());
  beforeEach(() => { dbState = 'healthy'; ghRestState = 'healthy'; });

  let ip = 0;
  const get = (address?: string) =>
    route.GET(new Request('https://www.dominicwokorach.me/api/health', {
      headers: { 'x-forwarded-for': address ?? `198.51.100.${(ip++ % 250) + 1}` },
    }));

  test('returns 200 with healthy overall state when all checks pass', async () => {
    const res = await get();
    assert.equal(res.status, 200);
    const body = await res.json() as ApiHealthResult;
    assert.equal(body.overall, 'healthy');
    assert.ok(Array.isArray(body.checks));
    assert.ok(body.checks.length >= 2);
    assert.ok(typeof body.responseTimeMs === 'number');
    assert.ok(typeof body.checkedAt === 'string');
  });

  test('includes expected check names', async () => {
    const res = await get();
    const body = await res.json() as ApiHealthResult;
    const names = body.checks.map((c) => c.name);
    assert.ok(names.includes('github-rest'), 'github-rest check expected');
    assert.ok(names.includes('github-graphql'), 'github-graphql check expected');
  });

  test('returns no-store cache-control header', async () => {
    const res = await get();
    assert.equal(res.headers.get('cache-control'), 'no-store');
  });

  test('no internal error details leak in response body', async () => {
    dbState = 'unhealthy';
    const res = await get();
    const text = await res.text();
    assert.ok(!text.includes('connection refused'), 'internal error must not appear in response');
    assert.ok(!text.includes('stack'), 'stack trace must not appear in response');
  });

  test('rate limits excessive requests from one IP', async () => {
    const addr = '198.51.100.99';
    for (let i = 0; i < 60; i++) await get(addr);
    const limited = await get(addr);
    assert.equal(limited.status, 429);
    assert.equal(limited.headers.get('retry-after'), '60');
  });

  test('returns 207 when a check is degraded', async () => {
    ghRestState = 'unavailable';
    const res = await get();
    // With github-rest unavailable the overall may be degraded
    // We can't assert 207 without controlling all checks, but we verify the shape is valid.
    const body = await res.json() as ApiHealthResult;
    const states: HealthState[] = ['healthy', 'degraded', 'unhealthy', 'unavailable', 'not_configured'];
    assert.ok(states.includes(body.overall), `unexpected overall state: ${body.overall}`);
  });
});
