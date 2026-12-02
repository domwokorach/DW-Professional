import { expect, test, type Page } from '@playwright/test';

// Viewport matrix from the browser-testing brief. Heights approximate real devices; only width drives the layout checks.
const VIEWPORTS = [
  { name: 'mobile-320', width: 320, height: 568 },
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-414', width: 414, height: 896 },
  { name: 'mobile-430', width: 430, height: 932 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'tablet-834', width: 834, height: 1194 },
  { name: 'tablet-1024', width: 1024, height: 768 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1920', width: 1920, height: 1080 },
  { name: 'ultrawide-2560', width: 2560, height: 1440 },
];

// Layout shift observed from navigation until the page has settled. Shifts caused by user input are excluded by the browser.
async function measureCls(page: Page) {
  await page.addInitScript(() => {
    (window as unknown as { __cls: number }).__cls = 0;
    new PerformanceObserver((list) => {
      for (const e of list.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) {
        if (!e.hadRecentInput) (window as unknown as { __cls: number }).__cls += e.value;
      }
    }).observe({ type: 'layout-shift', buffered: true });
  });
}

for (const vp of VIEWPORTS) {
  test.describe(vp.name, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test('no horizontal overflow, no layout shift, navigation reachable', async ({ page }) => {
      await measureCls(page);
      await page.goto('/en-gb');
      await page.waitForLoadState('load');
      await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
      await page.evaluate(() => Promise.all(document.getAnimations().filter((a) => a.effect?.getComputedTiming().iterations !== Infinity).map((a) => a.finished.catch(() => undefined))));

      const overflow = await page.evaluate(() => {
        const doc = document.documentElement;
        const wide = [...document.body.querySelectorAll<HTMLElement>('*')]
          .filter((el) => {
            const r = el.getBoundingClientRect();
            const s = getComputedStyle(el);
            return r.width > 0 && r.right > doc.clientWidth + 1 && s.position !== 'fixed' && !el.closest('[aria-hidden="true"]');
          })
          .slice(0, 5)
          .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 40)}`);
        return { scroll: doc.scrollWidth, client: doc.clientWidth, wide };
      });
      expect(overflow.scroll, `document is ${overflow.scroll}px wide in a ${overflow.client}px viewport; offenders: ${overflow.wide.join(', ')}`).toBeLessThanOrEqual(overflow.client + 1);

      const cls = await page.evaluate(() => (window as unknown as { __cls: number }).__cls);
      expect(cls, 'cumulative layout shift').toBeLessThan(0.1);

      // Navigation: a labelled primary nav is visible directly, or behind the menu button on narrow screens.
      const menu = page.getByRole('button', { name: 'Open navigation menu' });
      if (await menu.isVisible()) await menu.click();
      await expect(page.getByRole('navigation', { name: 'Primary navigation' }).filter({ visible: true }).first()).toBeVisible();
    });

    test('type scale is consistent: body text stays between 14px and 20px', async ({ page }) => {
      await page.goto('/en-gb');
      const size = await page.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize));
      expect(size).toBeGreaterThanOrEqual(14);
      expect(size).toBeLessThanOrEqual(20);
    });
  });
}
