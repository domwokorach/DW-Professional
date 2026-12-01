import assert from 'node:assert/strict';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { animationTokens as T } from '../src/lib/animation-tokens';
import { reveal, revealOnLoad } from '../src/components/animations/Reveal';

const VIEWPORT = 800;

type Geometry = { top: number; height: number; visible?: number; intersecting?: boolean };

/** Minimal IntersectionObserver stand-in: jsdom has none, and the timeline only reads entry geometry. */
class FakeObserver {
  static live: FakeObserver[] = [];
  targets = new Set<Element>();
  disconnected = false;
  constructor(readonly callback: (entries: unknown[]) => void, readonly options: IntersectionObserverInit) {
    FakeObserver.live.push(this);
  }
  observe(el: Element) { this.targets.add(el); }
  unobserve(el: Element) { this.targets.delete(el); }
  disconnect() { this.targets.clear(); this.disconnected = true; }
  takeRecords() { return []; }
  /** Delivers one batch, exactly as the browser would. */
  fire(batch: Array<[Element, Geometry]>) {
    this.callback(batch.map(([target, g]) => ({
      target,
      isIntersecting: g.intersecting ?? (g.visible ?? 0) > 0,
      intersectionRatio: g.height ? (g.visible ?? 0) / g.height : 0,
      boundingClientRect: { top: g.top, height: g.height, bottom: g.top + g.height },
      intersectionRect: { height: g.visible ?? 0 },
      rootBounds: { height: VIEWPORT },
      time: 0,
    })));
  }
}

/** jsdom has no matchMedia; this one can be flipped, so the mid-visit Reduce Motion path is real. */
function installMatchMedia(window: JSDOM['window']) {
  const listeners = new Set<(event: { matches: boolean }) => void>();
  const list = {
    matches: false,
    media: '(prefers-reduced-motion: reduce)',
    addEventListener: (_: string, fn: (event: { matches: boolean }) => void) => listeners.add(fn),
    removeEventListener: (_: string, fn: (event: { matches: boolean }) => void) => listeners.delete(fn),
    /** Test-only: turns Reduce Motion on and notifies, exactly as the browser would. */
    change(matches: boolean) { list.matches = matches; listeners.forEach((fn) => fn({ matches })); },
    get listenerCount() { return listeners.size; },
  };
  Object.defineProperty(window, 'matchMedia', { configurable: true, value: () => list });
  return list;
}

async function mount(body: string, { armed = true, observer = true } = {}) {
  const dom = new JSDOM(`<!doctype html><html><body>${body}</body></html>`, { url: 'http://localhost', pretendToBeVisual: true });
  const { window } = dom;
  const media = installMatchMedia(window);
  FakeObserver.live = [];
  if (observer) Object.defineProperty(window, 'IntersectionObserver', { configurable: true, value: FakeObserver });
  else Reflect.deleteProperty(window as unknown as Record<string, unknown>, 'IntersectionObserver');
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: VIEWPORT });
  if (armed) window.document.documentElement.dataset.reveal = 'armed';
  for (const [key, value] of Object.entries({
    window, document: window.document, Node: window.Node, HTMLElement: window.HTMLElement,
    MutationObserver: window.MutationObserver, IntersectionObserver: observer ? FakeObserver : undefined,
  })) Object.defineProperty(globalThis, key, { configurable: true, value });
  const { startRevealTimeline } = await import(`../src/lib/reveal-timeline?case=${Math.random()}`);
  const stop = (startRevealTimeline as () => () => void)();
  const $ = (selector: string) => window.document.querySelector(selector) as HTMLElement;
  return { window, media, stop, $, io: () => FakeObserver.live[0], close: () => dom.window.close() };
}

const SECTION = `
  <div id="tag" data-reveal="up" data-reveal-order="0">tag</div>
  <h2 id="heading" data-reveal="up" data-reveal-order="1">heading</h2>
  <div id="card-a" data-reveal="up">a</div>
  <div id="card-b" data-reveal="up">b</div>
  <form id="form" data-reveal="right" data-reveal-exit="none"><input id="field"></form>`;

