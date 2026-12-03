import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { PAGE_SPEED_REPORT } from '../../src/lib/engineering/pagespeed';

test('PageSpeed shows separate devices, cache status and the report link in both themes', async ({ page }) => {
  const run = { analysedAt: '2026-12-03T15:00:00.000Z', scores: { performance: 92 }, audits: { 'total-blocking-time': '0 ms' } };
  let requests = 0;
  await page.route('**/api/engineering/pagespeed', (route) => route.fulfill({ json: {
    mobile: { state: requests++ === 0 ? 'fresh' : 'cached', run },
    desktop: { state: 'unavailable', run: null },
  } }));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en-gb');
  const panel = page.locator('.eng-pagespeed');
  const summary = panel.locator('summary');
  await expect(summary).toBeVisible();
  expect(requests).toBe(0);
  await summary.focus();
  await summary.press('Enter');
  const mobile = panel.locator('.eng-pagespeed__device').filter({ has: page.getByRole('heading', { name: 'Mobile', exact: true }) });
  const desktop = panel.locator('.eng-pagespeed__device').filter({ has: page.getByRole('heading', { name: 'Desktop', exact: true }) });
  await expect(mobile).toContainText('Newly retrieved');
  await expect(mobile).toContainText('92 / 100');
  await expect(mobile).toContainText('Good');
  await expect(mobile).toContainText('0 ms');
  await expect(mobile.locator('time')).toHaveAttribute('datetime', run.analysedAt);
  await expect(desktop).toContainText('Not reported');
  await expect(panel.getByRole('link', { name: 'View PageSpeed Insights Report' })).toHaveAttribute('href', PAGE_SPEED_REPORT);
  await panel.getByRole('button', { name: 'Refresh PageSpeed Insights' }).click();
  await expect(mobile).toContainText('Cached result');

  for (const theme of ['light', 'dark']) {
    await page.evaluate((value) => { document.documentElement.dataset.theme = value; }, theme);
    const { violations } = await new AxeBuilder({ page }).include('.eng-pagespeed').analyze();
    expect(violations).toEqual([]);
  }
});
