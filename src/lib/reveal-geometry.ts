import { animationTokens } from './animation-tokens';

const SHARE = animationTokens.threshold;
const VIEWPORT_SHARE = animationTokens.viewportThreshold;

/** A box in viewport coordinates: `top` is the DOM's `getBoundingClientRect().top` / Reanimated's `pageY`. */
export type RevealBox = { top: number; height: number };
export type RevealSide = 'above' | 'below';

/** How much of the box is inside the viewport, ignoring any clipping ancestor. */
export function visibleHeight(box: RevealBox, viewport: number): number {
  'worklet';
  return Math.min(box.top + box.height, viewport) - Math.max(box.top, 0);
}

/**
 * The one rule behind the timeline on every platform: how much of an element must be on screen
 * before it arrives, and which side of the viewport it is travelling from.
 *
 * The share is a fifth of the element, capped at a share of the viewport so a section taller than
 * the screen still arrives — a fifth of it would never be visible at once.
 *
 * The side is geometric rather than a remembered scroll direction: an element whose centre is in the
 * lower half of the viewport is coming from (or going to) below, and one in the upper half from
 * above. That is correct through overscroll, anchor jumps and coalesced observer callbacks.
 *
 * `'worklet'` so Reanimated can run it on the UI thread; on the web it is an ordinary function.
 */
export function revealGeometry(box: RevealBox, viewport: number, visible: number): { onScreen: boolean; from: RevealSide } {
  'worklet';
  const need = Math.max(1, Math.min(box.height * SHARE, viewport * VIEWPORT_SHARE));
  return {
    onScreen: visible >= need,
    from: box.top + box.height / 2 > viewport / 2 ? 'below' : 'above',
  };
}
