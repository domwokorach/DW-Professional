import { expect, test, type Page } from '@playwright/test';

/** Viewport widths the animation has to behave at (the responsive matrix in the brief). */
const WIDTHS = [320, 375, 390, 430, 768, 834, 1024, 1440, 1920, 2560];

// Only finite animations settle; the endless ambient loops (logo and project marquees, glows) never finish.
const settle = (page: Page) => page.evaluate(() => Promise.all(
  document.getAnimations()
    .filter((animation) => animation.effect?.getComputedTiming().iterations !== Infinity)
    .map((animation) => animation.finished.catch(() => undefined)),
));

// Resolves once the document height has stopped changing (fonts, images and lazy previews settling), so positions measured next are final.
const layoutStable = (page: Page) => page.evaluate(async () => {
  await document.fonts.ready;
  let last = -1;
  let steady = 0;
  for (let i = 0; i < 60 && steady < 4; i += 1) {
    const height = document.documentElement.scrollHeight;
    steady = height === last ? steady + 1 : 0;
    last = height;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
});

const states = (page: Page) => page.evaluate(() => {
  const all = [...document.querySelectorAll<HTMLElement>('body [data-reveal]')];
  return all.map((el) => ({
    id: el.id || el.className || el.tagName,
    state: el.dataset.revealState,
    from: el.dataset.revealFrom,
    opacity: Number(getComputedStyle(el).opacity),
  }));
});

/** True when nothing on screen is mid-fade, i.e. everything visible has finished arriving. */
const visibleOpacity = (page: Page) => page.evaluate(() => [...document.querySelectorAll<HTMLElement>('body [data-reveal]')]
  .filter((el) => {
    const box = el.getBoundingClientRect();
    return box.height > 0 && box.top < window.innerHeight * 0.6 && box.bottom > window.innerHeight * 0.4;
  })
  .map((el) => Number(getComputedStyle(el).opacity)));

test.describe('slide in / out timeline', () => {
  test('arms before the first paint and reveals the page as it is scrolled', async ({ page }) => {
    await page.goto('/en-gb');
    await expect(page.locator('html')).toHaveAttribute('data-reveal', 'ready');

    // The hero animates on load rather than on scroll, so it is readable immediately.
    await settle(page);
    await expect(page.locator('#hero-title')).toBeVisible();
    expect(await page.locator('#hero-title').evaluate((el) => Number(getComputedStyle(el).opacity))).toBe(1);

    const marked = await states(page);
    expect(marked.length, 'the timeline found the marked sections').toBeGreaterThan(10);
    expect(marked.every((el) => el.state === 'in' || el.state === 'out')).toBe(true);

    // Everything below the fold starts out, and arrives when it is scrolled to.
    const card = page.locator('.eng-card').first();
    expect(await card.evaluate((el) => el.dataset.revealState)).toBe('out');
    await card.scrollIntoViewIfNeeded();
    await expect.poll(() => card.evaluate((el) => el.dataset.revealState)).toBe('in');
    await settle(page);
    expect(await card.evaluate((el) => Number(getComputedStyle(el).opacity))).toBe(1);
  });

  test('is direction aware: content re-enters from the side it left towards', async ({ page }) => {
    await page.goto('/en-gb');
    await layoutStable(page);
    await page.evaluate(() => window.scrollTo(0, 0));
    const heading = page.locator('#education-heading');
    // Direction follows where the element crosses the threshold, so place it explicitly (a centred element is ambiguous on a short viewport).
    const place = (fraction: number) => heading.evaluate((el, f) => window.scrollBy(0, el.getBoundingClientRect().top - window.innerHeight * f), fraction);
    // Re-place on each poll: content above may still settle (images, previews) after the first scroll.
    await expect.poll(async () => { await place(0.85); return heading.evaluate((el) => el.dataset.revealState); }).toBe('in');
    expect(await heading.evaluate((el) => el.dataset.revealFrom)).toBe('below');

    // Scroll well past it, then come back up: it has left upwards and returns from above.
    await page.evaluate(() => window.scrollBy(0, window.innerHeight * 3));
    await expect.poll(() => heading.evaluate((el) => el.dataset.revealState)).toBe('out');
    expect(await heading.evaluate((el) => el.dataset.revealFrom)).toBe('above');
    await expect.poll(async () => { await place(0.1); return heading.evaluate((el) => el.dataset.revealState); }).toBe('in');
    expect(await heading.evaluate((el) => el.dataset.revealFrom)).toBe('above');
  });

  test('survives rapid scrolling and reversal with everything on screen fully visible', async ({ page }) => {
    await page.goto('/en-gb');
    for (const step of [6, -3, 9, -5, 12, -11, 4]) {
      await page.evaluate((s) => window.scrollBy(0, window.innerHeight * s), step);
      await page.waitForTimeout(40); // interrupt mid-transition, on purpose
    }
    await settle(page);
    await page.waitForTimeout(120);
    const opacities = await visibleOpacity(page);
    expect(opacities.length).toBeGreaterThan(0);
    expect(opacities.every((value) => value >= 0.75), `mid-screen opacities: ${opacities.join(', ')}`).toBe(true);
  });

  test('a focused control is never animated away', async ({ page, isMobile }) => {
    test.skip(isMobile, 'keyboard focus is covered on desktop');
    await page.goto('/en-gb');
    const link = page.locator('.contact-link');
    await link.scrollIntoViewIfNeeded();
    await link.focus();
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect.poll(() => page.locator('.contact-info').evaluate((el) => el.dataset.revealState)).toBe('out');
    // Its own group left; the element holding the focus did not.
    expect(await link.evaluate((el) => el.dataset.revealState)).toBe('in');
  });

  test('reduced motion leaves the page exactly as it was served', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/en-gb');
    await expect(page.locator('html')).not.toHaveAttribute('data-reveal', 'armed');
    // .core-tech__label sets its own 0.75 opacity in skills.css; it is not a reveal state.
    const opacities = await page.locator('[data-reveal]:not(.core-tech__label)').evaluateAll((els) => els.map((el) => Number(getComputedStyle(el).opacity)));
    expect(opacities.every((value) => value === 1)).toBe(true);
    const transforms = await page.locator('[data-reveal]').evaluateAll((els) => els.map((el) => getComputedStyle(el).transform));
    expect(transforms.every((value) => value === 'none')).toBe(true);
    // And the hero's load entrance is off too.
    expect(await page.locator('#hero-title').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  });

  test('without JavaScript the whole page is still there', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/en-gb');
    await expect(page.locator('html')).not.toHaveAttribute('data-reveal', 'armed');
    await expect(page.getByRole('heading', { level: 2, name: 'Education & qualifications.' })).toBeVisible();
    await expect(page.locator('.exp-role').first()).toBeVisible();
    await context.close();
  });

  for (const width of WIDTHS) {
    test(`no horizontal overflow or layout shift at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/en-gb');
      await page.evaluate(() => {
        (window as unknown as { __shift: number }).__shift = 0;
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as unknown as Array<{ value: number; hadRecentInput: boolean }>) {
            if (!entry.hadRecentInput) (window as unknown as { __shift: number }).__shift += entry.value;
          }
        }).observe({ type: 'layout-shift', buffered: true });
      });
      // Walk the page while elements are mid-animation: the widest point of every slide.
      for (let i = 0; i < 14; i += 1) {
        await page.evaluate(() => window.scrollBy(0, window.innerHeight * 0.75));
        await page.waitForTimeout(90);
        const overflow = await page.evaluate(() => {
          const root = document.scrollingElement as HTMLElement;
          return root.scrollWidth - root.clientWidth;
        });
        expect(overflow, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(1);
      }
      const shift = await page.evaluate(() => (window as unknown as { __shift: number }).__shift);
      expect(shift, `cumulative layout shift at ${width}px`).toBeLessThan(0.1);
    });
  }
});
