import { expect, test } from '@playwright/test';
import { seed } from './helpers';
import { openVideo, videoState } from './video-helpers';

// This video was reviewed on 2026-12-13. It has an audible audio track and English captions burned into the picture
// (open captions), so there is deliberately no separate WebVTT track: a second track would show every line twice.
// These checks keep that decision honest and keep the audio controls and the text alternatives in place.

test('audio controls exist, there is no duplicate caption track, and the burned-in captions are stated in text', async ({ page }) => {
  const vp = await openVideo(page);
  expect((await videoState(vp)).tracks).toBe(0);
  await expect(vp.locator('track')).toHaveCount(0);
  await expect(vp.getByRole('button', { name: 'Mute', exact: true })).toBeVisible();
  await expect(vp.getByRole('button', { name: 'Closed captions' })).toHaveCount(0);
  await expect(vp.locator('.vp-summary')).toContainText('English captions are part of the picture');
  await expect(vp.locator('.mp-transcript__toggle')).not.toContainText('no sound');
});

test('the transcript reproduces the burned-in captions and describes the visuals', async ({ page }) => {
  const vp = await openVideo(page);
  await vp.getByRole('button', { name: /Descriptive transcript/ }).click();
  const text = await vp.locator('.mp-transcript__list').innerText();
  for (const line of ['All businesses are obliged to follow the Equality Act', 'Can you download the software onto tablets and phones?', 'Not at the moment.']) expect(text).toContain(line);
  expect(text).toContain('British Sign Language');
  expect(text).toContain('Lloyds Bank website');
});

test('"Turn sound effects off" does not silence this video: its audio is content the visitor chose to play', async ({ page }) => {
  await seed(page, { soundOff: true });
  const vp = await openVideo(page);
  await expect(vp.locator('video')).toHaveAttribute('data-meaningful-audio', '');
  expect((await videoState(vp)).muted).toBe(false);
  await vp.getByRole('button', { name: 'Mute', exact: true }).click();
  await expect.poll(async () => (await videoState(vp)).muted).toBe(true);
});

test('a direct link to the MP4 is offered as a fallback', async ({ page }) => {
  const vp = await openVideo(page);
  const link = vp.getByRole('link', { name: /Open the video directly/ });
  await expect(link).toHaveAttribute('href', 'https://res.cloudinary.com/dkkuwmr42/video/upload/v1791742187/lbg-dw_1_zmh5gs.mp4');
  await expect(link).toHaveAttribute('rel', /noopener/);
});
