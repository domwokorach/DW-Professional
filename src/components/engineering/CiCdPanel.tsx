'use client';

import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronRight, Circle, Clock, GitBranch, GitCommitHorizontal, Timer, XCircle } from 'lucide-react';
import { useState } from 'react';
import { formatWhen } from '@/lib/engineering/format';
import { REPO_URL, STATUS_LABELS, type CheckState, type EngineeringStatus, type ProductionDeploymentInfo, type WorkflowCheck, type WorkflowEvidence, type WorkflowKey } from '@/lib/engineering/types';
import { stateFromVercel } from '@/lib/engineering/parse';
import StatusPill from './StatusPill';

const WORKFLOW_LABELS: Record<WorkflowKey, string> = {
  ci: 'Continuous Integration',
  security: 'Security & Dependency Audit',
  codeql: 'CodeQL Analysis',
  lighthouse: 'Lighthouse CI',
  sonar: 'SonarQube',
};

const WORKFLOW_DETAILS: Record<WorkflowKey, string> = {
  ci: 'Lint, type-check, unit, integration, Playwright, coverage and build on every push to master.',
  security: 'npm audit, Dependabot alerts and dependency review on every pull request.',
  codeql: 'GitHub CodeQL static analysis for security vulnerabilities.',
  lighthouse: 'Mobile and desktop performance reports published by the workflow.',
  sonar: 'SonarQube analysis and quality-gate result.',
};

const HIDDEN_WORKFLOW_KEYS = new Set(['ci', 'lighthouse']);
const WORKFLOW_KEYS = Object.keys(WORKFLOW_LABELS).filter((key): key is WorkflowKey => key in WORKFLOW_LABELS);
const VISIBLE_WORKFLOW_KEYS = WORKFLOW_KEYS.filter((key) => !HIDDEN_WORKFLOW_KEYS.has(key));

