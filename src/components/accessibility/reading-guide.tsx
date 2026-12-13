'use client';

import { useEffect, useRef } from 'react';

/**
 * A horizontal reading ruler that dims the rest of the page. It follows the pointer and, for keyboard users,
 * the focused element. Decorative, so it is hidden from assistive technology and never takes pointer events.
 */
export default function ReadingGuide() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const move = (y: number) => {
      if (ref.current) ref.current.style.transform = `translateY(${Math.round(y)}px)`;
    };
    const onPointer = (e: PointerEvent) => move(e.clientY);
    const onFocus = (e: FocusEvent) => {
      const el = e.target;
      if (el instanceof HTMLElement) {
        const r = el.getBoundingClientRect();
        move(r.top + r.height / 2);
      }
    };
    document.addEventListener('pointermove', onPointer, { passive: true });
    document.addEventListener('focusin', onFocus);
    return () => {
      document.removeEventListener('pointermove', onPointer);
      document.removeEventListener('focusin', onFocus);
    };
  }, []);
  return <div ref={ref} className="a11y-guide" aria-hidden="true" data-testid="reading-guide" />;
}
