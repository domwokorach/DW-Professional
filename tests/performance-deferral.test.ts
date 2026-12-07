// Work that is not needed for the first paint waits until it is: the 3D marquee grid, the company suggestions, the clock's
// ticking and the LogoLoop's looping copies. IntersectionObserver is controllable so the tests can move things on and off screen.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, mock, test } from 'node:test';
import { createElement as e, createRef, type ComponentType } from 'react';
import { setupDom, stubFetch, useNextImageStub } from './helpers/dom';

type Entry = { target: Element; isIntersecting: boolean };
type Project = import('../src/types').Project;

describe('performance deferral', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let reduced = false;
  const observers: Array<{ cb: (entries: Entry[]) => void; targets: Element[]; disconnected: boolean; options?: IntersectionObserverInit }> = [];
  /** Reports every live observer's target as on screen (or not). */
  const report = (isIntersecting: boolean) => dom.act(() => {
    for (const o of observers) if (!o.disconnected) o.cb(o.targets.map((target) => ({ target, isIntersecting })));
  });

  let useOnScreen: typeof import('../src/hooks/use-on-screen').useOnScreen;
  let ThreeDMarquee: ComponentType<{ projects: Project[]; activeId: string; paused: boolean }>;
  let LazyCompanyField: ComponentType<Record<string, unknown>>;
  let RolexClock: ComponentType;
  let CategoryLoop: ComponentType<{ items: { name: string; icon: string; color?: string }[]; label: string; direction: 'left' | 'right' }>;

  before(async () => {
    dom = await setupDom();
    (window as unknown as Record<string, unknown>).matchMedia = (query: string) => ({
      get matches() { return /reduced-motion/.test(query) ? reduced : false; },
      media: query, onchange: null, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false,
    });
    (globalThis as Record<string, unknown>).matchMedia = (window as unknown as { matchMedia: unknown }).matchMedia;
    class FakeIO {
      private rec: (typeof observers)[number];
      constructor(cb: (entries: Entry[]) => void, options?: IntersectionObserverInit) { this.rec = { cb, targets: [], disconnected: false, options }; observers.push(this.rec); }
      observe(el: Element) { this.rec.targets.push(el); }
      unobserve() {} takeRecords() { return []; }
      disconnect() { this.rec.disconnected = true; }
    }
    (globalThis as Record<string, unknown>).IntersectionObserver = FakeIO;
    (window as unknown as Record<string, unknown>).IntersectionObserver = FakeIO;

    const m = (name: string, exports: Record<string, unknown>) => mock.module(name, { exports } as unknown as Parameters<typeof mock.module>[1]);
    useNextImageStub();
    m('../src/components/contact/CompanyField', { default: () => e('div', { 'data-testid': 'company-field' }) });

    ({ useOnScreen } = await import('../src/hooks/use-on-screen'));
    ThreeDMarquee = (await import('../src/components/projects/ThreeDMarquee')).default as typeof ThreeDMarquee;
    LazyCompanyField = (await import('../src/components/contact/LazyCompanyField')).default as unknown as ComponentType<Record<string, unknown>>;
    RolexClock = (await import('../src/components/rolex-clock/RolexClock')).default;
    CategoryLoop = (await import('../src/components/skills/CategoryLoop')).default as typeof CategoryLoop;
  });
  after(() => dom.close());
  afterEach(() => { dom.cleanup(); observers.length = 0; reduced = false; });

  const projects = [
    { id: 'a', title: 'Alpha', image: { src: '/projects/a.webp', width: 800, height: 500 } },
    { id: 'b', title: 'Beta', image: { src: '/projects/b.webp', width: 800, height: 500 } },
  ] as unknown as Project[];

  test('useOnScreen follows the observer, honours `initial` and `once`', () => {
    const seen: boolean[] = [];
    const Probe = ({ once, initial }: { once?: boolean; initial?: boolean }) => {
      const ref = createRef<HTMLDivElement>();
      const on = useOnScreen(ref, { once, initial, rootMargin: '50px' });
      seen.push(on);
      return e('div', { ref });
    };
    dom.render(e(Probe, {}));
    assert.equal(seen.at(-1), false, 'false until the observer reports');
    assert.equal(observers[0].options?.rootMargin, '50px');
    report(true);
    assert.equal(seen.at(-1), true);
    report(false);
    assert.equal(seen.at(-1), false);
    dom.cleanup(); observers.length = 0;

    dom.render(e(Probe, { initial: true }));
    assert.equal(seen.at(-1), true, 'initial applies before the observer reports');
    dom.cleanup(); observers.length = 0;

    dom.render(e(Probe, { once: true }));
    report(true);
    assert.equal(observers[0].disconnected, true, 'once stops observing after the first sighting');
    assert.equal(seen.at(-1), true);
  });

  test('the 3D marquee builds its grid only once it is near the viewport, and never duplicates it into a static gallery', () => {
    const r = dom.render(e(ThreeDMarquee, { projects, activeId: 'a', paused: false }));
    assert.equal(r.container.querySelector('.mq__anim'), null, 'no grid before it is near');
    assert.equal(r.container.querySelector('.mq__static'), null, 'no static gallery unless motion is reduced');
    assert.ok(r.container.querySelector('.mq'), 'the frame is there, so its height is reserved');
    report(true);
    assert.ok(r.container.querySelector('.mq__anim'));
    assert.ok(r.container.querySelectorAll('.mq__tile').length >= 8);
    assert.equal(r.container.querySelector('.mq__static'), null);
  });

  test('with reduced motion the marquee renders the static gallery and no animated grid', () => {
    reduced = true;
    const r = dom.render(e(ThreeDMarquee, { projects, activeId: 'a', paused: false }));
    report(true);
    assert.equal(r.container.querySelector('.mq__anim'), null);
    assert.equal(r.container.querySelectorAll('.mq__static li').length, 2);
  });

  test('the company field is a plain input until it is near the viewport, keeps typed text, then becomes the full field', async () => {
    const typed: string[] = [];
    const props = { id: 'cm-company', value: 'Acme', selection: null, onTextChange: (t: string) => typed.push(t), onSelectionChange() {}, onBlur() {}, invalid: false, maxLength: 120, variant: 'comment' };
    const r = dom.render(e(LazyCompanyField, props));
    const input = r.container.querySelector('input#cm-company') as HTMLInputElement;
    assert.ok(input, 'a working input is there from the first render');
    assert.equal(input.name, 'company');
    assert.equal(input.value, 'Acme');
    assert.equal(r.queryByTestId('company-field'), null);
    dom.fireEvent.change(input, { target: { value: 'Acme Ltd' } });
    assert.deepEqual(typed, ['Acme Ltd']);
    report(true);
    await dom.waitFor(() => assert.ok(r.queryByTestId('company-field')));
    assert.equal(r.container.querySelector('input#cm-company'), null, 'the stand-in is replaced');
  });

  test('section data is not requested until the section is enabled (near the viewport)', async () => {
    const { useEngineeringStatus } = await import('../src/components/engineering/use-engineering-status');
    const { useContributions } = await import('../src/components/github/use-contributions');
    const net = stubFetch(() => new Response('{}', { status: 500 }));
    try {
      const Probe = ({ enabled }: { enabled: boolean }) => { useEngineeringStatus('', enabled); useContributions(2019, '', enabled); return null; };
      const r = dom.render(e(Probe, { enabled: false }));
      assert.equal(net.calls.length, 0, 'no request while waiting');
      r.rerender(e(Probe, { enabled: true }));
      assert.ok(net.calls.some((c) => c.url.includes('/api/engineering/status')), 'the status is read once enabled');
      assert.ok(net.calls.some((c) => c.url.includes('/api/github/contributions')), 'the calendar is read once enabled');
    } finally { net.restore(); }
  });

  test('skill logos are empty boxes until the row nears the viewport, then draw from the lazily loaded icon set', async () => {
    reduced = true; // the static list, so the real LogoLoop is not needed
    const items = [{ name: 'React', icon: 'simple-icons:react', color: '#087EA4' }, { name: 'Nothing', icon: 'simple-icons:does-not-exist' }];
    const r = dom.render(e(CategoryLoop, { items, label: 'Frontend', direction: 'left' }));
    await dom.act(async () => {}); // the reduced-motion query is read after mount
    assert.equal(r.container.querySelectorAll('svg').length, 0, 'no SVG data before the row is near');
    assert.equal(r.container.querySelectorAll('.core-tech__icon').length, 2, 'an empty box holds each logo\'s place');
    report(true);
    await dom.waitFor(() => assert.equal(r.container.querySelectorAll('svg.core-tech__icon').length, 1));
    assert.match(r.container.querySelector('svg.core-tech__icon')!.getAttribute('class')!, /tech-colored/);
    assert.equal(r.container.querySelector('i.tech-icon--fallback')!.textContent, 'No', 'an icon missing from the set falls back to initials');
  });

  test('the clock draws once on mount, stops ticking off screen and resumes with a fresh draw when it returns', () => {
    const timers: number[] = [];
    const realSet = window.setTimeout;
    const realClear = window.clearTimeout;
    (window as unknown as Record<string, unknown>).setTimeout = ((fn: () => void, ms?: number) => { const id = realSet(fn, 60_000) as unknown as number; timers.push(id); void ms; return id; }) as typeof window.setTimeout;
    try {
      const r = dom.render(e(RolexClock));
      const imgs = [...r.container.querySelectorAll('figure img')] as HTMLImageElement[];
      const hand = imgs[3];
      assert.match(imgs[0].src, /^data:/, 'the dial and hands are not requested before the clock is near');
      assert.equal(imgs[0].srcset, '');
      assert.match(hand.style.transform, /^rotate\(/, 'drawn on mount');
      report(false);
      const before = timers.length;
      hand.style.transform = '';
      dom.act(() => { document.dispatchEvent(new window.Event('visibilitychange')); });
      assert.equal(hand.style.transform, '', 'no redraw while off screen');
      assert.equal(timers.length, before, 'no new tick is scheduled while off screen');
      report(true);
      assert.match(hand.style.transform, /^rotate\(/, 'redrawn when it comes back');
      assert.match(imgs[0].srcset, /dial-360\.webp 360w/, 'the dial is requested, in its responsive sizes, once the clock is near');
      assert.match(imgs[3].src, /second-hand\.webp$/);
      r.unmount();
    } finally {
      (window as unknown as Record<string, unknown>).setTimeout = realSet;
      for (const id of timers) realClear(id);
    }
  });
});
