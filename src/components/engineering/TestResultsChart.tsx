'use client';

import { CircleCheck, CircleMinus, CircleX, FlaskConical, Percent } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { testBreakdown } from '@/lib/engineering/dashboard';
import AnimatedNumber from './AnimatedNumber';

type Tests = { total: number; passed: number; failed: number; skipped: number } | null | undefined;

const R = 52;
const C = 2 * Math.PI * R;

/** KPI cards plus a donut of the reported totals. Missing data says "Not published"; an empty suite shows no pass rate. */
export default function TestResultsChart({ tests, source, partial = false }: { tests: Tests; source: string; partial?: boolean }) {
  const reduced = useReducedMotion();
  const b = testBreakdown(tests);
  const rate = partial && b ? null : b?.rate ?? null;
  if (!b) return <p className="eng-muted">Test results were not published for this build.</p>;

  let offset = 0;
  const arcs = b.total > 0
    ? b.segments.filter((s) => s.value > 0).map((s) => {
      const len = (s.value / b.total) * C;
      const arc = { ...s, len, offset };
      offset += len;
      return arc;
    })
    : [];
  const summary = b.total === 0
    ? `${source}: the test suite reported no tests.`
    : `${source}: ${b.segments.map((s) => `${s.value} ${s.label.toLowerCase()}`).join(', ')} of ${b.total} tests; ${partial ? 'pass rate unavailable (incomplete report)' : rate === null ? 'pass rate unavailable (no test executed)' : `pass rate ${rate}% of executed tests`}.`;

  const kpis = [
    { key: 'total', label: 'Total tests', value: <AnimatedNumber value={b.total} />, icon: FlaskConical },
    { key: 'passed', label: 'Passed', value: <AnimatedNumber value={b.segments[0].value} />, icon: CircleCheck },
    { key: 'failed', label: 'Failed', value: <AnimatedNumber value={b.segments[1].value} />, icon: CircleX },
    { key: 'skipped', label: 'Skipped', value: <AnimatedNumber value={b.segments[2].value} />, icon: CircleMinus },
    { key: 'rate', label: 'Pass rate', value: rate === null ? 'Unavailable' : `${rate}%`, icon: Percent },
  ];

  return (
    <div className="eng-tests">
      <figure className="eng-donut">
        <svg viewBox="0 0 128 128" role="img" aria-label={summary}>
          <circle className="eng-donut__track" cx="64" cy="64" r={R} />
          {arcs.map((a, i) => (
            <motion.circle
              key={a.key}
              className={`eng-donut__arc eng-donut__arc--${a.key}`}
              cx="64" cy="64" r={R}
              strokeDasharray={`${a.len} ${C - a.len}`}
              {...(reduced
                ? { style: { strokeDashoffset: -a.offset } }
                : { initial: { strokeDashoffset: -a.offset + a.len, opacity: 0 }, whileInView: { strokeDashoffset: -a.offset, opacity: 1 }, viewport: { once: true }, transition: { duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const } })}
            />
          ))}
        </svg>
        <figcaption className="eng-donut__center" aria-hidden="true">
          <span className="eng-donut__value">{rate === null ? '—' : `${rate}%`}</span>
          <span className="eng-donut__label">pass rate</span>
        </figcaption>
      </figure>
      <ul className="eng-kpis" aria-label="Test totals">
        {kpis.map(({ key, label, value, icon: Icon }) => (
          <li key={key} className={`eng-kpi eng-kpi--${key}`}>
            <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
            <span className="eng-kpi__value">{value}</span>
            <span className="eng-kpi__label">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
