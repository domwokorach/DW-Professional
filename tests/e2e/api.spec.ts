import { expect, test, type APIResponse } from '@playwright/test';
import { isLocalUrl, NOT_LOCAL, uniqueIp } from '../helpers/e2e-env';

// API contract tests with APIRequestContext (no browser). Read-only GETs run against any target, including production.
// Anything that sends a body, or probes a rate limit, runs against a local server only.

const isJson = (r: APIResponse) => expect(r.headers()['content-type']).toMatch(/^application\/json/);

test.describe('public API: read-only', () => {
  test('GET /api/comments returns the approved feed with a short shared cache', async ({ request }) => {
    const r = await request.get('/api/comments');
    expect(r.status()).toBe(200);
    isJson(r);
    // Vercel CDN consumes `s-maxage` and strips it from client-visible headers;
    // verify the response is publicly cacheable rather than asserting the CDN directive.
    const cc = r.headers()['cache-control'] ?? '';
    expect(cc).toContain('public');
    expect(cc).not.toContain('no-store');
    const body = await r.json();
    expect(body).toEqual({ comments: expect.any(Array), available: expect.any(Boolean) });
  });

  test('GET /api/engineering/status returns a status document and never an error body', async ({ request }) => {
    const r = await request.get('/api/engineering/status', { headers: { 'x-forwarded-for': uniqueIp() } });
    expect(r.status()).toBe(200);
    isJson(r);
    const body = await r.json();
    expect(body).toMatchObject({ fetchedAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T/), stale: expect.any(Boolean) });
    // No upstream detail or credential-shaped value in a public response.
    expect(JSON.stringify(body)).not.toMatch(/ghp_|github_pat_|Bearer |password|secret/i);
  });

  test('GET /api/github/contributions returns a calendar, or an honest not_configured', async ({ request }) => {
    const r = await request.get('/api/github/contributions');
    isJson(r);
    const body = await r.json();
    if (r.status() === 200) {
      expect(body).toMatchObject({ login: expect.any(String), calendar: { totalContributions: expect.any(Number), weeks: expect.any(Array) } });
    } else {
      expect(r.status()).toBe(503);
      expect(body).toHaveProperty('error');
    }
  });

  test('GET /api/auth/linkedin/me is never cached and says whether the feature is on', async ({ request }) => {
    const r = await request.get('/api/auth/linkedin/me');
    expect(r.status()).toBe(200);
    expect(r.headers()['cache-control']).toMatch(/no-store/);
    expect(await r.json()).toMatchObject({ enabled: expect.any(Boolean) });
  });

  test('GET /api/companies/search is off without a data source and rejects bad queries when on', async ({ request }) => {
    for (const q of ['', '?q=a']) {
      const r = await request.get(`/api/companies/search${q}`);
      // The route answers 404 until COMPANIES_HOUSE_API_KEY or COMPANY_DATABASE_URL is configured (the CI environment has neither).
      if (r.status() === 404) {
        expect(await r.json(), `query "${q}"`).toEqual({ error: 'not_found' });
      } else {
        expect(r.status(), `query "${q}"`).toBe(400);
        expect(await r.json()).toEqual({ error: 'invalid_request' });
      }
    }
  });

  test('unsupported methods answer 405, not 500', async ({ request }) => {
    for (const path of ['/api/upload', '/api/portfolio-access', '/api/csp-report']) {
      expect((await request.get(path)).status(), `GET ${path}`).toBe(405);
    }
    for (const method of ['put', 'patch', 'delete'] as const) {
      expect((await request[method]('/api/comments')).status(), `${method.toUpperCase()} /api/comments`).toBe(405);
    }
  });

  test('admin APIs refuse every method without a session', async ({ request }) => {
    // `next start` reports plain http to the proxy, which would redirect; the header models the HTTPS edge, as the other specs do.
    const headers = { 'x-forwarded-proto': 'https' };
    expect((await request.get('/api/admin/comments', { headers })).status()).toBe(401);
    expect((await request.patch('/api/admin/comments/does-not-exist/approve', { headers })).status()).toBe(401);
    expect((await request.delete('/api/admin/comments/does-not-exist', { headers })).status()).toBe(401);
    const body = await (await request.get('/api/admin/comments', { headers })).json();
    expect(body).toEqual({ error: 'unauthorized' });
  });

  test('the résumé download refuses a request with no verified token', async ({ request }) => {
    const r = await request.get('/api/resume/download');
    expect(r.status()).toBe(403);
    expect(r.headers()['cache-control']).toBe('no-store');
  });
});

