'use client';

import { useId, useState } from 'react';
import { wordpressDefaults, wordpressSteps } from '@/data/experience-previews';
import type { Player } from './use-preview-player';

export const WP_STEP_TICKS = 8;
const WIDTHS = { desktop: '100%', tablet: '68%', mobile: '40%' } as const;
type Device = keyof typeof WIDTHS;

/** WordPress-style split view: a fictional school site assembles in the live preview while the editor stays usable. */
export default function WordPressEditorPreview({ player }: { player: Player }) {
  const uid = useId();
  const [heading, setHeading] = useState<string>(wordpressDefaults.heading);
  const [accent, setAccent] = useState<string>(wordpressDefaults.accent);
  const [serif, setSerif] = useState(true);
  const [device, setDevice] = useState<Device>('desktop');
  const step = Math.min(wordpressSteps.length - 1, Math.floor(player.tick / WP_STEP_TICKS));
  const style = { '--wp-accent': accent, '--wp-font': serif ? 'Georgia, serif' : 'system-ui, sans-serif' } as React.CSSProperties;
  const compact = step >= 5 && device !== 'desktop';

  return (
    <div className="pv-wp">
      <form className="pv-wp__editor" onSubmit={(e) => e.preventDefault()} aria-label="Editor (demonstration)">
        <p className="pv-wp__tabs" aria-hidden="true"><b>Edit page</b> · Customise</p>
        <label htmlFor={`${uid}-h`}>Page heading</label>
        <input id={`${uid}-h`} value={heading} maxLength={40} onChange={(e) => setHeading(e.target.value)} />
        <label htmlFor={`${uid}-c`}>Accent colour</label>
        <input id={`${uid}-c`} type="color" value={accent} onChange={(e) => setAccent(e.target.value)} />
        <label className="pv-toggle"><input type="checkbox" checked={serif} onChange={(e) => setSerif(e.target.checked)} /> Serif typography</label>
        <div role="radiogroup" aria-label="Preview width" className="pv-seg">{(Object.keys(WIDTHS) as Device[]).map((d) => <button key={d} type="button" role="radio" aria-checked={device === d} onClick={() => setDevice(d)}>{d}</button>)}</div>
        <p className="pv-step" aria-live="polite">Step {step + 1} of 7 · {wordpressSteps[step]}</p>
      </form>
      <div className="pv-wp__browser" aria-label="Live preview of a fictional school website">
        <div className="pv-wp__site" style={{ ...style, width: WIDTHS[device] }} data-compact={compact || undefined}>
          <header className={step >= 1 ? 'is-on' : ''}><strong>{heading || 'School name'}</strong><nav aria-label="Sample site"><span>About</span><span>News</span><span>Contact</span></nav></header>
          <div className={`pv-wp__hero${step >= 2 ? ' is-on' : ''}`} role="img" aria-label="Illustrative hero image" />
          <div className={`pv-wp__content${step >= 3 ? ' is-on' : ''}${step >= 4 ? ' is-styled' : ''}`}>
            <section><h5>Welcome</h5><p>Sample copy for a fictional school.</p></section>
            <section><h5>News</h5><p>Placeholder news item.</p></section>
            <section><h5>Visit</h5><p>Placeholder opening hours.</p></section>
          </div>
        </div>
      </div>
    </div>
  );
}
