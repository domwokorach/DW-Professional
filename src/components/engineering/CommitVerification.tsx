import { CircleAlert, CircleCheck, CircleHelp, GitBranch, GitCommitHorizontal, Rocket, Workflow, type LucideIcon } from 'lucide-react';
import { ageLabel, describeScope } from '@/lib/engineering/format';
import type { CommitRef, JenkinsReport, Provenance } from '@/lib/engineering/types';
import { NEW_TAB } from './StatusCard';

type Row = { key: string; label: React.ReactNode; icon: LucideIcon; commit: CommitRef | null | undefined; tested?: boolean };

/**
 * Labelled commit comparison. Repository ancestry is not available beyond "is the tested commit on master", so the
 * commits are compared side by side rather than drawn as an invented Git graph. Commit match and result age are
 * reported separately.
 */
export default function CommitVerification({ report, prov }: { report: JenkinsReport; prov: Provenance | null | undefined }) {
  const scope = describeScope(report, prov);
  const tested: CommitRef | null = report.sha ? { sha: report.sha, shortSha: report.sha.slice(0, 7), url: report.evidenceUrl ?? '' } : null;
  const branch = prov?.reportBranch && prov.reportBranch !== 'master' ? prov.reportBranch : report.branch ?? null;
  const rows: Row[] = [
    { key: 'master', label: <>Latest <code>master</code> commit</>, icon: GitCommitHorizontal, commit: prov?.masterHead },
    { key: 'branch', label: branch ? <>Latest <code>{branch}</code> commit</> : 'Latest branch commit', icon: GitBranch, commit: prov?.branchHead },
    { key: 'tested', label: 'Jenkins-tested commit', icon: Workflow, commit: tested, tested: true },
    { key: 'deployed', label: 'Deployed production commit', icon: Rocket, commit: prov?.deployed },
  ];
  const age = ageLabel(report.finishedAt);
  const onMaster = scope.scope === 'master-head' || scope.scope === 'previous-master';

  return (
    <div className="eng-commits">
      <p className={`eng-callout eng-callout--${onMaster ? 'ok' : scope.scope === 'unknown' ? 'neutral' : 'warn'}`} role="note">
        {onMaster ? <CircleCheck size={16} strokeWidth={1.7} aria-hidden="true" /> : <CircleAlert size={16} strokeWidth={1.7} aria-hidden="true" />}
        <span><strong>{scope.label}.</strong> {scope.deployedLabel}.</span>
      </p>

      <ol className="eng-commit-list" aria-label="Commits compared with the Jenkins result">
        {rows.map(({ key, label, icon: Icon, commit, tested: isTested }) => {
          const match = !isTested && tested && commit ? commit.sha === tested.sha : null;
          return (
            <li key={key} className={`eng-commit${isTested ? ' eng-commit--tested' : ''}`}>
              <span className="eng-commit__node" aria-hidden="true"><Icon size={15} strokeWidth={1.7} /></span>
              <span className="eng-commit__label">{label}</span>
              <span className="eng-commit__sha">
                {commit ? (commit.url ? <a className="eng-link" href={commit.url} target="_blank" rel="noopener noreferrer"><code>{commit.shortSha}</code>{NEW_TAB}</a> : <code>{commit.shortSha}</code>) : <span className="eng-muted">Not confirmed</span>}
              </span>
              <span className={`eng-commit__match eng-commit__match--${match === null ? 'na' : match ? 'yes' : 'no'}`}>
                {isTested ? 'Reference' : match === null
                  ? <><CircleHelp size={13} strokeWidth={1.7} aria-hidden="true" /> Cannot compare</>
                  : match
                    ? <><CircleCheck size={13} strokeWidth={1.7} aria-hidden="true" /> Same as tested</>
                    : <><CircleAlert size={13} strokeWidth={1.7} aria-hidden="true" /> Different commit</>}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="eng-commits__age">Result age: {age ?? 'unknown'}. Age is reported separately from whether the commits match.</p>
    </div>
  );
}
