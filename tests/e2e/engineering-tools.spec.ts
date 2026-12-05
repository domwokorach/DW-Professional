import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { TOOLS } from '../fixtures/engineering-tools';

// The Live engineering status dashboard against a stubbed status route: layout at each breakpoint, keyboard operation,
// accessibility in both themes and the external evidence links. The fixtures never reach visitors.
const SHA = 'a'.repeat(40);
const STATUS = {
  fetchedAt: new Date().toISOString(), stale: false,
  commit: { sha: SHA, shortSha: 'aaaaaaa', url: `https://github.com/domwokorach/DW-Professional/commit/${SHA}`, message: 'Latest commit', committedAt: '2026-12-01T10:00:00.000Z' },
  ci: { state: 'passed' }, lastSuccessfulBuild: { at: '2026-12-01T10:00:00Z', url: 'https://github.com/domwokorach/DW-Professional/actions/runs/1', sha: SHA },
  deployment: { state: 'passed', detail: 'success', url: 'https://dw-professional.vercel.app/', updatedAt: '2026-12-01T10:00:00Z' },
  jenkins: { state: 'unavailable', detail: 'Jenkins results have not been published for this commit.' }, jenkinsReport: null, jenkinsLastSuccessful: null,
  provenance: { reportBranch: 'master', masterHead: null, branchHead: null, deployed: { sha: SHA, shortSha: 'aaaaaaa', url: 'u' } },
  report: null, actions: null, tools: TOOLS,
};

async function open(page: Page, width = 1440) {
  await page.setViewportSize({ width, height: 900 });
  await page.route('**/api/engineering/status', (route) => route.fulfill({ json: STATUS }));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en-gb');
  const live = page.locator('#engineering .eng-live');
  await live.scrollIntoViewIfNeeded();
  await expect(page.locator('#engineering .eng-live__note')).toContainText('Last verified');
  return live;
}

const columns = (page: Page) => page.locator('.eng-tools').evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);

for (const [width, cols, rows] of [[1440, 4, 1], [1024, 2, 2], [768, 2, 2], [375, 1, 3]] as const) {
  test(`the three cards use ${cols} column(s) in ${rows} row(s) at ${width}px with no horizontal overflow`, async ({ page }) => {
    const live = await open(page, width);
    await expect(live.locator('.eng-tool')).toHaveCount(3);
    await expect(live.locator('[data-tool="unit"]')).toHaveCount(0);
    expect(await columns(page)).toBe(cols);
    const tops = await live.locator('.eng-tool').evaluateAll((els) => new Set(els.map((e) => Math.round(e.getBoundingClientRect().top))).size);
    expect(tops).toBe(rows);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  });
}

test('cards in a row share one height', async ({ page }) => {
  const live = await open(page, 1440);
  const heights = await live.locator('.eng-tool').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().height)));
  expect(new Set(heights).size).toBe(1);
});

test('the summary and the cards state the real results with text labels, not colour alone', async ({ page }) => {
  const live = await open(page);
  await expect(live.locator('.eng-summary')).toContainText('Partially verified');
  await expect(live.locator('.eng-summary time')).toHaveText(/UTC$/);
  await expect(live.locator('[data-tool="codeql"] .eng-pill')).toContainText('Stale');
  await expect(live.locator('[data-tool="eslint"] .eng-pill')).toHaveText('Passed');
});

test('evidence details are operable with the keyboard', async ({ page }) => {
  const live = await open(page);
  const toggle = live.locator('[data-tool="typescript"] .eng-tool__toggle');
  await toggle.focus();
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(live.locator('[data-tool="typescript"]')).toContainText('TypeScript');
  await page.keyboard.press('Space');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  // Focus stays visible on the toggle.
  const outline = await toggle.evaluate((el) => { const s = getComputedStyle(el); return s.outlineStyle !== 'none' || s.boxShadow !== 'none'; });
  expect(outline).toBe(true);
});

test('every evidence link opens in a new tab with noopener', async ({ page }) => {
  const live = await open(page);
  for (const t of await live.locator('.eng-tool .eng-tool__toggle').all()) await t.click();
  const links = await live.locator('a').evaluateAll((as) => as.map((a) => ({ href: (a as HTMLAnchorElement).href, target: (a as HTMLAnchorElement).target, rel: (a as HTMLAnchorElement).rel })));
  expect(links.length).toBeGreaterThan(10);
  for (const l of links) {
    expect(l.href).toMatch(/^https:\/\/(github\.com\/domwokorach\/DW-Professional|[a-z0-9-]+\.vercel\.app)\b/);
    expect(l.target).toBe('_blank');
    expect(l.rel).toContain('noopener');
  }
});

for (const theme of ['light', 'dark'] as const) {
  test(`the live status has no axe violations (${theme})`, async ({ page }) => {
    await page.addInitScript((t) => window.localStorage.setItem('portfolio-theme', t), theme);
    const live = await open(page);
    for (const t of await live.locator('.eng-tool .eng-tool__toggle').all()) await t.click();
    await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined))));
    const { violations } = await new AxeBuilder({ page }).include('#engineering .eng-live').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
  });
}

test('Refresh re-reads the status once and the last-checked time stays in UTC', async ({ page }) => {
  let calls = 0;
  await page.route('**/api/engineering/status', (route) => { calls += 1; return route.fulfill({ json: STATUS }); });
  await page.goto('/en-gb');
  const live = page.locator('#engineering .eng-live');
  await live.scrollIntoViewIfNeeded();
  await expect(live.locator('.eng-tool')).toHaveCount(3);
  // The cards render while the first status is still loading, so wait for the loaded state before counting requests.
  await expect(page.locator('#engineering .eng-live__note')).toContainText('Last verified');
  const before = calls;
  await live.getByRole('button', { name: 'Refresh' }).click();
  await expect.poll(() => calls).toBe(before + 1);
  await expect(live.locator('.eng-summary time')).toHaveText(/UTC$/);
});
