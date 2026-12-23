import { expect, test } from '@playwright/test';

// Layout of the video preview. The device projects (Pixel 7, iPhone 14, iPad, Galaxy Tab) run this file at their own
// viewports; the explicit sizes below add the 320 px reflow width and a desktop width.

const SIZES = [
  { name: 'mobile 320', width: 320, height: 568 },
  { name: 'mobile 390', width: 390, height: 844 },
  { name: 'tablet portrait', width: 768, height: 1024 },
  { name: 'tablet landscape', width: 1024, height: 768 },
  { name: 'desktop', width: 1440, height: 900 },
];

for (const size of SIZES) {
  test(`video preview fits at ${size.name} (${size.width}×${size.height})`, async ({ page }) => {
    await page.setViewportSize({ width: size.width, height: size.height });
    await page.goto('/en-gb');
    const vp = page.locator('.vp');
    await vp.scrollIntoViewIfNeeded();
    await expect(vp).toBeVisible();
    const m = await page.evaluate(() => {
      const vpEl = document.querySelector('.vp') as HTMLElement;
      const stage = vpEl.querySelector('.mp-stage') as HTMLElement;
      const video = vpEl.querySelector('video') as HTMLVideoElement;
      const rect = vpEl.getBoundingClientRect();
      const controls = [...vpEl.querySelectorAll('.mp-progress, .mp-bar__group > *')].map((c) => { const r = c.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; });
      const overlaps = controls.some((a, i) => controls.some((b, j) => j > i && a.l < b.r - 1 && b.l < a.r - 1 && a.t < b.b - 1 && b.t < a.b - 1));
      return {
        scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth,
        within: rect.left >= -1 && rect.right <= window.innerWidth + 1,
        clipped: controls.some((c) => c.l < -1 || c.r > window.innerWidth + 1),
        overlaps,
        ratio: stage.getBoundingClientRect().width / stage.getBoundingClientRect().height,
        fit: getComputedStyle(video).objectFit,
      };
    });
    expect(m.scrollW, 'no horizontal scrolling').toBeLessThanOrEqual(m.clientW);
    expect(m.within).toBe(true);
    expect(m.clipped, 'no clipped controls').toBe(false);
    expect(m.overlaps, 'no overlapping controls').toBe(false);
    expect(m.ratio).toBeCloseTo(1280 / 676, 1);
    expect(m.fit).toBe('contain');
  });
}

test('200% text size: the controls wrap instead of overflowing', async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem('portfolio-a11y', JSON.stringify({ textSize: 200 })));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en-gb');
  await page.locator('.vp').scrollIntoViewIfNeeded();
  const m = await page.evaluate(() => ({ scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth }));
  expect(m.scrollW).toBeLessThanOrEqual(m.clientW);
});

test('the video is not loaded until it is played (lazy), keeping the page light', async ({ page }) => {
  const videoRequests: string[] = [];
  page.on('request', (r) => { if (/lbg-dw_1_zmh5gs\.mp4/.test(r.url())) videoRequests.push(r.url()); });
  await page.goto('/en-gb');
  await page.locator('.vp').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  expect(videoRequests).toEqual([]);
});

test.describe('touch', () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });
  test('a tap on Play starts the video and a tap on Pause stops it, with no hover needed', async ({ page }) => {
    await page.goto('/en-gb');
    const vp = page.locator('.vp');
    await vp.scrollIntoViewIfNeeded();
    await expect(vp.locator('video')).toHaveAttribute('preload', 'none');
    const state = () => vp.locator('video').evaluate((v: HTMLVideoElement) => v.paused);
    await expect(async () => {
      await vp.getByRole('button', { name: 'Play', exact: true }).tap();
      await expect.poll(state, { timeout: 4000 }).toBe(false);
    }).toPass({ timeout: 30_000 });
    await vp.getByRole('button', { name: 'Pause' }).tap();
    await expect.poll(state).toBe(true);
  });
});

test('200% text size on a desktop viewport: the video keeps a usable width (single-column timeline)', async ({ page }) => {
  await page.addInitScript(() => window.localStorage.setItem('portfolio-a11y', JSON.stringify({ textSize: 200 })));
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/en-gb');
  await page.locator('.vp').scrollIntoViewIfNeeded();
  const w = await page.locator('.vp').evaluate((el) => el.getBoundingClientRect().width);
  expect(w).toBeGreaterThan(500);
});
