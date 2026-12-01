import { expect, test } from '@playwright/test';

test.describe('engineering section', () => {
  test('shows the heading and ten contiguously numbered cards, including GitHub Actions', async ({ page }) => {
    await page.goto('/en-gb');
    const section = page.locator('#engineering');
    await section.scrollIntoViewIfNeeded();
    await expect(section.getByRole('heading', { level: 2 })).toContainText('Built. Tested. Delivered.');
    const cards = section.locator('.eng-card');
    await expect(cards).toHaveCount(10);
    const numbers = await cards.locator('.eng-card__num').allTextContents();
    expect(numbers).toEqual(['01', '02', '03', '04', '05', '06', '07', '08', '09', '10']);
    // GitHub Actions is the primary public reporting source, so its card is part of the public evidence.
    await expect(section.locator('.eng-card__title').filter({ hasText: 'GitHub Actions' })).toHaveCount(1);
    await expect(section.locator('.eng-live__source')).toContainText('Reporting sources: GitHub Actions, Jenkins CI/CD and Vercel');
    await expect(section.getByText(/billing|account is locked|Blocked/i)).toHaveCount(0);
  });

  test('every link is an exact GitHub URL, opens in a new tab and is safe', async ({ page }) => {
    await page.goto('/en-gb');
    const links = await page.locator('#engineering a').evaluateAll((as) =>
      as.map((a) => ({ href: (a as HTMLAnchorElement).href, target: (a as HTMLAnchorElement).target, rel: (a as HTMLAnchorElement).rel })),
    );
    expect(links.length).toBeGreaterThanOrEqual(12);
    for (const l of links) {
      // Card and button links are exact repository URLs. The live panel may also link the real deployment GitHub reports.
      expect(l.href).toMatch(/^https:\/\/(github\.com\/domwokorach\/DW-Professional(\/|$)|[a-z0-9-]+\.vercel\.app\/)/);
      expect(l.target).toBe('_blank');
      expect(l.rel).toContain('noopener');
    }
    for (const label of ['View GitHub Source Code', 'Explore Automated Tests', 'View Jenkins Pipeline', 'View Engineering Documentation']) {
      await expect(page.locator('#engineering').getByRole('link', { name: new RegExp(label) })).toBeVisible();
    }
    await expect(page.locator('#engineering').getByRole('link', { name: /View CI\/CD Pipelines/ })).toBeVisible();
  });

  test('live status resolves to real data or an explicit unavailable state, never stays "checking"', async ({ page }) => {
    await page.goto('/en-gb');
    const note = page.locator('#engineering .eng-live__note');
    await note.scrollIntoViewIfNeeded();
    await expect(note).not.toHaveText(/Checking live status/, { timeout: 20_000 });
    await expect(note).toHaveText(/Last verified|Showing stale data|unavailable/);
  });

  test('status API returns the documented shape and is cacheable', async ({ request }) => {
    // Own rate-limit bucket (30 requests/minute per IP): every page view in a full browser run also calls this endpoint.
    const res = await request.get('/api/engineering/status', { headers: { 'x-forwarded-for': `203.0.113.${Math.floor(Math.random() * 250) + 1}` } });
    expect(res.status()).toBe(200);
    expect(res.headers()['cache-control']).toMatch(/s-maxage/);
    const body = await res.json();
    for (const key of ['fetchedAt', 'stale', 'ci', 'deployment', 'jenkins', 'commit', 'report', 'lastSuccessfulBuild', 'jenkinsReport', 'actions', 'sources']) expect(body).toHaveProperty(key);
    // GitHub Actions, Jenkins and Vercel evidence are attributed independently.
    if (body.actions) expect(Object.keys(body.actions.workflows).sort()).toEqual(['accessibility', 'ci', 'codeql', 'deployment', 'security']);
    expect(JSON.stringify(body)).not.toMatch(/localhost|127\.0\.0\.1/);
    expect(['passed', 'failed', 'running', 'pending', 'blocked', 'unstable', 'cancelled', 'stale', 'not_configured', 'unavailable']).toContain(body.ci.state);
    const text = JSON.stringify(body).toLowerCase();
    // Credential-shaped content only: a label such as "Design-token build" is legitimate.
    expect(text).not.toMatch(/ghp_|github_pat_|bearer\s|authorization|password|secret|api[_-]?token/);
  });
});

test('security headers are set once on public pages', async ({ request }) => {
  const res = await request.get('/en-gb');
  const h = res.headers();
  expect(h['x-content-type-options']).toBe('nosniff');
  expect(h['x-frame-options']).toBe('SAMEORIGIN');
  expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(h['permissions-policy']).toContain('camera=(self)');
});
