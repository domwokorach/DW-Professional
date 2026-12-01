import { DEFAULT_BRANCH, REPO_URL, type Check, type CheckState, type CommitRef, type EngineeringStatus, type JenkinsReport, type Provenance } from './types';
import type { StatusKey } from '@/data/engineering';
import { passPercent } from './dashboard';

const WHEN = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
export const formatWhen = (iso: string | undefined) => (iso && !Number.isNaN(Date.parse(iso)) ? `${WHEN.format(new Date(iso))} UTC` : '—');

/** Data older than this is called out as stale even when the server did not flag it. */
export const STALE_AFTER_MS = 60 * 60 * 1000;
export const isStale = (status: Pick<EngineeringStatus, 'stale' | 'fetchedAt'>, now = Date.now()) =>
  status.stale || now - Date.parse(status.fetchedAt) > STALE_AFTER_MS;

/** The check a card reports, or null for cards that have no live check. */
export function checkFor(status: EngineeringStatus | null, key: StatusKey | undefined): { state: CheckState; detail?: string; url?: string } | null {
  if (!key) return null;
  if (!status) return { state: 'unavailable' };
  switch (key) {
    case 'ci': return status.ci;
    case 'jenkins': return status.jenkins;
    case 'deployment': return status.deployment;
    case 'commit':
      return status.commit ? { state: 'passed', detail: status.commit.shortSha, url: status.commit.url } : { state: 'unavailable' };
    case 'report': {
      const r = status.report;
      if (!r) {
        const j = selectTestReport(status);
        if (!j) return { state: 'not_configured', detail: 'No report published yet' } satisfies Check;
        return { state: j.tests.failed > 0 || !j.complete ? 'failed' : 'passed', detail: `${!j.complete ? 'Incomplete report · ' : ''}${j.tests.passed}/${j.tests.total} tests · ${j.coverage.lines}% lines · Jenkins #${j.build}${j.branch ? ` on ${j.branch}` : ''}` };
      }
      const numbers = `${r.tests.passed}/${r.tests.total} tests${r.tests.skipped ? ` · ${r.tests.skipped} skipped` : ''} · ${r.coverage.lines}% lines`;
      // A report for an older commit says nothing about the latest one.
      if (status.commit && r.sha !== status.commit.sha) return { state: 'stale', detail: `${numbers} · report is for ${r.sha.slice(0, 7)}, latest commit is ${status.commit.shortSha}` };
      return { state: r.tests.failed > 0 ? 'failed' : 'passed', detail: numbers };
    }
  }
}

export type ResultScope = 'master-head' | 'previous-master' | 'branch-head' | 'previous-branch' | 'unknown';
export interface ScopeLabel { scope: ResultScope; label: string; deployed: 'matches' | 'differs' | 'unknown'; deployedLabel: string }

/**
 * What a Jenkins result does and does not verify. Commit relation only: how old the result is is a separate fact
 * (see ageLabel). A mismatch never erases the result; it only says which code the result belongs to.
 */
export function describeScope(report: Pick<JenkinsReport, 'sha' | 'branch' | 'onMaster'>, prov: Provenance | null | undefined): ScopeLabel {
  const short = (r: { shortSha: string } | null | undefined) => r?.shortSha ?? 'unknown';
  const sha = report.sha;
  let scope: ResultScope = 'unknown';
  let label = 'Tested commit could not be compared with master';
  if (sha && report.onMaster === true) {
    const head = prov?.masterHead?.sha === sha;
    scope = head ? 'master-head' : 'previous-master';
    label = head ? 'Verified on master' : `Previous master commit; master is now at ${short(prov?.masterHead)}`;
  } else if (sha && report.onMaster === false) {
    const name = report.branch ?? prov?.reportBranch ?? 'a feature branch';
    const head = prov?.branchHead?.sha === sha;
    scope = head ? 'branch-head' : 'previous-branch';
    label = head ? `Feature-branch result (${name}); not verified on master` : `Earlier ${name} commit; the branch is now at ${short(prov?.branchHead)}; not verified on master`;
  }
  const dep = prov?.deployed;
  const deployed = !sha || !dep ? 'unknown' : dep.sha === sha ? 'matches' : 'differs';
  const deployedLabel = deployed === 'matches' ? 'Same commit as the production deployment'
    : deployed === 'differs' ? `Does not verify the deployed code; production runs ${dep?.shortSha}`
      : 'Production commit not confirmed';
  return { scope, label, deployed, deployedLabel };
}

/** Result age, kept separate from commit relation. */
export function ageLabel(iso: string | null | undefined, now = Date.now()): string | null {
  const t = iso ? Date.parse(iso) : NaN;
  if (Number.isNaN(t) || t > now) return null;
  const m = Math.floor((now - t) / 60_000);
  if (m < 60) return `${Math.max(m, 1)} min old`;
  const h = Math.floor(m / 60);
  return h < 48 ? `${h} h old` : `${Math.floor(h / 24)} days old`;
}

