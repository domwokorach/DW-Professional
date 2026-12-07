'use client';

import { useEffect, useLayoutEffect, useRef, useState, type ComponentType } from 'react';
import type CompanyFieldComponent from './CompanyField';

type Props = Parameters<typeof CompanyFieldComponent>[0];

/**
 * The company field for a form that sits well down the page. The suggestion list (a Base UI combobox with its floating
 * layer and motion) is about 50 kB of script, so until the field is near the viewport, or focused, a plain text input
 * with the same name, classes and limits stands in for it; typing there already works, since typing a name by hand is a
 * supported path. The input keeps its place and size when the full field replaces it.
 */
export default function LazyCompanyField(props: Props) {
  const { id, value, onTextChange, onBlur, invalid, describedBy, maxLength, variant, disabled } = props;
  const wrapRef = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [Field, setField] = useState<ComponentType<Props> | null>(null);
  const refocus = useRef(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || !('IntersectionObserver' in window)) { setLoad(true); return; } // nothing to wait for
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setLoad(true); io.disconnect(); }
    }, { rootMargin: '800px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!load) return;
    let cancelled = false;
    void import('./CompanyField').then((m) => {
      if (cancelled) return;
      refocus.current = document.activeElement?.id === id; // keep the caret in the field if the visitor is already typing
      setField(() => m.default);
    });
    return () => { cancelled = true; };
  }, [load, id]);

  useLayoutEffect(() => {
    if (Field && refocus.current) {
      refocus.current = false;
      const el = document.getElementById(id);
      if (el instanceof HTMLInputElement) { el.focus(); const end = el.value.length; el.setSelectionRange(end, end); }
    }
  }, [Field, id]);

  if (Field) return <Field {...props} />;
  return (
    <div ref={wrapRef} className={`company-input-wrap${variant === 'comment' ? ' company-input-wrap--comment' : ''}${variant === 'resume' ? ' company-input-wrap--resume' : ''}`} data-filled={value ? '' : undefined}>
      <input
        id={id}
        name="company"
        className="contact-control company-input"
        placeholder="Start typing a company name…"
        autoComplete="organization"
        maxLength={maxLength}
        spellCheck={false}
        disabled={disabled}
        value={value}
        onChange={(e) => onTextChange(e.target.value)}
        onFocus={() => setLoad(true)}
        onBlur={onBlur}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
      />
    </div>
  );
}
