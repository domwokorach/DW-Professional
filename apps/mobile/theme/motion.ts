import { Easing, ReduceMotion } from 'react-native-reanimated';
import { lightTokens } from '@/styles/tokens.generated';
import { animationTokens } from '@/lib/animation-tokens';

const ms = (v: string) => parseInt(v, 10);

/** Shared motion tokens, so every screen springs the same way. Reanimated applies the system Reduce Motion setting. */
export const spring = {
  press: { stiffness: 420, damping: 24, mass: 0.8, reduceMotion: ReduceMotion.System },
  gentle: { stiffness: 180, damping: 22, mass: 1, reduceMotion: ReduceMotion.System },
  reveal: { stiffness: 140, damping: 20, mass: 1, reduceMotion: ReduceMotion.System },
};
/** Durations come from the web tokens (--dur-*); `fast` and `base` keep their existing values. */
export const timing = {
  micro: ms(lightTokens['dur-micro']),
  fast: 160,
  base: 260,
  reveal: ms(lightTokens['dur-reveal']),
  cinematic: ms(lightTokens['dur-cinematic']),
  easeOut: Easing.out(Easing.cubic),
};
export const pressScale = 0.96;

/**
 * Slide in / out timeline, from the same tokens the website's reveal.css mirrors, so a section
 * arrives with the same timing, distance and curve on iOS, Android and the web.
 */
export const revealMotion = {
  enter: animationTokens.duration.enter,
  exit: animationTokens.duration.exit,
  stagger: animationTokens.stagger,
  maxStaggerSteps: animationTokens.maxStaggerSteps,
  threshold: animationTokens.threshold,
  viewportThreshold: animationTokens.viewportThreshold,
  exitScale: animationTokens.exitScale,
  /** Phones get the compact distance; the native app is only ever phone-to-tablet sized. */
  y: animationTokens.displacement.compactY,
  x: animationTokens.displacement.compactX,
  easeIn: Easing.bezier(...(animationTokens.easing.enter as [number, number, number, number])),
  easeOut: Easing.bezier(...(animationTokens.easing.exit as [number, number, number, number])),
} as const;
