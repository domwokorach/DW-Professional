'use client';

import { CircleAlert, Info, TriangleAlert } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useId } from 'react';
import { suiteRows } from '@/lib/engineering/dashboard';
import type { JenkinsReport } from '@/lib/engineering/types';

const RULE = 'Pass rate = passed ÷ executed tests. Skipped tests did not run, so they are in neither number and are never counted as passed. A suite with nothing executed is Unavailable, not 100%.';

/** One bar per suite from the published JUnit counts. The overall rate, counters and donut are in TestResultsChart. */
export default function SuiteBreakdown({ report }: { report: Pick<JenkinsReport, 'suites' | 'testsComplete'> }) {
  const reduced = useReducedMotion();
  const tipId = useId();
  const rows = suiteRows(report.suites);

  return (
    <div className="eng-suites">
      <p className="eng-suites__rule">
        <span className="eng-tip" tabIndex={0} aria-describedby={tipId} onKeyDown={(e) => { if (e.key === 'Escape') e.currentTarget.blur(); }}>
          <Info size={14} strokeWidth={1.8} aria-hidden="true" />How is the pass rate calculated?
          <span id={tipId} role="tooltip" className="eng-tip__text">{RULE}</span>
        </span>
      </p>
      {report.testsComplete === false && (
        <p className="eng-callout eng-callout--warn"><TriangleAlert size={16} strokeWidth={1.7} aria-hidden="true" /><span><strong>Incomplete report.</strong> A mandatory test report was missing or invalid for this build, so these totals are partial and the build is not passing.</span></p>
      )}
      <ul className="eng-suitelist" aria-label="Pass rate by test suite">
        {rows.map((r, i) => (
          <li key={r.key} className={`eng-suite${r.rate === null ? ' is-na' : r.failed > 0 ? ' is-failing' : ''}`}>
            <span className="eng-suite__name">{r.label}</span>
            <span className="eng-bar__track" aria-hidden="true">
              {r.rate !== null && (
                <motion.span
                  className="eng-bar__fill"
                  {...(reduced
                    ? { style: { scaleX: r.rate / 100 } }
                    : { initial: { scaleX: 0 }, animate: { scaleX: r.rate / 100 }, transition: { duration: 0.7, delay: 0.06 * i, ease: [0.22, 1, 0.36, 1] as const } })}
                />
              )}
            </span>
            <span className="eng-suite__rate">{r.rate === null ? 'Unavailable' : `${r.rate}%`}</span>
            {r.total > 0 && <span className="eng-suite__counts">{r.passed} passed · {r.failed} failed · {r.skipped} skipped</span>}
            {r.note && <span className="eng-suite__note"><CircleAlert size={12} strokeWidth={1.8} aria-hidden="true" />{r.note}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
