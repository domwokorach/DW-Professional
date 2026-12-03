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
 * not_run: the tool is set up but has produced no result yet. not_applicable: the tool does not apply to this target.
 * An unavailable, skipped or stale result is never shown as passed.
 */
export type CheckState = 'passed' | 'failed' | 'skipped' | 'not_run' | 'not_applicable' | 'running' | 'pending' | 'stale' | 'blocked' | 'unstable' | 'cancelled' | 'not_configured' | 'unavailable';

export interface Check {
  state: CheckState;
  /** Human-readable detail, e.g. the workflow conclusion. Never contains credentials. */
  detail?: string;
  url?: string;
  /** ISO timestamp the upstream system reported for this check. */
  updatedAt?: string;
}

export interface ProductionDeploymentInfo {
  id: string;
  url: string | null;
  inspectorUrl: string | null;
  sha: string | null;
  branch: string | null;
  state: CheckState;
  vercelState: string | null;
  createdAt: string | null;
  completedAt: string | null;
  durationMs: number | null;
}

export interface ProductionDeploymentEvidence {
  active: ProductionDeploymentInfo | null;
  latestAttempt: ProductionDeploymentInfo | null;
  domain: {
    url: string;
    available: boolean | null;
    statusCode: number | null;
    checkedAt: string;
    deploymentId: string | null;
  };
  verifiedAt: string | null;
  detail: string | null;
}

export interface TestReport {
  tests: { total: number; passed: number; failed: number; skipped: number };
  /** Percentages from the real coverage-summary.json (c8). */
  coverage: { lines: number; branches: number; functions: number; /** Absent when CI did not publish statements. */ statements?: number };
  /** Commit the report was produced for, and when CI published it. */
  sha: string;
  verifiedAt: string;
  /** Workflow run that published the report (the status target_url), when it is a run of this repository. */
  runUrl?: string | null;
  /** GitHub Actions artifact page containing the JUnit and coverage reports, when available. */
  artifactUrl?: string | null;
  /** state of the `engineering/test-report` commit status: success only when the CI test job passed. */
  published?: 'success' | 'failure' | 'other';
}

/** Suites shown with their own percentage. Each counts only tests that really ran in that report. */
export type SuiteKey = 'unit' | 'component' | 'integration' | 'e2e' | 'mobile' | 'a11y' | 'smoke' | 'native';
export interface SuiteCounts { passed: number; failed: number; skipped: number }
export type JenkinsSuites = Partial<Record<SuiteKey, SuiteCounts>>;
export type CoverageMetricKey = 'lines' | 'branches' | 'functions' | 'statements';
export interface CoverageMetric { pct: number; covered: number; total: number; threshold: number }
export type CoverageMetrics = Record<CoverageMetricKey, CoverageMetric>;
export type CoverageSummary = {
  lines: number;
  branches: number;
  functions: number;
  /** Absent on builds published before statements were reported. */
  statements?: number;
  /** Raw counts and configured c8 threshold, when the producer published a complete c8 report. */
  metrics?: Partial<CoverageMetrics>;
};

export interface CoverageEvidence {
  source: 'github-actions' | 'jenkins';
  sha: string;
  branch?: string | null;
  workflow: string;
  suite: string;
  timestamp: string | null;
  runUrl: string | null;
  reportUrl: string | null;
  metrics: CoverageMetrics;
  coverageState: CheckState;
  testState: CheckState;
}