test('arms the hidden state, hides every marked element, then hands over to the observer', async () => {
  const { window, $, io, stop, close } = await mount(SECTION);
  assert.equal(window.document.documentElement.dataset.reveal, 'ready');
  for (const id of ['tag', 'heading', 'card-a', 'card-b', 'form']) {
    assert.equal($(`#${id}`).dataset.revealState, 'out', `${id} starts hidden`);
  }
  assert.equal(io().targets.size, 5);
  assert.deepEqual(io().options.rootMargin, '0px');
  assert.ok((io().options.threshold as number[]).includes(T.threshold));
  stop(); close();
});

test('does nothing when the bootstrap did not arm (reduced motion, or no JavaScript at parse time)', async () => {
  const { window, $, stop, close } = await mount(SECTION, { armed: false });
  assert.equal(window.document.documentElement.dataset.reveal, undefined);
  assert.equal($('#card-a').dataset.revealState, undefined);
  assert.equal(FakeObserver.live.length, 0);
  stop(); close();
});

test('shows everything when the browser has no IntersectionObserver', async () => {
  const { window, $, stop, close } = await mount(SECTION, { observer: false });
  assert.equal(window.document.documentElement.dataset.reveal, 'off');
  assert.equal($('#card-a').dataset.revealState, undefined);
  stop(); close();
});

test('entering content rises from below, and staggers in document order', async () => {
  const { $, io, stop, close } = await mount(SECTION);
  io().fire([
    [$('#card-b'), { top: 700, height: 300, visible: 100 }],
    [$('#card-a'), { top: 600, height: 300, visible: 200 }],
  ]);
  assert.equal($('#card-a').dataset.revealState, 'in');
  assert.equal($('#card-a').dataset.revealFrom, 'below');
  // Fired out of order; the earlier element in the viewport still leads the sequence.
  assert.equal($('#card-a').style.getPropertyValue('--rv-delay'), '0ms');
  assert.equal($('#card-b').style.getPropertyValue('--rv-delay'), `${T.stagger}ms`);
  stop(); close();
});

test('an authored order wins over the batch position', async () => {
  const { $, io, stop, close } = await mount(SECTION);
  io().fire([
    [$('#tag'), { top: 500, height: 40, visible: 40 }],
    [$('#heading'), { top: 560, height: 80, visible: 80 }],
  ]);
  assert.equal($('#tag').style.getPropertyValue('--rv-delay'), '0ms');
  assert.equal($('#heading').style.getPropertyValue('--rv-delay'), `${T.stagger}ms`);
  stop(); close();
});

test('content re-entering at the top of the viewport descends into place instead', async () => {
  const { $, io, stop, close } = await mount(SECTION);
  io().fire([[$('#card-a'), { top: -100, height: 300, visible: 200 }]]);
  assert.equal($('#card-a').dataset.revealState, 'in');
  assert.equal($('#card-a').dataset.revealFrom, 'above');
  stop(); close();
});

test('a section taller than the viewport enters on the viewport share, not its own', async () => {
  const { $, io, stop, close } = await mount('<div id="tall" data-reveal="up">tall</div>');
  // A fifth of 4000px is never on screen; the cap is a share of the viewport.
  io().fire([[$('#tall'), { top: 650, height: 4000, visible: VIEWPORT * T.viewportThreshold }]]);
  assert.equal($('#tall').dataset.revealState, 'in');
  stop(); close();
});

test('leaving content reverses towards the side it left, with no stagger delay', async () => {
  const { $, io, stop, close } = await mount(SECTION);
  io().fire([[$('#card-a'), { top: 400, height: 300, visible: 300 }]]);
  io().fire([[$('#card-a'), { top: -320, height: 300, visible: 0, intersecting: false }]]);
  assert.equal($('#card-a').dataset.revealState, 'out');
  assert.equal($('#card-a').dataset.revealFrom, 'above');
  assert.equal($('#card-a').style.getPropertyValue('--rv-delay'), '0ms');
  stop(); close();
});

