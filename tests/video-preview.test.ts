// Accessible video preview: Cloudinary delivery URLs, the data that drives it, and the player's behaviour in jsdom.
// jsdom has no media engine, so play/pause/load are stubs that record calls and the tests fire the media events themselves.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { after, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { setupDom } from './helpers/dom';

describe('video preview: pure logic and data', () => {
  test('Cloudinary sources are HTTPS delivery URLs for the right cloud and public ID, never the management console', async () => {
    const { cloudinaryVideoSources, CLOUDINARY_CLOUD_NAME } = await import('../src/lib/cloudinary');
    const sources = cloudinaryVideoSources({ publicId: 'london-walking_jer4pf', version: 1791742538 });
    assert.equal(CLOUDINARY_CLOUD_NAME, 'dkkuwmr42');
    assert.deepEqual(sources.map((s) => s.src), [
      'https://res.cloudinary.com/dkkuwmr42/video/upload/q_auto,f_auto/v1791742538/london-walking_jer4pf.mp4',
      'https://res.cloudinary.com/dkkuwmr42/video/upload/v1791742538/london-walking_jer4pf.mp4',
    ]);
    for (const s of sources) { assert.equal(s.type, 'video/mp4'); assert.ok(!/console\.cloudinary|api_secret|api_key/.test(s.src)); }
  });

  test('formatClock floors, clamps and survives bad numbers', async () => {
    const { formatClock } = await import('../src/lib/video-time');
    assert.equal(formatClock(0), '0:00');
    assert.equal(formatClock(52.24), '0:52');
    assert.equal(formatClock(61.9), '1:01');
    assert.equal(formatClock(-3), '0:00');
    assert.equal(formatClock(Number.NaN), '0:00');
  });

  test('the video is attached to the Frontend Developer role that carries the accessibility bullet, and its data is coherent', async () => {
    const { videoForRole, londonWalking } = await import('../src/data/project-videos');
    const { experience } = await import('../src/data');
    const { roleKey } = await import('../src/data/experience-previews');
    const keys = experience.flatMap((entry) => {
      const group = entry as { employer?: string; roles?: Array<{ title: string; organisation?: string; bullets: string[] }> };
      return (group.roles ?? []).filter((r) => r.bullets.some((b) => b.startsWith('Improved accessibility through WCAG 2.1 AA interfaces'))).map((r) => roleKey(r, group.employer));
    });
    assert.deepEqual(keys, ['Lloyds Banking Group|Frontend Developer']);
    assert.equal(videoForRole[keys[0]], londonWalking);
    assert.ok(existsSync(`public${londonWalking.poster.src}`), 'the poster file exists');
    assert.equal(londonWalking.audible, false);
    assert.deepEqual(londonWalking.captions, [], 'a silent video has no captions to supply');
    const times = londonWalking.transcript.map((t) => t.at);
    assert.deepEqual([...times].sort((a, b) => a - b), times, 'transcript is in order');
    assert.ok(times.every((t) => t >= 0 && t < londonWalking.durationSeconds));
    assert.ok(londonWalking.transcript.every((t) => t.text.length > 20));
    assert.match(londonWalking.summary, /no speech, music or sound/);
  });
});

