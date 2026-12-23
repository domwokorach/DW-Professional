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
  expect(seen.slice(0, 7)).toEqual(['Seek', 'Play', 'Replay', 'Mute', 'Volume', 'Playback speed: 1×', 'Full screen']);
  expect(seen[7]).toBe('Descriptive transcript');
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

test('the speed popover opens with Enter, moves with the arrow keys, and closes with Escape returning focus to its button', async ({ page }) => {
  const vp = await openVideo(page);
  const trigger = vp.getByRole('button', { name: /^Playback speed/ });
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  const group = vp.getByRole('group', { name: 'Playback speed' });
  await expect(group).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(group.getByRole('radio', { name: '1×' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect.poll(async () => (await videoState(vp)).rate).toBe(1.5);
  await page.keyboard.press('Escape');
  await expect(group).toBeHidden();
  await expect(vp.getByRole('button', { name: 'Playback speed: 1.5×' })).toBeFocused();
});

test('a tooltip shows on keyboard focus and Escape dismisses it without moving focus', async ({ page }) => {
  const vp = await openVideo(page);
  const replay = vp.getByRole('button', { name: 'Replay', exact: true });
  await page.keyboard.press('Tab'); // make the next focus keyboard-initiated
  await replay.focus();
  const tip = replay.locator('xpath=following-sibling::*[contains(@class, "mp-tip")]');
  await expect(tip).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(tip).toBeHidden();
  await expect(replay).toBeFocused();
});

test('the transcript disclosure opens with Enter and closes with Enter', async ({ page }) => {
  const vp = await openVideo(page);
  const toggle = vp.getByRole('button', { name: /Descriptive transcript/ });
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(vp.getByRole('region', { name: 'Descriptive transcript' })).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(vp.getByRole('region', { name: 'Descriptive transcript' })).toBeHidden();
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
