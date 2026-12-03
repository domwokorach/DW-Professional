'use client';

import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronRight, Circle, Clock, GitBranch, GitCommitHorizontal, Timer, XCircle } from 'lucide-react';
import { useState } from 'react';
import { formatWhen } from '@/lib/engineering/format';
import { REPO_URL, STATUS_LABELS, type CheckState, type EngineeringStatus, type ProductionDeploymentInfo, type WorkflowCheck, type WorkflowEvidence, type WorkflowKey } from '@/lib/engineering/types';
import { stateFromVercel } from '@/lib/engineering/parse';
import StatusPill from './StatusPill';

const WORKFLOW_LABELS: Record<WorkflowKey, string> = {
  ci: 'Continuous Integration',
  accessibility: 'Accessibility Audit',
  security: 'Security & Dependency Audit',
  codeql: 'CodeQL Analysis',
  deployment: 'Deployment Verification',
};

const WORKFLOW_DETAILS: Record<WorkflowKey, string> = {
  ci: 'Lint, type-check, unit, integration, Playwright, coverage and build on every push to master.',
  accessibility: 'axe-core checks on both themes and viewports against the live production URL.',
  security: 'npm audit, Dependabot alerts and dependency review on every pull request.',
  codeql: 'GitHub CodeQL static analysis for security vulnerabilities.',
  deployment: 'Production smoke tests after every Vercel deployment.',
};

function durationLabel(ms: number | null | undefined): string {
  if (!ms) return '';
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
    <li className={`cicd-row cicd-row--${state}`}>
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
        </span>
        <span className="cicd-row__actions">
          {evidence?.runUrl && (
            <a className="eng-evidence" href={evidence.runUrl} target="_blank" rel="noopener noreferrer">
              View run<ArrowUpRight size={12} strokeWidth={1.75} aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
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
  const KEYS: WorkflowKey[] = ['ci', 'accessibility', 'security', 'codeql', 'deployment'];

  if (loading) {
    return (
      <section className="eng-panel" aria-labelledby="cicd-heading" aria-busy="true">
        <h3 id="cicd-heading" className="eng-panel__title">CI/CD Pipelines</h3>
        <ul className="cicd-list" role="list">
          {KEYS.map((k) => <li key={k} className="cicd-row cicd-row--skeleton" aria-hidden="true"><div className="eng-skeleton" /></li>)}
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
      <p className="eng-panel__intro">GitHub Actions workflows verified against the master branch, plus Vercel production deployment status.</p>
      <ul className="cicd-list" role="list">
        {KEYS.map((k) => (
          <WorkflowRow key={k} wkey={k} evidence={workflows?.[k] ?? null} />
        ))}
      </ul>
      {status && <VercelCard status={status} />}
    </section>
  );
}
