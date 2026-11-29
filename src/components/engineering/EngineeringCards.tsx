'use client';

import { ExternalLink } from 'lucide-react';
import { capabilities, engineeringLinks, repoUrl } from '@/data/engineering';
import { checkFor, describeScope, formatWhen, isStale, passRate, selectTestReport } from '@/lib/engineering/format';
import type { EngineeringStatus } from '@/lib/engineering/types';
import { useEngineeringStatus } from './use-engineering-status';
import EngineeringIcon from './EngineeringIcon';
import JenkinsPanel from './JenkinsPanel';
import StatusPill from './StatusPill';

const NEW_TAB = <span className="sr-only"> (opens in a new tab)</span>;

export default function EngineeringCards({ origin = '' }: { origin?: string }) {
  const state = useEngineeringStatus(origin);
  const status = state.phase === 'ready' ? state.data : null;
  const stale = status ? isStale(status) : false;

  return (
    <>
      <ol className="eng-grid">
        {capabilities.map((c) => {
          const check = state.phase === 'loading' ? null : checkFor(status, c.statusKey);
          return (
            <li key={c.id} className="eng-card">
              <div className="eng-card__top">
                <span className="eng-card__num" aria-hidden="true">{c.number}</span>
                <EngineeringIcon name={c.icon} />
              </div>
              <h3 className="eng-card__title"><span className="sr-only">{c.number}. </span>{c.title}</h3>
              <p className="eng-card__text">{c.description}</p>
              <div className="eng-card__foot">
                {c.statusKey && (
                  <p className="eng-card__status">
                    <StatusPill state={check ? check.state : 'checking'} stale={stale} />
                    {check?.detail && <span className="eng-card__detail">{check.detail}</span>}
                  </p>
                )}
                <a className="eng-link" href={repoUrl(c.link)} target="_blank" rel="noopener noreferrer">
                  {c.link.label}<ExternalLink size={14} strokeWidth={1.5} aria-hidden="true" />{NEW_TAB}
                </a>
              </div>
            </li>
          );
        })}
      </ol>

      <section className="eng-live" aria-labelledby="eng-live-heading">
        <h3 id="eng-live-heading" className="eng-live__title">Live status</h3>
        <dl className="eng-live__list">
          <Row term="Latest CI run" value={state.phase === 'loading' ? <StatusPill state="checking" /> : <Linked check={status?.ci ?? { state: 'unavailable' }} stale={stale} />} when={status?.ci.updatedAt} />
          <Row term="Last successful build" value={<LastSuccess status={status} loading={state.phase === 'loading'} />} when={lastSuccessAt(status)} />
          <Row term="Latest commit" value={status?.commit ? <a className="eng-link" href={status.commit.url} target="_blank" rel="noopener noreferrer"><code>{status.commit.shortSha}</code> {status.commit.message}{NEW_TAB}</a> : <Muted loading={state.phase === 'loading'} />} when={status?.commit?.committedAt} />
          <Row term="Production deployment" value={state.phase === 'loading' ? <StatusPill state="checking" /> : <Linked check={status?.deployment ?? { state: 'unavailable' }} stale={stale} />} when={status?.deployment.updatedAt} />
          <Row term="Jenkins" value={state.phase === 'loading' ? <StatusPill state="checking" /> : <Linked check={status?.jenkins ?? { state: 'unavailable' }} stale={stale} />} when={status?.jenkins.updatedAt} />
          <TestsRow status={status} loading={state.phase === 'loading'} />
        </dl>
        {status && (
          <>
            <h3 id="eng-jenkins-heading" className="eng-live__title eng-live__title--sub">Jenkins CI/CD</h3>
            <JenkinsPanel status={status} />
          </>
        )}
        <p className="eng-live__note" role="status">
          {state.phase === 'loading' && 'Checking live status…'}
          {state.phase === 'error' && 'Live status is unavailable right now. Nothing on this page is guessed.'}
          {status && (stale ? `Showing stale data. Last verified ${formatWhen(status.fetchedAt)}.` : `Last verified ${formatWhen(status.fetchedAt)}.`)}
        </p>
      </section>

      <nav className="eng-actions" aria-label="Engineering links">
        <ul>
          {engineeringLinks.map((l) => (
            <li key={l.label}>
              <a className="eng-cta" href={l.href ?? repoUrl(l)} target="_blank" rel="noopener noreferrer">
                {l.label}<ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />{NEW_TAB}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}

const lastSuccessAt = (status: EngineeringStatus | null) => {
  const times = [status?.lastSuccessfulBuild?.at, status?.jenkinsLastSuccessful?.finishedAt].filter((t): t is string => Boolean(t));
  return times.sort().at(-1);
};

/** Shows the newer of the two successful builds and names its source; the two sources are never merged into one verdict. */
function LastSuccess({ status, loading }: { status: EngineeringStatus | null; loading: boolean }) {
  const gh = status?.lastSuccessfulBuild;
  const jk = status?.jenkinsLastSuccessful;
  if (!gh && !jk) return <Muted loading={loading} />;
  const jenkinsNewer = Boolean(jk?.finishedAt && (!gh || Date.parse(jk.finishedAt) > Date.parse(gh.at)));
  if (jenkinsNewer && jk) {
    const href = jk.links?.overview ?? jk.evidenceUrl;
    const scope = describeScope(jk, status?.provenance);
    const text = <>Jenkins #{jk.build}{jk.sha ? <> · <code>{jk.sha.slice(0, 7)}</code></> : null}{scope.scope === 'unknown' ? null : <> · {scope.label}</>}</>;
    return href ? <a className="eng-link" href={href} target="_blank" rel="noopener noreferrer">{text}{NEW_TAB}</a> : <span>{text}</span>;
  }
  return gh ? <a className="eng-link" href={gh.url} target="_blank" rel="noopener noreferrer">GitHub Actions · <code>{gh.sha.slice(0, 7)}</code>{NEW_TAB}</a> : null;
}

function Row({ term, value, when }: { term: string; value: React.ReactNode; when?: string }) {
  return (
    <div className="eng-live__row">
      <dt>{term}</dt>
      <dd>{value}{when && <span className="eng-live__when"> · {formatWhen(when)}</span>}</dd>
    </div>
  );
}

function Linked({ check, stale }: { check: { state: Parameters<typeof StatusPill>[0]['state']; detail?: string; url?: string }; stale: boolean }) {
  const pill = <StatusPill state={check.state} stale={stale} />;
  return (
    <>
      {check.url ? <a className="eng-link" href={check.url} target="_blank" rel="noopener noreferrer">{pill}{NEW_TAB}</a> : pill}
      {check.detail && <span className="eng-live__when"> · {check.detail}</span>}
    </>
  );
}

function Muted({ loading, text = 'Not available' }: { loading: boolean; text?: string }) {
  return loading ? <StatusPill state="checking" /> : <span className="eng-muted">{text}</span>;
}

/** Tests and coverage from the best available source, named, with the commit and branch it applies to. GitHub Actions stays a separate row above. */
function TestsRow({ status, loading }: { status: EngineeringStatus | null; loading: boolean }) {
  const r = selectTestReport(status);
  if (!r) {
    return <Row term="Tests and coverage" value={<Muted loading={loading} text="No test report has been published by GitHub Actions or Jenkins" />} />;
  }
  const rate = passRate(r.tests);
  const scope = r.source === 'jenkins' && status ? describeScope({ sha: r.sha, branch: r.branch, onMaster: status.jenkinsReport?.onMaster }, status.provenance) : null;
  const sourceName = r.source === 'jenkins' ? `Jenkins build #${r.build}` : 'GitHub Actions (master)';
  return (
    <Row
      term="Tests and coverage"
      when={r.completedAt ?? undefined}
      value={
        <>
          <span>{r.tests.passed} of {r.tests.total} tests passed ({r.tests.skipped} skipped, {r.tests.failed} failed){rate !== null ? ` · ${rate}% pass rate` : ''} · lines {r.coverage.lines}% · branches {r.coverage.branches}% · functions {r.coverage.functions}%</span>
          <span className="eng-live__source">
            Source: {sourceName}{r.branch ? <> · branch <code>{r.branch}</code></> : null}
            {r.sha ? <> · commit {r.evidenceUrl ? <a className="eng-link" href={r.evidenceUrl} target="_blank" rel="noopener noreferrer"><code>{r.sha.slice(0, 7)}</code>{NEW_TAB}</a> : <code>{r.sha.slice(0, 7)}</code>}</> : null}
            {status ? <> · checked {formatWhen(status.fetchedAt)}</> : null}
            {scope ? <> · {scope.label}</> : null}
          </span>
        </>
      }
    />
  );
}
