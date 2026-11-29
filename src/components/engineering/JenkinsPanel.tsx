import { ExternalLink } from 'lucide-react';
import { ageLabel, describeScope, formatWhen } from '@/lib/engineering/format';
import type { CommitRef, EngineeringStatus, JenkinsReport, JenkinsStage } from '@/lib/engineering/types';
import StatusPill from './StatusPill';

const NEW_TAB = <span className="sr-only"> (opens in a new tab)</span>;

const seconds = (ms: number | undefined | null) => {
  if (typeof ms !== 'number') return null;
  const s = Math.round(ms / 1000);
  return s >= 60 ? `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s` : `${s}s`;
};

function Stage({ stage }: { stage: JenkinsStage }) {
  const time = seconds(stage.durationMs);
  return (
    <li className="eng-stage">
      <span className="eng-stage__row">
        <StatusPill state={stage.state} />
        <span className="eng-stage__name">{stage.label}</span>
        {time && <span className="eng-stage__time">{time}</span>}
      </span>
      {stage.children && (
        <ul className={stage.parallel ? 'eng-stage__branches' : 'eng-stage__seq'} aria-label={stage.parallel ? `${stage.label}: parallel branches` : `${stage.label}: steps in order`}>
          {stage.children.map((c) => <Stage key={c.id} stage={c} />)}
        </ul>
      )}
    </li>
  );
}

function Commit({ c }: { c: CommitRef | null | undefined }) {
  if (!c) return <span className="eng-muted">Not confirmed</span>;
  return c.url ? <a className="eng-link" href={c.url} target="_blank" rel="noopener noreferrer"><code>{c.shortSha}</code>{NEW_TAB}</a> : <code>{c.shortSha}</code>;
}

/** Jenkins build detail. Every number is read from the report; a missing one renders as "not published", never as zero. */
export default function JenkinsPanel({ status }: { status: EngineeringStatus }) {
  const report: JenkinsReport | null = status.jenkinsReport ?? null;
  if (!report) {
    return <p className="eng-muted">{status.jenkins.state === 'not_configured' ? 'No Jenkins build has been published to GitHub yet.' : 'Jenkins results are unavailable right now.'}</p>;
  }
  const last = status.jenkinsLastSuccessful;
  const prov = status.provenance;
  const scope = describeScope(report, prov);
  const source = report.source === 'jenkins-api' ? 'Jenkins API (local)' : 'Jenkins statuses published to GitHub';
  // The public site gets GitHub evidence only; localhost links exist only outside production.
  const links: { label: string; href: string }[] = report.links
    ? [{ label: 'Overview', href: report.links.overview }, { label: 'Pipeline Graph View', href: report.links.pipeline }, { label: 'Console Output', href: report.links.console }, { label: 'Test Results', href: report.links.tests }]
    : report.evidenceUrl ? [{ label: 'Tested commit on GitHub', href: report.evidenceUrl }] : [];

  return (
    <div className="eng-jenkins">
      <dl className="eng-jenkins__facts">
        <div><dt>Build</dt><dd>#{report.build} <StatusPill state={status.jenkins.state === 'stale' ? 'stale' : report.state} /></dd></div>
        <div><dt>Completed</dt><dd>{report.finishedAt ? formatWhen(report.finishedAt) : 'Not completed'}</dd></div>
        <div><dt>Pipeline duration</dt><dd>{seconds(report.durationMs) ?? 'Not published'}</dd></div>
        <div><dt>Tested commit</dt><dd>{report.sha ? <code>{report.sha.slice(0, 7)}</code> : 'Not published'}</dd></div>
        <div><dt>Tested branch</dt><dd>{report.branch ? <code>{report.branch}</code> : 'Not published'}</dd></div>
        <div><dt>Tests</dt><dd>{report.tests ? `${report.tests.passed} of ${report.tests.total} passed · ${report.tests.failed} failed · ${report.tests.skipped} skipped` : 'Not published'}</dd></div>
        <div><dt>Coverage</dt><dd>{report.coverage ? `lines ${report.coverage.lines}% · branches ${report.coverage.branches}% · functions ${report.coverage.functions}%` : 'Not published'}</dd></div>
        <div><dt>Last successful Jenkins build</dt><dd>{last ? `#${last.build}${last.finishedAt ? ` · ${formatWhen(last.finishedAt)}` : ''}` : 'None found'}</dd></div>
        <div><dt>Source</dt><dd>{source}</dd></div>
        <div><dt>Result age</dt><dd>{ageLabel(report.finishedAt) ?? 'Unknown'}</dd></div>
        <div><dt>Verified</dt><dd>{formatWhen(status.fetchedAt)}</dd></div>
      </dl>

      <h4 className="eng-jenkins__heading" id="eng-jenkins-commits">Which commit does this result cover?</h4>
      <p className="eng-jenkins__scope"><strong>{scope.label}.</strong> {scope.deployedLabel}.</p>
      <dl className="eng-jenkins__facts" aria-labelledby="eng-jenkins-commits">
        <div><dt>Latest master commit</dt><dd><Commit c={prov?.masterHead} /></dd></div>
        <div><dt>Latest {prov?.reportBranch && prov.reportBranch !== 'master' ? <code>{prov.reportBranch}</code> : 'branch'} commit</dt><dd><Commit c={prov?.branchHead} /></dd></div>
        <div><dt>Jenkins-tested commit</dt><dd><Commit c={report.sha ? { sha: report.sha, shortSha: report.sha.slice(0, 7), url: report.evidenceUrl ?? '' } : null} /></dd></div>
        <div><dt>Deployed production commit</dt><dd><Commit c={prov?.deployed} /></dd></div>
      </dl>

      {links.length > 0 && (
        <nav aria-label="Jenkins build links">
          <ul className="eng-jenkins__links">
            {links.map((l) => (
              <li key={l.label}><a className="eng-cta" href={l.href} target="_blank" rel="noopener noreferrer">{l.label}<ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" />{NEW_TAB}</a></li>
            ))}
          </ul>
        </nav>
      )}

      {report.stages ? (
        <div className="eng-jenkins__graph">
          <h4 className="eng-jenkins__heading" id="eng-jenkins-graph">Pipeline stages</h4>
          <ol className="eng-stage__seq eng-stage__root" aria-labelledby="eng-jenkins-graph">
            {report.stages.map((s) => <Stage key={s.id} stage={s} />)}
          </ol>
        </div>
      ) : <p className="eng-muted">Stage results were not published for this build.</p>}
    </div>
  );
}
