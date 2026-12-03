import { expect, test } from '@playwright/test';
import { TOOL_META } from '../../src/components/engineering/tool-meta';

test.describe('engineering section', () => {
  test('shows the live Actions reporting table without the excluded tool rows', async ({ page }) => {
    await page.goto('/en-gb');
    const section = page.locator('#engineering');
    await section.scrollIntoViewIfNeeded();
    await expect(section.getByRole('heading', { level: 2 })).toContainText('GitHub Actions Reporting');
    const table = section.locator('.eng-actions-table');
    await expect(table.locator('tbody tr')).toHaveCount(TOOL_META.length);
    await expect(table.locator('thead')).toContainText('Metrics');
    await expect(table.locator('thead')).not.toContainText('Coverage');
    for (const id of ['typescript', 'unit', 'lighthouse']) {
      await expect(table.locator(`tbody tr[data-tool="${id}"]`)).toHaveCount(0);
    }
    await expect(table.locator('thead')).toContainText('Duration');
    await expect(table.locator('thead')).toContainText('Commit');
    await expect(table.locator('thead')).toContainText('Branch');
    await expect(table.locator('thead')).toContainText('Last execution');
    await expect(section.locator('.eng-actions-table__source')).toContainText('Reporting source: GitHub Actions');
    await expect(section.getByRole('heading', { name: 'Coverage Summary', exact: true })).toHaveCount(0);
    await expect(section).not.toContainText('Jenkins');
    await expect(section.getByRole('button', { name: /Refresh GitHub Actions evidence/ })).toBeVisible();
  });

  test('links to GitHub Actions and workflow, job and report evidence are safe', async ({ page }) => {
    await page.goto('/en-gb');
    const section = page.locator('#engineering');
    const actionsLink = section.getByRole('link', { name: /GitHub Actions/ });
    await expect(actionsLink).toHaveAttribute('href', 'https://github.com/domwokorach/DW-Professional/actions');
    const links = await section.locator('a').evaluateAll((as) =>
      as.map((a) => ({ href: (a as HTMLAnchorElement).href, target: (a as HTMLAnchorElement).target, rel: (a as HTMLAnchorElement).rel })),
    );
    for (const link of links) {
      expect(link.href).toMatch(/^https:\/\/(github\.com\/domwokorach\/DW-Professional(\/|$)|[a-z0-9-]+\.vercel\.app\/|www\.dominicwokorach\.me\/)/);
      expect(link.target).toBe('_blank');
      expect(link.rel).toContain('noopener');
    }
  });

  test('live status resolves to GitHub evidence or an explicit unavailable state', async ({ page }) => {
    await page.goto('/en-gb');
    const section = page.locator('#engineering .eng-actions-table-section');
    await section.scrollIntoViewIfNeeded();
    await expect(section).toHaveAttribute('aria-busy', 'false', { timeout: 20_000 });
    await expect(section.locator('.eng-actions-table__source')).toContainText(/Last verified|Not available/);
    await expect(section.locator('.eng-actions-table tbody tr')).toHaveCount(TOOL_META.length);
  });

  test('status API returns documented GitHub Actions workflow and tool evidence', async ({ request }) => {
    const res = await request.get('/api/engineering/status', { headers: { 'x-forwarded-for': `203.0.113.${Math.floor(Math.random() * 250) + 1}` } });
    expect(res.status()).toBe(200);
    expect(res.headers()['cache-control']).toMatch(/s-maxage/);
    const body = await res.json();
    for (const key of ['fetchedAt', 'stale', 'ci', 'deployment', 'commit', 'report', 'lastSuccessfulBuild', 'actions', 'tools']) expect(body).toHaveProperty(key);
    if (body.actions) expect(Object.keys(body.actions.workflows)).toEqual(expect.arrayContaining(['ci', 'lighthouse']));
    if (body.tools) {
      expect(body.tools.map((tool: { id: string }) => tool.id)).toEqual(expect.arrayContaining(['typescript', 'unit', 'lighthouse']));
      for (const tool of body.tools) expect(['github-actions', 'github-status', 'github-code-scanning', 'none']).toContain(tool.source);
    }
    expect(JSON.stringify(body)).not.toMatch(/localhost|127\.0\.0\.1/);
    expect(['passed', 'failed', 'running', 'pending', 'skipped', 'cancelled', 'stale', 'not_configured', 'unavailable']).toContain(body.ci.state);
    const text = JSON.stringify(body).toLowerCase();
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
