'use client';

import { useEffect, useRef, useState } from 'react';
import { LENS_LEVELS } from '@/lib/accessibility';
import { setPreferences, useAccessibilityPreferences } from '@/hooks/use-accessibility-preferences';

const BLOCKS = 'p,li,h1,h2,h3,h4,h5,h6,a,button,label,figcaption,td,th,dt,dd,blockquote,legend,summary,span,div';
type Shown = { kind: 'text'; text: string } | { kind: 'image'; src: string; alt: string };

/** What to magnify for an element: an image, or the text of the nearest text block (capped, so a whole section is not copied). */
export function lensContent(el: Element | null): Shown | null {
  if (!el) return null;
  if (el instanceof HTMLImageElement && el.currentSrc) return { kind: 'image', src: el.currentSrc, alt: el.alt };
  const block = el.closest(BLOCKS);
  const text = (block?.textContent ?? '').replace(/\s+/g, ' ').trim();
  return text ? { kind: 'text', text: text.length > 300 ? `${text.slice(0, 297)}…` : text } : null;
}

/**
 * A magnifier panel for text and images. It follows the pointer AND keyboard focus (never hover alone), has
 * keyboard-operable zoom in / out / reset / close buttons, and is a visual aid only: the underlying page keeps
 * its real text, so screen readers ignore the panel's copy (aria-hidden) and read the page itself.
 */
export default function MagnificationLens() {
  const { preferences, update } = useAccessibilityPreferences();
  const level = preferences.lensLevel;
  const [shown, setShown] = useState<Shown | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const show = (target: EventTarget | null) => {
      if (!(target instanceof Element) || panelRef.current?.contains(target)) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setShown(lensContent(target)));
    };
    const onPointer = (e: PointerEvent) => show(e.target);
    const onFocus = (e: FocusEvent) => show(e.target);
    document.addEventListener('pointerover', onPointer);
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('focusin', onFocus);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('pointerover', onPointer);
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('focusin', onFocus);
    };
  }, []);

  const index = LENS_LEVELS.indexOf(level as (typeof LENS_LEVELS)[number]);
  const step = (delta: number) => update({ lensLevel: LENS_LEVELS[Math.min(LENS_LEVELS.length - 1, Math.max(0, index + delta))] });

  return (
    <section ref={panelRef} className="a11y-lens" aria-label="Magnifier">
      <div className="a11y-lens__bar">
        <span className="a11y-lens__level" aria-live="polite">Magnification {level}×</span>
        <button type="button" onClick={() => step(-1)} disabled={index <= 0} aria-label="Zoom out">−</button>
        <button type="button" onClick={() => step(1)} disabled={index >= LENS_LEVELS.length - 1} aria-label="Zoom in">+</button>
        <button type="button" onClick={() => update({ lensLevel: 2 })} aria-label="Reset magnification to 2×">Reset</button>
        <button type="button" onClick={() => setPreferences({ lens: false })} aria-label="Close magnifier">Close</button>
      </div>
      <div className="a11y-lens__view" aria-hidden="true" style={{ fontSize: `${level}rem` }} data-testid="lens-view">
        {shown?.kind === 'text' && shown.text}
        {shown?.kind === 'image' && (
          <span className="a11y-lens__image" style={{ backgroundImage: `url(${JSON.stringify(shown.src)})`, height: `${level * 80}px` }} />
        )}
        {!shown && <span className="a11y-lens__hint">Point at, or move keyboard focus to, text or an image to magnify it.</span>}
      </div>
    </section>
  );
}
