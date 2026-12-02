import { DEFAULT_BRANCH, REPO_URL, type Check, type CheckState, type CommitRef, type EngineeringStatus, type JenkinsReport, type Provenance } from './types';
import type { StatusKey } from '@/data/engineering';
import { passPercent } from './dashboard';

const WHEN = new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
export const formatWhen = (iso: string | undefined) => (iso && !Number.isNaN(Date.parse(iso)) ? `${WHEN.format(new Date(iso))} UTC` : '—');

/** Data older than this is called out as stale even when the server did not flag it. */
export const STALE_AFTER_MS = 60 * 60 * 1000;
export const isStale = (status: Pick<EngineeringStatus, 'stale' | 'fetchedAt'>, now = Date.now()) =>
  status.stale || now - Date.parse(status.fetchedAt) > STALE_AFTER_MS;

/** Jenkins has no build for the commit (a fact about Jenkins), as opposed to GitHub failing to answer. */
export const jenkinsNotPublished = (c: Pick<Check, 'state' | 'detail'>): boolean =>
  c.state === 'not_configured' || (c.state === 'unavailable' && /not been published/.test(c.detail ?? ''));

/** The check a card reports, or null for cards that have no live check. */
export function checkFor(status: EngineeringStatus | null, key: StatusKey | undefined): { state: CheckState; detail?: string; url?: string; /** Overrides the generic state wording (e.g. "Incomplete report"). */ label?: string } | null {
  if (!key) return null;
  if (!status) return { state: 'unavailable' };
  switch (key) {
    case 'ci': return status.ci;
    case 'jenkins': {
      const j = status.jenkins;
      // No Jenkins build for the commit is reported as such; it is never a global "Not configured".
      return jenkinsNotPublished(j) ? { ...j, state: 'unavailable', label: 'Not published' } : j;
    }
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
  source: 'github-actions';
  tests: { total: number; passed: number; failed: number; skipped: number };
  /** Percentages CI published; `statements` is absent when it was not published. */
  coverage: { lines: number; branches: number; functions: number; statements?: number };
  sha: string;
  /** state of the published commit status: the CI test job's own verdict. */
  published: 'success' | 'failure' | 'other';
  completedAt: string;
  evidenceUrl: string;
  runUrl: string | null;
}

/** The GitHub Actions test report (`engineering/test-report`). Jenkins numbers are never merged into or substituted for it. */
export function selectTestReport(status: EngineeringStatus | null): SelectedReport | null {
  const gh = status?.report;
  if (!gh) return null;
  return { source: 'github-actions', tests: gh.tests, coverage: gh.coverage, sha: gh.sha, published: gh.published ?? 'other', completedAt: gh.verifiedAt, evidenceUrl: `${REPO_URL}/commit/${gh.sha}`, runUrl: gh.runUrl ?? null };
}

export type TestingKind = 'awaiting' | 'running' | 'passed' | 'failed' | 'incomplete' | 'not_published' | 'stale' | 'unavailable';
export interface TestingStatus {
  kind: TestingKind;
  /** Existing pill state used for colour and shape; `label` is the exact wording. */
  state: CheckState;
  label: string;
  detail: string;
  report: SelectedReport | null;
  /** The commit the report is measured against (master's HEAD), when known. */
  headSha: string | null;
}

const TESTING_WORDS: Record<TestingKind, { state: CheckState; label: string }> = {
  awaiting: { state: 'not_configured', label: 'Awaiting first report' },
  running: { state: 'running', label: 'Running' },
  passed: { state: 'passed', label: 'Passed' },
  failed: { state: 'failed', label: 'Failed' },
  incomplete: { state: 'unstable', label: 'Incomplete report' },
  not_published: { state: 'unavailable', label: 'Report not published' },
  stale: { state: 'stale', label: 'Stale report' },
  unavailable: { state: 'unavailable', label: 'Unavailable' },
};

/**
 * The Automated Testing verdict, from the GitHub Actions test report only. Passed needs tests that executed, none failing,
 * a report CI itself published as successful, and the report's commit still being master's HEAD. Failed outranks stale; a newer
 * failure is never replaced by an older success, and a run that executed no tests is Unavailable, never 100%.
 */
export function testingStatus(status: EngineeringStatus | null): TestingStatus {
  const make = (kind: TestingKind, detail: string, report: SelectedReport | null = null, headSha: string | null = null): TestingStatus =>
    ({ kind, ...TESTING_WORDS[kind], detail, report, headSha });
  if (!status) return make('unavailable', 'Engineering status could not be retrieved');
  const ci = status.actions?.workflows.ci ?? null;
  const r = selectTestReport(status);
  if (!r) {
    if (ci?.check.state === 'running' || ci?.check.state === 'pending') return make('running', 'A CI run is in progress; results appear when it finishes');
    if (ci && ci.check.state !== 'unavailable') return make('not_published', `The latest CI run has not published a test report (${status.actions?.reportContext ?? 'engineering/test-report'})`);
    if (status.ci.state === 'unavailable' || status.ci.state === 'blocked') return make('unavailable', 'GitHub Actions results could not be retrieved');
    return make('awaiting', 'CI is configured; no run has published results yet');
  }

  const { tests } = r;
  const head = status.actions?.head?.sha ?? status.commit?.sha ?? null;
  const rate = passPercent(tests);
  const numbers = `${tests.passed}/${tests.total} tests${tests.failed ? ` · ${tests.failed} failed` : ''}${tests.skipped ? ` · ${tests.skipped} skipped` : ''}${rate === null ? '' : ` · ${rate}% pass rate`}`;
  const olderThanHead = Boolean(head && r.sha !== head);
  const stale = olderThanHead ? ` · report is for ${r.sha.slice(0, 7)}, master is at ${head?.slice(0, 7)}` : '';

  if (tests.failed > 0 || r.published === 'failure') return make('failed', `${numbers}${tests.failed === 0 ? ' · CI reported a failure after the tests' : ''}${stale}`, r, head);
  if (tests.passed + tests.failed === 0) return make('unavailable', `No tests were executed (${tests.skipped} skipped), so no pass rate is available${stale}`, r, head);
  if (olderThanHead) return make('stale', `${numbers}${stale}`, r, head);
  return make('passed', numbers, r, head);
}

export interface JenkinsSelectedReport {
  source: 'jenkins';
  tests: { total: number; passed: number; failed: number; skipped: number };
  /** Null when no verified coverage was published: test results stand on their own and coverage is shown as unavailable. */
  coverage: { lines: number; branches: number; functions: number; statements?: number } | null;
  sha: string | null;
  branch: string | null;
  build: number | null;
  /** Jenkins' own result word (SUCCESS, FAILURE, UNSTABLE, ABORTED). */
  result: string | null;
  buildState: CheckState | null;
  completedAt: string | null;
  evidenceUrl: string | null;
  /** False when mandatory reports were missing, so the totals are partial and must not be shown as passed. */
  complete: boolean;
}

/** The latest Jenkins build's report, kept apart from GitHub Actions: the two are never merged or substituted. Coverage is optional. */
export function selectJenkinsReport(status: EngineeringStatus | null): JenkinsSelectedReport | null {
  if (!status) return null;
  const j = status.jenkinsReport;
  if (j?.tests) return { source: 'jenkins', tests: j.tests, coverage: j.coverage, sha: j.sha, branch: j.branch ?? null, build: j.build, result: j.result, buildState: j.state, completedAt: j.finishedAt, evidenceUrl: j.evidenceUrl, complete: j.testsComplete !== false };
  return null;
}

type JenkinsTestingKind = 'awaiting' | 'running' | 'passed' | 'failed' | 'incomplete' | 'not_published' | 'stale' | 'unavailable';
export interface JenkinsTestingStatus {
  kind: JenkinsTestingKind;
  /** Existing pill state used for colour and shape; `label` is the exact wording. */
  state: CheckState;
  label: string;
  detail: string;
  report: JenkinsSelectedReport | null;
  /** True only when verified coverage percentages were published for the same build. */
  coverageAvailable: boolean;
  /** The commit the report is measured against, when known. */
  headSha: string | null;
}

const JENKINS_TESTING_WORDS: Record<JenkinsTestingKind, { state: CheckState; label: string }> = {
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
 * The Jenkins build's own testing verdict (the Jenkins section only). Passed needs genuine evidence: tests that executed, none failing, a complete report set,
 * a successful build, and the commit the report belongs to still being the branch head. Failed outranks incomplete,
 * incomplete outranks stale; a newer failure is never replaced by an older success, and missing coverage never hides tests.
 */
export function jenkinsTestingStatus(status: EngineeringStatus | null): JenkinsTestingStatus {
  const make = (kind: JenkinsTestingKind, detail: string, report: JenkinsSelectedReport | null = null, headSha: string | null = null): JenkinsTestingStatus =>
    ({ kind, ...JENKINS_TESTING_WORDS[kind], detail, report, coverageAvailable: Boolean(report?.coverage), headSha });
  if (!status) return make('unavailable', 'Engineering status could not be retrieved');
  const j = status.jenkinsReport ?? null;
  if (j?.state === 'running') return make('running', `Jenkins build #${j.build} is in progress; results appear when it finishes`);
  const r = selectJenkinsReport(status);
  if (!r) {
    if (j) return make('not_published', `Jenkins build #${j.build} ${j.state === 'failed' ? 'failed' : 'finished'} but published no test results`);
    if (status.jenkins.state === 'unavailable') return make('unavailable', status.jenkins.detail ?? 'Jenkins results could not be retrieved');
    return make('awaiting', 'Pipeline is configured; no build has published results yet');
  }

  const { tests } = r;
  const head = status.provenance?.branchHead?.sha ?? null;
  const origin = `Jenkins #${r.build}${r.branch ? ` on ${r.branch}` : ''}`;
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
 * Developer diagnostics: the raw text GitHub attached to a blocked run (account or billing messages). Shown in development, or
 * when NEXT_PUBLIC_/EXPO_PUBLIC_ENGINEERING_DIAGNOSTICS is "1". Everything else about GitHub Actions is public evidence.
 */
export const showActionsDiagnostics = (): boolean =>
  process.env.NODE_ENV !== 'production' || process.env.NEXT_PUBLIC_ENGINEERING_DIAGNOSTICS === '1' || process.env.EXPO_PUBLIC_ENGINEERING_DIAGNOSTICS === '1';

const BLOCKED_PUBLIC = 'GitHub did not start the jobs, so nothing was tested.';
const redact = <T extends Check>(c: T): T => (c.state === 'blocked' ? { ...c, detail: BLOCKED_PUBLIC } : c);

/**
 * What the public page may show. Verified GitHub Actions results are public. Only the restricted part is removed: the account
 * or billing text GitHub attaches to a run that never started. Credentials never reach the response in the first place.
 */
export function publicStatus(status: EngineeringStatus | null, diagnostics = showActionsDiagnostics()): EngineeringStatus | null {
  if (!status || diagnostics) return status;
  const actions = status.actions;
  return {
    ...status,
    ci: redact(status.ci),
    actions: actions ? { ...actions, workflows: Object.fromEntries(Object.entries(actions.workflows).map(([k, w]) => [k, w ? { ...w, check: redact(w.check) } : w])) as typeof actions.workflows } : actions,
  };
}