test.describe('public API: input validation (local only)', () => {
  test.skip(({ baseURL }) => !isLocalUrl(baseURL), NOT_LOCAL);

  // Each is rejected before anything is stored or any email is sent. Empty input gets per-field messages (the status differs
  // by route: 422 for the résumé request, 400 elsewhere); a body that is not even parseable gets one generic error.
  const FORMS = [
    { path: '/api/contact', status: 400, fields: ['fullName', 'email', 'projectType', 'message'], multipart: true },
    { path: '/api/comments', status: 400, fields: ['fullName', 'email', 'comment', 'consent'], multipart: false },
    { path: '/api/portfolio-access', status: 400, fields: ['fullName', 'email', 'mobile'], multipart: false },
    { path: '/api/resume/request', status: 422, fields: ['fullName', 'email', 'company'], multipart: false },
  ];

  for (const { path, status, fields, multipart } of FORMS) {
    test(`POST ${path}: empty input gets field errors, a malformed body gets a generic 400`, async ({ request, baseURL }) => {
      const headers = { origin: new URL(baseURL!).origin, 'x-forwarded-for': uniqueIp() };
      const empty = await request.post(path, { headers, ...(multipart ? { multipart: { fullName: '' } } : { data: {} }) });
      expect(empty.status()).toBe(status);
      const { errors } = await empty.json();
      expect(Object.keys(errors).sort()).toEqual([...fields].sort());
      for (const message of Object.values(errors)) expect(message).toEqual(expect.any(String));

      const malformed = await request.post(path, { headers: { ...headers, 'content-type': 'application/json' }, data: '{not json' });
      expect(malformed.status()).toBe(400);
      expect(await malformed.json()).toEqual({ error: 'invalid_request' });
    });
  }

  test('POST /api/csp-report only accepts report content types', async ({ request }) => {
    const r = await request.post('/api/csp-report', { headers: { 'content-type': 'text/plain' }, data: 'x' });
    expect(r.status()).toBe(415);
  });

  test('POST /api/contact rejects an oversized declared body before parsing it', async ({ request, baseURL }) => {
    const r = await request.post('/api/contact', {
      headers: { origin: new URL(baseURL!).origin, 'x-forwarded-for': uniqueIp() },
      multipart: { name: 'x', file: { name: 'big.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(12 * 1024 * 1024) } },
    });
    expect([400, 413]).toContain(r.status());
  });
});

test.describe('rate limiting (local only)', () => {
  test.skip(({ baseURL }) => !isLocalUrl(baseURL), NOT_LOCAL);

  test('GET /api/engineering/status answers 429 with Retry-After after 30 requests a minute from one address', async ({ request }) => {
    // Each call reads the upstream status (about a second uncached), and the limit is 30, so the default 45 s is too tight.
    test.setTimeout(120_000);
    const headers = { 'x-forwarded-for': uniqueIp() };
    const statuses: number[] = [];
    let limited: APIResponse | undefined;
    for (let i = 0; i < 33 && !limited; i++) {
      const r = await request.get('/api/engineering/status', { headers });
      statuses.push(r.status());
      if (r.status() === 429) limited = r;
    }
    expect(limited, `statuses: ${statuses.join(',')}`).toBeDefined();
    expect(statuses.filter((s) => s === 200).length).toBe(30);
    expect(limited!.headers()['retry-after']).toBe('60');
    expect(await limited!.json()).toEqual({ error: 'Too many requests.' });
  });

  test('POST /api/contact limits a single address (10-minute window)', async ({ request, baseURL }) => {
    const headers = { origin: new URL(baseURL!).origin, 'x-forwarded-for': uniqueIp() };
    const statuses: number[] = [];
    for (let i = 0; i < 7; i++) statuses.push((await request.post('/api/contact', { headers, data: {} })).status());
    expect(statuses.slice(0, 5)).toEqual([400, 400, 400, 400, 400]);
    expect(statuses.slice(5)).toEqual([429, 429]);
  });
});
