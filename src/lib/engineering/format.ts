import { DEFAULT_BRANCH, REPO_URL, type CheckState, type EngineeringStatus, type JenkinsReport, type Provenance } from './types';
import type { StatusKey } from '@/data/engineering';
import { passPercent } from './dashboard';

const WHEN = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
export const formatWhen = (iso: string | undefined) => (iso && !Number.isNaN(Date.parse(iso)) ? `${WHEN.format(new Date(iso))} UTC` : '—');

/** Data older than this is called out as stale even when the server did not flag it. */
export const STALE_AFTER_MS = 60 * 60 * 1000;
export const isStale = (status: Pick<EngineeringStatus, 'stale' | 'fetchedAt'>, now = Date.now()) =>
  status.stale || now - Date.parse(status.fetchedAt) > STALE_AFTER_MS;

/** The check a card reports, or null for cards that have no live check. */
export function checkFor(status: EngineeringStatus | null, key: StatusKey | undefined): { state: CheckState; detail?: string; url?: string; /** Overrides the generic state wording (e.g. "Incomplete report"). */ label?: string } | null {
  if (!key) return null;
  if (!status) return { state: 'unavailable' };
  switch (key) {
    case 'ci': return status.ci;
    case 'jenkins': return status.jenkins;
    case 'deployment': return status.deployment;
    case 'commit':
      return status.commit ? { state: 'passed', detail: status.commit.shortSha, url: status.commit.url } : { state: 'unavailable' };
    case 'report': {
      const t = testingStatus(status);
      return { state: t.state, label: t.label, detail: t.detail };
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

export interface SelectedReport {
  source: 'github-actions' | 'jenkins';
  tests: { total: number; passed: number; failed: number; skipped: number };
  /** Null when no verified coverage was published: test results stand on their own and coverage is shown as unavailable. */
  coverage: { lines: number; branches: number; functions: number; statements?: number } | null;
  sha: string | null;
  branch: string | null;
  build: number | null;
  /** Jenkins' own result word (SUCCESS, FAILURE, UNSTABLE, ABORTED); null for GitHub Actions reports. */
  result: string | null;
  buildState: CheckState | null;
  completedAt: string | null;
  evidenceUrl: string | null;
  /** False when mandatory reports were missing, so the totals are partial and must not be shown as passed. */
  complete: boolean;
}

/**
 * The newest genuine report. Jenkins' latest build comes first so an older GitHub Actions pass can never hide a newer
 * Jenkins result; GitHub Actions is the fallback. Coverage is optional: tests are reported even when coverage is not.
 */
export function selectTestReport(status: EngineeringStatus | null): SelectedReport | null {
  if (!status) return null;
  const j = status.jenkinsReport;
  if (j?.tests) return { source: 'jenkins', tests: j.tests, coverage: j.coverage, sha: j.sha, branch: j.branch ?? null, build: j.build, result: j.result, buildState: j.state, completedAt: j.finishedAt, evidenceUrl: j.evidenceUrl, complete: j.testsComplete !== false };
  const gh = status.report;
  if (gh) return { source: 'github-actions', tests: gh.tests, coverage: gh.coverage, sha: gh.sha, branch: DEFAULT_BRANCH, build: null, result: null, buildState: null, completedAt: gh.verifiedAt, evidenceUrl: `${REPO_URL}/commit/${gh.sha}`, complete: true };
  return null;
}

export type TestingKind = 'awaiting' | 'running' | 'passed' | 'failed' | 'incomplete' | 'not_published' | 'stale' | 'unavailable';
export interface TestingStatus {
  kind: TestingKind;
  /** Existing pill state used for colour and shape; `label` is the exact wording. */
  state: CheckState;
  label: string;
  detail: string;
  report: SelectedReport | null;
  /** True only when verified coverage percentages were published for the same build. */
  coverageAvailable: boolean;
  /** The commit the report is measured against, when known. */
  headSha: string | null;
}

const TESTING_WORDS: Record<TestingKind, { state: CheckState; label: string }> = {
  awaiting: { state: 'not_configured', label: 'Configured — awaiting execution' },
  running: { state: 'running', label: 'Running' },
  passed: { state: 'passed', label: 'Passed' },
  failed: { state: 'failed', label: 'Failed' },
  incomplete: { state: 'unstable', label: 'Incomplete report' },
  not_published: { state: 'unavailable', label: 'Report not published' },
  stale: { state: 'stale', label: 'Stale report' },
  unavailable: { state: 'unavailable', label: 'Unavailable' },
};

/**
 * The Automated Testing verdict. Passed needs genuine evidence: tests that executed, none failing, a complete report set,
 * a successful build, and the commit the report belongs to still being the branch head. Failed outranks incomplete,
 * incomplete outranks stale; a newer failure is never replaced by an older success, and missing coverage never hides tests.
 */
export function testingStatus(status: EngineeringStatus | null): TestingStatus {
  const make = (kind: TestingKind, detail: string, report: SelectedReport | null = null, headSha: string | null = null): TestingStatus =>
    ({ kind, ...TESTING_WORDS[kind], detail, report, coverageAvailable: Boolean(report?.coverage), headSha });
  if (!status) return make('unavailable', 'Engineering status could not be retrieved');
  const j = status.jenkinsReport ?? null;
  if (j?.state === 'running') return make('running', `Jenkins build #${j.build} is in progress; results appear when it finishes`);
  const r = selectTestReport(status);
  if (!r) {
    if (j) return make('not_published', `Jenkins build #${j.build} ${j.state === 'failed' ? 'failed' : 'finished'} but published no test results`);
    if (status.jenkins.state === 'unavailable') return make('unavailable', status.jenkins.detail ?? 'Jenkins results could not be retrieved');
    return make('awaiting', 'Pipeline is configured; no build has published results yet');
  }

  const { tests } = r;
  const head = r.source === 'jenkins' ? status.provenance?.branchHead?.sha ?? null : status.commit?.sha ?? null;
  const origin = r.source === 'jenkins' ? `Jenkins #${r.build}${r.branch ? ` on ${r.branch}` : ''}` : 'GitHub Actions';
  const numbers = `${tests.passed}/${tests.total} tests${tests.failed ? ` · ${tests.failed} failed` : ''}${tests.skipped ? ` · ${tests.skipped} skipped` : ''} · ${r.coverage ? `${r.coverage.lines}% lines` : 'coverage unavailable'}`;
  const olderThanHead = Boolean(head && r.sha && r.sha !== head);
  const stale = olderThanHead ? ` · report is for ${r.sha?.slice(0, 7)}, latest commit is ${head?.slice(0, 7)}` : '';

  const buildFailed = r.buildState === 'failed' || r.buildState === 'unstable';
  if (tests.failed > 0 || buildFailed) return make('failed', `${numbers}${tests.failed === 0 ? ` · ${origin} build failed after the tests` : ''} · ${origin}${stale}`, r, head);
  if (!r.complete || tests.passed + tests.failed === 0 || r.buildState === 'cancelled') {
    return make('incomplete', `${!r.complete ? 'Some required reports are missing · ' : ''}${numbers} · ${origin}${stale}`, r, head);
  }
  if (olderThanHead) return make('stale', `${numbers} · ${origin}${stale}`, r, head);
  return make('passed', `${numbers} · ${origin}`, r, head);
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
