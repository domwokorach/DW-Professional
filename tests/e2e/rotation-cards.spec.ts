import { expect, test, type Page } from '@playwright/test';

async function reveal(page: Page) {
  await page.goto('/en-gb');
  const reject = page.getByRole('button', { name: /reject all/i });
  if (await reject.isVisible().catch(() => false)) await reject.click();
  const grid = page.locator('.xp-rot').first();
  for (let pass = 0; pass < 5 && !(await grid.isVisible()); pass++) {
    await page.evaluate(() => {
      for (const t of document.querySelectorAll<HTMLElement>('#experience .xp-toggle[aria-expanded="false"]')) {
        if (document.getElementById(t.getAttribute('aria-controls') ?? '')?.querySelector('.xp-rot')) t.click();
      }
    });
    await page.waitForTimeout(400);
  }
  await grid.scrollIntoViewIfNeeded();
  await expect(grid).toBeVisible();
  return grid;
}
const columns = (grid: ReturnType<Page['locator']>) => grid.evaluate((g) => getComputedStyle(g).gridTemplateColumns.split(' ').length);

test.describe('departmental rotation cards', () => {
  test('four cards with consistent 56px containers and 30px / 1.5-stroke Lucide icons', async ({ page }) => {
    const grid = await reveal(page);
    const cards = grid.locator('.xp-rot__card');
    await expect(cards).toHaveCount(4);
    await expect(cards.locator('h5, h6')).toHaveText(['HR', 'Mobile Engineering', 'UI Delivery and Transformation', 'DevOps']);
    const icons = await grid.locator('.xp-rot__icon').evaluateAll((els) => els.map((e) => {
      const r = e.getBoundingClientRect(); const svg = e.querySelector('svg')!;
      return { w: Math.round(r.width), h: Math.round(r.height), size: svg.getAttribute('width'), stroke: svg.getAttribute('stroke-width'), hidden: e.getAttribute('aria-hidden') };
    }));
    expect(icons).toEqual(Array(4).fill({ w: 56, h: 56, size: '30', stroke: '1.5', hidden: 'true' }));
  });

  test('only the UI Delivery card carries the gold accent', async ({ page }) => {
    const grid = await reveal(page);
    await expect(grid.locator('.xp-rot__card--featured')).toHaveCount(1);
    await expect(grid.locator('.xp-rot__card--featured')).toContainText('UI Delivery and Transformation');
  });

  for (const [width, cols] of [[1440, 4], [1024, 2], [768, 2], [390, 1], [320, 1]] as const) {
    test(`${width}px: ${cols} column(s), equal heights per row, no overflow or clipped text`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const grid = await reveal(page);
      expect(await columns(grid)).toBe(cols);
      const m = await grid.evaluate((g) => {
        const cards = [...g.children] as HTMLElement[];
        const tops = new Map<number, number[]>();
        for (const c of cards) { const r = c.getBoundingClientRect(); const k = Math.round(r.top); tops.set(k, [...(tops.get(k) ?? []), Math.round(r.height)]); }
        return {
          rowsEqual: [...tops.values()].every((hs) => new Set(hs).size === 1),
          overflow: [...g.querySelectorAll('*')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1).length,
          clipped: [...g.querySelectorAll('.xp-rot__desc, .xp-rot__title')].filter((e) => e.scrollWidth > e.clientWidth + 1).length,
        };
      });
      expect(m).toEqual({ rowsEqual: true, overflow: 0, clipped: 0 });
    });
  }

  test('hover lifts the card slightly and scales the icon', async ({ page, isMobile }) => {
    test.skip(isMobile, 'hover is not available on touch devices');
    const grid = await reveal(page);
    const card = grid.locator('.xp-rot__card').nth(1);
    const before = (await card.boundingBox())!;
    await card.hover();
    await expect.poll(async () => Math.round(before.y - (await card.boundingBox())!.y)).toBeGreaterThanOrEqual(2);
    const scale = await card.locator('.xp-rot__icon').evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).a);
    expect(scale).toBeGreaterThan(1);
  });

  test('reduced motion: no hover movement, cards visible immediately', async ({ page, isMobile }) => {
    test.skip(isMobile, 'hover is not available on touch devices');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const grid = await reveal(page);
    const card = grid.locator('.xp-rot__card').nth(1);
    await expect(card).toHaveCSS('opacity', '1');
    const before = (await card.boundingBox())!;
    await card.hover();
    await page.waitForTimeout(500);
    expect(Math.round((await card.boundingBox())!.y)).toBe(Math.round(before.y));
  });
});
