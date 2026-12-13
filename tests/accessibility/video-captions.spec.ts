import { expect, test } from '@playwright/test';
import { openVideo, videoState } from './video-helpers';

// This video was reviewed on 2026-12-13: its audio track is digital silence (−91 dB for the full 52 s), so it is a silent
// film. Captions would have nothing to caption; the text alternative is the descriptive transcript. These checks keep that
// decision honest: if sound is ever added, they fail until captions are supplied.

test('the video has no audio controls, no caption track and no fake captions button', async ({ page }) => {
  const vp = await openVideo(page);
  expect((await videoState(vp)).tracks).toBe(0);
  await expect(vp.locator('track')).toHaveCount(0);
  await expect(vp.getByRole('button', { name: /mute|captions|subtitles/i })).toHaveCount(0);
  await expect(vp.getByRole('slider', { name: 'Volume' })).toHaveCount(0);
});

test('the silence is stated in text, next to the video', async ({ page }) => {
  const vp = await openVideo(page);
  await expect(vp.locator('.vp-summary')).toContainText('There is no speech, music or sound');
  await expect(vp.locator('summary')).toContainText('the video has no sound');
});
