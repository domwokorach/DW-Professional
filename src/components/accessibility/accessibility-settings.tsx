'use client';

import { Accessibility as AccessibilityIcon } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { useAccessibilityPreferences } from '@/hooks/use-accessibility-preferences';
import { isDefault, LENS_LEVELS, type AccessibilityPreferences } from '@/lib/accessibility';
import { applyTheme } from '@/lib/theme';
import HighContrastToggle, { currentTheme, type ThemeChoice } from './high-contrast-toggle';
import { announce } from './live-announcer';
import ReducedMotionToggle from './reduced-motion-toggle';
import TypographyControls from './typography-controls';

type BoolKey = { [K in keyof AccessibilityPreferences]: AccessibilityPreferences[K] extends boolean ? K : never }[keyof AccessibilityPreferences];
const GROUPS: { title: string; items: { key: BoolKey; label: string; hint?: string }[] }[] = [
  {
    title: 'Display',
    items: [
      { key: 'uppercase', label: 'Uppercase paragraphs', hint: 'Shows text in capitals using CSS. The text itself is unchanged.' },
      { key: 'dyslexiaFont', label: 'Dyslexia-friendly typography', hint: 'Uses a wide, open sans-serif font stack already on your device, with looser spacing.' },
      { key: 'highlightLinks', label: 'Highlight links' },
    ],
  },
  {
    title: 'Interaction',
    items: [
      { key: 'enhancedFocus', label: 'Enhanced focus indicators' },
      { key: 'largerTargets', label: 'Larger interactive targets', hint: 'Makes buttons and links at least 44 × 44 pixels.' },
      { key: 'virtualKeyboard', label: 'On-screen keyboard', hint: 'Types into the text field you last selected.' },
      { key: 'soundOff', label: 'Turn sound effects off', hint: 'Mutes decorative sound the site plays, such as the hero voice. Videos you choose to play keep their sound; use the Mute button in the player.' },
    ],
  },
  {
    title: 'Reading',
    items: [
      { key: 'readingMode', label: 'Simplified reading mode', hint: 'Hides decoration and background effects and narrows the text column.' },
      { key: 'readingGuide', label: 'Reading guide', hint: 'A highlighted line that follows your pointer or keyboard focus.' },
      { key: 'lens', label: 'Magnifier', hint: 'Shows the text or image you point at, or focus, enlarged.' },
      { key: 'speech', label: 'Read-aloud controls', hint: 'Uses your browser’s speech synthesis.' },
    ],
  },
];

/**
 * The global accessibility preferences panel: a button fixed to the page edge that opens a modal dialog.
 * It uses the native <dialog>, so focus is trapped while open, Escape closes it and focus returns to the
 * button. Every change applies immediately and is saved to localStorage; "Reset" restores the defaults.
 */
export default function AccessibilitySettings() {
  const { preferences: p, update, reset } = useAccessibilityPreferences();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeChoice>('light');
  const bodyRef = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  const uid = useId();

  // Show a cue while there is more content below the visible part of the scrolling region.
  const measure = useCallback(() => {
    const el = bodyRef.current;
    setMore(!!el && el.scrollHeight - el.scrollTop - el.clientHeight > 8);
  }, []);

  // A modal panel must not let the page behind it scroll (touch, wheel or keyboard).
  useEffect(() => {
    const root = document.documentElement;
    if (!open) {
      root.removeAttribute('data-a11y-panel');
      return;
    }
    root.setAttribute('data-a11y-panel', 'open');
    measure();
    const el = bodyRef.current;
    const observer = typeof ResizeObserver === 'undefined' || !el ? undefined : new ResizeObserver(measure);
    if (el) observer?.observe(el);
    if (el?.firstElementChild) observer?.observe(el.firstElementChild);
    window.addEventListener('resize', measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
      root.removeAttribute('data-a11y-panel');
    };
  }, [open, measure]);

  const show = () => {
    setTheme(currentTheme(p.highContrast));
    setOpen(true);
    dialogRef.current?.showModal();
  };
  const hide = () => dialogRef.current?.close();

  const chooseTheme = (next: ThemeChoice) => {
    setTheme(next);
    if (next === 'contrast') {
      update({ highContrast: true });
      return;
    }
    applyTheme(next);
    update({ highContrast: false });
  };

  return (
    <>
      <button type="button" className="a11y-open" onClick={show} aria-haspopup="dialog" aria-expanded={open}>
        <AccessibilityIcon aria-hidden="true" focusable="false" size={22} strokeWidth={2} />
        <span>Accessibility</span>
      </button>

      <dialog
        ref={dialogRef}
        className="a11y-dialog"
        aria-labelledby={`${uid}-title`}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) hide(); }}
      >
        <div className="a11y-dialog__inner">
          <header className="a11y-dialog__head">
            <h2 id={`${uid}-title`}>Accessibility preferences</h2>
            <button type="button" onClick={hide} className="a11y-dialog__close">Close</button>
          </header>
          <div className="a11y-dialog__scroll">
            <div ref={bodyRef} className="a11y-dialog__body" onScroll={measure}>
            <p className="a11y-dialog__intro">Changes apply straight away and are saved on this device only. They are in addition to your browser and system settings, which still work.</p>

            <HighContrastToggle value={theme} onChange={chooseTheme} />
            <TypographyControls preferences={p} update={update} />
            <ReducedMotionToggle value={p.motion} onChange={(motion) => update({ motion })} />

            {GROUPS.map((group) => (
              <fieldset key={group.title}>
                <legend>{group.title}</legend>
                {group.items.map(({ key, label, hint }) => (
                  <label key={key} className="a11y-row">
                    <input
                      type="checkbox"
                      checked={p[key]}
                      aria-describedby={hint ? `${uid}-${key}` : undefined}
                      onChange={(e) => update({ [key]: e.target.checked })}
                    />
                    <span>
                      {label}
                      {hint && <small id={`${uid}-${key}`}>{hint}</small>}
                    </span>
                  </label>
                ))}
                {group.title === 'Reading' && p.lens && (
                  <label className="a11y-range">
                    <span>Magnifier level</span>
                    <input
                      type="range"
                      min={0}
                      max={LENS_LEVELS.length - 1}
                      step={1}
                      value={Math.max(0, LENS_LEVELS.indexOf(p.lensLevel as (typeof LENS_LEVELS)[number]))}
                      aria-valuetext={`${p.lensLevel} times`}
                      onChange={(e) => update({ lensLevel: LENS_LEVELS[Number(e.target.value)] })}
                    />
                    <output>{p.lensLevel}×</output>
                  </label>
                )}
              </fieldset>
            ))}
            </div>
            {more && <div className="a11y-dialog__more" aria-hidden="true">More settings below</div>}
          </div>
          <footer className="a11y-dialog__foot">
            <button
              type="button"
              disabled={isDefault(p) && theme !== 'contrast'}
              onClick={() => { reset(); setTheme(currentTheme(false)); announce('Accessibility preferences reset to defaults.'); }}
            >
              Reset all preferences
            </button>
            <Link href="/accessibility" onClick={hide}>Accessibility statement</Link>
            <button type="button" className="a11y-dialog__done" onClick={hide}>Done</button>
          </footer>
        </div>
      </dialog>
    </>
  );
}
