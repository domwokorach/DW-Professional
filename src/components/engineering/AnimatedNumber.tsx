'use client';

import { animate, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

/** Counts up to `value` once on mount. With reduced motion (or no animation frames) it shows the final value immediately. */
export default function AnimatedNumber({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const reduced = useReducedMotion();
  const instant = reduced || typeof requestAnimationFrame !== 'function';
  const [shown, setShown] = useState(instant ? value : 0);

  useEffect(() => {
    if (instant) { setShown(value); return; }
    const controls = animate(0, value, { duration: 0.8, ease: [0.22, 1, 0.36, 1], onUpdate: setShown });
    return () => controls.stop();
  }, [value, instant]);

  return <span className="eng-num">{instant ? value.toFixed(decimals) : shown.toFixed(decimals)}</span>;
}
