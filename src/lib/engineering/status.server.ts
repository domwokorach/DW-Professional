import c8 from '../../../.c8rc.json';
import { blockReasonFromAnnotations, checkFromRun, jobsNeverStarted, parseCoverageDescription, parseReportDescription, type WorkflowJob } from './parse';
import { branchFromRevision, localLinks, parseCoverageSummaryText, reportFromStatuses, stagesFromTree, stateForBuild, testsFromTestResult } from './jenkins';
import { coverageFromArtifacts, coverageThresholdState, hasCompleteCoverageMetrics, usesConfiguredCoverageThresholds, verifiedCoverageState } from './coverage';
import { WORKFLOWS, workflowEvidence, type JobLike, type RunContext, type RunLike } from './actions';
import { buildTools, type CodeScanningEvidence, type StatusRecord } from './tools';
import { DEFAULT_BRANCH, REPO_NAME, REPO_OWNER, REPO_URL } from './types';
import type { ActionsEvidence, Check, CheckState, CommitRef, CoverageDashboard, CoverageEvidence, CoverageThresholds, EngineeringStatus, JenkinsReport, Provenance, TestReport, WorkflowEvidence, WorkflowHistoryItem, WorkflowKey } from './types';
import { getVercelProductionEvidence } from './vercel.server';

// Server-only. GITHUB_TOKEN (optional, raises the rate limit) and the Jenkins credentials are read here and nowhere
// else, so they never reach a browser bundle, the Expo app, the HTML or a log line. Everything is read-only.
const API = 'https://api.github.com';
const TIMEOUT_MS = 5000;
export const GITHUB_CACHE_TAG = 'engineering-github-actions';
/** Authenticated GitHub reads can refresh each minute; anonymous reads stay cached to respect the 60/hour limit. */
export const REVALIDATE_SECONDS = process.env.GITHUB_TOKEN ? 60 : 300;
/** CI publishes real report numbers under this commit-status context (see .github/workflows/ci.yml). */
export const REPORT_CONTEXT = 'engineering/test-report';
/** Coverage threshold evidence is independent from whether the test suites themselves passed. */
export const COVERAGE_CONTEXT = 'engineering/coverage';
/** How many recent commits are searched for Jenkins statuses (each costs one GitHub call). */
const RECENT_COMMITS = 4;
const WORKFLOW_RUN_PAGE_SIZE = 100;
const WORKFLOW_HISTORY_PER_WORKFLOW = 5;

/** Jenkins having no build for the commit is a fact about Jenkins, not a global "not configured" verdict. */
export const JENKINS_NOT_PUBLISHED = 'Jenkins results have not been published for this commit.';

let lastGood: EngineeringStatus | null = null;
let blockedUntil = 0;

class Upstream extends Error {}

async function github<T>(path: string): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'dw-professional-engineering-status' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`${API}${path}`, { headers, signal: AbortSignal.timeout(TIMEOUT_MS), next: { revalidate: REVALIDATE_SECONDS, tags: [GITHUB_CACHE_TAG] } });
  if (res.status === 403 || res.status === 429) {
    const reset = Number(res.headers.get('x-ratelimit-reset'));
    const retryAfter = Number(res.headers.get('retry-after'));
    blockedUntil = Date.now() + (retryAfter ? retryAfter * 1000 : reset ? Math.max(0, reset * 1000 - Date.now()) : 5 * 60_000);
    throw new Upstream('rate limited');
  }
  if (!res.ok) throw new Upstream(`GitHub ${res.status}`);
  return (await res.json()) as T;
}

interface Run extends RunLike {
  head_commit?: { message?: string; timestamp?: string } | null;
}

interface JenkinsBuild { number?: number; result?: string | null; building?: boolean; duration?: number; timestamp?: number; actions?: { lastBuiltRevision?: { SHA1?: string; branch?: { name?: string }[] } }[] }
interface JenkinsOutcome {
  check: Check;
  latest: JenkinsReport | null;
  lastSuccessful: JenkinsReport | null;
  branchHead?: CommitRef | null;
  coverageHistory?: CoverageEvidence[];
  /** GitHub itself failed to answer (as opposed to Jenkins having nothing to report). */
  upstreamFailed?: boolean;
}

const commitRef = (sha: string): CommitRef => ({ sha, shortSha: sha.slice(0, 7), url: `${REPO_URL}/commit/${sha}` });

