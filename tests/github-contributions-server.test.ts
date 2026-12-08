// getContributions against a stubbed GitHub GraphQL endpoint: the token never leaves the server, every upstream failure
// has its own code, a bad response shape is never passed on, and the last good copy is served (flagged stale) during outages
// and rate limits. The module keeps per-process state (last good copy, rate-limit block), so the cases run in order.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, mock, test } from 'node:test';
import type { ContributionsPayload } from '../src/lib/github/types';

type Server = typeof import('../src/lib/github/contributions.server');
const day = (over: Record<string, unknown> = {}) => ({ date: '2026-01-04', contributionCount: 3, contributionLevel: 'SECOND_QUARTILE', weekday: 0, color: '#216e39', ...over });
const body = (over: { years?: unknown; weeks?: unknown; total?: unknown } = {}) => ({
  data: { user: { contributionsCollection: {
    contributionYears: over.years ?? [2026, 2025],
    contributionCalendar: { totalContributions: over.total ?? 3, weeks: over.weeks ?? [{ contributionDays: [day()] }] },
  } } },
});

describe('getContributions', () => {
  let server: Server;
  const realFetch = globalThis.fetch;
  const token = process.env.GITHUB_TOKEN;
  let requests: Array<{ url: string; init?: RequestInit }> = [];
  const respond = (make: () => Response | Promise<Response>) => {
    globalThis.fetch = (async (url: string, init?: RequestInit) => { requests.push({ url: String(url), init }); return make(); }) as typeof fetch;
  };
  const code = (p: Promise<unknown>, expected: string) => assert.rejects(p, (e: Error & { code?: string }) => e.code === expected);

  before(async () => {
    process.env.GITHUB_TOKEN = 'ghp_test_token_value';
    server = await import('../src/lib/github/contributions.server');
    mock.method(console, 'warn', () => {});
  });
  after(() => {
    mock.restoreAll();
    globalThis.fetch = realFetch;
    if (token === undefined) delete process.env.GITHUB_TOKEN; else process.env.GITHUB_TOKEN = token;
  });
  afterEach(() => { requests = []; });

  test('without a token nothing is requested, and unsupported years are refused', async () => {
    delete process.env.GITHUB_TOKEN;
    respond(() => Response.json(body()));
    await code(server.getContributions(), 'not_configured');
    process.env.GITHUB_TOKEN = '   ';
    await code(server.getContributions(), 'not_configured');
    process.env.GITHUB_TOKEN = 'ghp_test_token_value';
    await code(server.getContributions(1999), 'invalid_request');
    await code(server.getContributions(2999), 'invalid_request');
    assert.equal(requests.length, 0);
    assert.equal(server.isValidYear(2026, new Date('2026-06-01')), true);
    assert.equal(server.isValidYear(2026.5), false);
  });

  test('with nothing cached, an unreachable GitHub or a rejected token is reported, never faked', async () => {
    respond(() => { throw new Error('network down'); });
    await code(server.getContributions(), 'upstream');
    respond(() => new Response('no', { status: 401 }));
    await code(server.getContributions(), 'unauthorized');
    respond(() => new Response('oops', { status: 502 }));
    await code(server.getContributions(), 'upstream');
    respond(() => new Response('<html>', { status: 200 }));
    await code(server.getContributions(), 'upstream');
  });

  test('a good answer carries the token only in the Authorization header and asks for the right range', async () => {
    respond(() => Response.json(body()));
    const rolling = await server.getContributions();
    assert.equal(rolling.period.kind, 'rolling');
    assert.equal(rolling.stale, false);
    assert.deepEqual(rolling.availableYears, [2026, 2025]);
    const sent = requests[0];
    assert.equal((sent.init?.headers as Record<string, string>).Authorization, 'Bearer ghp_test_token_value');
    assert.ok(!String(sent.init?.body).includes('ghp_test'), 'the token is not in the query');
    assert.deepEqual(JSON.parse(String(sent.init?.body)).variables, { login: 'domwokorach' });
    const year = await server.getContributions(2025);
    assert.deepEqual(year.period, { kind: 'year', year: 2025 });
    assert.deepEqual(JSON.parse(String(requests[1].init?.body)).variables, { login: 'domwokorach', from: '2025-01-01T00:00:00Z', to: '2025-12-31T23:59:59Z' });
  });

  test('a year GitHub has no activity for, and an unknown user, are errors with their own codes', async () => {
    respond(() => Response.json(body({ years: [2026] })));
    await code(server.getContributions(2024), 'year_unavailable');
    respond(() => Response.json({ errors: [{ type: 'NOT_FOUND' }] }));
    await code(server.getContributions(2023), 'not_found');
  });

  test('every malformed shape is refused, and the last good copy is served as stale instead', async () => {
    const shapes: Array<[string, unknown]> = [
      ['no data', {}],
      ['bad total', body({ total: 'many' })],
      ['weeks not a list', body({ weeks: 'x' })],
      ['years not a list', body({ years: 'x' })],
      ['week without days', body({ weeks: [{}] })],
      ['bad date', body({ weeks: [{ contributionDays: [day({ date: '04/01/2026' })] }] })],
      ['negative count', body({ weeks: [{ contributionDays: [day({ contributionCount: -1 })] }] })],
      ['non-numeric count', body({ weeks: [{ contributionDays: [day({ contributionCount: '3' })] }] })],
      ['unknown level', body({ weeks: [{ contributionDays: [day({ contributionLevel: 'HUGE' })] }] })],
      ['bad weekday', body({ weeks: [{ contributionDays: [day({ weekday: 'sun' })] }] })],
      ['bad colour', body({ weeks: [{ contributionDays: [day({ color: 7 })] }] })],
    ];
    for (const [label, shape] of shapes) {
      respond(() => Response.json(shape));
      const served = (await server.getContributions()) as ContributionsPayload;
      assert.equal(served.stale, true, label);
      assert.equal(served.calendar.totalContributions, 3, `${label}: the old copy, not the bad one`);
    }
  });

  test('non-integer years are ignored, and years are listed newest first', async () => {
    respond(() => Response.json(body({ years: [2024, 2026.5, 2026, 'x', 2025] })));
    assert.deepEqual((await server.getContributions()).availableYears, [2026, 2025, 2024]);
  });

  test('a rate limit is served stale, and blocks further requests until it resets', async () => {
    mock.timers.enable({ apis: ['Date'], now: Date.parse('2026-12-01T12:00:00Z') });
    try {
      respond(() => new Response('slow down', { status: 429, headers: { 'retry-after': '30' } }));
      const limited = await server.getContributions();
      assert.equal(limited.stale, true);
      const before = requests.length;
      respond(() => { throw new Error('must not be called while blocked'); });
      assert.equal((await server.getContributions()).stale, true);
      await code(server.getContributions(2022), 'rate_limited');
      assert.equal(requests.length, before, 'no request while blocked');
      mock.timers.tick(31_000);
      respond(() => Response.json(body()));
      assert.equal((await server.getContributions()).stale, false, 'served live again after the reset');
    } finally { mock.timers.reset(); }
  });

  test('retry timing comes from Retry-After, then the reset header, then a default minute', async () => {
    let hour = 0;
    // Each case gets its own mocked clock, a day after the last block expired, so one block never carries into the next.
    const wait = async (res: (nowSeconds: number) => Response, year: number) => {
      const start = Date.parse('2026-12-02T00:00:00Z') + (hour++) * 24 * 3_600_000;
      mock.timers.enable({ apis: ['Date'], now: start });
      try {
        respond(() => res(start / 1000));
        const error = await server.getContributions(year).catch((e: Error & { retryAfter?: number }) => e);
        return (error as { retryAfter?: number }).retryAfter;
      } finally { mock.timers.reset(); }
    };
    assert.equal(await wait((now) => new Response('x', { status: 403, headers: { 'x-ratelimit-remaining': '0', 'x-ratelimit-reset': String(now + 90) } }), 2021), 90);
    assert.equal(await wait(() => new Response('x', { status: 403, headers: { 'retry-after': '12.2' } }), 2020), 13);
    assert.equal(await wait(() => new Response('x', { status: 429 }), 2019), 60);
    assert.equal(await wait(() => Response.json({ errors: [{ type: 'RATE_LIMITED' }] }), 2018), 60);
    assert.equal(await wait((now) => new Response('x', { status: 403, headers: { 'x-ratelimit-reset': String(now - 100) } }), 2017), undefined, 'a plain 403 is an upstream error, not a rate limit');
  });
});