describe('video preview: component behaviour', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let ProjectVideoPreview: typeof import('../src/components/media/ProjectVideoPreview').default;
  let AccessibleVideoPlayer: typeof import('../src/components/media/AccessibleVideoPlayer').default;
  let data: typeof import('../src/data/project-videos');
  const calls: string[] = [];

  before(async () => {
    dom = await setupDom();
    const media = window.HTMLMediaElement.prototype as unknown as Record<string, unknown>;
    media.play = function (this: HTMLMediaElement) { calls.push('play'); return Promise.resolve(); };
    media.pause = function () { calls.push('pause'); };
    media.load = function () { calls.push('load'); };
    ProjectVideoPreview = (await import('../src/components/media/ProjectVideoPreview')).default;
    AccessibleVideoPlayer = (await import('../src/components/media/AccessibleVideoPlayer')).default;
    data = await import('../src/data/project-videos');
  });
  after(() => dom.close());

  const fire = (el: Element, type: string) => dom.act(() => { el.dispatchEvent(new window.Event(type, { bubbles: false })); });
  const btn = (c: HTMLElement, name: string) => [...c.querySelectorAll('button')].find((b) => (b.getAttribute('aria-label') ?? b.textContent ?? '').trim() === name || (b.textContent ?? '').trim() === name)!;

  test('renders a silent, non-autoplaying video described by its summary, with no audio or caption controls', () => {
    const r = dom.render(e(ProjectVideoPreview, { video: data.londonWalking }));
    const video = r.container.querySelector('video')!;
    assert.equal(video.getAttribute('preload'), 'none');
    assert.ok(!video.hasAttribute('autoplay') && !video.hasAttribute('loop'));
    assert.ok(video.hasAttribute('playsinline'));
    assert.equal(video.getAttribute('poster'), '/media/london-walking-poster.jpg');
    assert.equal(video.getAttribute('aria-label'), 'A walk to work in London');
    const summary = r.container.querySelector(`[id="${video.getAttribute('aria-describedby')}"]`)!;
    assert.match(summary.textContent ?? '', /52-second silent film/);
    assert.equal(video.querySelectorAll('track').length, 0);
    assert.equal(video.querySelectorAll('source').length, 2);
    assert.ok(!btn(r.container, 'Mute') && !r.container.querySelector('input[type="range"][id$="-vol"]'));
    assert.equal(r.container.querySelectorAll('.vp-transcript__list li').length, data.londonWalking.transcript.length);
    // Every control is a native element with a name.
    for (const b of r.container.querySelectorAll('button')) assert.ok((b.getAttribute('aria-label') ?? b.textContent ?? '').trim().length > 0);
    r.unmount();
  });

  test('Play, Pause, Replay, seek and speed drive the video element', () => {
    calls.length = 0;
    const r = dom.render(e(ProjectVideoPreview, { video: data.londonWalking }));
    const video = r.container.querySelector('video')!;
    dom.act(() => { btn(r.container, 'Play').click(); });
    assert.deepEqual(calls, ['play']);
    fire(video, 'play');
    assert.ok(btn(r.container, 'Pause'), 'the label flips to Pause while playing');
    assert.ok(!r.container.querySelector('.vp-bigplay'), 'the poster button leaves once playing');
    Object.defineProperty(video, 'paused', { configurable: true, value: false }); // jsdom has no media engine to track this
    dom.act(() => { btn(r.container, 'Pause').click(); });
    assert.equal(calls.at(-1), 'pause');

    const seek = r.container.querySelector('input[type="range"]') as HTMLInputElement;
    assert.equal(seek.getAttribute('max'), '52');
    dom.fireEvent.change(seek, { target: { value: '12' } });
    assert.equal(video.currentTime, 12);
    assert.equal(seek.getAttribute('aria-valuetext'), '0:12 of 0:52');

    const speed = r.container.querySelector('select') as HTMLSelectElement;
    dom.fireEvent.change(speed, { target: { value: '1.5' } });
    assert.equal(video.playbackRate, 1.5);

    calls.length = 0;
    dom.act(() => { btn(r.container, 'Replay').click(); });
    assert.equal(video.currentTime, 0);
    assert.deepEqual(calls, ['play']);
    r.unmount();
  });

  test('when the video ends the poster button offers Play again', () => {
    const r = dom.render(e(ProjectVideoPreview, { video: data.londonWalking }));
    fire(r.container.querySelector('video')!, 'play');
    fire(r.container.querySelector('video')!, 'ended');
    assert.match(r.container.querySelector('.vp-bigplay')!.textContent ?? '', /Play again/);
    r.unmount();
  });

  test('a load failure shows an alert with Try again, which reloads the video', () => {
    calls.length = 0;
    const r = dom.render(e(ProjectVideoPreview, { video: data.londonWalking }));
    const sources = r.container.querySelectorAll('source');
    fire(sources[0], 'error'); // the first source failing is not final: the fallback is still to be tried
    assert.ok(!r.container.querySelector('[role="alert"]'));
    fire(sources[1], 'error');
    const alert = r.container.querySelector('[role="alert"]')!;
    assert.match(alert.textContent ?? '', /could not be loaded/);
    dom.act(() => { btn(r.container, 'Try again').click(); });
    assert.deepEqual(calls, ['load']);
    assert.ok(!r.container.querySelector('[role="alert"]'));
    r.unmount();
  });

  test('a video with sound and captions gets mute, volume and a caption track', () => {
    const r = dom.render(e(AccessibleVideoPlayer, {
      title: 'Demo', sources: [{ src: 'https://example.test/a.mp4', type: 'video/mp4' }], poster: '/p.jpg', width: 16, height: 9, durationSeconds: 10, describedBy: 'd', audible: true,
      captions: [{ src: '/c.vtt', srclang: 'en', label: 'English' }],
    }));
    const track = r.container.querySelector('track')!;
    assert.equal(track.getAttribute('kind'), 'captions');
    assert.equal(track.getAttribute('srclang'), 'en');
    const video = r.container.querySelector('video')!;
    dom.act(() => { btn(r.container, 'Mute').click(); });
    assert.equal(btn(r.container, 'Mute').getAttribute('aria-pressed'), 'true');
    assert.equal(video.muted, true);
    const volume = r.container.querySelector('input[id$="-vol"]') as HTMLInputElement;
    dom.fireEvent.change(volume, { target: { value: '50' } });
    assert.equal(video.volume, 0.5);
    r.unmount();
  });

  test('full screen requests the frame, flips its label, and returns focus to the button on exit', () => {
    const r = dom.render(e(ProjectVideoPreview, { video: data.londonWalking }));
    const frame = r.container.querySelector('.vp-player') as HTMLElement;
    let requested = 0;
    (frame as unknown as Record<string, unknown>).requestFullscreen = () => { requested++; return Promise.resolve(); };
    dom.act(() => { btn(r.container, 'Full screen').click(); });
    assert.equal(requested, 1);
    Object.defineProperty(document, 'fullscreenElement', { configurable: true, value: frame });
    fire(document as unknown as Element, 'fullscreenchange');
    assert.ok(btn(r.container, 'Exit full screen'));
    assert.ok(frame.classList.contains('is-fullscreen'));
    Object.defineProperty(document, 'fullscreenElement', { configurable: true, value: null });
    fire(document as unknown as Element, 'fullscreenchange');
    const back = btn(r.container, 'Full screen');
    assert.equal(document.activeElement, back, 'focus returns to the button that opened full screen');
    r.unmount();
  });
});
