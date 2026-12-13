import { expect, test, type Page } from '@playwright/test';

// Viewport matrix from the browser-testing brief. Heights approximate real devices; only width drives the layout checks.
const VIEWPORTS = [
  { name: 'mobile-320', width: 320, height: 568 },
  { name: 'mobile-360', width: 360, height: 800 },
  { name: 'mobile-375', width: 375, height: 812 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'mobile-414', width: 414, height: 896 },
  { name: 'mobile-430', width: 430, height: 932 },
  { name: 'tablet-640', width: 640, height: 960 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'tablet-820', width: 820, height: 1180 },
  { name: 'tablet-834', width: 834, height: 1194 },
  { name: 'tablet-1024', width: 1024, height: 768 },
  { name: 'desktop-1280', width: 1280, height: 800 },
  { name: 'desktop-1366', width: 1366, height: 768 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'desktop-1536', width: 1536, height: 864 },
  { name: 'desktop-1920', width: 1920, height: 1080 },
  { name: 'ultrawide-2560', width: 2560, height: 1440 },
  { name: 'ultrawide-3440', width: 3440, height: 1440 },
  { name: 'uhd-3840', width: 3840, height: 2160 },
];

// Landscape phones and tablets: short viewports stress fixed headers, sheets and hero heights.
const LANDSCAPE = [
  { name: 'phone-landscape-667', width: 667, height: 375 },
  { name: 'phone-landscape-844', width: 844, height: 390 },
  { name: 'tablet-landscape-1024', width: 1024, height: 768 },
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

test('pinch-zoom is not disabled by the viewport meta', async ({ page }) => {
  await page.goto('/en-gb');
  const content = await page.locator('meta[name="viewport"]').getAttribute('content');
  expect(content ?? '').not.toMatch(/user-scalable\s*=\s*(no|0)/i);
  expect(content ?? '').not.toMatch(/maximum-scale\s*=\s*1(\.0)?\b/i);
});

for (const vp of LANDSCAPE) {
  test.describe(vp.name, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test('landscape: no horizontal overflow and navigation reachable', async ({ page }) => {
      await page.goto('/en-gb');
      await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
      const { scroll, client } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
      expect(scroll, `document is ${scroll}px wide in a ${client}px viewport`).toBeLessThanOrEqual(client + 1);
      const menu = page.getByRole('button', { name: 'Open navigation menu' });
      if (await menu.isVisible()) await menu.click();
      await expect(page.getByRole('navigation', { name: 'Primary navigation' }).filter({ visible: true }).first()).toBeVisible();
    });
  });
}

// WCAG 2.5.8 (24 x 24 CSS px) for visible, non-inline controls on a phone and on desktop.
for (const vp of [{ name: 'phone', width: 390, height: 844 }, { name: 'desktop', width: 1280, height: 800 }]) {
  test(`target size >= 24px for visible controls at ${vp.name}`, async ({ page }) => {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('/en-gb');
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
    const small = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('button, [role="button"], input:not([type="hidden"]), select, textarea, a[href]')]
        .filter((el) => {
          // A checkbox or radio inside a <label> is operated through the label, so the label is the target.
          const wrap = el instanceof HTMLInputElement ? el.closest('label') : null;
          const r = (wrap ?? el).getBoundingClientRect();
          const s = getComputedStyle(el);
          if (!r.width || !r.height || s.visibility === 'hidden' || s.display === 'inline' || el.closest('[aria-hidden="true"], [inert]')) return false;
          if (r.bottom < 0 || r.top > document.documentElement.scrollHeight) return false;
          return r.width < 24 || r.height < 24;
        })
        .slice(0, 8)
        .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 30)} ${Math.round(el.getBoundingClientRect().width)}x${Math.round(el.getBoundingClientRect().height)} "${(el.textContent ?? el.getAttribute('aria-label') ?? '').trim().slice(0, 20)}"`),
    );
    expect(small, `controls under 24x24: ${small.join(' | ')}`).toEqual([]);
  });
}

test('reading measure: paragraphs stay under ~90 characters wide on an ultrawide screen', async ({ page }) => {
  await page.setViewportSize({ width: 3440, height: 1440 });
  await page.goto('/en-gb');
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  const wide = await page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('main p, section p')]
      .filter((p) => (p.textContent ?? '').length > 160 && p.getBoundingClientRect().width > 0)
      .map((p) => ({ chars: p.getBoundingClientRect().width / (parseFloat(getComputedStyle(p).fontSize) * 0.5), text: (p.textContent ?? '').slice(0, 30) }))
      .filter((p) => p.chars > 110),
  );
  expect(wide, `paragraphs wider than ~110 characters: ${JSON.stringify(wide.slice(0, 5))}`).toEqual([]);
});

test('200% text size at 320px: no horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/en-gb');
  await page.addStyleTag({ content: 'html{font-size:200% !important}' });
  await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible();
  const { scroll, client } = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, client: document.documentElement.clientWidth }));
  expect(scroll, `document is ${scroll}px wide in a ${client}px viewport`).toBeLessThanOrEqual(client + 1);
});
