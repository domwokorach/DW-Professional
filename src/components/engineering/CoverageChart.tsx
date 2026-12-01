'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

type Coverage = { statements?: number; lines: number; branches: number; functions: number } | null | undefined;
type Metric = 'statements' | 'lines' | 'branches' | 'functions';

const ALL_METRICS: { key: Metric; label: string }[] = [
  { key: 'statements', label: 'Statements' },
  { key: 'lines', label: 'Lines' },
  { key: 'branches', label: 'Branches' },
  { key: 'functions', label: 'Functions' },
];
const R = 40;
const C = 2 * Math.PI * R;

/**
 * Coverage from the published c8 summary. Scales are fixed at 0–100%. Only the metrics actually published are shown
 * (builds before statements were reported have no statement ring), and no threshold verdict is implied.
 */
export default function CoverageChart({ coverage, source }: { coverage: Coverage; source: string }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<Metric>('lines');
  if (!coverage) return <p className="eng-muted">Coverage was not published for this build.</p>;
  const METRICS = ALL_METRICS.filter((m) => typeof coverage[m.key] === 'number');
  const current = METRICS.find((m) => m.key === active) ?? METRICS[0];

  return (
    <div className="eng-cov">
      <div className="eng-cov__rings" role="group" aria-label={`Coverage by metric, ${source}. Select a metric for details.`}>
        {METRICS.map(({ key, label }, i) => {
          const pct = coverage[key] as number;
          const selected = key === active;
          return (
            <button
              key={key}
              type="button"
              className="eng-ring"
              aria-pressed={selected}
              aria-label={`${label} coverage ${pct}%`}
              onClick={() => setActive(key)}
            >
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle className="eng-ring__track" cx="50" cy="50" r={R} />
                <motion.circle
                  className="eng-ring__value"
                  cx="50" cy="50" r={R}
                  strokeDasharray={C}
                  {...(reduced
                    ? { style: { strokeDashoffset: C * (1 - pct / 100) } }
                    : { initial: { strokeDashoffset: C }, whileInView: { strokeDashoffset: C * (1 - pct / 100) }, viewport: { once: true }, transition: { duration: 0.8, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const } })}
                />
              </svg>
              <span className="eng-ring__pct">{pct}<small>%</small></span>
              <span className="eng-ring__label">{label}</span>
            </button>
          );
        })}
      </div>

      <div className="eng-cov__side">
        <p className="eng-cov__detail" aria-live="polite">
          <strong>{current.label} coverage: {coverage[current.key]}%</strong>
          <span> of {current.label.toLowerCase()} executed by the automated test suite ({source}). Scale 0–100%. This view does not judge coverage against a threshold.</span>
        </p>
        <ul className="eng-bars" aria-label="Coverage percentages">
          {METRICS.map(({ key, label }, i) => (
            <li key={key} className={`eng-bar${key === active ? ' is-active' : ''}`}>
              <span className="eng-bar__label">{label}</span>
              <span className="eng-bar__track" aria-hidden="true">
                <motion.span
                  className="eng-bar__fill"
                  {...(reduced
                    ? { style: { scaleX: (coverage[key] as number) / 100 } }
                    : { initial: { scaleX: 0 }, whileInView: { scaleX: (coverage[key] as number) / 100 }, viewport: { once: true }, transition: { duration: 0.7, delay: 0.1 + 0.08 * i, ease: [0.22, 1, 0.36, 1] as const } })}
                />
              </span>
              <span className="eng-bar__value">{coverage[key] as number}%</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
