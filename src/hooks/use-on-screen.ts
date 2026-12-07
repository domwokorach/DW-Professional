'use client';

import { useEffect, useState, type RefObject } from 'react';

type Options = {
  /** Grows or shrinks the viewport used for the test, as in IntersectionObserver (for example "200px" to start early). */
  rootMargin?: string;
  /** Stay true once the element has been seen, and stop observing. */
  once?: boolean;
  /** Also require the browser tab to be visible, so continuous work stops in background tabs. */
  whileTabVisible?: boolean;
  /** The value before the observer has reported (and on the server). False suits work that should wait to be seen; true suits animation that runs by default and is paused when it leaves. */
  initial?: boolean;
};

/**
 * True while the element is inside the viewport (and, optionally, while the tab is visible). Starts as `initial`
 * (false by default) on the server and first render. Without IntersectionObserver the element counts as on screen, so nothing is held back.
 */
export function useOnScreen(ref: RefObject<Element | null>, { rootMargin = '0px', once = false, whileTabVisible = false, initial = false }: Options = {}) {
  const [intersecting, setIntersecting] = useState(initial);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setIntersecting(true); // eslint-disable-line react-hooks/set-state-in-effect -- no observer to wait for
      return;
    }
    const io = new IntersectionObserver((entries) => {
      // A slow device can queue several entries; only the newest says where the element is now.
      const now = entries[entries.length - 1]?.isIntersecting;
      if (now === undefined) return;
      setIntersecting(now);
      if (now && once) io.disconnect();
    }, { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, once]);

  useEffect(() => {
    if (!whileTabVisible) return;
    const sync = () => setTabVisible(document.visibilityState !== 'hidden');
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, [whileTabVisible]);

  return intersecting && (!whileTabVisible || tabVisible);
}
