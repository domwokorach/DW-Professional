'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

/**
 * The timeline list. It draws the central axis in step with scrolling by writing one custom property
 * (`--tl-p`, 0–1) that scales the axis fill, so only a transform changes. Without JavaScript, or with
 * reduced motion, the stylesheet leaves the axis fully drawn.
 */
export default function TimelineAxis({ children, ...aria }: { children: ReactNode; 'aria-labelledby'?: string }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = el.getBoundingClientRect();
      const progress = (window.innerHeight * 0.6 - top) / height;
      el.style.setProperty('--tl-p', Math.min(1, Math.max(0, progress)).toFixed(3));
    };
    const schedule = () => { frame ||= requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <ol ref={ref} className="tl" {...aria}>{children}</ol>;
}
