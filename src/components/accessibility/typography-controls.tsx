'use client';

import { useId } from 'react';
import { SPACING_MAX, TEXT_SIZES, type AccessibilityPreferences } from '@/lib/accessibility';
import { announce } from './live-announcer';

type SpacingKey = 'letterSpacing' | 'wordSpacing' | 'lineHeight' | 'paragraphSpacing';

const SPACING: { key: SpacingKey; label: string }[] = [
  { key: 'letterSpacing', label: 'Letter spacing' },
  { key: 'wordSpacing', label: 'Word spacing' },
  { key: 'lineHeight', label: 'Line height' },
  { key: 'paragraphSpacing', label: 'Paragraph spacing' },
];
const SPACING_WORDS = ['Default', 'Wider', 'Wide', 'Widest'];

/** Text size and the four text-spacing sliders. */
export default function TypographyControls({ preferences: p, update }: { preferences: AccessibilityPreferences; update: (patch: Partial<AccessibilityPreferences>) => void }) {
  const name = useId();
  return (
    <>
      <fieldset>
        <legend>Text size</legend>
        {TEXT_SIZES.map((size) => (
          <label key={size} className="a11y-row">
            <input type="radio" name={name} checked={p.textSize === size} onChange={() => { update({ textSize: size }); announce(`Text size ${size} percent`); }} />
            <span>{size === 100 ? 'Default (100%)' : `${size}%`}</span>
          </label>
        ))}
      </fieldset>

      <fieldset>
        <legend>Text spacing</legend>
        {SPACING.map(({ key, label }) => (
          <label key={key} className="a11y-range">
            <span>{label}</span>
            <input
              type="range"
              min={0}
              max={SPACING_MAX}
              step={1}
              value={p[key]}
              aria-valuetext={SPACING_WORDS[p[key]]}
              onChange={(e) => update({ [key]: Number(e.target.value) })}
            />
            <output>{SPACING_WORDS[p[key]]}</output>
          </label>
        ))}
      </fieldset>
    </>
  );
}
