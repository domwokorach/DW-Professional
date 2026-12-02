'use client';

import {
  Archive, CalendarCheck, ChartPie, CircleCheck, Clock, FlaskConical, GitBranch, GitCommitHorizontal, Hash, Hourglass, Server, Timer, Workflow, type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { formatDuration } from '@/lib/engineering/dashboard';
import { REPO_URL } from '@/lib/engineering/types';
import { ageLabel, describeScope, formatWhen, jenkinsNotPublished } from '@/lib/engineering/format';
import type { EngineeringStatus, JenkinsReport } from '@/lib/engineering/types';
import CommitVerification from './CommitVerification';
import CoverageChart from './CoverageChart';
import PipelineDurationChart from './PipelineDurationChart';
import PipelineGraph from './PipelineGraph';
import StatusPill from './StatusPill';
import { EvidenceLink } from './EvidenceLink';
import SuiteBreakdown from './SuiteBreakdown';
import TestResultsChart from './TestResultsChart';

type Tab = 'overview' | 'tests' | 'pipeline' | 'commits';
const TABS: { key: Tab; label: string }[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'tests', label: 'Tests and coverage' },
  { key: 'pipeline', label: 'Pipeline stages' },
  { key: 'commits', label: 'Commit verification' },
];

/** Jenkins build dashboard. Every number is read from the report; a missing one renders as "Not published", never as zero. */
export default function JenkinsPanel({ status }: { status: EngineeringStatus }) {
  const report: JenkinsReport | null = status.jenkinsReport ?? null;
  const [tab, setTab] = useState<Tab>('overview');
  const reduced = useReducedMotion();
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  if (!report) {
    return <p className="eng-muted">{status.jenkins.state === 'unavailable' && !jenkinsNotPublished(status.jenkins) ? 'Jenkins results are unavailable right now. GitHub Actions results above are unaffected.' : 'Jenkins results have not been published for this commit.'}</p>;
  }

  const source = report.source === 'jenkins-api' ? 'Jenkins API (local)' : 'Jenkins statuses published to GitHub';
  const buildState = status.jenkins.state === 'stale' ? 'stale' : report.state;
  // Public site: GitHub evidence only. Localhost Jenkins links exist only outside production (set server-side).
  const links = report.links
    ? [{ label: 'Overview', href: report.links.overview }, { label: 'Pipeline Graph View', href: report.links.pipeline }, { label: 'Console Output', href: report.links.console }, ...(report.links.tests ? [{ label: 'Test Results', href: report.links.tests }] : [])]
    : report.evidenceUrl ? [{ label: 'Tested commit on GitHub', href: report.evidenceUrl }, ...(report.sha ? [{ label: 'Jenkinsfile at that commit', href: `${REPO_URL}/blob/${report.sha}/Jenkinsfile` }] : [])] : [];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? TABS.length - 1 : null;
    if (next === null) return;
    e.preventDefault();
    const j = (next + TABS.length) % TABS.length;
    setTab(TABS[j].key);
    refs.current[j]?.focus();
  };

  return (
    <div className="eng-jenkins">
      <header className="eng-jenkins__hero">
        <div className="eng-jenkins__build">
          <span className="eng-jenkins__num">#{report.build}</span>
          <StatusPill state={buildState} />
        </div>
        <p className="eng-jenkins__summary">
          {report.finishedAt ? <>Completed {formatWhen(report.finishedAt)}</> : 'Not completed'}
          {formatDuration(report.durationMs) && <> · {formatDuration(report.durationMs)}</>}
          {report.sha && <> · <code>{report.sha.slice(0, 7)}</code></>}
          {report.branch && <> on <code>{report.branch}</code></>}
        </p>
      </header>

      <div className="eng-tabs" role="tablist" aria-label="Jenkins build views">
        {TABS.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="tab"
            id={`${base}-tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls={`${base}-panel-${t.key}`}
            tabIndex={tab === t.key ? 0 : -1}
            className="eng-tab"
            onClick={() => setTab(t.key)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {t.label}
            {tab === t.key && <motion.span layoutId={`${base}-ink`} className="eng-tab__ink" transition={reduced ? { duration: 0 } : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }} />}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={tab}
          role="tabpanel"
          id={`${base}-panel-${tab}`}
          aria-labelledby={`${base}-tab-${tab}`}
          tabIndex={0}
          className="eng-tabpanel"
          initial={reduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -4 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          {tab === 'overview' && <Overview status={status} report={report} source={source} links={links} />}
          {tab === 'tests' && (
            <>
            <div className="eng-split">
              <section aria-labelledby={`${base}-t`}>
                <h4 id={`${base}-t`} className="eng-sub"><FlaskConical size={13} strokeWidth={1.8} aria-hidden="true" />Automated tests</h4>
                <TestResultsChart tests={report.tests} source={`Jenkins build #${report.build}`} partial={report.testsComplete === false} />
              </section>
              <section aria-labelledby={`${base}-c`}>
                <h4 id={`${base}-c`} className="eng-sub"><ChartPie size={13} strokeWidth={1.8} aria-hidden="true" />Code coverage</h4>
                <CoverageChart coverage={report.coverage} source={`Jenkins build #${report.build}`} />
              </section>
            </div>
            {report.tests && (
              <section aria-labelledby={`${base}-s`} className="eng-suites-wrap">
                <h4 id={`${base}-s`} className="eng-sub"><FlaskConical size={13} strokeWidth={1.8} aria-hidden="true" />Pass rate by suite</h4>
                <SuiteBreakdown report={report} />
              </section>
            )}
            </>
          )}
          {tab === 'pipeline' && (report.stages ? (
            <>
              <h4 className="eng-sub"><Workflow size={13} strokeWidth={1.8} aria-hidden="true" />Pipeline graph</h4>
              <PipelineGraph stages={report.stages} evidence={report} />
              <h4 className="eng-sub"><Timer size={13} strokeWidth={1.8} aria-hidden="true" />Stage durations</h4>
              <PipelineDurationChart stages={report.stages} totalMs={report.durationMs} />
            </>
          ) : <p className="eng-muted">Stage results were not published for this build.</p>)}
          {tab === 'commits' && <CommitVerification report={report} prov={status.provenance} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Overview({ status, report, source, links }: { status: EngineeringStatus; report: JenkinsReport; source: string; links: { label: string; href: string }[] }) {
  const last = status.jenkinsLastSuccessful;
  const scope = describeScope(report, status.provenance);
  const facts: { icon: LucideIcon; term: string; value: React.ReactNode }[] = [
    { icon: Hash, term: 'Build', value: <>#{report.build} <span className="eng-muted">({report.result})</span></> },
    { icon: CalendarCheck, term: 'Completed', value: report.finishedAt ? formatWhen(report.finishedAt) : 'Not completed' },
    { icon: Timer, term: 'Pipeline duration', value: formatDuration(report.durationMs) ?? 'Not published' },
    { icon: GitCommitHorizontal, term: 'Tested commit', value: report.sha ? <code>{report.sha.slice(0, 7)}</code> : 'Not published' },
    { icon: GitBranch, term: 'Tested branch', value: report.branch ? <code>{report.branch}</code> : 'Not published' },
    { icon: CircleCheck, term: 'Last successful Jenkins build', value: last ? `#${last.build}${last.finishedAt ? ` · ${formatWhen(last.finishedAt)}` : ''}` : 'None found' },
    { icon: Server, term: 'Reporting source', value: `Jenkins · ${source}` },
    { icon: Hourglass, term: 'Result age', value: ageLabel(report.finishedAt) ?? 'Unknown' },
    { icon: Clock, term: 'Last verified', value: formatWhen(status.fetchedAt) },
    { icon: Archive, term: 'Tests · coverage', value: report.tests && report.coverage ? `${report.tests.passed}/${report.tests.total} passed · ${report.coverage.lines}% lines` : 'Not published' },
  ];
  return (
    <>
      <dl className="eng-facts">
        {facts.map(({ icon: Icon, term, value }) => (
          <div key={term} className="eng-fact">
            <dt><Icon size={14} strokeWidth={1.7} aria-hidden="true" />{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {scope.scope !== 'unknown' && <p className={`eng-callout eng-callout--${scope.scope === 'master-head' || scope.scope === 'previous-master' ? 'ok' : 'warn'}`}><span><strong>{scope.label}.</strong> {scope.deployedLabel}.</span></p>}
      {links.length > 0 && (
        <nav aria-label="Jenkins build evidence">
          <ul className="eng-jenkins__links">
            {links.map((l) => <li key={l.label}><EvidenceLink href={l.href}>{l.label}</EvidenceLink></li>)}
          </ul>
        </nav>
      )}
    </>
  );
}