export interface CoverageDashboard {
  githubActions: CoverageEvidence | null;
  jenkins: CoverageEvidence | null;
  history: {
    githubActions: CoverageEvidence[];
    jenkins: CoverageEvidence[];
  };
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
  /** Test execution result is independent of the overall pipeline (which may fail only its coverage gate). */
  testsState?: CheckState;
  coverage: CoverageSummary | null;
  /** Coverage-specific GitHub status, independent of the overall pipeline result. */
  coverageState?: CheckState;
  /** Per-suite counts (null when the build did not publish them). */
  suites?: JenkinsSuites | null;
  /**
   * False when the tests status says "failure" although nothing failed: a mandatory report was missing or invalid, so the
   * totals are partial. A partial result is never shown as passed.
   */
  testsComplete?: boolean;
  stages: JenkinsStage[] | null;
  /** Where the numbers came from: statuses on GitHub (public) or the local Jenkins API (development only). */
  source: 'github-statuses' | 'jenkins-api';
  /** True when the tested commit is in master's history, false when it is not, null when that could not be verified. */
  onMaster?: boolean | null;
  /** Public evidence: the tested commit on GitHub. */
  evidenceUrl: string | null;
  /** Localhost Jenkins links. Only ever present outside production. */
  links: { overview: string; pipeline: string; console: string; /** Null when that build published no test report. */ tests: string | null } | null;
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

/** The GitHub Actions workflows the dashboard reports on, each independently. */
export type WorkflowKey = 'ci' | 'accessibility' | 'security' | 'codeql' | 'deployment' | 'lighthouse' | 'sonar';

export interface WorkflowHistoryItem {
  key: WorkflowKey;
  name: string;
  state: CheckState;
  sha: string;
  branch: string | null;
  runUrl: string;
  startedAt: string | null;
  updatedAt: string;
  durationMs: number | null;
}

/** One job or step of a workflow run, as GitHub reports it. */
export interface WorkflowCheck {
  id: string;
  label: string;
  state: CheckState;
  /** Why a row is unavailable (for example the step is not reported separately). */
  note?: string;
  /** GitHub job the row was read from, with its page, when GitHub reported them. */
  jobId?: number;
  jobUrl?: string;
  /** The job's own name (CodeQL puts the analysed language in it). */
  jobName?: string;
  /** ISO timestamps and duration of the step (or the job when the row is a whole job), when GitHub reported them. */
  startedAt?: string;
  completedAt?: string;
  durationMs?: number;
}

/** The latest run of one workflow on master, attributed to the commit it actually tested. */
export interface WorkflowEvidence {
  key: WorkflowKey;
  name: string;
  /** Workflow page on GitHub. */
  workflowUrl: string;
  check: Check;
  sha: string | null;
  shortSha: string | null;
  branch: string | null;
  event: string | null;
  runUrl: string | null;
  /** Downloadable workflow report artifact, when GitHub published one. */
  reportUrl?: string | null;
  /** Run start and last update (ISO). */
  startedAt: string | null;
  updatedAt: string | null;
  /** Duration from GitHub's run start and completion timestamps. */
  durationMs?: number | null;
  /** Individual results derived from the run's real jobs and steps. */
  checks: WorkflowCheck[];
  /** URL the run tested (accessibility, deployment verification), read from the job or step name. */
  target: string | null;
  /**
   * What the tested commit is compared with. Commit workflows (CI, Security, CodeQL) are compared with master's HEAD,
   * deployment verification with the commit production runs, and the accessibility audit (which tests a live URL, not a
   * commit) with nothing. `matches` is null when the reference could not be read.
   */
  relation: { to: 'master' | 'production' | 'none'; reference: CommitRef | null; matches: boolean | null };
}

/** Thresholds read from the repository's .c8rc.json. */
export interface CoverageThresholds { lines: number; branches: number; functions: number; statements: number }

/** GitHub Actions evidence, kept independent of Jenkins. `head` is read from the repository, never from a run. */
export interface ActionsEvidence {
  head: CommitRef | null;
  workflows: Partial<Record<WorkflowKey, WorkflowEvidence | null>>;
  /** Recent master-branch runs from GitHub Actions, including failures superseded by newer runs. */
  history?: WorkflowHistoryItem[];
  /** Workflows GitHub could not answer for (as opposed to having no runs). */
  unavailable: WorkflowKey[];
  thresholds: CoverageThresholds;
  /** Commit-status context the test numbers come from. */
  reportContext: string;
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
  deploymentEvidence?: ProductionDeploymentEvidence | null;
  jenkins: Check;
  /** Latest Jenkins build with its evidence, and the latest successful one, kept independent of GitHub Actions. */
  jenkinsReport?: JenkinsReport | null;
  jenkinsLastSuccessful?: JenkinsReport | null;
  provenance?: Provenance | null;
  report: TestReport | null;
  /** Coverage evidence from each CI source remains separate and commit-attributed. */
  coverage?: CoverageDashboard | null;
  /** Independently attributed GitHub Actions evidence (absent in answers served by older instances). */
  actions?: ActionsEvidence | null;
  /** The seven engineering quality tools, each from its own evidence (absent in answers served by older instances). */
  tools?: ToolStatus[];
  /** Which systems contributed to this answer. */
  sources?: { githubActions: boolean; jenkins: boolean; vercel: boolean };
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
  cancelled: 'Cancelled',
  not_run: 'Not run',
  not_applicable: 'Not applicable',
  not_configured: 'Not configured',
  unavailable: 'Unavailable',
};

/** The eight tools of the Live engineering status dashboard. */
export type ToolId = 'eslint' | 'typescript' | 'unit' | 'playwright' | 'axe' | 'codeql' | 'sonar' | 'lighthouse';

/** Where a tool's result was read from. */
export type ToolSource = 'github-actions' | 'github-status' | 'github-code-scanning' | 'none';

/** Whether the result belongs to the latest master commit. `unknown` when either commit could not be confirmed. */
export type Freshness = 'current' | 'stale' | 'unknown';

export interface ToolMetric { key: string; label: string; value: string }

/** A named part of a tool's result with its own state (a Playwright category, an axe audit, a Lighthouse profile). */
export interface ToolItem { id: string; label: string; state: CheckState; note?: string; metrics?: ToolMetric[]; url?: string }

// ─── API Endpoint registry ────────────────────────────────────────────────────

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | 'HEAD';
export type EndpointCategory = 'engineering' | 'github' | 'auth' | 'companies' | 'comments' | 'contact' | 'resume' | 'portfolio-access' | 'admin' | 'upload' | 'csp' | 'health';
/** none = public, unauthenticated; session = admin/user session cookie; token = one-time token; rate-limited = public but throttled */
export type EndpointAuth = 'none' | 'session' | 'token' | 'rate-limited';

export interface ApiEndpoint {
  path: string;
  methods: HttpMethod[];
  category: EndpointCategory;
  description: string;
  auth: EndpointAuth;
  public: boolean;
}

export interface ApiEndpointProbe {
  path: string;
  /** healthy = 200-299, protected = 401/403/405, degraded = 5xx, unavailable = network error */
  state: 'healthy' | 'protected' | 'degraded' | 'unavailable' | 'checking';
  statusCode?: number;
  responseTimeMs?: number;
  contentType?: string;
  checkedAt: string;
}

// ─── API Health ───────────────────────────────────────────────────────────────

export type HealthState = 'healthy' | 'degraded' | 'unhealthy' | 'unavailable' | 'not_configured';

export interface HealthCheck {
  name: string;
  state: HealthState;
  responseTimeMs: number;
  detail?: string;
  checkedAt: string;
}

export interface ApiHealthResult {
  overall: HealthState;
  responseTimeMs: number;
  checkedAt: string;
  checks: HealthCheck[];
}

// ─── Design system ────────────────────────────────────────────────────────────

export interface DesignSystemStatus {
  packageName: string;
  version: string;
  published: boolean;
  themeConsistency: 'consistent' | 'inconsistent' | 'unchecked';
  tokenCount: number;
  cssFile: string;
}

/** One tool, normalised. Every field comes from a job, step, commit status or API answer; nothing is filled in. */
export interface ToolStatus {
  id: ToolId;
  name: string;
  category: string;
  state: CheckState;
  /** Exact wording that replaces the generic state label (for example "Passed" never appears for a finding count). */
  label?: string;
  source: ToolSource;
  sha: string | null;
  shortSha: string | null;
  branch?: string | null;
  runId: number | null;
  jobId: number | null;
  executedAt: string | null;
  durationMs: number | null;
  /** What was tested: a URL, or the commit's own build. */
  target: string | null;
  environment: 'ci' | 'production' | 'service' | null;
  /** Report or dashboard for this tool, and the GitHub job that produced it. */
  reportUrl: string | null;
  jobUrl: string | null;
  runUrl: string | null;
  metrics: ToolMetric[];
  items: ToolItem[];
  freshness: Freshness;
  /** Why the result is missing, unavailable or limited. */
  reason: string | null;
  /** Plain statements about what the result does and does not prove. */
  notes: string[];
}