function durationLabel(ms: number | null | undefined): string {
  if (ms == null || !Number.isFinite(ms) || ms < 0) return '';
  if (ms < 1000) return `${ms}ms`;
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s}s`;
  return `${Math.floor(s / 60)}m ${s % 60}s`;
}

function CheckIcon({ state }: { state: CheckState }) {
  if (state === 'passed') return <CheckCircle2 size={14} strokeWidth={1.75} className="cicd-check__icon cicd-check__icon--passed" aria-hidden="true" />;
  if (state === 'failed') return <XCircle size={14} strokeWidth={1.75} className="cicd-check__icon cicd-check__icon--failed" aria-hidden="true" />;
  return <Circle size={14} strokeWidth={1.75} className="cicd-check__icon cicd-check__icon--neutral" aria-hidden="true" />;
}

function WorkflowSteps({ checks }: { checks: WorkflowCheck[] }) {
  if (!checks.length) return <p className="eng-muted" style={{ marginTop: 8 }}>No step details reported.</p>;
  return (
    <ul className="cicd-steps" role="list">
      {checks.map((c) => (
        <li key={c.id} className="cicd-step">
          <CheckIcon state={c.state} />
          <span className="cicd-step__label">{c.label}</span>
          <span className="cicd-step__state" aria-label={STATUS_LABELS[c.state]}>{STATUS_LABELS[c.state]}</span>
          {c.durationMs != null && <span className="cicd-step__dur">{durationLabel(c.durationMs)}</span>}
          {c.jobUrl && (
            <a className="eng-evidence" href={c.jobUrl} target="_blank" rel="noopener noreferrer" aria-label={`${c.label} job on GitHub (opens in a new tab)`}>
              Job<ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

function WorkflowRow({ wkey, evidence }: { wkey: WorkflowKey; evidence: WorkflowEvidence | null }) {
  const [expanded, setExpanded] = useState(false);
  const state: CheckState = evidence?.check.state ?? 'unavailable';
  const checks = evidence?.checks ?? [];
  const hasSteps = checks.length > 0;

  return (
    <li className={`cicd-row cicd-row--${state}`} data-workflow={wkey}>
      <div className="cicd-row__head">
        <StatusPill state={state} />
        <span className="cicd-row__name">{WORKFLOW_LABELS[wkey]}</span>
        <span className="cicd-row__meta">
          {evidence?.shortSha && (
            <a className="eng-evidence" href={`${REPO_URL}/commit/${evidence.sha}`} target="_blank" rel="noopener noreferrer" aria-label={`Commit ${evidence.shortSha} (opens in a new tab)`}>
              <GitCommitHorizontal size={12} strokeWidth={1.75} aria-hidden="true" />{evidence.shortSha}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {evidence?.branch && <span className="cicd-row__branch"><GitBranch size={12} strokeWidth={1.75} aria-hidden="true" />{evidence.branch}</span>}
          {evidence?.updatedAt && <span className="cicd-row__when"><Clock size={12} strokeWidth={1.75} aria-hidden="true" />{formatWhen(evidence.updatedAt)}</span>}
          <span className="cicd-row__when"><Timer size={12} strokeWidth={1.75} aria-hidden="true" />{durationLabel(evidence?.durationMs) || 'Duration not reported'}</span>
        </span>
        <span className="cicd-row__actions">
          {evidence?.workflowUrl && (
            <a className="eng-evidence" href={evidence.workflowUrl} target="_blank" rel="noopener noreferrer">
              Workflow<ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {evidence?.runUrl && (
            <a className="eng-evidence" href={evidence.runUrl} target="_blank" rel="noopener noreferrer">
              View run<ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {evidence?.reportUrl && (
            <a className="eng-evidence" href={evidence.reportUrl} target="_blank" rel="noopener noreferrer">
              Report<ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          {hasSteps && (
            <button
              type="button"
              className="cicd-expand"
              aria-expanded={expanded}
              aria-label={expanded ? `Collapse ${WORKFLOW_LABELS[wkey]} steps` : `Expand ${WORKFLOW_LABELS[wkey]} steps`}
              onClick={() => setExpanded((x) => !x)}
            >
              {expanded ? <ChevronDown size={14} strokeWidth={2} aria-hidden="true" /> : <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />}
              {expanded ? 'Collapse' : `${checks.length} step${checks.length !== 1 ? 's' : ''}`}
            </button>
          )}
        </span>
      </div>
      <p className="cicd-row__detail">{WORKFLOW_DETAILS[wkey]}</p>
      {expanded && <WorkflowSteps checks={checks} />}
    </li>
  );
}

function WorkflowHistory({ status }: { status: EngineeringStatus | null }) {
  const history = (status?.actions?.history ?? []).filter((item) => !HIDDEN_WORKFLOW_KEYS.has(item.key));
  if (!history.length) return null;

  return (
    <details className="cicd-history">
      <summary>Recent workflow history ({history.length} runs)</summary>
      {history.length ? (
        <div className="cicd-history__wrap">
          <table className="cicd-history__table">
            <caption>Recent GitHub Actions workflow runs on master</caption>
            <thead><tr><th scope="col">Workflow</th><th scope="col">Status</th><th scope="col">Commit</th><th scope="col">Branch</th><th scope="col">Last execution</th><th scope="col">Duration</th><th scope="col">Evidence</th></tr></thead>
            <tbody>
              {history.map((item) => (
                <tr key={`${item.key}-${item.runUrl}`}>
                  <th scope="row">{WORKFLOW_LABELS[item.key]}</th>
                  <td><StatusPill state={item.state} /></td>
                  <td><a className="eng-evidence" href={`${REPO_URL}/commit/${item.sha}`} target="_blank" rel="noopener noreferrer"><code>{item.sha.slice(0, 7)}</code><span className="sr-only"> (opens in a new tab)</span></a></td>
                  <td>{item.branch ?? 'Not reported'}</td>
                  <td>{formatWhen(item.updatedAt)}</td>
                  <td>{durationLabel(item.durationMs) || 'Not reported'}</td>
                  <td><a className="eng-evidence" href={item.runUrl} target="_blank" rel="noopener noreferrer">Run<ArrowUpRight size={12} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <p className="eng-muted">No recent workflow runs were returned by GitHub Actions.</p>}
    </details>
  );
}

function VercelCard({ status }: { status: EngineeringStatus }) {
  const dep = status.deployment;
  const evidence = status.deploymentEvidence;
  const active = evidence?.active ?? null;
  const latest = evidence?.latestAttempt ?? null;
  const activeVerified = Boolean(active && active.vercelState === 'READY' && evidence?.domain.available && evidence.domain.deploymentId === active.id);
  const activeState: CheckState = activeVerified ? 'passed' : 'unavailable';
  const latestPresentation = stateFromVercel(latest?.vercelState ?? undefined);

  const deploymentFacts = (deployment: ProductionDeploymentInfo | null, isActive = false) => {
    if (!deployment) return null;
    const displayedState = isActive && !activeVerified ? 'unavailable' : deployment.state;
    const displayedLabel = isActive && !activeVerified ? 'Unavailable' : stateFromVercel(deployment.vercelState ?? undefined).label;
    return (
      <dl className="cicd-vercel__facts">
        <dt>Status</dt><dd><StatusPill state={displayedState} label={displayedLabel} /></dd>
        {deployment.sha && <><dt>Commit</dt><dd><a className="eng-evidence" href={`${REPO_URL}/commit/${deployment.sha}`} target="_blank" rel="noopener noreferrer"><GitCommitHorizontal size={12} aria-hidden="true" />{deployment.sha.slice(0, 7)}<span className="sr-only"> (opens in a new tab)</span></a></dd></>}
        {deployment.branch && <><dt>Branch</dt><dd>{deployment.branch}</dd></>}
        {deployment.createdAt && <><dt>Created</dt><dd>{formatWhen(deployment.createdAt)}</dd></>}
        {deployment.completedAt && <><dt>Completed</dt><dd>{formatWhen(deployment.completedAt)}</dd></>}
        <dt>Duration</dt><dd>{durationLabel(deployment.durationMs) || 'Not reported'}</dd>
        {deployment.url && <><dt>Deployment URL</dt><dd><a className="eng-evidence" href={deployment.url} target="_blank" rel="noopener noreferrer">{deployment.url}<ArrowUpRight size={12} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></dd></>}
        {deployment.inspectorUrl && <><dt>Evidence</dt><dd><a className="eng-evidence" href={deployment.inspectorUrl} target="_blank" rel="noopener noreferrer">Vercel deployment logs<ArrowUpRight size={12} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></dd></>}
      </dl>
    );
  };

  return (
    <div className={`cicd-vercel cicd-vercel--${activeState}`}>
      <div className="cicd-vercel__head">
        <span className="cicd-vercel__label">Vercel Production</span>
        <StatusPill state={activeState} label={activeVerified ? 'Passed' : 'Unavailable'} />
      </div>
      <p className="cicd-vercel__detail">{activeVerified ? 'The active Vercel deployment owns the production alias and the public site returned a successful response.' : evidence?.detail ?? dep.detail ?? 'Production deployment evidence is unavailable.'}</p>
      <dl className="cicd-vercel__facts">
        <dt>Production URL</dt><dd><a className="eng-evidence" href={evidence?.domain.url ?? 'https://www.dominicwokorach.me/en-gb'} target="_blank" rel="noopener noreferrer">www.dominicwokorach.me/en-gb<ArrowUpRight size={12} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a></dd>
        <dt>Domain availability</dt><dd>{evidence?.domain.available == null ? 'Unavailable' : evidence.domain.available ? `Available${evidence.domain.statusCode ? ` (HTTP ${evidence.domain.statusCode})` : ''}` : `Unavailable${evidence.domain.statusCode ? ` (HTTP ${evidence.domain.statusCode})` : ''}`}</dd>
        {evidence?.verifiedAt && <><dt><Timer size={12} aria-hidden="true" />Last verified</dt><dd>{formatWhen(evidence.verifiedAt)}</dd></>}
        {!evidence?.verifiedAt && evidence?.domain.checkedAt && <><dt><Timer size={12} aria-hidden="true" />Domain checked</dt><dd>{formatWhen(evidence.domain.checkedAt)}</dd></>}
      </dl>
      <section className="cicd-vercel__section" aria-label="Active production deployment">
        <div className="cicd-vercel__subhead"><strong>Active production deployment</strong><StatusPill state={activeState} label={activeVerified ? 'Passed' : 'Unavailable'} /></div>
        {deploymentFacts(active, true) ?? <p className="cicd-vercel__detail">No active production deployment could be verified.</p>}
      </section>
      <section className="cicd-vercel__section" aria-label="Latest production deployment attempt">
        <div className="cicd-vercel__subhead"><strong>Latest production deployment attempt</strong><StatusPill state={latest?.state ?? 'unavailable'} label={latest ? latestPresentation.label : 'Unavailable'} /></div>
        {deploymentFacts(latest) ?? <p className="cicd-vercel__detail">{dep.detail ?? 'No production deployment attempts were returned by Vercel.'}</p>}
      </section>
    </div>
  );
}

export default function CiCdPanel({ status, loading, stale }: { status: EngineeringStatus | null; loading: boolean; stale: boolean }) {
  const workflows = status?.actions?.workflows;

  if (loading) {
    return (
      <section className="eng-panel" aria-labelledby="cicd-heading" aria-busy="true">
        <h3 id="cicd-heading" className="eng-panel__title">CI/CD Pipelines</h3>
        <ul className="cicd-list" role="list">
          {VISIBLE_WORKFLOW_KEYS.map((k) => <li key={k} className="cicd-row cicd-row--skeleton" aria-hidden="true"><div className="eng-skeleton" /></li>)}
        </ul>
      </section>
    );
  }

  return (
    <section className="eng-panel" aria-labelledby="cicd-heading">
      <div className="eng-panel__bar">
        <h3 id="cicd-heading" className="eng-panel__title">CI/CD Pipelines</h3>
        {stale && <span className="eng-pill eng-pill--stale"><span className="eng-pill__dot" aria-hidden="true" />Stale data</span>}
      </div>
      <p className="eng-panel__intro">GitHub Actions workflows verified against the master branch, plus separate Vercel production deployment evidence.</p>
      <ul className="cicd-list" role="list">
        {VISIBLE_WORKFLOW_KEYS.map((k) => (
          <WorkflowRow key={k} wkey={k} evidence={workflows?.[k] ?? null} />
        ))}
      </ul>
      <WorkflowHistory status={status} />
      {status && <VercelCard status={status} />}
    </section>
  );
}
