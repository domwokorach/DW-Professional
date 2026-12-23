// Media player: behaviour of the reusable player (controls, tooltips, speed popover, transcript, captions, full screen) in jsdom.
// jsdom has no media engine, so play/pause/load are stubs that record calls and the tests fire the media events themselves.
// Reduced motion is switched on so Motion animates nothing and the assertions do not race an animation.
import assert from 'node:assert/strict';
import { after, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { setupDom } from './helpers/dom';

describe('media player: component behaviour', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let ProjectVideoPreview: typeof import('../src/components/media/ProjectVideoPreview').default;
  let MediaPlayer: typeof import('../src/components/media/MediaPlayer').default;
  let data: typeof import('../src/data/project-videos');
  const calls: string[] = [];

  before(async () => {
    dom = await setupDom();
    (window as unknown as Record<string, unknown>).matchMedia = (query: string) => ({
      matches: /reduced-motion/.test(query), media: query, onchange: null,
      addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false,
    });
    const media = window.HTMLMediaElement.prototype as unknown as Record<string, unknown>;
    media.play = function (this: HTMLMediaElement) { calls.push('play'); return Promise.resolve(); };
    media.pause = function () { calls.push('pause'); };
    media.load = function () { calls.push('load'); };
    ProjectVideoPreview = (await import('../src/components/media/ProjectVideoPreview')).default;
    MediaPlayer = (await import('../src/components/media/MediaPlayer')).default;
    data = await import('../src/data/project-videos');
  });
  after(() => dom.close());

  const fire = (el: Element, type: string) => dom.act(() => { el.dispatchEvent(new window.Event(type, { bubbles: false })); });
  const settle = () => dom.act(async () => { await new Promise((resolve) => setTimeout(resolve, 80)); });
  const name = (b: Element) => (b.getAttribute('aria-label') ?? b.textContent ?? '').trim();
  const btn = (c: HTMLElement, label: string) => [...c.querySelectorAll('button')].find((b) => name(b) === label || (b.textContent ?? '').trim() === label)!;
  const range = (c: HTMLElement, label: string) => [...c.querySelectorAll('input[type="range"]')].find((i) => c.querySelector(`label[for="${i.id}"]`)?.textContent === label) as HTMLInputElement;
  const player = (extra: Partial<React.ComponentProps<typeof MediaPlayer>> = {}) => e(MediaPlayer, {
    title: 'Demo', sources: [{ src: 'https://example.test/a.mp4', type: 'video/mp4' }], poster: '/p.jpg', width: 16, height: 9, durationSeconds: 10, describedBy: 'd', audible: true,
    transcript: [{ at: 0, text: 'A first description long enough.' }, { at: 4, text: 'A second description long enough.' }], ...extra,
  });

  test('renders a non-autoplaying video described by its summary, with a heading, mute and volume, a direct link and no duplicate caption track', () => {
    const r = dom.render(e(ProjectVideoPreview, { video: data.accessibilityDemo }));
    const video = r.container.querySelector('video')!;
    assert.equal(video.getAttribute('preload'), 'none');
    assert.ok(!video.hasAttribute('autoplay') && !video.hasAttribute('loop'));
    assert.ok(video.hasAttribute('playsinline'));
    assert.equal(video.hasAttribute('poster'), false, 'the poster is not fetched until the player nears the viewport');
    assert.equal(video.getAttribute('aria-label'), 'BSL translation software at Lloyds Bank');
    const summary = r.container.querySelector(`[id="${video.getAttribute('aria-describedby')}"]`)!;
    assert.match(summary.textContent ?? '', /50-second film about accessibility at Lloyds Bank/);
    assert.equal(video.querySelectorAll('track').length, 0);
    assert.equal(video.querySelectorAll('source').length, 1, 'only the exact original URL: the optimised form is refused for this asset');
    assert.ok(btn(r.container, 'Mute') && range(r.container, 'Volume'));
    assert.equal(r.container.querySelector('[aria-label="Closed captions"]'), null, 'no captions button without a WebVTT track');
    assert.equal(video.getAttribute('data-meaningful-audio'), '', 'the sound-off preference leaves this video alone');
    assert.equal(r.container.querySelector('h5')?.textContent, 'Accessibility Demonstration');
    assert.match(r.container.querySelector('.vp-intro')?.textContent ?? '', /reusable design-system components/);
    const direct = r.container.querySelector('.mp-direct')!;
    assert.equal(direct.getAttribute('href'), 'https://res.cloudinary.com/dkkuwmr42/video/upload/v1791742187/lbg-dw_1_zmh5gs.mp4');
    assert.equal(direct.getAttribute('rel'), 'noopener noreferrer');
    assert.equal(r.container.querySelector('.vp')!.getAttribute('aria-labelledby'), r.container.querySelector('h5')!.id);
    assert.equal(r.container.querySelectorAll('.mp-transcript__list li').length, data.accessibilityDemo.transcript.length);
    // Every control is a native element with an accessible name; the tooltip repeats it and is hidden from assistive technology.
    for (const b of r.container.querySelectorAll('button')) assert.ok(name(b).length > 0);
    for (const tip of r.container.querySelectorAll('.mp-tip')) assert.equal(tip.getAttribute('aria-hidden'), 'true');
    r.unmount();
  });

  test('the poster is set once the player is near the viewport', async () => {
    const g = globalThis as unknown as Record<string, unknown>;
    const previous = g.IntersectionObserver;
    g.IntersectionObserver = class {
      constructor(private cb: (entries: unknown[]) => void) {}
      observe(target: Element) { queueMicrotask(() => this.cb([{ target, isIntersecting: true }])); }
      unobserve() {} disconnect() {} takeRecords() { return []; }
    };
    try {
      const r = dom.render(e(ProjectVideoPreview, { video: data.accessibilityDemo }));
      await dom.act(async () => { await Promise.resolve(); });
      assert.equal(r.container.querySelector('video')!.getAttribute('poster'), '/media/lbg-dw-poster.jpg');
    } finally { g.IntersectionObserver = previous; }
  });

  test('Play, Pause, Replay and seek drive the video element, and clicking the picture toggles playback', async () => {
    calls.length = 0;
    const r = dom.render(player());
    const video = r.container.querySelector('video')!;
    dom.act(() => { btn(r.container, 'Play').click(); });
    assert.deepEqual(calls, ['play']);
    fire(video, 'play');
    await settle();
    assert.ok(btn(r.container, 'Pause'), 'the label flips to Pause while playing');
    assert.ok(!r.container.querySelector('.mp-bigplay'), 'the poster button leaves once playing');
    Object.defineProperty(video, 'paused', { configurable: true, value: false }); // jsdom has no media engine to track this
    dom.act(() => { btn(r.container, 'Pause').click(); });
    assert.equal(calls.at(-1), 'pause');
    dom.act(() => { video.click(); });
    assert.equal(calls.at(-1), 'pause', 'a click on the picture toggles playback like the button');

    const seek = range(r.container, 'Seek');
    assert.equal(seek.getAttribute('max'), '10');
    dom.fireEvent.change(seek, { target: { value: '7' } });
    assert.equal(video.currentTime, 7);
    assert.equal(seek.getAttribute('aria-valuetext'), '0:07 of 0:10');
    assert.equal(r.container.querySelector('.mp-time')!.textContent, '0:07 / 0:10');

    calls.length = 0;
    dom.act(() => { btn(r.container, 'Replay').click(); });
    assert.equal(video.currentTime, 0);
    assert.deepEqual(calls, ['play']);
    r.unmount();
  });

  test('when the video ends the poster button offers Play again', async () => {
    const r = dom.render(player());
    const video = r.container.querySelector('video')!;
    fire(video, 'play');
    fire(video, 'ended');
    await settle();
    assert.match(r.container.querySelector('.mp-bigplay')!.textContent ?? '', /Play again/);
    r.unmount();
  });

  test('a load failure shows an alert with Try again, which reloads the video', () => {
    calls.length = 0;
    const r = dom.render(e(ProjectVideoPreview, { video: { ...data.accessibilityDemo, cloudinary: { ...data.accessibilityDemo.cloudinary, optimised: true } } }));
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

  test('mute and the volume slider drive the element and the icon button reports its state', () => {
    const r = dom.render(player());
    const video = r.container.querySelector('video')!;
    dom.act(() => { btn(r.container, 'Mute').click(); });
    assert.equal(btn(r.container, 'Mute').getAttribute('aria-pressed'), 'true');
    assert.equal(video.muted, true);
    dom.fireEvent.change(range(r.container, 'Volume'), { target: { value: '50' } });
    assert.equal(video.volume, 0.5);
    assert.equal(video.muted, false);
    assert.equal(range(r.container, 'Volume').getAttribute('aria-valuetext'), '50%');
    r.unmount();
  });

  test('a silent video has neither mute nor volume', () => {
    const r = dom.render(player({ audible: false }));
    assert.equal(btn(r.container, 'Mute'), undefined);
    assert.equal(range(r.container, 'Volume'), undefined);
    assert.match(r.container.querySelector('.mp-transcript__toggle')!.textContent ?? '', /the video has no sound/);
    r.unmount();
  });

  test('the speed popover is a radio group that sets the rate and closes on Escape with focus back on its button', async () => {
    const r = dom.render(player());
    const video = r.container.querySelector('video')!;
    const trigger = btn(r.container, 'Playback speed: 1×');
    assert.equal(trigger.getAttribute('aria-expanded'), 'false');
    assert.equal(r.container.querySelector('.mp-popover'), null);
    dom.act(() => { trigger.click(); });
    const panel = r.container.querySelector('.mp-popover')!;
    assert.equal(panel.getAttribute('aria-label'), 'Playback speed');
    assert.equal(panel.querySelectorAll('input[type="radio"]').length, 6);
    assert.equal(trigger.getAttribute('aria-expanded'), 'true');
    const fast = [...panel.querySelectorAll('input')].find((i) => i.value === '1.5') as HTMLInputElement;
    dom.act(() => { fast.click(); });
    assert.equal(video.playbackRate, 1.5);
    assert.ok(btn(r.container, 'Playback speed: 1.5×'));
    trigger.focus();
    dom.act(() => { trigger.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); });
    await settle();
    assert.equal(r.container.querySelector('.mp-popover'), null);
    assert.equal(document.activeElement, btn(r.container, 'Playback speed: 1.5×'));
    r.unmount();
  });

  test('the speed popover also closes on a press outside it', async () => {
    const r = dom.render(player());
    dom.act(() => { btn(r.container, 'Playback speed: 1×').click(); });
    assert.ok(r.container.querySelector('.mp-popover'));
    dom.act(() => { document.body.dispatchEvent(new window.Event('pointerdown', { bubbles: true })); });
    await settle();
    assert.equal(r.container.querySelector('.mp-popover'), null);
    r.unmount();
  });

  test('a tooltip is dismissed with Escape and comes back after the pointer leaves', () => {
    const r = dom.render(player());
    const play = btn(r.container, 'Play');
    assert.ok(!play.hasAttribute('data-tip-dismissed'));
    dom.act(() => { play.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); });
    assert.ok(play.hasAttribute('data-tip-dismissed'));
    dom.fireEvent.pointerLeave(play);
    assert.ok(!play.hasAttribute('data-tip-dismissed'));
    r.unmount();
  });

  test('the transcript is a disclosure: collapsed it is inert, expanded it can be read and focused', () => {
    const r = dom.render(player());
    const toggle = r.container.querySelector('.mp-transcript__toggle')!;
    const region = r.container.querySelector('.mp-transcript__clip')!;
    assert.equal(toggle.getAttribute('aria-expanded'), 'false');
    assert.equal(toggle.getAttribute('aria-controls'), region.id);
    assert.ok(region.hasAttribute('inert'));
    dom.act(() => { (toggle as HTMLElement).click(); });
    assert.equal(toggle.getAttribute('aria-expanded'), 'true');
    assert.ok(!region.hasAttribute('inert'));
    assert.equal(region.querySelectorAll('li').length, 2);
    assert.equal(region.querySelector('li')!.textContent?.startsWith('0:00'), true);
    dom.act(() => { (toggle as HTMLElement).click(); });
    assert.ok(region.hasAttribute('inert'));
    r.unmount();
  });

  test('a video with WebVTT tracks gets a captions button that shows and hides them', () => {
    const r = dom.render(player({ captions: [{ src: '/c.vtt', srclang: 'en', label: 'English' }] }));
    const track = r.container.querySelector('track')!;
    assert.equal(track.getAttribute('kind'), 'captions');
    assert.equal(track.getAttribute('srclang'), 'en');
    const video = r.container.querySelector('video')!;
    const modes: string[] = [];
    Object.defineProperty(video, 'textTracks', { configurable: true, value: [{ kind: 'captions', set mode(m: string) { modes.push(m); } }] });
    const cc = btn(r.container, 'Closed captions');
    assert.equal(cc.getAttribute('aria-pressed'), 'false');
    dom.act(() => { cc.click(); });
    assert.equal(cc.getAttribute('aria-pressed'), 'true');
    dom.act(() => { cc.click(); });
    assert.deepEqual(modes, ['showing', 'hidden']);
    r.unmount();
  });

  test('full screen requests the surface, flips its label, and returns focus to the button on exit', () => {
    const r = dom.render(player());
    const surface = r.container.querySelector('.mp-surface') as HTMLElement;
    let requested = 0;
    (surface as unknown as Record<string, unknown>).requestFullscreen = () => { requested++; return Promise.resolve(); };
    dom.act(() => { btn(r.container, 'Full screen').click(); });
    assert.equal(requested, 1);
    Object.defineProperty(document, 'fullscreenElement', { configurable: true, value: surface });
    fire(document as unknown as Element, 'fullscreenchange');
    assert.ok(btn(r.container, 'Exit full screen'));
    assert.ok(surface.classList.contains('is-fullscreen'));
    assert.ok(surface.querySelector('.mp-controls'), 'the controls are inside the full-screen surface');
    assert.ok(!surface.querySelector('.mp-transcript'), 'the transcript is not');
    Object.defineProperty(document, 'fullscreenElement', { configurable: true, value: null });
    fire(document as unknown as Element, 'fullscreenchange');
    assert.equal(document.activeElement, btn(r.container, 'Full screen'), 'focus returns to the button that opened full screen');
    r.unmount();
  });
});
