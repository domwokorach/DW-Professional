import { animationTokens as T } from './animation-tokens';
import { revealGeometry, type RevealSide } from './reveal-geometry';

const SELECTOR = '[data-reveal]';
const REDUCED = '(prefers-reduced-motion: reduce)';
/** Variants whose hidden offset is vertical, and so follow the direction of travel. */
const VERTICAL = new Set(['up', 'down', '']);

type State = 'in' | 'out';

/**
 * Drives the slide in / out timeline for every element marked with `reveal()`.
 *
 * - One IntersectionObserver for the whole document: no per-element listener, no scroll handler, and
 *   no React re-render while scrolling. State lives in attributes, so the CSS does the work.
 * - Direction awareness comes from where the element sits when it crosses the threshold rather than
 *   from a scrolled distance: an element arriving at the bottom of the viewport rises into place, the
 *   same element arriving at the top (scrolling back up) descends into place, and each leaves the way
 *   it came. That stays correct through overscroll, anchor jumps and coalesced callbacks, where a
 *   remembered scroll direction does not.
 * - Elements are staggered by their authored `order`, or by their position among everything that
 *   crossed in the same callback — so a long list staggers per batch instead of accumulating delay.
 * - Transitions, not keyframes: a reversal interpolates from wherever the element currently is, so an
 *   interrupted entrance continues rather than restarting.
 * - Nothing is hidden that the visitor is using: an element holding the focus never exits, and
 *   `exit: false` opts a form, a live panel or the footer out of leaving at all.
 * - Markup that arrives later (Suspense, lazy sections) is adopted visible and joins the timeline on
 *   its next crossing, so nothing flashes.
 *
 * Returns the teardown for both observers, the media listener and the armed state itself.
 */
export function startRevealTimeline(): () => void {
  const html = document.documentElement;
  const motion = typeof window.matchMedia === 'function' ? window.matchMedia(REDUCED) : null;
  const disarm = () => { html.dataset.reveal = 'off'; };

  // The inline bootstrap arms the hidden state before the first paint. No "armed" means reduced
  // motion, no bootstrap, or its failsafe already fired — in all three cases the page stays as served.
  if (html.dataset.reveal !== 'armed') return () => {};
  if (!('IntersectionObserver' in window) || !('MutationObserver' in window)) { disarm(); return () => {}; }

  const steps = new WeakMap<Element, number>();
  const tracked = new Set<HTMLElement>();
  const viewport = () => window.innerHeight || html.clientHeight;

  /** The shared rule (src/lib/reveal-geometry.ts), fed the observer's own measurements. */
  const geometry = (entry: IntersectionObserverEntry) => revealGeometry(
    { top: entry.boundingClientRect.top, height: entry.boundingClientRect.height },
    entry.rootBounds?.height || viewport(),
    entry.intersectionRect.height,
  );

  const apply = (el: HTMLElement, next: State, from: RevealSide, step: number) => {
    if (el.dataset.revealState === next) return;
    if (next === 'out' && (el.dataset.revealExit === 'none' || el.contains(document.activeElement))) return;
    if (VERTICAL.has(el.dataset.reveal ?? '')) el.dataset.revealFrom = from;
    const delay = next === 'in' ? (steps.get(el) ?? step) * T.stagger : 0;
    el.style.setProperty('--rv-delay', `${Math.min(delay, T.maxStaggerSteps * T.stagger)}ms`);
    el.dataset.revealState = next;
  };

  const observer = new IntersectionObserver((entries) => {
    const entering: IntersectionObserverEntry[] = [];
    for (const entry of entries) {
      const { onScreen, from } = geometry(entry);
      if (entry.isIntersecting && onScreen) entering.push(entry);
      else if (!entry.isIntersecting || entry.intersectionRect.height <= T.exitEdge) {
        apply(entry.target as HTMLElement, 'out', from, 0);
      }
    }
    // Document order, so a row of cards arrives top-to-bottom rather than in observer order.
    entering
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      .forEach((entry, index) => apply(entry.target as HTMLElement, 'in', geometry(entry).from, index));
  }, { threshold: [0, 0.01, 0.02, 0.05, 0.1, T.threshold, 0.4], rootMargin: '0px' });

  const track = (el: HTMLElement, initial: boolean) => {
    if (tracked.has(el)) return;
    tracked.add(el);
    const order = Number(el.dataset.revealOrder);
    if (Number.isFinite(order)) steps.set(el, Math.max(0, order));
    // On the first pass everything is hidden already (the armed rules), so writing the state changes
    // nothing on screen and the observer's first callback is what animates. Later arrivals keep the
    // state they were served with — visible — and join the timeline when they next cross.
    if (initial) el.dataset.revealState = 'out';
    observer.observe(el);
  };

  const scan = (root: ParentNode, initial: boolean) => {
    if (root instanceof HTMLElement && root.matches(SELECTOR)) track(root, initial);
    root.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => track(el, initial));
  };

  const forget = (el: HTMLElement) => {
    if (tracked.delete(el)) observer.unobserve(el);
    el.querySelectorAll<HTMLElement>(SELECTOR).forEach((child) => { if (tracked.delete(child)) observer.unobserve(child); });
  };

  scan(document.body, true);
  // A transition only runs once its property is already in effect, so arm the transitioning rules
  // while everything is still hidden; the first state change after this is the one that animates.
  html.dataset.reveal = 'ready';

  const mutations = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) if (node.nodeType === Node.ELEMENT_NODE) scan(node as Element, false);
      for (const node of record.removedNodes) if (node.nodeType === Node.ELEMENT_NODE) forget(node as HTMLElement);
    }
  });
  mutations.observe(document.body, { childList: true, subtree: true });

  const stop = () => {
    observer.disconnect();
    mutations.disconnect();
    tracked.clear();
    motion?.removeEventListener('change', onPreference);
  };
  // Turning Reduce Motion on mid-visit shows everything at once and stops the timeline.
  function onPreference(event: MediaQueryListEvent) { if (event.matches) { stop(); disarm(); } }
  motion?.addEventListener('change', onPreference);

  return () => { stop(); disarm(); };
}
