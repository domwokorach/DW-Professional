import type { ReactNode } from 'react';
import { View, type LayoutChangeEvent, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  FadeInDown,
  ReduceMotion,
  measure,
  useAnimatedReaction,
  useAnimatedRef,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { revealGeometry, visibleHeight } from '@/lib/reveal-geometry';
import { revealMotion as M } from '~/theme';
import { useRevealScroll } from './RevealScrollContext';

/** Direction the content travels as it arrives. `fade` is for wrappers that hold revealed children. */
export type ScrollRevealVariant = 'up' | 'down' | 'left' | 'right' | 'fade';

export type ScrollRevealProps = {
  children: ReactNode;
  /** Place in an authored sequence: the delay is `order × stagger`, the same step as the website. */
  order?: number;
  /** Explicit delay in ms, for callers that already think in milliseconds. Wins over `order`. */
  delay?: number;
  variant?: ScrollRevealVariant;
  /** `false` keeps the content on screen once revealed — forms, live panels, navigation. */
  exit?: boolean;
  style?: StyleProp<ViewStyle>;
};

/**
 * The native half of the slide in / out timeline: fades and slides its children as they cross the
 * viewport, and reverses as they leave, with the shared tokens' timing, distance and curves.
 *
 * - Position comes from `measure()` inside an animated reaction driven by the page's scroll offset,
 *   so the decision runs on the UI thread and no extra scroll listener is added.
 * - Direction awareness is geometric: content that crosses in at the bottom rises into place, content
 *   that crosses in at the top (scrolling back up) descends into place, and each leaves the way it came.
 * - `withTiming` re-targets from the current value, so an interrupted or reversed scroll continues
 *   from where the animation had reached instead of restarting.
 * - Outside a RevealScrollProvider (standalone screens) it falls back to a plain entrance.
 * - Reduce Motion renders the children with no animation at all.
 */
export default function ScrollReveal({ children, order = 0, delay, variant = 'up', exit = true, style }: ScrollRevealProps) {
  const scroll = useRevealScroll();
  const reduced = useReducedMotion();
  const ref = useAnimatedRef<View>();
  // 1 = on screen, 0 = hidden. -1 = not measured yet, so nothing animates before the first layout.
  const shown = useSharedValue(-1);
  /** 1 = travels from below, -1 = from above. */
  const from = useSharedValue(1);
  const laidOut = useSharedValue(0);

  const step = Math.min(Math.max(order, 0), M.maxStaggerSteps) * M.stagger;
  const wait = delay ?? step;
  const dy = variant === 'up' || variant === 'down' ? M.y : 0;
  const dx = variant === 'left' ? M.x : variant === 'right' ? -M.x : 0;

  useAnimatedReaction(
    () => [scroll ? scroll.y.value : 0, laidOut.value] as const,
    () => {
      if (!scroll) return;
      const viewport = scroll.viewport.value;
      if (viewport <= 0) return;
      const measured = measure(ref);
      // Not measurable (not attached yet): show the content rather than leave it hidden.
      if (measured === null) { shown.value = 1; return; }
      const box = { top: measured.pageY, height: measured.height };
      const place = revealGeometry(box, viewport, visibleHeight(box, viewport));
      const next = place.onScreen ? 1 : 0;
      if (next === shown.value) return;
      // Revealed content that opted out of leaving stays where it is.
      if (next === 0 && !exit && shown.value === 1) return;
      // Which side it travels from, read only when the state actually flips, so an element that is
      // already hidden costs nothing per scroll frame.
      from.value = place.from === 'below' ? 1 : -1;
      shown.value = next;
    },
  );

  const animated = useAnimatedStyle(() => {
    if (shown.value === -1) return { opacity: 0, transform: [{ translateY: from.value * dy }, { translateX: dx }] };
    const inView = shown.value === 1;
    const config = { duration: inView ? M.enter : M.exit, easing: inView ? M.easeIn : M.easeOut, reduceMotion: ReduceMotion.System };
    const run = (to: number) => (inView && wait > 0 ? withDelay(wait, withTiming(to, config)) : withTiming(to, config));
    const travel = inView ? 0 : M.exitScale;
    return {
      opacity: run(inView ? 1 : 0),
      transform: [{ translateY: run(from.value * dy * travel) }, { translateX: run(dx * travel) }],
    };
  });

  const onLayout = (_: LayoutChangeEvent) => { laidOut.value = laidOut.value + 1; };

  if (reduced) return <View style={style}>{children}</View>;
  // No scroll context (a standalone screen): the entrance alone, as before.
  if (!scroll) {
    return (
      <Animated.View
        entering={FadeInDown.delay(wait).duration(M.enter).withInitialValues({ transform: [{ translateY: M.y }] }).reduceMotion(ReduceMotion.System)}
        style={style}
      >
        {children}
      </Animated.View>
    );
  }
  return <Animated.View ref={ref} onLayout={onLayout} style={[style, animated]}>{children}</Animated.View>;
}
