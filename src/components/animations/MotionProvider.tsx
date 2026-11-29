'use client';

import { useEffect } from 'react';
import { startRevealTimeline } from '@/lib/reveal-timeline';

/**
 * Mounts the scroll timeline once per page. It renders nothing: every state change is an attribute on
 * the elements marked with `reveal()`, so no section re-renders while scrolling and there is a single
 * IntersectionObserver and a single scroll listener for the whole document.
 */
export default function MotionProvider() {
  useEffect(() => {
    const html = document.documentElement;
    // Strict Mode (development) runs mount → teardown → mount, and teardown disarms the page, which
    // would leave the second run with nothing to drive. Re-arm only what this provider itself disarmed.
    if (rearm && html.dataset.reveal === 'off') html.dataset.reveal = 'armed';
    rearm = false;
    const wasArmed = html.dataset.reveal === 'armed';
    const stop = startRevealTimeline();
    return () => {
      stop();
      rearm = wasArmed;
    };
  }, []);
  return null;
}

let rearm = false;
