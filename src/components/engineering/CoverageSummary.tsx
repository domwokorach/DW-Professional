'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { STATUS_LABELS, type CheckState, type CoverageEvidence, type CoverageMetricKey, type CoverageMetrics, type EngineeringStatus } from '@/lib/engineering/types';
import { formatWhen } from '@/lib/engineering/format';
import { useEngineeringStatus } from './use-engineering-status';

const METRICS: { key: CoverageMetricKey; label: string; short: string; colour: string }[] = [
  { key: 'statements', label: 'Statements', short: 'Statements', colour: 'statements' },
  { key: 'branches', label: 'Branches', short: 'Branches', colour: 'branches' },
  { key: 'functions', label: 'Functions', short: 'Functions', colour: 'functions' },
  { key: 'lines', label: 'Lines', short: 'Lines', colour: 'lines' },
];

type SourceKey = 'githubActions' | 'jenkins';
const SOURCE_LABEL: Record<SourceKey, string> = { githubActions: 'GitHub Actions', jenkins: 'Jenkins' };

function AnimatedNumber({ value, decimals = 0 }: { value: number; decimals?: number }) {
  const [shown, setShown] = useState(0);
  const shownRef = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (reduced) {
      const frame = requestAnimationFrame(() => {
        shownRef.current = value;
        setShown(value);
      });
      return () => cancelAnimationFrame(frame);
    }
    const from = shownRef.current;
    const started = performance.now();
    let frame = 0;
    const update = (now: number) => {
      const progress = Math.min(1, (now - started) / 650);
      const eased = 1 - (1 - progress) ** 3;
      const current = from + (value - from) * eased;
      shownRef.current = current;
      setShown(current);
      if (progress < 1) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return <>{shown.toLocaleString('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</>;
}

function evidenceForSource(status: EngineeringStatus, key: SourceKey): CoverageEvidence | null {
  return status.coverage?.[key] ?? null;
}

function newestSource(status: EngineeringStatus): SourceKey | null {
  const actions = status.coverage?.githubActions;
  const jenkins = status.coverage?.jenkins;
  if (!actions) return jenkins ? 'jenkins' : null;
  if (!jenkins) return 'githubActions';
  return Date.parse(actions.timestamp ?? '') >= Date.parse(jenkins.timestamp ?? '') ? 'githubActions' : 'jenkins';
}

function currentReference(status: EngineeringStatus, source: SourceKey, branch: string | null): string | null {
  if (source === 'githubActions') return status.commit?.sha ?? null;
  if (branch && branch === status.provenance?.reportBranch) return status.provenance?.branchHead?.sha ?? null;
  return null;
}

function difference(current: number, previous: number | undefined): string | null {
  if (previous === undefined) return null;
  const delta = Math.round((current - previous) * 100) / 100;
  if (delta === 0) return 'No change';
  return `${delta > 0 ? '+' : ''}${delta.toFixed(2)} percentage points`;
}

function TrendChart({ history, source }: { history: CoverageEvidence[]; source: string }) {
  const points = history.slice().reverse();
  const width = 460;
  const height = 150;
  const x = (index: number) => (points.length <= 1 ? width / 2 : 18 + index * (width - 36) / (points.length - 1));
  const y = (value: number) => height - 14 - value * (height - 28) / 100;

  return (
    <figure className="coverage-trend" aria-labelledby="coverage-trend-caption">
      <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={`Historical code coverage trend for ${source}; each line is a separate coverage metric`}>
        {[0, 50, 100].map((tick) => (
          <g key={tick}>
            <line x1="18" x2={width - 18} y1={y(tick)} y2={y(tick)} className="coverage-trend__grid" />
            <text x="2" y={y(tick) + 4} className="coverage-trend__tick">{tick}</text>
          </g>
        ))}
        {METRICS.map(({ key, colour }) => {
          const polyline = points.map((point, index) => `${x(index)},${y(point.metrics[key].pct)}`).join(' ');
          return (
            <g key={key} className={`coverage-trend__series coverage-trend__series--${colour}`}>
              {points.length > 1 ? <polyline points={polyline} /> : null}
              {points.map((point, index) => <circle key={`${point.sha}-${key}`} cx={x(index)} cy={y(point.metrics[key].pct)} r="3" />)}
            </g>
          );
        })}
      </svg>
      <figcaption id="coverage-trend-caption">Last {points.length} comparable {source} runs. Trends never mix commits, branches, sources or test suites.</figcaption>
      <ul className="coverage-trend__legend" aria-label="Coverage metric legend">
        {METRICS.map((metric) => <li key={metric.key} className={`coverage-trend__legend-item--${metric.colour}`}>{metric.label}</li>)}
      </ul>
    </figure>
  );
}

function MetricRow({ label, metric, previous }: { label: string; metric: CoverageMetrics[CoverageMetricKey]; previous?: number }) {
  const passed = metric.pct >= metric.threshold;
  const delta = difference(metric.pct, previous);

  return (
    <li className="coverage-metric">
      <div className="coverage-metric__top">
        <h4>{label}</h4>
        <span className={`coverage-metric__state coverage-metric__state--${passed ? 'passed' : 'failed'}`}>{passed ? 'Passed' : 'Failed'} threshold</span>
      </div>
      <div className="coverage-metric__numbers">
        <strong><AnimatedNumber value={metric.pct} decimals={2} />%</strong>
        <span><AnimatedNumber value={metric.covered} /> covered / <AnimatedNumber value={metric.total - metric.covered} /> uncovered</span>
      </div>
      <div
        className="coverage-metric__track"
        role="progressbar"
        aria-label={`${metric.pct.toFixed(2)} percent coverage; threshold ${metric.threshold} percent`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={metric.pct}
        aria-valuetext={`${metric.pct.toFixed(2)} percent; ${metric.covered.toLocaleString('en-GB')} of ${metric.total.toLocaleString('en-GB')} covered; threshold ${metric.threshold} percent`}
      >
        <span className={passed ? 'is-passed' : 'is-failed'} style={{ width: `${metric.pct}%` }} />
        <i style={{ left: `${metric.threshold}%` }} aria-hidden="true" />
      </div>
      <p className="coverage-metric__foot">
        <span>{metric.covered.toLocaleString('en-GB')} / {metric.total.toLocaleString('en-GB')} · threshold {metric.threshold}%</span>
        {delta ? <span>Change: {delta}</span> : <span>Change: Not published</span>}
      </p>
    </li>
  );
}

export default function CoverageSummary() {
  const { state, refresh, refreshing, canRefresh, refreshFailed } = useEngineeringStatus();
  const [selectedSource, setSelectedSource] = useState<SourceKey | 'latest'>('latest');
  const status = state.phase === 'ready' ? state.data : null;
  const latest = status ? newestSource(status) : null;
  const activeSource = selectedSource === 'latest' ? latest : selectedSource;
  const evidence = status && activeSource ? evidenceForSource(status, activeSource) : null;
  const history = useMemo(() => {
    if (!status || !activeSource) return [];
    const sourceHistory = status.coverage?.history[activeSource] ?? [];
    const all = evidence && !sourceHistory.some((point) => point.sha === evidence.sha) ? [evidence, ...sourceHistory] : sourceHistory;
    return all
      .filter((point) => point.branch === evidence?.branch && point.suite === evidence?.suite)
      .sort((a, b) => Date.parse(b.timestamp ?? '') - Date.parse(a.timestamp ?? ''))
      .slice(0, 5);
  }, [activeSource, evidence, status]);
  const previous = evidence ? history.find((point) => point.sha !== evidence.sha) : undefined;
  const referenceSha = status && evidence && activeSource ? currentReference(status, activeSource, evidence.branch) : null;
  const stale = Boolean(status?.stale || (referenceSha && evidence && referenceSha !== evidence.sha));
  const sources: SourceKey[] = status
    ? (['githubActions', 'jenkins'] as const).filter((key) => status.coverage?.[key])
    : [];
  const noDataState: CheckState = status?.sources && !status.sources.githubActions && !status.sources.jenkins ? 'unavailable' : 'not_run';

  return (
    <section className="coverage-summary" aria-labelledby="coverage-summary-heading">
      <header className="coverage-summary__header">
        <div>
          <p className="coverage-summary__eyebrow">c8 · Node.js test runner</p>
          <h3 id="coverage-summary-heading">Coverage Summary</h3>
          <p>Verified statements, branches, functions and lines from the CI coverage reports.</p>
        </div>
        <button type="button" className="coverage-refresh" onClick={refresh} disabled={!canRefresh} aria-label={refreshing ? 'Refreshing coverage evidence' : 'Refresh coverage evidence'}>
          {refreshing ? 'Refreshing…' : 'Refresh'}
        </button>
      </header>

      {state.phase === 'loading' ? <p className="coverage-notice" role="status">Loading verified coverage evidence…</p> : null}
      {state.phase === 'error' ? <p className="coverage-notice" role="status">Coverage evidence is unavailable right now.</p> : null}
      {state.phase === 'ready' && !evidence ? (
        <p className="coverage-notice" role="status">{status?.stale ? 'Stale' : noDataState === 'not_run' ? 'Not published' : 'Unavailable'}: no complete c8 coverage report is available yet.</p>
      ) : null}
      {evidence ? (
        <>
          {sources.length > 1 ? (
            <div className="coverage-source-switch" role="group" aria-label="Coverage evidence source">
              <button type="button" aria-pressed={activeSource === 'githubActions'} onClick={() => setSelectedSource('githubActions')}>GitHub Actions</button>
              <button type="button" aria-pressed={activeSource === 'jenkins'} onClick={() => setSelectedSource('jenkins')}>Jenkins</button>
              <button type="button" aria-pressed={selectedSource === 'latest'} onClick={() => setSelectedSource('latest')}>Latest report</button>
            </div>
          ) : null}
          <div className="coverage-summary__status">
            <span className={`coverage-status coverage-status--${evidence.coverageState}`}>{stale ? 'Stale' : STATUS_LABELS[evidence.coverageState]}</span>
            <span>Test execution: <strong>{STATUS_LABELS[evidence.testState]}</strong></span>
            {evidence.timestamp ? <time dateTime={evidence.timestamp}>Last verified {formatWhen(evidence.timestamp)}</time> : <span>Last verified: Not published</span>}
          </div>

          <ul className="coverage-metrics">
            {METRICS.map(({ key, label }) => (
              <MetricRow key={key} label={label} metric={evidence.metrics[key]} previous={previous?.metrics[key].pct} />
            ))}
          </ul>

          {history.length > 1 && activeSource ? <TrendChart history={history} source={SOURCE_LABEL[activeSource]} /> : <p className="coverage-notice">Historical trend: Not published for this source yet.</p>}

          <details className="coverage-details">
            <summary>Detailed coverage evidence and reports</summary>
            <dl>
              <div><dt>Source</dt><dd>{activeSource ? SOURCE_LABEL[activeSource] : 'Unavailable'}</dd></div>
              <div><dt>Workflow</dt><dd>{evidence.workflow}</dd></div>
              <div><dt>Suite</dt><dd>{evidence.suite}</dd></div>
              <div><dt>Branch</dt><dd>{evidence.branch ?? 'Not published'}</dd></div>
              <div><dt>Commit</dt><dd><code>{evidence.sha}</code></dd></div>
              <div><dt>Coverage threshold</dt><dd>{STATUS_LABELS[evidence.coverageState]} · thresholds read from .c8rc.json</dd></div>
            </dl>
            {evidence.reportUrl ? <a href={evidence.reportUrl} target="_blank" rel="noopener noreferrer">{activeSource === 'githubActions' ? 'Open CI run and downloadable c8, LCOV and HTML reports' : 'Open Jenkins-published coverage evidence'}<span className="sr-only"> (opens in a new tab)</span></a> : <p>Coverage report link: Not published.</p>}
          </details>
          {refreshFailed ? <p className="coverage-notice" role="status">The latest refresh failed; the last retrieved report remains visible.</p> : null}
          {status?.stale ? <p className="coverage-notice" role="status">The status service is stale; coverage data may need revalidation.</p> : null}
        </>
      ) : null}
    </section>
  );
}
