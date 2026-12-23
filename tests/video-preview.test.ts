// Accessible video preview: Cloudinary delivery URLs and the data that drives it. The player's behaviour is in media-player.test.ts.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, test } from 'node:test';

describe('video preview: pure logic and data', () => {
  test('Cloudinary sources are HTTPS delivery URLs for the right cloud and public ID, never the management console', async () => {
    const { cloudinaryVideoSources, CLOUDINARY_CLOUD_NAME } = await import('../src/lib/cloudinary');
    const sources = cloudinaryVideoSources({ publicId: 'lbg-dw_1_zmh5gs', version: 1791742187 });
    assert.equal(CLOUDINARY_CLOUD_NAME, 'dkkuwmr42');
    assert.deepEqual(sources.map((s) => s.src), [
      'https://res.cloudinary.com/dkkuwmr42/video/upload/q_auto,f_auto/v1791742187/lbg-dw_1_zmh5gs.mp4',
      'https://res.cloudinary.com/dkkuwmr42/video/upload/v1791742187/lbg-dw_1_zmh5gs.mp4',
    ]);
    assert.deepEqual(cloudinaryVideoSources({ publicId: 'lbg-dw_1_zmh5gs', version: 1791742187, optimised: false }).map((s) => s.src), ['https://res.cloudinary.com/dkkuwmr42/video/upload/v1791742187/lbg-dw_1_zmh5gs.mp4']);
    for (const s of sources) { assert.equal(s.type, 'video/mp4'); assert.ok(!/console\.cloudinary|api_secret|api_key/.test(s.src)); }
  });

  test('formatClock floors, clamps and survives bad numbers', async () => {
    const { formatClock } = await import('../src/lib/video-time');
    assert.equal(formatClock(0), '0:00');
    assert.equal(formatClock(49.88), '0:49');
    assert.equal(formatClock(61.9), '1:01');
    assert.equal(formatClock(-3), '0:00');
    assert.equal(formatClock(Number.NaN), '0:00');
  });

  test('the video is attached to the Frontend Developer role that carries the accessibility bullet, and its data is coherent', async () => {
    const { videoForRole, accessibilityDemo } = await import('../src/data/project-videos');
    const { experience } = await import('../src/data');
    const { roleKey } = await import('../src/data/experience-previews');
    const keys = experience.flatMap((entry) => {
      const group = entry as { employer?: string; roles?: Array<{ title: string; organisation?: string; bullets: string[] }> };
      return (group.roles ?? []).filter((r) => r.bullets.some((b) => b.startsWith('Improved accessibility through WCAG 2.1 AA interfaces'))).map((r) => roleKey(r, group.employer));
    });
    assert.deepEqual(keys, ['Lloyds Banking Group|Frontend Developer']);
    assert.equal(videoForRole[keys[0]], accessibilityDemo);
    assert.ok(existsSync(`public${accessibilityDemo.poster.src}`), 'the poster file exists');
    assert.equal(accessibilityDemo.audible, true);
    assert.equal(accessibilityDemo.cloudinary.publicId, 'lbg-dw_1_zmh5gs');
    assert.equal(accessibilityDemo.cloudinary.version, 1791742187);
    assert.deepEqual(accessibilityDemo.captions, [], 'the English captions are burned into the picture, so no second track');
    assert.equal(accessibilityDemo.heading, 'Accessibility Demonstration');
    const times = accessibilityDemo.transcript.map((t) => t.at);
    assert.deepEqual([...times].sort((a, b) => a - b), times, 'transcript is in order');
    assert.ok(times.every((t) => t >= 0 && t < accessibilityDemo.durationSeconds));
    assert.ok(accessibilityDemo.transcript.every((t) => t.text.length > 20));
    assert.match(accessibilityDemo.summary, /English captions are part of the picture/);
  });
});
