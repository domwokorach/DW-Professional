import { expect, test, type Page } from '@playwright/test';

// Route coverage: every public page renders, 404s are handled, and every link on the home page resolves.
// All read-only, so it also runs against production.

const PUBLIC_ROUTES: { path: string; heading: RegExp }[] = [
  { path: '/en-gb', heading: /Software\s*Engineer/i },
  { path: '/privacy', heading: /privacy/i },
  { path: '/terms', heading: /terms/i },
  { path: '/cookies', heading: /cookie/i },
  { path: '/accessibility', heading: /accessib/i },
  { path: '/en-gb/portfolio-access', heading: /./ },
  { path: '/en-gb/developer-id', heading: /./ },
];

for (const { path, heading } of PUBLIC_ROUTES) {
  test(`${path} renders with a title, one h1 and a main landmark`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    const response = await page.goto(path);
    expect(response?.status(), `HTTP status for ${path}`).toBe(200);
    await expect(page).toHaveTitle(/\S/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toContainText(heading);
    await expect(page.locator('main, [role="main"]').first()).toBeVisible();
    expect(errors, 'uncaught page errors').toEqual([]);
  });
}

test.describe('404 handling', () => {
  for (const path of ['/this-route-does-not-exist', '/en-gb/this-route-does-not-exist', '/en-gb/resume/nope/deeper']) {
    test(`${path} returns 404 with a human page, not a stack trace`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);
      const html = await page.content();
      expect(html).not.toMatch(/at \S+ \(.*:\d+:\d+\)|node_modules|webpack-internal/);
      await expect(page.locator('body')).toContainText(/not found|404|doesn.t exist|can.t find/i);
    });
  }

  test('an unknown API route answers 404 and does not leak internals', async ({ request }) => {
    const r = await request.get('/api/does-not-exist');
    expect(r.status()).toBe(404);
    expect(await r.text()).not.toMatch(/at \S+ \(|node_modules/);
  });
});

async function hrefs(page: Page) {
  return page.locator('a[href]').evaluateAll((els) =>
    els.map((el) => ({
      href: (el as HTMLAnchorElement).getAttribute('href') ?? '',
      target: (el as HTMLAnchorElement).target,
      rel: (el as HTMLAnchorElement).rel,
    })),
  );
}

test.describe('links on the home page', () => {
  test('every internal link and in-page anchor resolves', async ({ page, request, baseURL }) => {
    await page.goto('/en-gb');
    const links = await hrefs(page);
    const internal = [...new Set(links.map((l) => l.href).filter((h) => h.startsWith('/') && !h.startsWith('//') && !/\.(webp|png|jpg|svg|ico|pdf)(\?|$)/.test(h) && !h.startsWith('/_next')))];
    expect(internal.length).toBeGreaterThan(2);
    for (const href of internal) {
      // Redirects are not followed: a redirecting route (such as /api/resume/view) must answer, but its off-site target is not our concern here.
      const r = await request.get(new URL(href, baseURL).toString(), { maxRedirects: 0 });
      expect(r.status(), `internal link ${href}`).toBeLessThan(400);
    }
    // Same-page anchors point at an element that exists.
    for (const { href } of links.filter((l) => /^#.+/.test(l.href))) {
      await expect(page.locator(`[id="${href.slice(1)}"]`), `anchor ${href}`).toHaveCount(1);
    }
  });

  test('external links are https, open safely and keep their exact targets', async ({ page }) => {
    await page.goto('/en-gb');
    const external = (await hrefs(page)).filter((l) => /^https?:/.test(l.href));
    expect(external.length).toBeGreaterThan(5);
    for (const l of external) {
      expect(l.href, 'external links use https').toMatch(/^https:/);
      if (l.target === '_blank') expect(l.rel, `${l.href} opens a new tab`).toMatch(/noopener/);
    }
    const all = external.map((l) => l.href);
    for (const url of ['https://detection-monitor.vercel.app/', 'https://hr-connect-delta.vercel.app/', 'https://pay-flow-acceptance-solution.vercel.app/', 'https://github.com/domwokorach']) {
      expect(all, `project link ${url}`).toContain(url);
    }
  });

  // Opt-in: contacts third-party sites, which can rate-limit or be down for reasons unrelated to this change.
  test('external project links answer (E2E_CHECK_EXTERNAL=1)', async ({ page, request }) => {
    test.skip(!process.env.E2E_CHECK_EXTERNAL, 'set E2E_CHECK_EXTERNAL=1 to contact third-party sites');
    await page.goto('/en-gb');
    const urls = [...new Set((await hrefs(page)).map((l) => l.href).filter((h) => /^https:\/\/(?:[\w-]+\.)*(?:vercel\.app|linkedin\.com)(?:[/?#]|$)|^https:\/\/github\.com\/domwokorach\/?$/.test(h)))];
    for (const url of urls) {
      const r = await request.get(url, { timeout: 20_000, failOnStatusCode: false });
      // LinkedIn answers 999 to automated clients; any other 4xx/5xx is a real problem.
      expect(r.status() < 400 || (/linkedin/.test(url) && r.status() === 999), `${url} -> ${r.status()}`).toBe(true);
    }
  });
});

test.describe('interactive components', () => {
  test('contact form: submitting empty shows accessible errors and focuses the first invalid field', async ({ page }) => {
    await page.goto('/en-gb');
    // The form is mounted lazily once the contact section approaches the viewport, so scroll to the section first.
    await page.locator('#contact').scrollIntoViewIfNeeded();
    const form = page.getByRole('form', { name: 'Project enquiry' });
    await form.scrollIntoViewIfNeeded();
    const requests: string[] = [];
    page.on('request', (r) => { if (r.url().includes('/api/contact')) requests.push(r.url()); });
    await form.locator('button[type="submit"]').click();
    const errors = form.locator('.contact-error');
    await expect(errors.first()).toBeVisible();
    expect(await errors.count()).toBeGreaterThan(1);
    const focusedDescribedBy = await page.evaluate(() => document.activeElement?.getAttribute('aria-describedby') ?? '');
    expect(focusedDescribedBy).toMatch(/error/);
    expect(requests, 'an invalid form must not reach the server').toEqual([]);
  });

  test('cookie banner can be dismissed and stays dismissed after a reload', async ({ page }) => {
    await page.goto('/en-gb');
    const banner = page.getByRole('dialog', { name: /cookie/i }).or(page.getByRole('region', { name: /cookie/i })).first();
    test.skip(!(await banner.isVisible().catch(() => false)), 'no cookie banner is shown in this context');
    await banner.getByRole('button').first().click();
    await expect(banner).toBeHidden();
    await page.reload();
    await expect(banner).toBeHidden();
  });

  test('keyboard users can reach the primary navigation with Tab', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard order is a desktop concern');
    await page.goto('/en-gb');
    const nav = page.getByRole('navigation', { name: 'Primary navigation' }).filter({ visible: true }).first();
    let reached = false;
    for (let i = 0; i < 25 && !reached; i++) {
      await page.keyboard.press('Tab');
      reached = await nav.evaluate((el) => el.contains(document.activeElement));
    }
    expect(reached, 'focus enters the primary navigation within 25 Tab presses').toBe(true);
  });
});
