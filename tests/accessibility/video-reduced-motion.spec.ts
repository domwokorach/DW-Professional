import { expect, test } from '@playwright/test';
import { seed } from './helpers';
import { openVideo, videoState } from './video-helpers';

// Reduced motion and "Disable animations": the video never moves on its own, and the visitor can still choose to play it.

test('prefers-reduced-motion: the poster stays, nothing autoplays or loops, and Play still works', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const vp = await openVideo(page);
  expect(await videoState(vp)).toMatchObject({ paused: true, autoplay: false, loop: false });
  // Hovering the picture does not start playback (no hover-to-play).
  await vp.locator('.mp-stage').hover();
  await page.waitForTimeout(800);
  expect((await videoState(vp)).paused).toBe(true);
  await vp.getByRole('button', { name: 'Play', exact: true }).click();
  await expect.poll(async () => (await videoState(vp)).paused, { timeout: 20_000 }).toBe(false);
  await vp.getByRole('button', { name: 'Pause' }).click();
  await expect.poll(async () => (await videoState(vp)).paused).toBe(true);
});

test('Disable animations preference: no transitions or animations on the player, playback still intentional', async ({ page }) => {
  await seed(page, { motion: 'off' });
  const vp = await openVideo(page);
  await expect(page.locator('html')).toHaveAttribute('data-a11y-motion', 'off');
  const motion = await vp.locator('.mp-btn, .mp-bigplay, .mp-stage, .mp-transcript__panel').evaluateAll((els) => els.map((el) => { const s = getComputedStyle(el); return { t: s.transitionDuration, a: s.animationName }; }));
  for (const m of motion) { expect(m.a).toBe('none'); expect(m.t.split(',').every((d) => parseFloat(d) === 0)).toBe(true); }
  expect((await videoState(vp)).paused).toBe(true);
  await vp.getByRole('button', { name: 'Play video: BSL translation software at Lloyds Bank' }).click();
  await expect.poll(async () => (await videoState(vp)).paused, { timeout: 20_000 }).toBe(false);
});
