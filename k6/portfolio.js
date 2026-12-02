// Grafana k6 load profiles for the portfolio. Read-only GET requests only: no form posts, no email, no database writes.
//   PROFILE  smoke (default) | load | stress | spike | soak
//   BASE_URL target (default http://localhost:3100); run through scripts/ci/k6-run.mjs, which refuses non-local targets.
// Thresholds follow the agreed targets: under 1 % failed requests, p95 under 500 ms for the JSON endpoints, and under 1.5 s for
// full pages (server-rendered, so slower). The engineering status endpoint is rate limited to 30 requests a minute per address,
// so it is exercised once per iteration at most and 429 is an expected answer there, not a failure.
import http from 'k6/http';
import { check, sleep } from 'k6';

const base = __ENV.BASE_URL || 'http://localhost:3100';

const profiles = {
  smoke: { vus: 1, duration: '30s' },
  load: { stages: [{ duration: '1m', target: 20 }, { duration: '3m', target: 20 }, { duration: '30s', target: 0 }] },
  stress: { stages: [{ duration: '2m', target: 50 }, { duration: '3m', target: 100 }, { duration: '3m', target: 200 }, { duration: '1m', target: 0 }] },
  spike: { stages: [{ duration: '30s', target: 5 }, { duration: '20s', target: 150 }, { duration: '1m', target: 150 }, { duration: '20s', target: 5 }, { duration: '30s', target: 0 }] },
  soak: { stages: [{ duration: '2m', target: 15 }, { duration: '30m', target: 15 }, { duration: '1m', target: 0 }] },
};
const profile = __ENV.PROFILE || 'smoke';
if (!profiles[profile]) throw new Error(`Unknown PROFILE "${profile}". Use: ${Object.keys(profiles).join(', ')}`);

export const options = {
  ...profiles[profile],
  thresholds: {
    http_req_failed: ['rate<0.01'],
    'http_req_duration{kind:page}': ['p(95)<1500'],
    'http_req_duration{kind:api}': ['p(95)<500'],
    checks: ['rate>0.99'],
  },
  summaryTrendStats: ['avg', 'min', 'med', 'p(90)', 'p(95)', 'max'],
};

// 429 from the rate limiter is the designed answer under load, so it is not counted as a failed request.
http.setResponseCallback(http.expectedStatuses({ min: 200, max: 399 }, 429));

export default function () {
  const page = http.get(`${base}/en-gb`, { tags: { kind: 'page' } });
  check(page, { 'page 200': (r) => r.status === 200, 'page has the h1': (r) => r.body.includes('<h1') });

  for (const path of ['/api/comments', '/api/github/contributions']) {
    const r = http.get(`${base}${path}`, { tags: { kind: 'api' } });
    check(r, { [`${path} answers JSON`]: (res) => res.status === 200 && String(res.headers['Content-Type']).includes('application/json') });
  }

  const status = http.get(`${base}/api/engineering/status`, { tags: { kind: 'api' } });
  check(status, { 'status 200 or 429, never 5xx': (r) => r.status === 200 || r.status === 429 });

  // Protected area must keep refusing anonymous requests under load.
  const admin = http.get(`${base}/api/admin/comments`, { tags: { kind: 'api' }, redirects: 0 });
  check(admin, { 'admin API refuses without a session': (r) => r.status === 401 || r.status === 308 });

  sleep(1);
}
