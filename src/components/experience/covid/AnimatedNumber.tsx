'use client';

import { animate } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { formatCount } from '@/lib/covid-uk';

/**
 * A figure that counts to its value. The visible digits are decorative and change as they count; the final
 * figure is always in the text for assistive technology, so the count never reads out half-way numbers.
 * Without motion it shows the value at once.
 */
export default function AnimatedNumber({ value, animated }: { value: number; animated: boolean }) {
  const [shown, setShown] = useState(0);
  const from = useRef(0);

  useEffect(() => {
    if (!animated) return;
    const controls = animate(from.current, value, {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => { from.current = latest; setShown(Math.round(latest)); },
    });
    return () => controls.stop();
  }, [value, animated]);

  if (!animated) return <>{formatCount(value)}</>;
  return (
    <>
      <span aria-hidden="true">{formatCount(shown)}</span>
      <span className="sr-only">{formatCount(value)}</span>
    </>
  );
}
