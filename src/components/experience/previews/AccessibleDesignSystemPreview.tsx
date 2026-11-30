'use client';

import { useId, useState } from 'react';
import type { Player } from './use-preview-player';

const PALETTES = {
  light: { bg: '#ffffff', fg: '#1b1a2e', brand: '#2d2a6e', onBrand: '#ffffff', muted: '#5a5870', line: '#d8d6e6' },
  dark: { bg: '#14132a', fg: '#f2f0ff', brand: '#d8ba80', onBrand: '#14132a', muted: '#b4b1cc', line: '#34325a' },
} as const;
const WIDTHS = { desktop: '100%', tablet: '70%', mobile: '42%' } as const;
type Mode = keyof typeof PALETTES;
type Device = keyof typeof WIDTHS;

const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
/** WCAG relative-luminance contrast ratio, computed from the sample tokens. */
export const contrast = (a: string, b: string) => { const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };

/** Miniature design system. The tick drives the guided sequence; every control below it is also usable directly. */
export default function AccessibleDesignSystemPreview({ player }: { player: Player }) {
  const uid = useId();
  const [mode, setMode] = useState<Mode>('light');
  const [device, setDevice] = useState<Device>('desktop');
  const [state, setState] = useState<'default' | 'hover' | 'focus' | 'disabled'>('default');
  const pal = PALETTES[mode];
  const phase = player.tick < 10 ? 0 : player.tick < 24 ? 1 : player.tick < 34 ? 2 : player.tick < 50 ? 3 : player.tick < 60 ? 4 : 5;
  const focusIdx = phase === 3 ? Math.floor((player.tick - 34) / 4) % 4 : -1;
  const vars = { '--ds-bg': pal.bg, '--ds-fg': pal.fg, '--ds-brand': pal.brand, '--ds-on': pal.onBrand, '--ds-muted': pal.muted, '--ds-line': pal.line } as React.CSSProperties;
  const ratios = [['Text on background', pal.fg, pal.bg], ['Button label on brand', pal.onBrand, pal.brand], ['Muted on background', pal.muted, pal.bg]] as const;
  const seq = ['Design tokens', 'Components slide in', 'Layout assembles', 'Keyboard focus moves', 'Contrast checks', 'Reused across layouts'];

  return (
    <div className="pv-ds">
      <div className="pv-row" role="group" aria-label="Design system options">
        <div role="radiogroup" aria-label="Theme" className="pv-seg">{(['light', 'dark'] as Mode[]).map((m) => <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => setMode(m)}>{m}</button>)}</div>
        <div role="radiogroup" aria-label="Preview width" className="pv-seg">{(Object.keys(WIDTHS) as Device[]).map((d) => <button key={d} type="button" role="radio" aria-checked={device === d} onClick={() => setDevice(d)}>{d}</button>)}</div>
        <div role="radiogroup" aria-label="Button state" className="pv-seg">{(['default', 'hover', 'focus', 'disabled'] as const).map((s) => <button key={s} type="button" role="radio" aria-checked={state === s} onClick={() => setState(s)}>{s}</button>)}</div>
      </div>
      <p className="pv-step" aria-live="polite">Step {phase + 1} of 6 · {seq[phase]}</p>
      <div className="pv-ds__stage" style={{ ...vars, width: WIDTHS[device] }} data-device={device}>
        <div className={`pv-ds__tokens${phase >= 0 ? ' is-on' : ''}`} aria-label="Design tokens">
          {Object.entries(pal).map(([k, v]) => <span key={k} className="pv-swatch"><i style={{ background: v }} />{k} <code>{v}</code></span>)}
        </div>
        <nav aria-label="Sample navigation" className={`pv-ds__nav${phase >= 1 ? ' is-on' : ''}`}>
          {['Home', 'Courses', 'Help'].map((l, i) => <a key={l} href={`#${uid}`} onClick={(e) => e.preventDefault()} className={focusIdx === i ? 'is-focus' : undefined}>{l}</a>)}
        </nav>
        <div className={`pv-ds__cards${phase >= 2 ? ' is-on' : ''}`}>
          {[0, 1, 2].slice(0, phase >= 5 || device === 'desktop' ? 3 : 2).map((n) => (
            <article key={n} className="pv-ds__card"><h5>Card title {n + 1}</h5><p>Reusable card, one component in every layout.</p></article>
          ))}
        </div>
        <form className={`pv-ds__form${phase >= 1 ? ' is-on' : ''}`} onSubmit={(e) => e.preventDefault()}>
          <label htmlFor={`${uid}-n`}>Name</label>
          <input id={`${uid}-n`} className={focusIdx === 3 ? 'is-focus' : undefined} placeholder="Sample input" />
          <button type="submit" className={`ds-btn is-${state}${focusIdx === 3 ? ' is-focus' : ''}`} disabled={state === 'disabled'}>Submit</button>
        </form>
        <ul className={`pv-ds__checks${phase >= 4 ? ' is-on' : ''}`} aria-label="Computed contrast ratios">
          {ratios.map(([label, a, b]) => { const r = contrast(a, b); return <li key={label}>{label}: <b>{r.toFixed(1)}:1</b> <span>{r >= 4.5 ? 'meets 4.5:1 for normal text' : 'below 4.5:1'}</span></li>; })}
        </ul>
      </div>
    </div>
  );
}
