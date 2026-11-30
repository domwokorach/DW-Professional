import { createElement } from 'react';
import type { CSSProperties, ElementType, ReactNode } from 'react';

/** Direction the element travels as it arrives. `fade` is for containers that hold revealed children. */
export type RevealVariant = 'up' | 'down' | 'left' | 'right' | 'fade';

export interface RevealOptions {
  /** Default `up` (rises into place). `left`/`right` slide horizontally; `fade` does not move. */
  variant?: RevealVariant;
  /**
   * Place in an authored sequence — heading 0, description 1, accent 2, content 3, cards 4, controls 5.
   * Without it the orchestrator staggers everything that enters together, in document order.
   */
  order?: number;
  /** `false` keeps the element on screen once revealed: forms, live data, navigation. */
  exit?: boolean;
}

type RevealAttributes = {
  'data-reveal': RevealVariant;
  'data-reveal-order'?: string;
  'data-reveal-exit'?: 'none';
  /** The timeline writes data-reveal-state onto streamed (Suspense) sections before React hydrates them. */
  suppressHydrationWarning: true;
};

/**
 * Marks an existing element for the scroll timeline, as attributes rather than a wrapper, so no
 * element is added to a grid or flex layout and server components stay server components. The
 * orchestrator (MotionProvider) owns every state change from here on.
 *
 * Nesting rule: an element that contains revealed children uses `variant: 'fade'`, so the parent's
 * and the child's transforms never compound.
 */
export function reveal({ variant = 'up', order, exit = true }: RevealOptions = {}): RevealAttributes {
  return {
    'data-reveal': variant,
    suppressHydrationWarning: true,
    ...(order === undefined ? {} : { 'data-reveal-order': String(order) }),
    ...(exit ? {} : { 'data-reveal-exit': 'none' as const }),
  };
}

/**
 * Above-the-fold entrance: pure CSS, played on the first paint with no hidden state to undo, so it
 * does not wait for hydration and costs the Largest Contentful Paint only its own stagger step.
 */
export function revealOnLoad(order = 0): { 'data-reveal-load': string; style: CSSProperties } {
  return { 'data-reveal-load': '', style: { '--rv-order': order } as CSSProperties };
}

/** The same thing as an element, for new markup where one more wrapper is harmless. */
export default function Reveal({
  as = 'div',
  children,
  className,
  ...options
}: RevealOptions & { as?: ElementType; children?: ReactNode; className?: string }) {
  return createElement(as, { className, ...reveal(options) }, children);
}
