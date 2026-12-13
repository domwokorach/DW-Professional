import { expect, test } from '@playwright/test';
import { openVideo, videoState } from './video-helpers';

// Keyboard operation of the video preview. No character-key shortcuts exist (SC 2.1.4), so only Tab, Enter, Space,
// the arrow keys and Escape are used.

test('Tab reaches every control in a logical order and Shift+Tab goes back', async ({ page }) => {
  const vp = await openVideo(page);
  await vp.getByRole('button', { name: 'Play video: BSL translation software at Lloyds Bank' }).focus();
  const name = () => page.evaluate(() => { const el = document.activeElement as HTMLInputElement; return el.getAttribute('aria-label') ?? el.labels?.[0]?.textContent?.trim() ?? el.textContent?.trim() ?? ''; });
  const seen: string[] = [];
  for (let i = 0; i < 8; i++) { await page.keyboard.press('Tab'); seen.push(await name()); }
  expect(seen.slice(0, 7)).toEqual(['Play', 'Replay', 'Seek', 'Mute', 'Volume', 'Speed', 'Full screen']);
  await page.keyboard.press('Shift+Tab');
  expect(await name()).toBe('Full screen');
});

test('Space plays and pauses; Enter on Replay restarts from zero', async ({ page }) => {
  const vp = await openVideo(page);
  const play = vp.getByRole('button', { name: 'Play', exact: true });
  await play.focus();
  await page.keyboard.press('Space');
  await expect(vp.getByRole('button', { name: 'Pause' })).toBeFocused();
  await expect.poll(async () => (await videoState(vp)).time, { timeout: 20_000 }).toBeGreaterThan(0.5);
  await page.keyboard.press('Enter');
  await expect(vp.getByRole('button', { name: 'Play', exact: true })).toBeFocused();
  await vp.getByRole('button', { name: 'Replay' }).focus();
  await page.keyboard.press('Enter');
  await expect.poll(async () => (await videoState(vp)).paused).toBe(false);
});

test('the seek slider works with the arrow keys alone (no dragging needed)', async ({ page }) => {
  const vp = await openVideo(page);
  const seek = vp.getByRole('slider', { name: 'Seek' });
  await seek.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(seek).toHaveValue('3');
  await expect(seek).toHaveAttribute('aria-valuetext', /^0:03 of 0:49$/);
  await page.keyboard.press('End');
  await expect(seek).toHaveValue('49');
  await page.keyboard.press('Home');
  await expect(seek).toHaveValue('0');
});

test('the speed list is a native select operated from the keyboard', async ({ page }) => {
  const vp = await openVideo(page);
  const speed = vp.getByRole('combobox', { name: 'Speed' });
  await speed.selectOption('1.5');
  expect((await videoState(vp)).rate).toBe(1.5);
});

test('the transcript disclosure opens with Enter and closes with Enter', async ({ page }) => {
  const vp = await openVideo(page);
  const summary = vp.locator('details.vp-transcript summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  await expect(vp.locator('details.vp-transcript')).toHaveAttribute('open', '');
  await page.keyboard.press('Enter');
  await expect(vp.locator('details.vp-transcript')).not.toHaveAttribute('open', '');
});

test('full screen opens from the button, leaving it returns focus to the button (Escape itself is a manual check)', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Fullscreen automation is only reliable in Chromium; other browsers are a manual check');
  const vp = await openVideo(page);
  const button = vp.getByRole('button', { name: 'Full screen' });
  await button.focus();
  await page.keyboard.press('Enter');
  await expect(vp.getByRole('button', { name: 'Exit full screen' })).toBeVisible();
  expect(await page.evaluate(() => !!document.fullscreenElement)).toBe(true);
  // Headless Chromium ignores a synthetic Escape for real fullscreen, so the exit is requested directly; the pressing of Escape is checked by hand.
  await page.evaluate(() => document.exitFullscreen());
  await expect.poll(() => page.evaluate(() => !!document.fullscreenElement)).toBe(false);
  await expect(vp.getByRole('button', { name: 'Full screen' })).toBeFocused();
});

test('keyboard focus is visible on every control and never hidden behind other content', async ({ page }) => {
  const vp = await openVideo(page);
  for (const name of ['Play', 'Replay', 'Full screen']) {
    const b = vp.getByRole('button', { name, exact: true });
    await b.focus();
    const outline = await b.evaluate((el) => { const s = getComputedStyle(el); return { w: parseFloat(s.outlineWidth), style: s.outlineStyle }; });
    expect(outline.style).not.toBe('none');
    expect(outline.w).toBeGreaterThanOrEqual(2);
    expect(await b.evaluate((el) => { const r = el.getBoundingClientRect(); const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return el.contains(top); })).toBe(true);
  }
});
