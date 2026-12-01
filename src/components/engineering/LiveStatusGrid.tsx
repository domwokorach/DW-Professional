'use client';

import { CircleCheck, FlaskConical, GitBranch, GitCommitHorizontal, Rocket, Workflow } from 'lucide-react';
import { ciHeadline, testBreakdown } from '@/lib/engineering/dashboard';
import { describeScope, selectTestReport, showActionsCard } from '@/lib/engineering/format';
import type { Check, EngineeringStatus } from '@/lib/engineering/types';
import StatusCard from './StatusCard';

const NOT_PUBLISHED = <p className="eng-stat__muted">Not published</p>;

/** The six Live status cards. GitHub Actions and Jenkins are separate cards and never change each other's verdict. */
export default function LiveStatusGrid({ status, loading, stale }: { status: EngineeringStatus | null; loading: boolean; stale: boolean }) {
  const state = (c: Check | undefined) => (loading ? 'checking' : c?.state ?? 'unavailable');
  const ci = status?.ci;
  const ciText = ci ? ciHeadline(ci) : null;
  const report = selectTestReport(status);
  const breakdown = testBreakdown(report?.tests);
  const jr = status?.jenkinsReport ?? null;
  const scope = jr && status ? describeScope(jr, status.provenance) : null;
  const success = lastSuccess(status);

  return (
    <ul className="eng-stats" aria-label="Live engineering status">
      {/* Developer diagnostics only: the public page reports from Jenkins and never shows GitHub Actions (see publicStatus). */}
      {showActionsCard(status) && (
        <StatusCard index={0} icon={GitBranch} brand="githubActions" title="GitHub Actions CI" state={state(ci)} stale={stale} when={ci?.updatedAt} evidence={ci?.url ? { href: ci.url, label: 'Workflow run' } : null}>
          {ciText?.headline ? <p>{ciText.headline}</p> : loading ? null : <p className="eng-stat__muted">No run details reported</p>}
          {ciText?.detail && (
            <details className="eng-stat__details">
              <summary>Full diagnostic</summary>
              <p>{ciText.detail}</p>
            </details>
          )}
        </StatusCard>
      )}

      <StatusCard index={1} icon={CircleCheck} title="Last successful build" when={success?.at} whenLabel="Completed" evidence={success ? { href: success.href, label: 'Evidence' } : null}>
        {success ? (
          <>
            <p className="eng-stat__metric">{success.title}</p>
            <p className="eng-stat__meta">{success.source}{success.sha && <> · <code>{success.sha}</code></>}</p>
            {success.scope && <p className="eng-stat__note">{success.scope}</p>}
          </>
        ) : loading ? null : <p className="eng-stat__muted">No successful build found</p>}
      </StatusCard>

      <StatusCard index={2} icon={GitCommitHorizontal} title="Latest commit" when={status?.commit?.committedAt} whenLabel="Committed" evidence={status?.commit ? { href: status.commit.url, label: 'Commit' } : null}>
        {status?.commit ? (
          <>
            <p className="eng-stat__metric"><code>{status.commit.shortSha}</code></p>
            <p className="eng-stat__meta eng-stat__clamp">{status.commit.message}</p>
          </>
        ) : loading ? null : <p className="eng-stat__muted">Not available</p>}
      </StatusCard>

      <StatusCard index={3} icon={Rocket} brand="vercel" title="Production deployment" state={state(status?.deployment)} stale={stale} when={status?.deployment.updatedAt} evidence={status?.deployment.url ? { href: status.deployment.url, label: 'Deployment' } : null}>
        {status?.deployment.detail ? <p>Vercel · {status.deployment.detail}</p> : loading ? null : <p className="eng-stat__muted">No deployment details reported</p>}
        {status?.provenance?.deployed && <p className="eng-stat__meta">Commit <code>{status.provenance.deployed.shortSha}</code></p>}
      </StatusCard>

      <StatusCard index={4} icon={Workflow} brand="jenkins" title="Jenkins CI/CD" state={state(status?.jenkins)} stale={stale} when={jr?.finishedAt ?? status?.jenkins.updatedAt} whenLabel="Completed" evidence={jr?.evidenceUrl ? { href: jr.evidenceUrl, label: 'Tested commit' } : null}>
        {jr ? (
          <>
            <p className="eng-stat__metric">Build #{jr.build}</p>
            <p className="eng-stat__meta">{jr.sha && <><code>{jr.sha.slice(0, 7)}</code></>}{jr.branch && <> on <code>{jr.branch}</code></>}</p>
            {scope && scope.scope !== 'unknown' && <p className="eng-stat__note">{scope.label}</p>}
          </>
        ) : status?.jenkins.detail ? <p>{status.jenkins.detail}</p> : null}
      </StatusCard>

      <StatusCard
        index={5}
        icon={FlaskConical}
        title="Tests and coverage"
        state={loading ? 'checking' : !report ? 'not_configured' : report.tests.failed > 0 || !report.complete ? 'failed' : breakdown?.rate === null ? 'unavailable' : 'passed'}
        stale={stale}
        when={report?.completedAt}
        whenLabel="Published"
        evidence={report?.evidenceUrl ? { href: report.evidenceUrl, label: 'Source commit' } : null}
      >
        {report && breakdown ? (
          <>
            <p className="eng-stat__metric">
              {report.tests.passed}<span className="eng-stat__unit">/{report.tests.total} passed{breakdown.rate !== null && ` · ${breakdown.rate}%`}</span>
              <span className="eng-stat__sep" aria-hidden="true" />
              {report.coverage.lines}%<span className="eng-stat__unit"> lines</span>
            </p>
            <p className="eng-stat__meta">
              {report.source === 'jenkins' ? `Jenkins #${report.build}` : 'GitHub Actions (master)'}
              {report.branch && <> · <code>{report.branch}</code></>}
              {' · '}{report.tests.failed} failed · {report.tests.skipped} skipped{!report.complete && ' · incomplete report'}
            </p>
          </>
        ) : loading ? null : NOT_PUBLISHED}
      </StatusCard>
    </ul>
  );
}

/** The newer of the two sources' last successful builds, named by source; never merged. */
function lastSuccess(status: EngineeringStatus | null) {
  const gh = status?.lastSuccessfulBuild;
  const jk = status?.jenkinsLastSuccessful;
  const jenkinsNewer = Boolean(jk?.finishedAt && (!gh || Date.parse(jk.finishedAt) > Date.parse(gh.at)));
  if (jk && jenkinsNewer) {
    const href = jk.links?.overview ?? jk.evidenceUrl;
    if (!href) return null;
    const scope = describeScope(jk, status?.provenance);
    return { title: `Jenkins #${jk.build}`, source: 'Jenkins', sha: jk.sha?.slice(0, 7) ?? null, at: jk.finishedAt, href, scope: scope.scope === 'unknown' ? null : scope.label };
  }
  if (gh) return { title: 'GitHub Actions', source: 'GitHub Actions · master', sha: gh.sha.slice(0, 7), at: gh.at, href: gh.url, scope: null };
  return null;
}
