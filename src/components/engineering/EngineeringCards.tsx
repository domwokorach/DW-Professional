'use client';

import { ExternalLink, RefreshCw } from 'lucide-react';
import { isStale, formatWhen } from '@/lib/engineering/format';
import { REPO_URL, STATUS_LABELS, type CheckState, type EngineeringStatus, type ToolMetric, type ToolStatus, type WorkflowKey } from '@/lib/engineering/types';
import { TOOL_ORDER } from '@/lib/engineering/tools';
import { useEngineeringStatus } from './use-engineering-status';
import { TOOL_META } from './tool-meta';
import { EvidenceLink } from './EvidenceLink';
import StatusPill from './StatusPill';
import EngineeringSummary from './EngineeringSummary';
import CiCdPanel from './CiCdPanel';
import CoverageSummary from './CoverageSummary';

const COVERAGE_KEYS = new Set(['statements', 'branches', 'functions', 'lines']);
const TOOL_WORKFLOWS: Partial<Record<ToolStatus['id'], WorkflowKey[]>> = {
  eslint: ['ci'],
  typescript: ['ci'],
  unit: ['ci'],
  playwright: ['ci'],
  axe: ['ci', 'accessibility'],
  codeql: ['codeql'],
  sonar: ['sonar'],
  lighthouse: ['lighthouse'],
};

function MetricList({ metrics, label }: { metrics: ToolMetric[]; label: string }) {
  return metrics.length ? (
    <dl className="eng-actions-table__metrics" aria-label={label}>
      {metrics.map((metric) => <div key={metric.key}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}
    </dl>
  ) : <span className="eng-actions-table__missing">Not reported</span>;
}

function ToolRows({ status, loading, stale }: { status: EngineeringStatus | null; loading: boolean; stale: boolean }) {
  const tools = new Map((status?.tools ?? []).map((tool) => [tool.id, tool]));
  return (
    <tbody>
      {TOOL_ORDER.map((id) => {
        const meta = TOOL_META.find((candidate) => candidate.id === id);
        const tool = tools.get(id) ?? null;
        const state: CheckState | 'checking' = loading ? 'checking' : tool?.state ?? 'unavailable';
        const metrics = tool?.metrics ?? [];
        const tests = metrics.filter((metric) => !COVERAGE_KEYS.has(metric.key));
        const coverage = metrics.filter((metric) => COVERAGE_KEYS.has(metric.key));
        const workflows = (TOOL_WORKFLOWS[id] ?? []).map((key) => status?.actions?.workflows[key]).filter((workflow) => workflow?.workflowUrl);
        return (
          <tr key={id} data-tool={id}>
            <th scope="row">
              <span className="eng-actions-table__name">{tool?.name ?? meta?.name ?? id}</span>
              <span className="eng-actions-table__category">{tool?.category ?? meta?.category ?? 'Testing tool'}</span>
            </th>
            <td><StatusPill state={state} stale={stale && !loading} label={tool?.label} /></td>
            <td><MetricList metrics={tests} label={`${tool?.name ?? meta?.name ?? id} test results`} /></td>
            <td><MetricList metrics={coverage} label={`${tool?.name ?? meta?.name ?? id} coverage`} /></td>
            <td>{tool?.durationMs == null ? 'Not reported' : `${Math.round(tool.durationMs / 1000)} s`}</td>
            <td>{tool?.sha ? <EvidenceLink href={`${REPO_URL}/commit/${tool.sha}`}><code>{tool.shortSha ?? tool.sha.slice(0, 7)}</code></EvidenceLink> : 'Not reported'}</td>
            <td>{tool?.branch ?? 'Not reported'}</td>
            <td>{tool?.executedAt ? <time dateTime={tool.executedAt}>{formatWhen(tool.executedAt)}</time> : 'Not reported'}</td>
            <td>
              <span className="eng-actions-table__links">
                {tool?.jobUrl && <EvidenceLink href={tool.jobUrl}>{tool.jobId ? 'Job' : 'Run'}</EvidenceLink>}
                {tool?.reportUrl && tool.reportUrl !== tool.jobUrl && tool.reportUrl !== tool.runUrl && <EvidenceLink href={tool.reportUrl}>Report</EvidenceLink>}
                {workflows.map((workflow) => <EvidenceLink key={workflow?.key} href={workflow?.workflowUrl ?? ''}>Workflow</EvidenceLink>)}
                {!tool?.jobUrl && !tool?.reportUrl && !workflows.length && <span className="eng-actions-table__missing">Not published</span>}
              </span>
            </td>
          </tr>
        );
      })}
    </tbody>
  );
}

export default function EngineeringCards() {
  const { state, refresh, refreshing, canRefresh, refreshFailed } = useEngineeringStatus();
  const status = state.phase === 'ready' ? state.data : null;
  const loading = state.phase === 'loading';
  const stale = Boolean(status && isStale(status));
  const tools = status?.tools ?? [];

  return (
    <>
      <EngineeringSummary status={status} tools={tools} loading={loading} stale={stale} total={TOOL_META.length} />
      <section className="eng-actions-table-section" aria-labelledby="eng-actions-table-heading" aria-busy={loading}>
        <header className="eng-actions-table__header">
          <div>
            <h3 id="eng-actions-table-heading">Testing and quality tools</h3>
            <p>Every result is attributed to its GitHub Actions run and tested commit. Missing metrics remain unpublished, not zero.</p>
          </div>
          <button type="button" className="eng-actions-refresh" onClick={refresh} disabled={!canRefresh} aria-label={refreshing ? 'Refreshing GitHub Actions evidence' : 'Refresh GitHub Actions evidence'}>
            <RefreshCw size={15} aria-hidden="true" />{refreshing ? 'Refreshing…' : 'Refresh'}
          </button>
        </header>
        {loading ? <p className="eng-actions-notice" role="status">Loading verified GitHub Actions evidence…</p> : null}
        {state.phase === 'error' ? <p className="eng-actions-notice" role="status">GitHub Actions evidence is unavailable right now.</p> : null}
        {refreshFailed ? <p className="eng-actions-notice" role="status">The latest refresh failed; the last retrieved results remain visible.</p> : null}
        {stale ? <p className="eng-actions-notice" role="status">These are stale results. Refresh to request current GitHub Actions evidence.</p> : null}
        <div className="eng-actions-table-wrap" role="region" aria-label="GitHub Actions testing and quality results" tabIndex={0}>
          <table className="eng-actions-table">
            <caption>GitHub Actions testing tools and their latest master-branch evidence</caption>
            <thead>
              <tr><th scope="col">Tool</th><th scope="col">Status</th><th scope="col">Test results</th><th scope="col">Coverage</th><th scope="col">Duration</th><th scope="col">Commit</th><th scope="col">Branch</th><th scope="col">Last execution</th><th scope="col">Evidence</th></tr>
            </thead>
            <ToolRows status={status} loading={loading} stale={stale} />
          </table>
        </div>
        <p className="eng-actions-table__source">Reporting source: GitHub Actions · Branch: master · Last verified: {status ? <time dateTime={status.fetchedAt}>{formatWhen(status.fetchedAt)}</time> : 'Not available'}{stale ? ` · ${STATUS_LABELS.stale}` : ''}</p>
      </section>
      <CiCdPanel status={status} loading={loading} stale={stale} />
      <CoverageSummary state={state} refreshFailed={refreshFailed} />
      <div className="eng-cicd-links">
        <a className="eng-link" href={`${REPO_URL}/actions`} target="_blank" rel="noopener noreferrer">
          GitHub Actions<ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </>
  );
}
