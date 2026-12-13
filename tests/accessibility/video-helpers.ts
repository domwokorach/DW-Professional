import { expect, type Locator, type Page } from '@playwright/test';

/** Opens the home page and scrolls to the experience video preview (the Frontend Developer role). */
export async function openVideo(page: Page): Promise<Locator> {
  await page.addStyleTag({ content: 'nextjs-portal{display:none!important}' }).catch(() => undefined);
  await page.goto('/en-gb');
  const vp = page.locator('.vp');
  await vp.scrollIntoViewIfNeeded();
  await expect(vp.getByRole('group', { name: /Video player/ })).toBeVisible();
  // Controls respond once React has hydrated; a press before that does nothing.
  await expect(async () => {
    await expect(vp.locator('video')).toHaveAttribute('preload', 'none');
  }).toPass();
  return vp;
}

export const videoState = (vp: Locator) =>
  vp.locator('video').evaluate((v: HTMLVideoElement) => ({ paused: v.paused, loop: v.loop, autoplay: v.autoplay, muted: v.muted, time: v.currentTime, rate: v.playbackRate, preload: v.preload, tracks: v.textTracks.length }));