test('a leaving element starts its exit while a sliver is still on screen', async () => {
  const { $, io, stop, close } = await mount(SECTION);
  io().fire([[$('#card-a'), { top: 400, height: 300, visible: 300 }]]);
  io().fire([[$('#card-a'), { top: -(300 - T.exitEdge), height: 300, visible: T.exitEdge }]]);
  assert.equal($('#card-a').dataset.revealState, 'out');
  stop(); close();
});

test('nothing the visitor is using is ever hidden', async () => {
  const { window, $, io, stop, close } = await mount(SECTION);
  io().fire([
    [$('#form'), { top: 300, height: 200, visible: 200 }],
    [$('#card-a'), { top: 500, height: 200, visible: 200 }],
  ]);
  // exit: false — a form never leaves once it has arrived.
  io().fire([[$('#form'), { top: -400, height: 200, visible: 0, intersecting: false }]]);
  assert.equal($('#form').dataset.revealState, 'in');
  // …and neither does whatever holds the focus.
  ($('#field') as HTMLInputElement).focus();
  assert.equal(window.document.activeElement?.id, 'field');
  io().fire([[$('#card-a'), { top: -400, height: 200, visible: 0, intersecting: false }]]);
  assert.equal($('#card-a').dataset.revealState, 'out', 'an unfocused card still leaves');
  stop(); close();
});

test('a horizontal variant keeps its sideways offset when it changes state', async () => {
  const { $, io, stop, close } = await mount(SECTION);
  io().fire([[$('#form'), { top: 600, height: 200, visible: 200 }]]);
  assert.equal($('#form').dataset.revealState, 'in');
  assert.equal($('#form').dataset.revealFrom, undefined, 'only vertical variants follow the viewport side');
  stop(); close();
});

test('markup that arrives later is adopted visible and joins the timeline', async () => {
  const { window, $, io, stop, close } = await mount(SECTION);
  const late = window.document.createElement('div');
  late.id = 'late';
  late.dataset.reveal = 'up';
  window.document.body.append(late);
  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.equal(late.dataset.revealState, undefined, 'no flash: it stays as it was rendered');
  assert.ok(io().targets.has(late));
  io().fire([[late, { top: 820, height: 200, visible: 0, intersecting: false }]]);
  assert.equal(late.dataset.revealState, 'out');
  io().fire([[late, { top: 600, height: 200, visible: 200 }]]);
  assert.equal(late.dataset.revealState, 'in');
  // Removal stops observing it, so nothing leaks.
  late.remove();
  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.equal(io().targets.has(late), false);
  assert.equal($('#card-a').dataset.revealState, 'out');
  stop(); close();
});

test('teardown disconnects the observers and leaves the page visible', async () => {
  const { window, io, stop, close } = await mount(SECTION);
  const observer = io();
  stop();
  assert.equal(observer.disconnected, true);
  assert.equal(observer.targets.size, 0);
  assert.equal(window.document.documentElement.dataset.reveal, 'off');
  close();
});

test('turning Reduce Motion on mid-visit stops the timeline', async () => {
  const { window, media, io, stop, close } = await mount(SECTION);
  const observer = io();
  assert.equal(media.listenerCount, 1, 'exactly one media listener');
  media.change(true);
  assert.equal(observer.disconnected, true);
  assert.equal(window.document.documentElement.dataset.reveal, 'off');
  assert.equal(media.listenerCount, 0, 'the listener is removed, not left behind');
  stop(); close();
});

test('the attribute helpers describe the element without wrapping it', () => {
  assert.deepEqual(reveal(), { 'data-reveal': 'up', suppressHydrationWarning: true });
  assert.deepEqual(reveal({ variant: 'fade', order: 3, exit: false }), {
    'data-reveal': 'fade', suppressHydrationWarning: true, 'data-reveal-order': '3', 'data-reveal-exit': 'none',
  });
  assert.deepEqual(revealOnLoad(2), { 'data-reveal-load': '', style: { '--rv-order': 2 } });
});
