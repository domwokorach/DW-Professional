import { expect, test, type Page } from '@playwright/test';

// Runtime health of the public pages in every browser: console errors, failed requests, CSP violations and HTTP errors.
const PAGES = ['/en-gb', '/privacy', '/terms', '/cookies', '/accessibility'];

// Third-party noise that is not ours to fix and would make the check flaky. Everything else fails the test.
const IGNORED_REQUESTS = [
  /google-analytics|googletagmanager|vercel-insights|vercel-scripts/i,
  /\/api\/csp-report/,
  // Optional hero enhancement: HeroPortrait probes it and falls back to the static hero when absent (by design), but the
  // probe is a 404 on every load. Known and documented in docs/BROWSER_TESTING.md; remove this entry if the manifest ships.
  /\/hero-rig\/manifest\.json/,
];

function watch(page: Page) {
  const consoleErrors: string[] = [];
  const failedRequests: string[] = [];
  const badResponses: string[] = [];
  page.on('console', (m) => {
    if (m.type() === 'error' && !IGNORED_REQUESTS.some((re) => re.test(m.location().url))) consoleErrors.push(m.text().slice(0, 300));
  });
  page.on('pageerror', (e) => consoleErrors.push(`pageerror: ${e.message.slice(0, 300)}`));
  page.on('requestfailed', (r) => {
    // Aborted navigations/prefetches (net::ERR_ABORTED, NS_BINDING_ABORTED) are not failures.
    if (/abort/i.test(r.failure()?.errorText ?? '') || IGNORED_REQUESTS.some((re) => re.test(r.url()))) return;
    failedRequests.push(`${r.method()} ${new URL(r.url()).pathname} ${r.failure()?.errorText}`);
  });
  page.on('response', (r) => {
    if (r.status() >= 400 && !IGNORED_REQUESTS.some((re) => re.test(r.url()))) badResponses.push(`${r.status()} ${new URL(r.url()).pathname}`);
  });
  return { consoleErrors, failedRequests, badResponses };
}

for (const path of PAGES) {
  test(`${path}: no console errors, failed requests, 4xx/5xx or CSP violations`, async ({ page }) => {
    const seen = watch(page);
    // The GitHub calendar answers 503 `not_configured` without a GITHUB_TOKEN (CI has none). Serve an empty calendar so this
    // check stays about the page rather than about a live token; the route's own behaviour is covered by its unit tests.
    await page.route('**/api/github/contributions**', (route) => route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        login: 'domwokorach', profileUrl: 'https://github.com/domwokorach', period: { kind: 'rolling', year: null },
        availableYears: [], calendar: { totalContributions: 0, weeks: [] }, fetchedAt: new Date(0).toISOString(), stale: false,
      }),
    }));
    // The site's CSP is report-only, so violations only surface as DOM events. Capture them without echoing page content.
    await page.addInitScript(() => {
      (window as unknown as { __csp: string[] }).__csp = [];
      document.addEventListener('securitypolicyviolation', (e) => {
        (window as unknown as { __csp: string[] }).__csp.push(`${e.violatedDirective} ${e.blockedURI}`.slice(0, 200));
      });
    });
    await page.goto(path);
    await page.waitForLoadState('load');
    // The home page polls (weather, GitHub), so it may never go network-idle: wait briefly, then inspect what happened.
    await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => undefined);
    const csp = await page.evaluate(() => (window as unknown as { __csp: string[] }).__csp);

    expect(seen.consoleErrors, 'console errors').toEqual([]);
    expect(seen.failedRequests, 'failed network requests').toEqual([]);
    expect(seen.badResponses, 'HTTP 4xx/5xx responses').toEqual([]);
    expect(csp, 'Content-Security-Policy violations').toEqual([]);
  });
}

test('a missing route is a real 404 page, not a blank or a 500', async ({ page }) => {
  const response = await page.goto('/this-route-does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.locator('body')).not.toBeEmpty();
});

test('internal links on the home page resolve (no 404/500)', async ({ page, request }) => {
  await page.goto('/en-gb');
  const hrefs = await page.locator('a[href^="/"], a[href^="#"]').evaluateAll((as) =>
    [...new Set(as.map((a) => (a as HTMLAnchorElement).pathname + (a as HTMLAnchorElement).search))],
  );
  const bad: string[] = [];
  for (const href of hrefs.filter((h) => !h.startsWith('/api/') && !h.startsWith('/admin'))) {
    const res = await request.get(href);
    if (res.status() >= 400) bad.push(`${res.status()} ${href}`);
  }
  expect(bad).toEqual([]);
});

test('external links are https and carry rel=noopener', async ({ page }) => {
  await page.goto('/en-gb');
  const links = await page.locator('a[href^="http"]').evaluateAll((as) => as.map((a) => ({ href: (a as HTMLAnchorElement).href, rel: (a as HTMLAnchorElement).rel, blank: (a as HTMLAnchorElement).target === '_blank' })));
  expect(links.filter((l) => !l.href.startsWith('https://') && !l.href.startsWith('http://localhost') && !l.href.startsWith('http://127.0.0.1'))).toEqual([]);
  expect(links.filter((l) => l.blank && !/noopener/.test(l.rel))).toEqual([]);
});

test('images load and have alternative text', async ({ page }) => {
  await page.goto('/en-gb');
  await page.waitForLoadState('load');
  await page.evaluate(async () => {
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 500));
    window.scrollTo(0, 0);
  });
  const problems = await page.evaluate(() =>
    [...document.images]
      .filter((img) => img.getAttribute('aria-hidden') !== 'true')
      .flatMap((img) => {
        const out: string[] = [];
        if (!img.hasAttribute('alt')) out.push(`missing alt: ${img.currentSrc || img.src}`.slice(0, 120));
        if (img.complete && img.naturalWidth === 0 && img.loading !== 'lazy') out.push(`broken: ${img.currentSrc || img.src}`.slice(0, 120));
        return out;
      }),
  );
  expect(problems).toEqual([]);
});
