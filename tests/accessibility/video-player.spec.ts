import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { seed, TAGS } from './helpers';
import { openVideo, videoState } from './video-helpers';

// Accessible video preview: structure, names, target sizes, axe in each mode, the text alternative and the error state.
// Automated results are partial evidence only; screen-reader and manual checks are recorded in ACCESSIBILITY.md.

test('every control has an accessible name and a 44 px target', async ({ page }) => {
  const vp = await openVideo(page);
  const controls = vp.getByRole('group', { name: 'Video controls' });
  for (const name of ['Play', 'Replay', 'Mute', 'Full screen']) await expect(controls.getByRole('button', { name, exact: true })).toBeVisible();
  await expect(controls.getByRole('slider', { name: 'Seek' })).toBeVisible();
  await expect(controls.getByRole('button', { name: /^Playback speed/ })).toBeVisible();
  // The volume slider opens beside the mute button on hover or focus, and is dropped from narrow players (mute remains).
  const volume = controls.getByRole('slider', { name: 'Volume' });
  if (await volume.count()) { await controls.getByRole('button', { name: 'Mute', exact: true }).hover(); await expect(volume).toBeVisible(); }
  const boxes = await controls.locator('button, input').evaluateAll((els) => els.map((el) => { const r = el.getBoundingClientRect(); return { tag: el.tagName, w: r.width, h: r.height }; }));
  for (const b of boxes) expect(b.h, `${b.tag} height`).toBeGreaterThanOrEqual(44);
  for (const b of boxes.filter((x) => x.tag !== 'INPUT')) expect(b.w, `${b.tag} width`).toBeGreaterThanOrEqual(44);
});

test('the video is described by its text summary and has a descriptive transcript', async ({ page }) => {
  const vp = await openVideo(page);
  const video = vp.locator('video');
  await expect(video).toHaveAttribute('aria-label', 'BSL translation software at Lloyds Bank');
  const describedBy = await video.getAttribute('aria-describedby');
  await expect(page.locator(`[id="${describedBy}"]`)).toContainText('50-second film about accessibility at Lloyds Bank');
  const toggle = vp.getByRole('button', { name: /Descriptive transcript/ });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  const transcript = vp.getByRole('region', { name: 'Descriptive transcript' });
  await expect(transcript.getByRole('listitem')).toHaveCount(14);
  await expect(transcript).toContainText('Signly');
});

test('nothing autoplays or loops, and the poster stays until Play is pressed', async ({ page }) => {
  const vp = await openVideo(page);
  expect(await videoState(vp)).toMatchObject({ paused: true, autoplay: false, loop: false, preload: 'none' });
  await expect(vp.locator('video')).toHaveAttribute('poster', '/media/lbg-dw-poster.jpg');
  await expect(vp.locator('video')).toHaveAttribute('playsinline', '');
});

for (const mode of ['default', 'high-contrast', 'dark'] as const) {
  test(`axe: video preview (${mode})`, async ({ page }) => {
    if (mode === 'high-contrast') await seed(page, { highContrast: true });
    if (mode === 'dark') await page.addInitScript(() => window.localStorage.setItem('portfolio-theme', 'dark'));
    const vp = await openVideo(page);
    await vp.getByRole('button', { name: /Descriptive transcript/ }).click();
    await vp.getByRole('button', { name: /^Playback speed/ }).click();
    const { violations } = await new AxeBuilder({ page }).include('.vp').withTags(TAGS).analyze();
    expect(violations.map((v) => `${v.id} (${v.impact}): ${v.nodes[0]?.target.join(' ')}`)).toEqual([]);
  });
}

test('high contrast: black background, yellow text and borders on the player controls', async ({ page }) => {
  await seed(page, { highContrast: true });
  const vp = await openVideo(page);
  const play = vp.getByRole('button', { name: 'Play', exact: true });
  const css = await play.evaluate((el) => { const s = getComputedStyle(el); return { bg: s.backgroundColor, fg: s.color, border: s.borderTopColor }; });
  expect(css).toEqual({ bg: 'rgb(0, 0, 0)', fg: 'rgb(255, 255, 0)', border: 'rgb(255, 255, 0)' });
  await play.hover();
  const active = await play.evaluate((el) => { const s = getComputedStyle(el); return { bg: s.backgroundColor, fg: s.color }; });
  expect(active).toEqual({ bg: 'rgb(255, 255, 0)', fg: 'rgb(0, 0, 0)' });
  // The footage is never recoloured.
  expect(await vp.locator('video').evaluate((v) => getComputedStyle(v).filter)).toBe('none');
});

test('a network failure shows an accessible error with a way to retry, and the transcript stays available', async ({ page }) => {
  await page.route('**/res.cloudinary.com/**/lbg-dw_1_zmh5gs.mp4', (route) => route.abort());
  const vp = await openVideo(page);
  await vp.getByRole('button', { name: 'Play', exact: true }).click();
  const alert = vp.getByRole('alert');
  await expect(alert).toContainText('could not be loaded');
  await expect(alert.getByRole('button', { name: 'Try again' })).toBeVisible();
  await expect(vp.getByRole('button', { name: /Descriptive transcript/ })).toBeVisible();
});

test('the real Cloudinary video loads and plays on request, with no console errors', async ({ page }) => {
  const errors: string[] = [];
  const failed: string[] = [];
  // Generic "Failed to load resource" lines are judged by URL below: the page already 404s /hero-rig/manifest.json (hero avatar is off), which is unrelated.
  page.on('console', (m) => { if (m.type() === 'error' && !m.text().startsWith('Failed to load resource')) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => { if (r.status() >= 400) failed.push(r.url()); });
  const vp = await openVideo(page);
  await vp.getByRole('button', { name: 'Play', exact: true }).click();
  await expect(vp.getByRole('button', { name: 'Pause' })).toBeVisible({ timeout: 20_000 });
  await expect.poll(async () => (await videoState(vp)).time, { timeout: 20_000 }).toBeGreaterThan(0.5);
  const duration = await vp.locator('video').evaluate((v: HTMLVideoElement) => v.duration);
  expect(duration).toBeGreaterThan(49.5);
  expect(duration).toBeLessThan(50.5);
  expect(errors).toEqual([]);
  expect(failed.filter((u) => /cloudinary|lbg-dw|\/media\//.test(u))).toEqual([]);
});