export type CommitRowKey = 'master' | 'branch' | 'tested' | 'deployed';
export interface CommitRow {
  key: CommitRowKey;
  label: string;
  commit: CommitRef | null;
  /** The Jenkins-tested commit is the reference the other rows are compared with. */
  tested: boolean;
  /** Same commit as the tested one; null when either side is unknown (and for the reference row itself). */
  match: boolean | null;
}
export interface CommitComparison {
  scope: ScopeLabel;
  /** The tested commit is on master (current head or an earlier master commit). */
  onMaster: boolean;
  /** Feature branch the result was read from, when it is not master. */
  branch: string | null;
  rows: CommitRow[];
  /** Result age; reported separately from whether the commits match. */
  age: string | null;
}

/**
 * Side-by-side commit comparison shared by the website and the Expo app: latest master, latest branch, the commit Jenkins
 * tested and the commit production runs. Ancestry is not published, so commits are compared, not drawn as an invented graph.
 */
export function commitComparison(report: JenkinsReport, prov: Provenance | null | undefined, now = Date.now()): CommitComparison {
  const scope = describeScope(report, prov);
  const tested: CommitRef | null = report.sha ? { sha: report.sha, shortSha: report.sha.slice(0, 7), url: report.evidenceUrl ?? '' } : null;
  const branch = prov?.reportBranch && prov.reportBranch !== DEFAULT_BRANCH ? prov.reportBranch : report.branch ?? null;
  const row = (key: CommitRowKey, label: string, commit: CommitRef | null | undefined): CommitRow => ({
    key, label, commit: commit ?? null, tested: key === 'tested', match: key === 'tested' || !tested || !commit ? null : commit.sha === tested.sha,
  });
  return {
    scope,
    onMaster: scope.scope === 'master-head' || scope.scope === 'previous-master',
    branch,
    rows: [
      row('master', `Latest ${DEFAULT_BRANCH} commit`, prov?.masterHead),
      row('branch', branch ? `Latest ${branch} commit` : 'Latest branch commit', prov?.branchHead),
      row('tested', 'Jenkins-tested commit', tested),
      row('deployed', 'Deployed production commit', prov?.deployed),
    ],
    age: ageLabel(report.finishedAt, now),
  };
}


export interface SelectedReport {
  source: 'github-actions' | 'jenkins';
  tests: { total: number; passed: number; failed: number; skipped: number };
  coverage: { lines: number; branches: number; functions: number };
  sha: string | null;
  branch: string | null;
  build: number | null;
  completedAt: string | null;
  evidenceUrl: string | null;
  /** False when mandatory reports were missing, so the totals are partial and must not be shown as passed. */
  complete: boolean;
}

/** GitHub Actions' report when there is one, otherwise a genuine Jenkins report. The two are never blended or relabelled. */
export function selectTestReport(status: EngineeringStatus | null): SelectedReport | null {
  if (!status) return null;
  const gh = status.report;
  if (gh) return { source: 'github-actions', tests: gh.tests, coverage: gh.coverage, sha: gh.sha, branch: DEFAULT_BRANCH, build: null, completedAt: gh.verifiedAt, evidenceUrl: `${REPO_URL}/commit/${gh.sha}`, complete: true };
  const j = status.jenkinsReport;
  if (j?.tests && j.coverage) return { source: 'jenkins', tests: j.tests, coverage: j.coverage, sha: j.sha, branch: j.branch ?? null, build: j.build, completedAt: j.finishedAt, evidenceUrl: j.evidenceUrl, complete: j.testsComplete !== false };
  return null;
}

/** Passed ÷ executed (skipped excluded); null when nothing executed. */
export const passRate = (t: { passed: number; failed: number }) => passPercent(t);

/**
 * GitHub Actions diagnostics (blocked or billing messages, run links, its own test report) are for the developer, not the public
 * page: shown in development, or when NEXT_PUBLIC_/EXPO_PUBLIC_ENGINEERING_DIAGNOSTICS is "1". The data stays in the API response.
 */
export const showActionsDiagnostics = (): boolean =>
  process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_ENGINEERING_DIAGNOSTICS === '1' || process.env.EXPO_PUBLIC_ENGINEERING_DIAGNOSTICS === '1';

/** Whether the GitHub Actions cards render: diagnostics on, and the run is known and not blocked (a billing lock is hidden, not advertised). */
export const showActionsCard = (status: EngineeringStatus | null): boolean =>
  showActionsDiagnostics() && !!status && status.ci.state !== 'blocked';

/** What the public page may show: Jenkins is the reporting source, so every GitHub Actions-derived field is removed. */
export function publicStatus(status: EngineeringStatus | null, diagnostics = showActionsDiagnostics()): EngineeringStatus | null {
  if (!status || diagnostics) return status;
  return { ...status, ci: { state: 'not_configured' }, lastSuccessfulBuild: null, report: null };
}
