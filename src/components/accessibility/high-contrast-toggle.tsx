'use client';

import { useId } from 'react';

export type ThemeChoice = 'light' | 'dark' | 'contrast';

const CHOICES: readonly (readonly [ThemeChoice, string])[] = [
  ['light', 'Light'],
  ['dark', 'Dark'],
  ['contrast', 'High contrast (black and yellow)'],
];

/** Saved light/dark choice plus the contrast preference, as the single value the radio group shows. */
export function currentTheme(highContrast: boolean): ThemeChoice {
  if (highContrast) return 'contrast';
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

/** Colour theme: light, dark or the black-and-yellow high-contrast theme, as one radio group. */
export default function HighContrastToggle({ value, onChange }: { value: ThemeChoice; onChange: (next: ThemeChoice) => void }) {
  const name = useId();
  return (
    <fieldset>
      <legend>Colour theme</legend>
      {CHOICES.map(([choice, label]) => (
        <label key={choice} className="a11y-row">
          <input type="radio" name={name} checked={value === choice} onChange={() => onChange(choice)} />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  );
}