/** Commits already confirmed to be in master's history stay there, so only positive answers are remembered. */
const onMasterCache = new Set<string>();

/** Whether a tested commit is in master's history (GitHub compare). null when GitHub cannot say; never guessed. */
async function isOnMaster(repo: string, sha: string | null): Promise<boolean | null> {
  if (!sha) return null;
  if (onMasterCache.has(sha)) return true;
  try {
    const { status } = await github<{ status: string }>(`${repo}/compare/${DEFAULT_BRANCH}...${sha}`);
    const on = status === 'identical' || status === 'behind';
    if (on) onMasterCache.add(sha);
    return on;
  } catch {
    return null;
  }
}

async function withOnMaster(repo: string, report: JenkinsReport | null): Promise<JenkinsReport | null> {
  return report ? { ...report, onMaster: await isOnMaster(repo, report.sha) } : null;
}

const NOT_PUBLISHED: Check = { state: 'unavailable', detail: JENKINS_NOT_PUBLISHED };

/** Latest, latest completed and latest successful build, each fetched on its own, straight from a Jenkins the server can reach (local development, or a private tunnel). Optional credentials are read-only. */
async function jenkinsLive(base: string, job: string): Promise<JenkinsOutcome> {
  const headers: Record<string, string> = {};
  if (process.env.JENKINS_USER && process.env.JENKINS_API_TOKEN) {
    headers.Authorization = `Basic ${Buffer.from(`${process.env.JENKINS_USER}:${process.env.JENKINS_API_TOKEN}`).toString('base64')}`;
  }
  const root = `${base}/job/${encodeURIComponent(job)}`;
  const get = async <T,>(url: string, text = false): Promise<T | null> => {
    try {
      const res = await fetch(url, { headers, signal: AbortSignal.timeout(TIMEOUT_MS), cache: 'no-store' });
      return res.ok ? ((text ? await res.text() : await res.json()) as T) : null;
    } catch { return null; }
  };
  const tree = 'number,result,building,duration,timestamp,actions[lastBuiltRevision[SHA1,branch[name]]]';
  const [latest, completed, successful] = await Promise.all(
    ['lastBuild', 'lastCompletedBuild', 'lastSuccessfulBuild'].map((p) => get<JenkinsBuild>(`${root}/${p}/api/json?tree=${encodeURIComponent(tree)}`)),
  );
  if (!latest?.number) return { check: { state: 'unavailable', detail: 'Jenkins did not answer' }, latest: null, lastSuccessful: null };

  const detail = async (b: JenkinsBuild): Promise<JenkinsReport> => {
    const n = b.number as number;
    const [tests, graph, coverageJson, lcov, legacyCoverage] = await Promise.all([
      get<Parameters<typeof testsFromTestResult>[0]>(`${root}/${n}/testReport/api/json?tree=passCount,failCount,skipCount,empty`),
      get<Parameters<typeof stagesFromTree>[0]>(`${root}/${n}/pipeline-graph/tree`),
      get<unknown>(`${root}/${n}/artifact/reports/coverage/coverage-summary.json`),
      get<string>(`${root}/${n}/artifact/reports/coverage/lcov.info`, true),
      get<string>(`${root}/${n}/artifact/reports/ci/coverage-summary.txt`, true),
    ]);
    const parsedTests = testsFromTestResult(tests);
    const coverage = coverageJson && lcov ? coverageFromArtifacts(coverageJson, lcov, THRESHOLDS) : null;
    const revision = b.actions?.find((a) => a.lastBuiltRevision?.SHA1)?.lastBuiltRevision;
    const sha = revision?.SHA1 ?? null;
    const building = Boolean(b.building);
    return {
      build: n,
      result: building ? 'RUNNING' : b.result ?? 'UNKNOWN',
      state: stateForBuild(b.result, building),
      durationMs: building || typeof b.duration !== 'number' ? null : b.duration,
      finishedAt: !building && b.timestamp && typeof b.duration === 'number' ? new Date(b.timestamp + b.duration).toISOString() : null,
      sha,
      tests: parsedTests,
      testsState: parsedTests ? (parsedTests.failed ? 'failed' : 'passed') : 'unavailable',
      branch: branchFromRevision(revision?.branch?.[0]?.name),
      coverage: coverage ?? (legacyCoverage ? parseCoverageSummaryText(legacyCoverage) : null),
      coverageState: coverage?.metrics && hasCompleteCoverageMetrics(coverage.metrics) ? coverageThresholdState(coverage.metrics) : 'unavailable',
      stages: stagesFromTree(graph),
      source: 'jenkins-api',
      evidenceUrl: sha ? `${REPO_URL}/commit/${sha}` : null,
      // Localhost links are for local development only; a production response never carries them.
      links: process.env.NODE_ENV === 'production' ? null : localLinks(base, job, n, parsedTests !== null),
    };
  };
  const latestReport = await detail(latest);
  // The latest build can be the same as the completed or successful one: reuse it rather than asking again.
  const same = (b: JenkinsBuild | null) => (b?.number === latest.number ? latestReport : b?.number ? detail(b) : null);
  const lastSuccessful = await same(successful);
  return {
    check: { state: latestReport.state, detail: `Build #${latestReport.build}${latestReport.state === 'running' && completed?.number ? ` · last completed #${completed.number} (${(completed.result ?? 'unknown').toLowerCase()})` : ''}`, updatedAt: latestReport.finishedAt ?? (latest.timestamp ? new Date(latest.timestamp).toISOString() : undefined) },
    latest: latestReport,
    lastSuccessful,
  };
}

/** The newest recent commit that carries a Jenkins build status, plus the newest successful one. Public path: reads only what Jenkins pushed to GitHub. */
async function jenkinsFromGitHub(repo: string): Promise<JenkinsOutcome> {
  const branch = process.env.JENKINS_REPORT_BRANCH || DEFAULT_BRANCH;
  try {
    const commits = await github<{ sha: string }[]>(`${repo}/commits?sha=${encodeURIComponent(branch)}&per_page=${RECENT_COMMITS}`);
    const head = commits[0]?.sha;
    let latest: JenkinsReport | null = null;
    let lastSuccessful: JenkinsReport | null = null;
    const coverageHistory: CoverageEvidence[] = [];
    for (const { sha } of commits) {
      const statuses = await github<{ context: string; state?: string; description: string | null }[]>(`${repo}/commits/${sha}/statuses?per_page=100`);
      const parsed = reportFromStatuses(statuses, sha, `${REPO_URL}/commit/${sha}`);
      if (!parsed) continue;
      // The commit came from this branch's history, so the attribution is verified rather than assumed.
      const report = { ...parsed, branch };
      const coverage = jenkinsCoverage(report);
      if (coverage) coverageHistory.push(coverage);
      // Newest first: the first report is the latest build; a failed newer build is never replaced by an older pass.
      latest ??= report;
      if (report.state === 'passed') { lastSuccessful = report; break; }
    }
    const branchHead = head ? commitRef(head) : null;
    if (!latest) return { check: NOT_PUBLISHED, latest: null, lastSuccessful: null, branchHead };
    const finishedAt = latest.finishedAt ?? undefined;
    const outdated = Boolean(head && latest.sha !== head && latest.state !== 'running');
    return {
      check: outdated
        ? { state: 'stale', detail: `Build #${latest.build} (${latest.result.toLowerCase()}) tested ${latest.sha?.slice(0, 7)}; ${branch} is now at ${head?.slice(0, 7)}`, url: latest.evidenceUrl ?? undefined, updatedAt: finishedAt }
        : { state: latest.state, detail: `Build #${latest.build}`, url: latest.evidenceUrl ?? undefined, updatedAt: finishedAt },
      latest,
      lastSuccessful,
      branchHead,
      coverageHistory,
    };
  } catch (error) {
    // Upstream trouble is "unavailable", never a guessed result.
    if (error instanceof Upstream) return { check: { state: 'unavailable', detail: 'GitHub did not return the Jenkins results' }, latest: null, lastSuccessful: null, upstreamFailed: true };
    throw error;
  }
}

/** The live report's branch head, from GitHub, so a build of an older commit shows as stale. null when GitHub cannot say. */
async function withBranchHead(repo: string, live: JenkinsOutcome): Promise<JenkinsOutcome> {
  const latest = live.latest;
  if (!latest?.branch) return live;
  try {
    const [head] = await github<{ sha: string }[]>(`${repo}/commits?sha=${encodeURIComponent(latest.branch)}&per_page=1`);
    if (!head) return live;
    const outdated = latest.sha !== head.sha && latest.state !== 'running';
    const check: Check = outdated
      ? { state: 'stale', detail: `Build #${latest.build} (${latest.result.toLowerCase()}) tested ${latest.sha?.slice(0, 7)}; ${latest.branch} is now at ${head.sha.slice(0, 7)}`, url: latest.evidenceUrl ?? undefined, updatedAt: latest.finishedAt ?? undefined }
      : live.check;
    return { ...live, check, branchHead: commitRef(head.sha) };
  } catch {
    return live;
  }
}

async function jenkins(repo: string): Promise<JenkinsOutcome> {
  const base = process.env.JENKINS_URL?.replace(/\/+$/, '');
  const job = process.env.JENKINS_JOB;
  if (base && job) {
    const live = await jenkinsLive(base, job);
    // Live data wins when the controller answers; otherwise fall back to what Jenkins published to GitHub.
    if (live.latest) return withBranchHead(repo, live);
  }
  return jenkinsFromGitHub(repo);
}

const unavailable = (detail: string): Check => ({ state: 'unavailable', detail });
const SOURCE_DOWN = 'GitHub did not respond';

interface ActionsPart {
  ci: Check;
  lastSuccessfulBuild: EngineeringStatus['lastSuccessfulBuild'];
  report: TestReport | null;
  coverage: CoverageEvidence | null;
  coverageHistory: CoverageEvidence[];
}

function stateFromStatus(state: string | undefined): CheckState {
  if (state === 'success') return 'passed';
  if (state === 'failure' || state === 'error') return 'failed';
  if (state === 'pending') return 'pending';
  return 'unavailable';
}

function jenkinsCoverage(report: JenkinsReport | null): CoverageEvidence | null {
  const metrics = report?.coverage?.metrics;
  if (!report?.sha || !hasCompleteCoverageMetrics(metrics)) return null;
  return {
    source: 'jenkins',
    sha: report.sha,
    branch: report.branch ?? null,
    workflow: 'DW-Professional-CI (Jenkins)',
    suite: 'Unit, integration and component tests',
    timestamp: report.finishedAt,
    runUrl: report.evidenceUrl,
    reportUrl: report.evidenceUrl,
    metrics,
    coverageState: report.coverageState ?? 'unavailable',
    testState: report.testsState ?? 'unavailable',
  };
}

function actionsCoverage(run: Run, statuses: StatusRecord[], artifactUrl: string | null): CoverageEvidence | null {
  const coverage = statuses.find((item) => item.context === COVERAGE_CONTEXT);
  const metrics = parseCoverageDescription(coverage?.description);
  if (!coverage || !metrics || !hasCompleteCoverageMetrics(metrics) || !usesConfiguredCoverageThresholds(metrics, THRESHOLDS)) return null;
  const report = statuses.find((item) => item.context === REPORT_CONTEXT);
  const target = coverage.target_url ?? run.html_url;
  const runUrl = /^https:\/\/github\.com\/domwokorach\/DW-Professional\/actions\/runs\/\d+$/.test(target) ? target : run.html_url;
  return {
    source: 'github-actions',
    sha: run.head_sha,
    branch: run.head_branch ?? DEFAULT_BRANCH,
    workflow: 'CI (GitHub Actions)',
    suite: 'Unit, integration and component tests',
    timestamp: coverage.created_at ?? run.updated_at,
    runUrl,
    reportUrl: artifactUrl ?? runUrl,
    metrics,
    coverageState: verifiedCoverageState(metrics, coverage.state),
    testState: stateFromStatus(report?.state),
  };
}

async function commitStatuses(repo: string, sha: string): Promise<StatusRecord[]> {
  const result = await github<{ statuses?: StatusRecord[] }>(`${repo}/commits/${sha}/status`);
  return Array.isArray(result.statuses) ? result.statuses : [];
}

async function runArtifactUrl(repo: string, runId: number, name: string): Promise<string | null> {
  const { artifacts } = await github<{ artifacts?: { id: number; name: string; expired: boolean }[] }>(`${repo}/actions/runs/${runId}/artifacts`);
  const report = artifacts?.find((artifact) => artifact.name === name && !artifact.expired);
  return report ? `${REPO_URL}/actions/runs/${runId}/artifacts/${report.id}` : null;
}

function runIdFromUrl(url: string | null | undefined): number | null {
  const match = /^https:\/\/github\.com\/domwokorach\/DW-Professional\/actions\/runs\/(\d+)$/.exec(url ?? '');
  return match ? Number(match[1]) : null;
}

/** One rate-limited GitHub Actions query supplies the latest runs and recent history for every tracked workflow. */
async function workflowRunList(repo: string): Promise<Run[]> {
  const result = await github<{ workflow_runs: Run[] }>(`${repo}/actions/runs?branch=${DEFAULT_BRANCH}&exclude_pull_requests=true&per_page=${WORKFLOW_RUN_PAGE_SIZE}`);
  return result.workflow_runs;
}

/** GitHub Actions and the test report CI published. Fails on its own: a Jenkins or Vercel problem never touches it. */
async function actionsPart(repo: string, allRuns: Run[]): Promise<ActionsPart> {
  const ciRuns = allRuns.filter((item) => item.path === '.github/workflows/ci.yml' || (!item.path && item.name === 'CI'));
  const run = ciRuns[0] ?? null;
  const good = ciRuns.find((item) => item.conclusion === 'success') ?? null;
  const candidates = [...new Map(
    [run, good, ...ciRuns.slice(0, WORKFLOW_HISTORY_PER_WORKFLOW)]
      .filter((item): item is Run => Boolean(item))
      .map((item) => [item.head_sha, item]),
  ).values()];
  const statusesBySha = new Map(await Promise.all(candidates.map(async (candidate) => {
    const statuses = await commitStatuses(repo, candidate.head_sha).catch(() => []);
    return [candidate.head_sha, statuses] as const;
  })));

  // The report belongs to the commit CI ran for. Look on the latest run first so a newer failing run is never hidden by
  // an older success; fall back to the latest successful run only when the latest one published nothing.
  let report: TestReport | null = null;
  let reportRunId: number | null = null;
  for (const candidate of [run, good]) {
    if (!candidate || report) continue;
    const statuses = statusesBySha.get(candidate.head_sha) ?? [];
    const published = statuses.find((s) => s.context === REPORT_CONTEXT);
    if (published) {
      report = parseReportDescription(published.description, candidate.head_sha, published.created_at ?? candidate.updated_at, { state: published.state, targetUrl: published.target_url });
      if (report) reportRunId = runIdFromUrl(published.target_url) ?? candidate.id;
    }
    if (candidate === good) break;
  }
  const currentCoverageStatus = run ? statusesBySha.get(run.head_sha)?.find((s) => s.context === COVERAGE_CONTEXT) : undefined;
  const coverageRunId = runIdFromUrl(currentCoverageStatus?.target_url) ?? run?.id ?? null;
  const artifactRunId = reportRunId ?? coverageRunId;
  const artifactUrl = artifactRunId ? await runArtifactUrl(repo, artifactRunId, 'test-reports').catch(() => null) : null;
  if (report) report = { ...report, artifactUrl: reportRunId === artifactRunId ? artifactUrl : null };
  const coverageHistory = candidates
    .map((candidate) => {
      const statuses = statusesBySha.get(candidate.head_sha) ?? [];
      const coverageStatus = statuses.find((item) => item.context === COVERAGE_CONTEXT);
      const candidateCoverageRunId = runIdFromUrl(coverageStatus?.target_url) ?? candidate.id;
      return actionsCoverage(candidate, statuses, candidateCoverageRunId === artifactRunId ? artifactUrl : null);
    })
    .filter((item): item is CoverageEvidence => item !== null)
    .sort((a, b) => Date.parse(b.timestamp ?? '') - Date.parse(a.timestamp ?? ''))
    .slice(0, 5);

  // A "failed" run whose jobs never started is not a test failure: report it as unavailable.
  let neverStarted = false;
  let blockReason: string | null = null;
  if (run && run.status === 'completed' && (run.conclusion === 'failure' || run.conclusion === 'startup_failure')) {
    const jobs = await github<{ jobs: WorkflowJob[] }>(`${repo}/actions/runs/${run.id}/jobs?per_page=30`).catch(() => null);
    neverStarted = jobs ? jobsNeverStarted(jobs.jobs) : false;
    // Only GitHub's own annotation can confirm an account/billing block; missing logs alone stay "unavailable".
    const firstJob = jobs?.jobs[0]?.id;
    if (neverStarted && firstJob) {
      const notes = await github<{ message?: string | null }[]>(`${repo}/check-runs/${firstJob}/annotations`).catch(() => []);
      blockReason = blockReasonFromAnnotations(notes);
    }
  }

  return {
    ci: checkFromRun(run, { neverStarted, blockReason }),
    lastSuccessfulBuild: good ? { at: good.updated_at, url: good.html_url, sha: good.head_sha } : null,
    report,
    coverage: coverageHistory[0] ?? null,
    coverageHistory,
  };
}

interface HeadCommit { ref: CommitRef; message: string; committedAt: string }

/** Repository HEAD, read from the branch itself and never from a workflow run, so a run for an older commit cannot pass as current. */
async function masterHead(repo: string): Promise<HeadCommit | null> {
  try {
    const c = await github<{ sha: string; commit?: { message?: string; committer?: { date?: string } | null } }>(`${repo}/commits/${DEFAULT_BRANCH}`);
    return { ref: commitRef(c.sha), message: (c.commit?.message ?? '').split('\n')[0].slice(0, 120), committedAt: c.commit?.committer?.date ?? '' };
  } catch {
    return null;
  }
}

interface RawWorkflow { key: WorkflowKey; run: RunLike | null; ctx: RunContext; history: WorkflowHistoryItem[]; reportUrl: string | null; ok: boolean }

function historyItem(def: (typeof WORKFLOWS)[number], run: RunLike, masterSha: string | null): WorkflowHistoryItem {
  const start = run.run_started_at ? Date.parse(run.run_started_at) : NaN;
  const end = Date.parse(run.updated_at);
  const runState = checkFromRun(run).state;
  return {
    key: def.key,
    name: def.name,
    state: def.compare === 'master' && runState === 'passed' && masterSha && masterSha !== run.head_sha ? 'stale' : runState,
    sha: run.head_sha,
    branch: run.head_branch ?? null,
    runUrl: run.html_url,
    startedAt: run.run_started_at ?? null,
    updatedAt: run.updated_at,
    durationMs: Number.isFinite(start) && Number.isFinite(end) && end >= start ? end - start : null,
  };
}

/** Latest master run and the last five runs per workflow, plus job details for the latest run. */
async function workflowRuns(repo: string, allRuns: Run[], masterSha: string | null): Promise<RawWorkflow[]> {
  return Promise.all(WORKFLOWS.map(async (def): Promise<RawWorkflow> => {
    try {
      const recentRuns = allRuns
        .filter((candidate) => candidate.path === `.github/workflows/${def.file}` || (!candidate.path && candidate.name === def.name))
        .slice(0, WORKFLOW_HISTORY_PER_WORKFLOW);
      const run = recentRuns[0] ?? null;
      const history = recentRuns.map((candidate) => historyItem(def, candidate, masterSha));
      if (!run) return { key: def.key, run: null, ctx: { jobs: null }, history, reportUrl: null, ok: true };
      const jobs = await github<{ jobs: JobLike[] }>(`${repo}/actions/runs/${run.id}/jobs?per_page=30`).then((j) => j.jobs, () => null);
      const reportUrl = def.key === 'lighthouse' ? await runArtifactUrl(repo, run.id, 'lighthouse-reports').catch(() => null) : null;
      // Only GitHub's own annotation can confirm an account/billing block, and only when no job ever started.
      const first = jobs && run.status === 'completed' && run.conclusion === 'failure' && jobsNeverStarted(jobs) ? jobs[0]?.id : undefined;
      const annotations = first ? await github<{ message?: string | null }[]>(`${repo}/check-runs/${first}/annotations`).catch(() => []) : [];
      return { key: def.key, run, ctx: { jobs, annotations }, history, reportUrl, ok: true };
    } catch {
      return { key: def.key, run: null, ctx: { jobs: null }, history: [], reportUrl: null, ok: false };
    }
  }));
}

/** Commit statuses of the commits each tool's workflow ran for (one call per distinct commit), so tool numbers belong to their own commit. */
async function toolStatuses(repo: string, workflows: Partial<Record<WorkflowKey, WorkflowEvidence | null>>): Promise<Record<string, StatusRecord[]>> {
  const shas = [...new Set((['ci', 'accessibility', 'sonar', 'lighthouse'] as const).map((k) => workflows[k]?.sha).filter((x): x is string => Boolean(x)))];
  const entries = await Promise.all(shas.map(async (sha) => [sha, await commitStatuses(repo, sha).catch(() => [] as StatusRecord[])] as const));
  return Object.fromEntries(entries);
}

/** Open code-scanning alerts on master. Needs a server-side token with code scanning access; without one the counts are unavailable, never zero. */
async function codeScanningEvidence(repo: string): Promise<CodeScanningEvidence> {
  const url = `${REPO_URL}/security/code-scanning`;
  if (!process.env.GITHUB_TOKEN) return { outcome: 'unavailable', url, reason: 'no server-side token with code scanning access is configured' };
  try {
    const res = await fetch(`${API}${repo}/code-scanning/alerts?state=open&ref=refs/heads/${DEFAULT_BRANCH}&per_page=100`, {
      headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'dw-professional-engineering-status', Authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
      signal: AbortSignal.timeout(TIMEOUT_MS), next: { revalidate: REVALIDATE_SECONDS, tags: [GITHUB_CACHE_TAG] },
    });
    if (!res.ok) return { outcome: 'unavailable', url, reason: res.status === 403 || res.status === 404 ? 'the server-side token cannot read code scanning alerts' : `GitHub answered ${res.status}` };
    const alerts = (await res.json()) as { rule?: { security_severity_level?: string | null } }[];
    const level = (l: string) => alerts.filter((a) => a.rule?.security_severity_level === l).length;
    return { outcome: 'ok', url, open: alerts.length, critical: level('critical'), high: level('high') };
  } catch {
    return { outcome: 'unavailable', url, reason: 'GitHub did not respond in time' };
  }
}

const THRESHOLDS: CoverageThresholds = { lines: c8.lines, branches: c8.branches, functions: c8.functions, statements: c8.statements };

async function fetchFresh(forceDeploymentRefresh = false): Promise<EngineeringStatus> {
  const repo = `/repos/${REPO_OWNER}/${REPO_NAME}`;
  // Each source is settled on its own: one failing is reported as that source being unavailable, never as a pass.
  const [runList, deploy, jenkinsOutcome, headCommit] = await Promise.all([
    workflowRunList(repo).then((runs) => ({ ok: true as const, runs }), () => ({ ok: false as const, runs: [] as Run[] })),
    getVercelProductionEvidence(REVALIDATE_SECONDS, forceDeploymentRefresh)
      .then((v) => ({ ok: v.apiAvailable, v }), () => ({ ok: false as const, v: null })),
    jenkins(repo).then((v) => ({ ok: true as const, v }), () => ({ ok: false as const })),
    masterHead(repo),
  ]);
  const [actions, raw] = runList.ok
    ? await Promise.all([
        actionsPart(repo, runList.runs).then((v) => ({ ok: true as const, v }), () => ({ ok: false as const })),
        workflowRuns(repo, runList.runs, headCommit?.ref.sha ?? null),
      ])
    : [
        { ok: false as const },
        WORKFLOWS.map((def): RawWorkflow => ({ key: def.key, run: null, ctx: { jobs: null }, history: [], reportUrl: null, ok: false })),
      ] as const;
  // Nothing answered at all (outage or rate limit): let the caller serve the last good answer, flagged stale.
  if (!actions.ok && !deploy.ok && !raw.some((r) => r.ok) && (!jenkinsOutcome.ok || jenkinsOutcome.v.upstreamFailed)) throw new Upstream('no source answered');
  const master = headCommit?.ref ?? null;
  const deploymentEvidence = deploy.v?.evidence ?? null;
  const latestAttempt = deploymentEvidence?.latestAttempt ?? null;
  const deployedSha = deploymentEvidence?.active?.sha ?? null;
  const deployed = deployedSha ? commitRef(deployedSha) : null;
  const deploymentCheck: Check = !deploy.ok
    ? { state: 'unavailable', detail: deploymentEvidence?.detail ?? SOURCE_DOWN }
    : latestAttempt
      ? {
          state: latestAttempt.state,
          detail: latestAttempt.vercelState ?? undefined,
          url: latestAttempt.inspectorUrl ?? latestAttempt.url ?? undefined,
          updatedAt: latestAttempt.completedAt ?? latestAttempt.createdAt ?? undefined,
        }
      : { state: 'unavailable', detail: 'No production deployments were returned by Vercel.' };
  const workflows = Object.fromEntries(WORKFLOWS.map((def) => {
    const r = raw.find((x) => x.key === def.key) as RawWorkflow;
    const reference = def.compare === 'production' ? deployed : def.compare === 'master' ? master : null;
    const reportUrl = r.reportUrl ?? (def.key === 'ci' && actions.ok ? actions.v.report?.artifactUrl ?? null : null);
    return [def.key, r.ok ? { ...workflowEvidence(def, r.run, r.ctx, reference), reportUrl } : null];
  })) as Record<WorkflowKey, WorkflowEvidence | null>;
  const history = raw.flatMap((item) => item.history).sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));
  const evidence: ActionsEvidence = { head: master, workflows, history, unavailable: raw.filter((r) => !r.ok).map((r) => r.key), thresholds: THRESHOLDS, reportContext: REPORT_CONTEXT };

  // Each tool's own evidence. A source failing leaves that tool unavailable and never touches the others.
  const [statuses, codeScanning] = await Promise.all([toolStatuses(repo, workflows).catch(() => ({})), codeScanningEvidence(repo)]);
  const tools = buildTools({ head: master, workflows, statuses, report: actions.ok ? actions.v.report : null, codeScanning });

  const outcome = jenkinsOutcome.ok ? jenkinsOutcome.v : null;
  const [jenkinsReport, jenkinsLastSuccessful] = await Promise.all([withOnMaster(repo, outcome?.latest ?? null), withOnMaster(repo, outcome?.lastSuccessful ?? null)]);
  const provenance: Provenance = {
    reportBranch: outcome?.latest?.branch || process.env.JENKINS_REPORT_BRANCH || DEFAULT_BRANCH,
    masterHead: master,
    branchHead: outcome?.branchHead ?? null,
    deployed,
  };
  const jenkinsCoverageHistory = (outcome?.coverageHistory ?? [])
    .sort((a, b) => Date.parse(b.timestamp ?? '') - Date.parse(a.timestamp ?? ''))
    .slice(0, 5);
  const currentJenkinsCoverage = jenkinsCoverage(jenkinsReport) ?? jenkinsCoverageHistory[0] ?? null;
  const coverage: CoverageDashboard = {
    githubActions: actions.ok ? actions.v.coverage : null,
    jenkins: currentJenkinsCoverage,
    history: {
      githubActions: actions.ok ? actions.v.coverageHistory : [],
      jenkins: jenkinsCoverageHistory,
    },
  };

  return {
    fetchedAt: new Date().toISOString(),
    stale: false,
    commit: headCommit ? { ...headCommit.ref, message: headCommit.message, committedAt: headCommit.committedAt } : null,
    ci: actions.ok ? actions.v.ci : unavailable(SOURCE_DOWN),
    lastSuccessfulBuild: actions.ok ? actions.v.lastSuccessfulBuild : null,
    deployment: deploymentCheck,
    deploymentEvidence,
    jenkins: outcome ? outcome.check : unavailable('Jenkins results could not be retrieved'),
    jenkinsReport,
    jenkinsLastSuccessful,
    provenance,
    report: actions.ok ? actions.v.report : null,
    coverage,
    actions: evidence,
    tools,
    sources: { githubActions: Object.values(workflows).some(Boolean), jenkins: Boolean(outcome?.latest), vercel: deploy.ok },
  };
}

/** Fresh status, or the last good one flagged `stale` when GitHub is rate-limited or down. Throws only if there has never been a good answer. */
export async function getEngineeringStatus(options: { forceDeploymentRefresh?: boolean } = {}): Promise<EngineeringStatus> {
  if (!options.forceDeploymentRefresh && Date.now() < blockedUntil && lastGood) return { ...lastGood, stale: true };
  try {
    lastGood = await fetchFresh(options.forceDeploymentRefresh);
    return lastGood;
  } catch (error) {
    if (lastGood) return { ...lastGood, stale: true };
    throw error;
  }
}

/** The "nothing is known" answer: every check unavailable, no numbers. Used when GitHub has never answered. */
export function unavailableStatus(): EngineeringStatus {
  const unavailable: Check = { state: 'unavailable' };
  return { fetchedAt: new Date().toISOString(), stale: false, commit: null, ci: unavailable, lastSuccessfulBuild: null, deployment: unavailable, jenkins: { state: 'unavailable', detail: JENKINS_NOT_PUBLISHED }, jenkinsReport: null, jenkinsLastSuccessful: null, report: null, coverage: null, actions: null, tools: [], sources: { githubActions: false, jenkins: false, vercel: false } };
}
