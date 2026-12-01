import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { Dimensions } from 'react-native';
import { useSharedValue, type SharedValue } from 'react-native-reanimated';

export type RevealScroll = {
  /** Current scroll offset. Written by the page's existing scroll handler; read on the UI thread. */
  y: SharedValue<number>;
  /** Window height, the frame `measure()` reports positions in. */
  viewport: SharedValue<number>;
};

const RevealScrollContext = createContext<RevealScroll | null>(null);

/**
 * Publishes the page's scroll position as shared values, so every ScrollReveal can decide on the UI
 * thread whether it is on screen. There is deliberately no second scroll subscription: the page
 * already has one for its section navigation and feeds this from the same event.
 */
export function RevealScrollProvider({ value, children }: { value: RevealScroll; children: ReactNode }) {
  return <RevealScrollContext.Provider value={value}>{children}</RevealScrollContext.Provider>;
}

/** Null outside a provider (standalone screens), which makes ScrollReveal fall back to a plain entrance. */
export const useRevealScroll = () => useContext(RevealScrollContext);

/** Creates the shared values a page provides. Starts at the window height so nothing waits for a layout pass. */
export function useRevealScrollValues(): RevealScroll {
  const y = useSharedValue(0);
  const viewport = useSharedValue(Dimensions.get('window').height);
  return useMemo(() => ({ y, viewport }), [y, viewport]);
}
