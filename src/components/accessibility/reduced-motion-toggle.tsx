'use client';

import { useId } from 'react';
import type { MotionPreference } from '@/lib/accessibility';

const MOTION: { value: MotionPreference; label: string }[] = [
  { value: 'system', label: 'Follow my device setting' },
  { value: 'reduced', label: 'Reduce motion' },
  { value: 'off', label: 'Turn animations off' },
];

/** Motion: follow the device, reduce looping movement, or remove animation and transitions altogether. */
export default function ReducedMotionToggle({ value, onChange }: { value: MotionPreference; onChange: (next: MotionPreference) => void }) {
  const name = useId();
  return (
    <fieldset>
      <legend>Motion and animation</legend>
      {MOTION.map((m) => (
        <label key={m.value} className="a11y-row">
          <input type="radio" name={name} checked={value === m.value} onChange={() => onChange(m.value)} />
          <span>{m.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
