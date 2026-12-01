'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import type { CoverageThresholds } from '@/lib/engineering/types';

type Coverage = { statements?: number; lines: number; branches: number; functions: number } | null | undefined;
type Metric = 'statements' | 'lines' | 'branches' | 'functions';

const METRICS: { key: Metric; label: string }[] = [
  { key: 'lines', label: 'Lines' },
  { key: 'branches', label: 'Branches' },
  { key: 'functions', label: 'Functions' },
  { key: 'statements', label: 'Statements' },
];
const R = 40;
const C = 2 * Math.PI * R;

/**
 * Coverage from the published c8 summary on a fixed 0–100% scale. All four metrics are always listed: one that was not
 * published says "Not published" instead of showing zero. Thresholds come from the repository's .c8rc.json and are stated in
 * words as well as marked on the bar, so the verdict never rests on colour alone. Pass rate is never used in place of coverage.
 */
export default function CoverageChart({ coverage, source, thresholds }: { coverage: Coverage; source: string; thresholds?: CoverageThresholds | null }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState<Metric>('lines');
  const value = (k: Metric): number | null => (typeof coverage?.[k] === 'number' ? (coverage[k] as number) : null);
  const verdict = (k: Metric) => {
    const v = value(k);
    const t = thresholds?.[k];
    return v === null || typeof t !== 'number' ? null : v >= t ? 'met' : 'below';
  };
  const current = METRICS.find((m) => m.key === active) ?? METRICS[0];
  const currentValue = value(current.key);
  const currentThreshold = thresholds?.[current.key];

  return (
    <div className="eng-cov">
      <div className="eng-cov__rings" role="group" aria-label={`Coverage by metric, ${source}. Select a metric for details.`}>
        {METRICS.map(({ key, label }, i) => {
          const pct = value(key);
          return (
            <button
              key={key}
              type="button"
              className="eng-ring"
              aria-pressed={key === active}
              aria-label={pct === null ? `${label} coverage not published` : `${label} coverage ${pct}%`}
              onClick={() => setActive(key)}
            >
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <circle className="eng-ring__track" cx="50" cy="50" r={R} />
                {pct !== null && (
                  <motion.circle
                    className="eng-ring__value"
                    cx="50" cy="50" r={R}
                    strokeDasharray={C}
                    {...(reduced
                      ? { style: { strokeDashoffset: C * (1 - pct / 100) } }
                      : { initial: { strokeDashoffset: C }, whileInView: { strokeDashoffset: C * (1 - pct / 100) }, viewport: { once: true }, transition: { duration: 0.8, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] as const } })}
                  />
                )}
              </svg>
              <span className="eng-ring__pct">{pct === null ? <small>n/a</small> : <>{pct}<small>%</small></>}</span>
              <span className="eng-ring__label">{label}</span>
            </button>
          );
        })}
      </div>

      <div className="eng-cov__side">
        <p className="eng-cov__detail" aria-live="polite">
          {currentValue === null ? (
            <><strong>{current.label} coverage: Not published</strong><span> CI did not publish this metric for the reported commit, so no value is shown.</span></>
          ) : (
            <>
              <strong>{current.label} coverage: {currentValue}%</strong>
              <span> of {current.label.toLowerCase()} executed by the automated test suite ({source}).{typeof currentThreshold === 'number' ? ` Repository threshold ${currentThreshold}%: ${currentValue >= currentThreshold ? 'met' : 'not met'}.` : ''}</span>
            </>
          )}
        </p>
        <ul className="eng-bars" aria-label="Coverage percentages and thresholds">
          {METRICS.map(({ key, label }, i) => {
            const v = value(key);
            const t = thresholds?.[key];
            const verdictWord = verdict(key);
            return (
              <li key={key} className={`eng-bar${key === active ? ' is-active' : ''}`}>
                <span className="eng-bar__label">{label}</span>
                <span className="eng-bar__track" aria-hidden="true">
                  {v !== null && (
                    <motion.span
                      className="eng-bar__fill"
                      {...(reduced
                        ? { style: { scaleX: v / 100 } }
                        : { initial: { scaleX: 0 }, whileInView: { scaleX: v / 100 }, viewport: { once: true }, transition: { duration: 0.7, delay: 0.1 + 0.08 * i, ease: [0.22, 1, 0.36, 1] as const } })}
                    />
                  )}
                  {typeof t === 'number' && <span className="eng-bar__threshold" style={{ left: `${t}%` }} />}
                </span>
                <span className="eng-bar__value">{v === null ? 'Not published' : `${v}%`}</span>
                {typeof t === 'number' && (
                  <span className={`eng-bar__rule${verdictWord ? ` is-${verdictWord}` : ''}`}>
                    Threshold {t}%{verdictWord === 'met' ? ' · met' : verdictWord === 'below' ? ' · below threshold' : ''}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
