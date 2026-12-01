'use client';

import { Accessibility, CircleCheck, FlaskConical, GitBranch, GitCommitHorizontal, ListChecks, Rocket, ScanSearch, ShieldCheck, Workflow, type LucideIcon } from 'lucide-react';
import { ciAccessibilityCheck, combineStates, overallState } from '@/lib/engineering/actions';
import { selectTestReport, testingStatus } from '@/lib/engineering/format';
import { REPO_URL, STATUS_LABELS, type Check, type EngineeringStatus, type WorkflowKey } from '@/lib/engineering/types';
import CoverageChart from './CoverageChart';
import StatusCard from './StatusCard';
import StatusPill from './StatusPill';
import TestingPreview from './TestingPreview';
import WorkflowCard from './WorkflowCard';

const WORKFLOW_CARDS: { key: WorkflowKey; title: string; icon: LucideIcon; summary: string; checksLabel?: string }[] = [
  { key: 'ci', title: 'CI', icon: Workflow, summary: 'Lint, type checks, tests, browser tests, production build, Expo bundles and the design-token build, from the latest master run.' },
  { key: 'accessibility', title: 'Accessibility', icon: Accessibility, summary: 'Standalone axe-core audit of the live site. Separate from the axe checks that run inside CI.', checksLabel: 'Audit job' },
  { key: 'security', title: 'Security', icon: ShieldCheck, summary: 'Dependency audit, repository hygiene and dependency review.' },
  { key: 'codeql', title: 'CodeQL', icon: ScanSearch, summary: 'Static analysis of JavaScript and TypeScript. A passing run is not proof that no vulnerabilities exist.', checksLabel: 'Analysis job' },
  { key: 'deployment', title: 'Deployment verification', icon: Rocket, summary: 'Smoke tests against the deployed site after Vercel reports a successful production deployment.', checksLabel: 'Smoke test job' },
];

const Group = ({ id, title, children, className }: { id: string; title: string; children: React.ReactNode; className?: string }) => (
  <section aria-labelledby={id} className="eng-group-block">
    <h4 id={id} className="eng-sub">{title}</h4>
    <ul className={`eng-stats${className ? ` ${className}` : ''}`}>{children}</ul>
  </section>
);

/**
 * Live status. GitHub Actions is the primary public source and is shown first, workflow by workflow; Jenkins has its own
 * collapsible section elsewhere and never changes a card here. The repository HEAD is read independently of every run.
 */
