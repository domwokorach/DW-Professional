'use client';

import { ChevronDown, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useId, useState } from 'react';
import { REPO_URL, type EngineeringStatus } from '@/lib/engineering/types';
import { testingStatus } from '@/lib/engineering/format';
import CoverageChart from './CoverageChart';
import SuiteBreakdown from './SuiteBreakdown';
import { NEW_TAB } from './StatusCard';

/**
 * The Automated Testing evidence: counters, per-suite progress, coverage and links, all read from the published report.
 * Motion only runs while a build is genuinely running or when real values are drawn in; nothing here simulates a result.
 */
export default function TestingPreview({ status, loading }: { status: EngineeringStatus | null; loading: boolean }) {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  if (loading) return <p className="eng-stat__muted" role="status">Checking test results…</p>;
  if (!status) return <p className="eng-stat__muted" role="alert">Test results could not be retrieved. Nothing is guessed.</p>;

  const t = testingStatus(status);
  const r = t.report;
  const jr = status.jenkinsReport ?? null;
  const links = [
    r?.evidenceUrl && { label: 'Commit tested (GitHub)', href: r.evidenceUrl },
    r?.sha && { label: 'Jenkinsfile (tested commit)', href: `${REPO_URL}/blob/${r.sha}/Jenkinsfile` },
    jr?.links?.tests && { label: 'Jenkins test results', href: jr.links.tests },
    { label: 'Testing guide', href: `${REPO_URL}/blob/master/docs/TESTING.md` },
  ].filter((l): l is { label: string; href: string } => Boolean(l));

  return (
    <div className="eng-testing" data-kind={t.kind}>
      {t.kind === 'running' && (
        <span className="eng-testing__run" role="status" aria-label="Tests are running">
          <span className="eng-testing__run-bar" aria-hidden="true" />
        </span>
      )}
      <p className="eng-stat__note">{t.detail}</p>
      {r ? (
        <>
          <dl className="eng-testing__counters" aria-label="Test counts">
            {([['Total', r.tests.total, 'total'], ['Passed', r.tests.passed, 'passed'], ['Failed', r.tests.failed, 'failed'], ['Skipped', r.tests.skipped, 'skipped']] as const).map(([name, value, key]) => (
              <div key={key} className={`eng-testing__count eng-testing__count--${key}`}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="eng-stat__meta">
            {r.build !== null && <>Build #{r.build} · </>}
            {r.sha && <code>{r.sha.slice(0, 7)}</code>}
            {r.branch && <> on <code>{r.branch}</code></>}
            {r.coverage ? ` · coverage ${r.coverage.lines}% lines · ${r.coverage.branches}% branches · ${r.coverage.functions}% functions` : ' · coverage unavailable for this build'}
          </p>
          <button type="button" className="eng-testing__toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((v) => !v)}>
            <ChevronDown size={14} strokeWidth={1.8} aria-hidden="true" className={open ? 'is-open' : undefined} />
            {open ? 'Hide' : 'Show'} suites and coverage
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id={panelId}
                key="details"
                className="eng-testing__panel"
                initial={reduced ? false : { height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <SuiteBreakdown report={{ suites: jr?.suites, testsComplete: r.complete ? undefined : false }} />
                {r.coverage ? <CoverageChart coverage={r.coverage} source={r.source === 'jenkins' ? 'Jenkins' : 'GitHub Actions'} /> : <p className="eng-muted">Coverage unavailable: no verified coverage summary was published for this build. The test results above are unaffected.</p>}
              </motion.div>
            )}
          </AnimatePresence>
        </>
      ) : null}
      <ul className="eng-testing__links" aria-label="Test evidence">
        {links.map((l) => (
          <li key={l.href}>
            <a className="eng-evidence" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}<ExternalLink size={13} strokeWidth={1.75} aria-hidden="true" />{NEW_TAB}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
