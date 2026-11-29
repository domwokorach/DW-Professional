/**
 * Slide in / out timeline animation — the one source of truth for timing, displacement and easing.
 *
 * Platform-neutral on purpose: no DOM, no React, no React Native, so the website, the Expo web build
 * and the native app all read the same numbers. `src/styles/reveal.css` mirrors them as custom
 * properties for the web implementation; `tests/animation-tokens.test.ts` fails if the two drift.
 */

export const animationTokens = {
  /** Entrance 600–750ms, exit 350–450ms. */
  duration: { enter: 700, exit: 400 },
  /** Travel distance. `compact*` apply below the `compact` breakpoint (phones). */
  displacement: { y: 32, x: 48, compactY: 20, compactX: 24 },
  /** Delay between related children. */
  stagger: 100,
  /** Longest stagger chain, so the last card in a long list never waits noticeably. */
  maxStaggerSteps: 8,
  /** Share of an element that must be inside the viewport before it enters. */
  threshold: 0.2,
  /** …capped for elements taller than the viewport, as a share of the viewport height. */
  viewportThreshold: 0.18,
  /** Visible sliver (px) at which a leaving element starts its exit; below this it is already gone. */
  exitEdge: 24,
  /** Exit travel as a share of the entrance displacement, so leaving feels lighter than arriving. */
  exitScale: 0.6,
  easing: {
    /** cubic-bezier(0.22, 1, 0.36, 1) */
    enter: [0.22, 1, 0.36, 1],
    /** cubic-bezier(0.4, 0, 1, 1) */
    exit: [0.4, 0, 1, 1],
  },
  /** Phone breakpoint, matching the stylesheets' `max-width:720px` queries. */
  compact: 720,
  /** If the orchestrator never mounts, the bootstrap script shows everything again after this. */
  failsafeMs: 3000,
} as const;

export type AnimationTokens = typeof animationTokens;

/** `cubic-bezier(...)` for a CSS transition, from the shared easing tuple. */
export const cssEasing = (curve: readonly number[]) => `cubic-bezier(${curve.join(',')})`;
