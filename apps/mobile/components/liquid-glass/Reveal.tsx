import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import ScrollReveal from '~/components/animations/ScrollReveal';

/**
 * Entrance for headings and cards. Kept as the project's existing name and props; the behaviour now
 * comes from the shared slide in / out timeline, so content also reverses as it leaves the viewport
 * and re-enters from the side it left towards. Skipped when Reduce Motion is on.
 */
export default function Reveal({ children, delay = 0, style }: { children: ReactNode; delay?: number; style?: StyleProp<ViewStyle> }) {
  return <ScrollReveal delay={delay} style={style}>{children}</ScrollReveal>;
}