export default function LiveStatusGrid({ status, loading, stale }: { status: EngineeringStatus | null; loading: boolean; stale: boolean }) {
  const cardState = (c: Check | undefined) => (loading ? 'checking' : c?.state ?? 'unavailable');
  const actions = status?.actions ?? null;
  const head = actions?.head ?? null;
  const good = status?.lastSuccessfulBuild ?? null;
  const testing = testingStatus(status);
  const report = selectTestReport(status);
  const ciEvidence = actions?.workflows.ci ?? null;
  const axeInCi = ciAccessibilityCheck(ciEvidence);
  const overall = actions ? overallState(actions.workflows) : 'unavailable';
  const passing = actions ? Object.values(actions.workflows).filter((w) => w?.check.state === 'passed').length : 0;
  const total = WORKFLOW_CARDS.length;
  const goodIsHead = Boolean(good && head && good.sha === head.sha);

  return (
    <div className="eng-live__groups" aria-label="Live engineering status">
      <Group id="eng-g-summary" title="Latest evidence" className="eng-stats--4">
        <StatusCard index={0} icon={CircleCheck} brand="githubActions" title="Latest successful CI run" when={good?.at} whenLabel="Completed" evidence={good ? { href: good.url, label: 'Workflow run' } : null}>
          {good ? (
            <>
              <p className="eng-stat__metric"><code>{good.sha.slice(0, 7)}</code></p>
              <p className="eng-stat__note">{!head ? 'Latest master commit could not be confirmed.' : goodIsHead ? 'This is the latest commit on master.' : `Older than master (${head.shortSha}); it does not verify the latest commit.`}</p>
            </>
          ) : loading ? null : <p className="eng-stat__muted">No successful CI run found</p>}
        </StatusCard>

        <StatusCard index={1} icon={GitCommitHorizontal} brand="github" title="Latest commit" when={status?.commit?.committedAt || null} whenLabel="Committed" evidence={status?.commit ? { href: status.commit.url, label: 'Commit' } : null}>
          {status?.commit ? (
            <>
              <p className="eng-stat__metric"><code>{status.commit.shortSha}</code></p>
              <p className="eng-stat__meta eng-stat__clamp">{status.commit.message}</p>
              <p className="eng-stat__note">Read from master itself, not from any workflow run.</p>
            </>
          ) : loading ? null : <p className="eng-stat__muted">Not available</p>}
        </StatusCard>

        <StatusCard index={2} icon={Rocket} brand="vercel" title="Production deployment" state={cardState(status?.deployment)} stale={stale} when={status?.deployment.updatedAt} evidence={status?.deployment.url ? { href: status.deployment.url, label: 'Deployment' } : null}>
          {status?.deployment.detail ? <p>Vercel · {status.deployment.detail}</p> : loading ? null : <p className="eng-stat__muted">No deployment details reported</p>}
          {status?.provenance?.deployed && <p className="eng-stat__meta">Commit <code>{status.provenance.deployed.shortSha}</code>{head && status.provenance.deployed.sha !== head.sha && <> · master is at <code>{head.shortSha}</code></>}</p>}
        </StatusCard>

        <StatusCard index={3} icon={GitBranch} brand="githubActions" title="GitHub Actions" state={loading ? 'checking' : overall} stale={stale} when={status?.fetchedAt} whenLabel="Checked" evidence={{ href: `${REPO_URL}/actions`, label: 'All workflows' }}>
          {actions ? (
            <>
              <p className="eng-stat__metric">{passing} of {total}</p>
              <p className="eng-stat__note">workflows passed for the commit they verify. Stale, failed and unavailable results are not counted.</p>
            </>
          ) : loading ? null : <p className="eng-stat__muted">GitHub Actions results are unavailable</p>}
        </StatusCard>
      </Group>

      <Group id="eng-g-workflows" title="GitHub Actions workflows">
        {WORKFLOW_CARDS.map((w, i) => (
          <WorkflowCard
            key={w.key}
            index={4 + i}
            icon={w.icon}
            title={w.title}
            summary={w.summary}
            checksLabel={w.checksLabel}
            loading={loading}
            stale={stale}
            evidence={actions?.workflows[w.key] ?? null}
          >
            {w.key === 'accessibility' && axeInCi && (
              <p className="eng-stat__note">Also inside CI, separately: <strong>{axeInCi.label}</strong> <StatusPill state={axeInCi.state} />. Violation counts are not published to this page; the run&apos;s accessibility-reports artefact holds the detail.</p>
            )}
            {w.key === 'ci' && ciEvidence && ciEvidence.check.state === 'passed' && <p className="eng-stat__note">Overall result {STATUS_LABELS[combineStates(ciEvidence.checks.map((c) => c.state))].toLowerCase()} across {ciEvidence.checks.length} reported checks.</p>}
          </WorkflowCard>
        ))}
      </Group>

      <Group id="eng-g-tests" title="Quality evidence" className="eng-stats--2">
        <StatusCard
          index={9}
          icon={FlaskConical}
          brand="githubActions"
          title="Automated testing"
          state={loading ? 'checking' : testing.state}
          label={loading ? undefined : testing.label}
          stale={stale}
          when={report?.completedAt}
          whenLabel="Published"
          evidence={report?.evidenceUrl ? { href: report.evidenceUrl, label: 'Source commit' } : null}
        >
          <TestingPreview status={status} loading={loading} />
        </StatusCard>

        <StatusCard index={10} icon={ListChecks} brand="githubActions" title="Tests and coverage" when={report?.completedAt} whenLabel="Published" evidence={report?.runUrl ? { href: report.runUrl, label: 'Report run' } : null}>
          {loading ? <p className="eng-stat__muted" role="status">Checking coverage…</p> : (
            <>
              <p className="eng-stat__note">{report ? `Published for ${report.sha.slice(0, 7)} by the CI test job.` : 'No coverage report has been published.'} Coverage is code executed by the tests; it is not the pass rate.</p>
              <CoverageChart coverage={report?.coverage ?? null} source="GitHub Actions" thresholds={actions?.thresholds ?? null} />
            </>
          )}
        </StatusCard>
      </Group>
    </div>
  );
}
