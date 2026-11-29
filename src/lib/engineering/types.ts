// Shared by the server fetcher, the API route, the website and (as JSON) the Expo app.
export const REPO_OWNER = 'domwokorach';
export const REPO_NAME = 'DW-Professional';
export const REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
export const DEFAULT_BRANCH = 'master';

/**
 * passed: ran and succeeded. failed: ran with failures. skipped: not executed by a declared condition.
 * running / pending: in progress or queued. unavailable: no data or the system could not be reached (including runs
 * that never started). stale: a result that refers to an older commit. cancelled / not_configured: stopped or never set up.
 * unstable: Jenkins UNSTABLE (tests ran, some failed). blocked: GitHub itself reported (in a job annotation) that the account or runner restriction stopped the run.
 * An unavailable, skipped or stale result is never shown as passed.
 */
export type CheckState = 'passed' | 'failed' | 'skipped' | 'running' | 'pending' | 'stale' | 'blocked' | 'unstable' | 'cancelled' | 'not_configured' | 'unavailable';

export interface Check {
  state: CheckState;
  /** Human-readable detail, e.g. the workflow conclusion. Never contains credentials. */
  detail?: string;
  url?: string;
  /** ISO timestamp the upstream system reported for this check. */
  updatedAt?: string;
}

export interface TestReport {
  tests: { total: number; passed: number; failed: number; skipped: number };
  /** Percentages from the real coverage-summary.json (c8). */
  coverage: { lines: number; branches: number; functions: number };
  /** Commit the report was produced for, and when CI published it. */
  sha: string;
  verifiedAt: string;
}

export interface JenkinsStage {
  id: string;
  label: string;
  state: CheckState;
  durationMs?: number;
  /** True when `children` are parallel branches; otherwise they run one after another. */
  parallel?: boolean;
  children?: JenkinsStage[];
}

/** One verified Jenkins build. Built only from Jenkins' own results (live API) or from statuses Jenkins published to GitHub. */
export interface JenkinsReport {
  build: number;
  /** Jenkins' own result word: SUCCESS, FAILURE, UNSTABLE, ABORTED, or RUNNING. */
  result: string;
  state: CheckState;
  durationMs: number | null;
  finishedAt: string | null;
  sha: string | null;
  /** Branch the tested commit was found on (GitHub statuses only); null when it cannot be verified. */
  branch?: string | null;
  tests: { total: number; passed: number; failed: number; skipped: number } | null;
  coverage: { lines: number; branches: number; functions: number } | null;
  stages: JenkinsStage[] | null;
  /** Where the numbers came from: statuses on GitHub (public) or the local Jenkins API (development only). */
  source: 'github-statuses' | 'jenkins-api';
  /** True when the tested commit is in master's history, false when it is not, null when that could not be verified. */
  onMaster?: boolean | null;
  /** Public evidence: the tested commit on GitHub. */
  evidenceUrl: string | null;
  /** Localhost Jenkins links. Only ever present outside production. */
  links: { overview: string; pipeline: string; console: string; tests: string } | null;
}

export interface CommitRef { sha: string; shortSha: string; url: string }

/** The commits a Jenkins result can be compared with. Each is null when GitHub could not confirm it. */
export interface Provenance {
  /** Branch the Jenkins results are read from (JENKINS_REPORT_BRANCH, default master). */
  reportBranch: string;
  masterHead: CommitRef | null;
  branchHead: CommitRef | null;
  /** Commit GitHub reports for the current production deployment. */
  deployed: CommitRef | null;
}

export interface EngineeringStatus {
  /** When this server last got a fresh answer from upstream. */
  fetchedAt: string;
  /** True when upstream failed and this is the last good answer. */
  stale: boolean;
  commit: { sha: string; shortSha: string; url: string; message: string; committedAt: string } | null;
  ci: Check;
  lastSuccessfulBuild: { at: string; url: string; sha: string } | null;
  deployment: Check;
  jenkins: Check;
  /** Latest Jenkins build with its evidence, and the latest successful one, kept independent of GitHub Actions. */
  jenkinsReport?: JenkinsReport | null;
  jenkinsLastSuccessful?: JenkinsReport | null;
  provenance?: Provenance | null;
  report: TestReport | null;
}

export const STATUS_LABELS: Record<CheckState, string> = {
  passed: 'Passed',
  failed: 'Failed',
  skipped: 'Skipped',
  running: 'Running',
  pending: 'Pending',
  stale: 'Stale',
  blocked: 'Blocked',
  unstable: 'Unstable',
  cancelled: 'Aborted',
  not_configured: 'Not configured',
  unavailable: 'Unavailable',
};
