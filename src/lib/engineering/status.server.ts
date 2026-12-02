import c8 from '../../../.c8rc.json';
import { blockReasonFromAnnotations, checkFromRun, jobsNeverStarted, parseReportDescription, PRODUCTION_ENVIRONMENT, selectProductionDeployment, stateFromDeployment, type DeploymentRecord, type DeploymentStatusRecord, type WorkflowJob } from './parse';
import { branchFromRevision, localLinks, parseCoverageSummaryText, reportFromStatuses, stagesFromTree, stateForBuild, testsFromTestResult } from './jenkins';
import { WORKFLOWS, workflowEvidence, type JobLike, type RunContext, type RunLike } from './actions';
import { buildTools, type CodeScanningEvidence, type SonarEvidence, type StatusRecord } from './tools';
import { DEFAULT_BRANCH, REPO_NAME, REPO_OWNER, REPO_URL } from './types';
import type { ActionsEvidence, Check, CommitRef, CoverageThresholds, EngineeringStatus, JenkinsReport, Provenance, TestReport, WorkflowEvidence, WorkflowKey } from './types';

// Server-only. GITHUB_TOKEN (optional, raises the rate limit) and the Jenkins credentials are read here and nowhere
// else, so they never reach a browser bundle, the Expo app, the HTML or a log line. Everything is read-only.
const API = 'https://api.github.com';
const TIMEOUT_MS = 5000;
/** Status changes on pushes and runs; five minutes keeps us far below GitHub's unauthenticated limit. */
export const REVALIDATE_SECONDS = 300;
/** CI publishes real report numbers under this commit-status context (see .github/workflows/ci.yml). */
export const REPORT_CONTEXT = 'engineering/test-report';
/** Recent deployments considered; enough to step past superseded (inactive) records without a call per record. */
const DEPLOY_CANDIDATES = 10;
/** How many recent commits are searched for Jenkins statuses (each costs one GitHub call). */
const RECENT_COMMITS = 4;

/** Jenkins having no build for the commit is a fact about Jenkins, not a global "not configured" verdict. */
export const JENKINS_NOT_PUBLISHED = 'Jenkins results have not been published for this commit.';

let lastGood: EngineeringStatus | null = null;
let blockedUntil = 0;

class Upstream extends Error {}

async function github<T>(path: string): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'dw-professional-engineering-status' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`${API}${path}`, { headers, signal: AbortSignal.timeout(TIMEOUT_MS), next: { revalidate: REVALIDATE_SECONDS } });
  if (res.status === 403 || res.status === 429) {
    const reset = Number(res.headers.get('x-ratelimit-reset'));
    const retryAfter = Number(res.headers.get('retry-after'));
    blockedUntil = Date.now() + (retryAfter ? retryAfter * 1000 : reset ? Math.max(0, reset * 1000 - Date.now()) : 5 * 60_000);
    throw new Upstream('rate limited');
  }
  if (!res.ok) throw new Upstream(`GitHub ${res.status}`);
  return (await res.json()) as T;
}

interface Run {
  id: number; head_sha: string; status: string | null; conclusion: string | null; html_url: string; updated_at: string;
  head_commit?: { message?: string; timestamp?: string } | null;
}

interface JenkinsBuild { number?: number; result?: string | null; building?: boolean; duration?: number; timestamp?: number; actions?: { lastBuiltRevision?: { SHA1?: string; branch?: { name?: string }[] } }[] }
interface JenkinsOutcome { check: Check; latest: JenkinsReport | null; lastSuccessful: JenkinsReport | null; branchHead?: CommitRef | null; /** GitHub itself failed to answer (as opposed to Jenkins having nothing to report). */ upstreamFailed?: boolean }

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
    const [tests, graph, coverage] = await Promise.all([
      get<Parameters<typeof testsFromTestResult>[0]>(`${root}/${n}/testReport/api/json?tree=passCount,failCount,skipCount,empty`),
      get<Parameters<typeof stagesFromTree>[0]>(`${root}/${n}/pipeline-graph/tree`),
      get<string>(`${root}/${n}/artifact/reports/ci/coverage-summary.txt`, true),
    ]);
    const parsedTests = testsFromTestResult(tests);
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
      branch: branchFromRevision(revision?.branch?.[0]?.name),
      coverage: coverage ? parseCoverageSummaryText(coverage) : null,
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
    for (const { sha } of commits) {
      const statuses = await github<{ context: string; state?: string; description: string | null }[]>(`${repo}/commits/${sha}/statuses?per_page=100`);
      const parsed = reportFromStatuses(statuses, sha, `${REPO_URL}/commit/${sha}`);
      if (!parsed) continue;
      // The commit came from this branch's history, so the attribution is verified rather than assumed.
      const report = { ...parsed, branch };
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

interface ActionsPart { ci: Check; lastSuccessfulBuild: EngineeringStatus['lastSuccessfulBuild']; report: TestReport | null }

/** GitHub Actions and the test report CI published. Fails on its own: a Jenkins or Vercel problem never touches it. */
async function actionsPart(repo: string): Promise<ActionsPart> {
  const runs = `${repo}/actions/workflows/ci.yml/runs?branch=${DEFAULT_BRANCH}&exclude_pull_requests=true&per_page=1`;
  const [latest, success] = await Promise.all([github<{ workflow_runs: Run[] }>(runs), github<{ workflow_runs: Run[] }>(`${runs}&status=success`)]);
  const run = latest.workflow_runs[0] ?? null;
  const good = success.workflow_runs[0] ?? null;

  // The report belongs to the commit CI ran for. Look on the latest run first so a newer failing run is never hidden by
  // an older success; fall back to the latest successful run only when the latest one published nothing.
  let report: TestReport | null = null;
  for (const candidate of [run, good]) {
    if (!candidate || report) continue;
    const statuses = await github<{ context: string; state?: string; description: string | null; created_at: string; target_url?: string | null }[]>(`${repo}/commits/${candidate.head_sha}/statuses?per_page=30`).catch(() => []);
    const published = statuses.find((s) => s.context === REPORT_CONTEXT);
    if (published) report = parseReportDescription(published.description, candidate.head_sha, published.created_at, { state: published.state, targetUrl: published.target_url });
    if (candidate === good) break;
  }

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
  };
}

/** The production deployment and the commit it runs. Independent of Actions and Jenkins. */
async function deploymentPart(repo: string): Promise<{ check: Check; deployed: CommitRef | null }> {
  const deployments = await github<DeploymentRecord[]>(`${repo}/deployments?environment=${encodeURIComponent(PRODUCTION_ENVIRONMENT)}&per_page=${DEPLOY_CANDIDATES}`).catch((e) => { if (e instanceof Upstream) throw e; return [] as DeploymentRecord[]; });
  const none: Check = { state: 'not_configured', detail: 'No production deployment reported to GitHub' };
  const picked = await selectProductionDeployment(deployments, async (d) => (await github<DeploymentStatusRecord[]>(`${repo}/deployments/${d.id}/statuses?per_page=1`))[0]);
  if (!picked) return { check: none, deployed: null };
  const { deployment, status } = picked;
  if (!status) return { check: none, deployed: null };
  return {
    check: { state: stateFromDeployment(status.state), detail: status.state, url: status.target_url || undefined, updatedAt: status.created_at },
    deployed: commitRef(deployment.sha as string),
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

interface RawWorkflow { key: WorkflowKey; run: RunLike | null; ctx: RunContext; ok: boolean }

/** Latest master run of each workflow plus its jobs. Each workflow fails on its own; one answering badly never hides another. */
async function workflowRuns(repo: string): Promise<RawWorkflow[]> {
  return Promise.all(WORKFLOWS.map(async (def): Promise<RawWorkflow> => {
    try {
      // Deployment verification is triggered by every deployment_status event, and the non-success ones (pending, in progress)
      // finish as "skipped". Those say nothing about the deployment, so the newest run that actually ran is the evidence.
      const deployment = def.key === 'deployment';
      const branch = deployment ? '' : `branch=${DEFAULT_BRANCH}&`;
      const { workflow_runs } = await github<{ workflow_runs: RunLike[] }>(`${repo}/actions/workflows/${def.file}/runs?${branch}exclude_pull_requests=true&per_page=${deployment ? 10 : 1}`);
      const run = (deployment ? workflow_runs.find((r) => r.conclusion !== 'skipped') : workflow_runs[0]) ?? null;
      if (!run) return { key: def.key, run: null, ctx: { jobs: null }, ok: true };
      const jobs = await github<{ jobs: JobLike[] }>(`${repo}/actions/runs/${run.id}/jobs?per_page=30`).then((j) => j.jobs, () => null);
      // Only GitHub's own annotation can confirm an account/billing block, and only when no job ever started.
      const first = jobs && run.status === 'completed' && run.conclusion === 'failure' && jobsNeverStarted(jobs) ? jobs[0]?.id : undefined;
      const annotations = first ? await github<{ message?: string | null }[]>(`${repo}/check-runs/${first}/annotations`).catch(() => []) : [];
      return { key: def.key, run, ctx: { jobs, annotations }, ok: true };
    } catch {
      return { key: def.key, run: null, ctx: { jobs: null }, ok: false };
    }
  }));
}

/** Commit statuses of the commits each tool's workflow ran for (one call per distinct commit), so tool numbers belong to their own commit. */
async function toolStatuses(repo: string, workflows: Record<WorkflowKey, WorkflowEvidence | null>): Promise<Record<string, StatusRecord[]>> {
  const shas = [...new Set((['ci', 'accessibility', 'lighthouse'] as const).map((k) => workflows[k]?.sha).filter((x): x is string => Boolean(x)))];
  const entries = await Promise.all(shas.map(async (sha) => [sha, await github<StatusRecord[]>(`${repo}/commits/${sha}/statuses?per_page=100`).catch(() => [] as StatusRecord[])] as const));
  return Object.fromEntries(entries);
}

const SONAR_HOST = (process.env.SONAR_HOST_URL || 'https://sonarcloud.io').replace(/\/+$/, '');
/** Matches sonar.projectKey in sonar-project.properties. */
const SONAR_PROJECT = process.env.SONAR_PROJECT_KEY || 'domwokorach_DW-Professional';
const SONAR_METRICS = 'reliability_rating,security_rating,sqale_rating,coverage,duplicated_lines_density,code_smells,security_hotspots';

/**
 * SonarQube Cloud's own quality gate, analysis and measures. The GitHub workflow is not consulted: with no SONAR_TOKEN it passes
 * without analysing anything. A missing project is "not configured", a project with no analysis is "not run", an unreachable
 * service is "unavailable"; no score is ever filled in. SONAR_TOKEN (optional, for private projects) stays server-side.
 */
async function sonarEvidence(): Promise<SonarEvidence> {
  const url = `${SONAR_HOST}/dashboard?id=${encodeURIComponent(SONAR_PROJECT)}`;
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (process.env.SONAR_TOKEN) headers.Authorization = `Bearer ${process.env.SONAR_TOKEN}`;
  const get = async (path: string) => fetch(`${SONAR_HOST}/api/${path}`, { headers, signal: AbortSignal.timeout(TIMEOUT_MS), next: { revalidate: REVALIDATE_SECONDS } });
  try {
    const gate = await get(`qualitygates/project_status?projectKey=${encodeURIComponent(SONAR_PROJECT)}`);
    if (gate.status === 404) return { outcome: 'not_configured', url, reason: 'No SonarQube Cloud project exists for this repository yet.' };
    if (gate.status === 401 || gate.status === 403) return { outcome: 'unavailable', url, reason: 'SonarQube Cloud refused the request; the project may be private and no server-side token is configured.' };
    if (!gate.ok) return { outcome: 'unavailable', url, reason: `SonarQube Cloud answered ${gate.status}.` };
    const status = ((await gate.json()) as { projectStatus?: { status?: string } }).projectStatus?.status;
    if (!status || status === 'NONE') return { outcome: 'not_run', url, reason: 'The project exists but no analysis has been published.' };
    const [analyses, measures] = await Promise.all([
      get(`project_analyses/search?project=${encodeURIComponent(SONAR_PROJECT)}&ps=1`).then((r) => (r.ok ? r.json() : null)).catch(() => null) as Promise<{ analyses?: { date?: string; revision?: string }[] } | null>,
      get(`measures/component?component=${encodeURIComponent(SONAR_PROJECT)}&metricKeys=${SONAR_METRICS}`).then((r) => (r.ok ? r.json() : null)).catch(() => null) as Promise<{ component?: { measures?: { metric: string; value?: string }[] } } | null>,
    ]);
    const latest = analyses?.analyses?.[0];
    return {
      outcome: 'ok', url, gate: status, analysedAt: latest?.date ?? null, revision: latest?.revision ?? null,
      measures: Object.fromEntries((measures?.component?.measures ?? []).filter((m) => m.value !== undefined).map((m) => [m.metric, m.value as string])),
    };
  } catch {
    return { outcome: 'unavailable', url, reason: 'SonarQube Cloud did not respond in time.' };
  }
}

/** Open code-scanning alerts on master. Needs a server-side token with code scanning access; without one the counts are unavailable, never zero. */
async function codeScanningEvidence(repo: string): Promise<CodeScanningEvidence> {
  const url = `${REPO_URL}/security/code-scanning`;
  if (!process.env.GITHUB_TOKEN) return { outcome: 'unavailable', url, reason: 'no server-side token with code scanning access is configured' };
  try {
    const res = await fetch(`${API}${repo}/code-scanning/alerts?state=open&ref=refs/heads/${DEFAULT_BRANCH}&per_page=100`, {
      headers: { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'dw-professional-engineering-status', Authorization: `Bearer ${process.env.GITHUB_TOKEN}` },
      signal: AbortSignal.timeout(TIMEOUT_MS), next: { revalidate: REVALIDATE_SECONDS },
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

async function fetchFresh(): Promise<EngineeringStatus> {
  const repo = `/repos/${REPO_OWNER}/${REPO_NAME}`;
  // Each source is settled on its own: one failing is reported as that source being unavailable, never as a pass.
  const [actions, deploy, jenkinsOutcome, headCommit, raw] = await Promise.all([
    actionsPart(repo).then((v) => ({ ok: true as const, v }), () => ({ ok: false as const })),
    deploymentPart(repo).then((v) => ({ ok: true as const, v }), () => ({ ok: false as const })),
    jenkins(repo).then((v) => ({ ok: true as const, v }), () => ({ ok: false as const })),
    masterHead(repo),
    workflowRuns(repo),
  ]);
  // Nothing answered at all (outage or rate limit): let the caller serve the last good answer, flagged stale.
  if (!actions.ok && !deploy.ok && !raw.some((r) => r.ok) && (!jenkinsOutcome.ok || jenkinsOutcome.v.upstreamFailed)) throw new Upstream('no source answered');
  const master = headCommit?.ref ?? null;
  const deployed = deploy.ok ? deploy.v.deployed : null;
  const workflows = Object.fromEntries(WORKFLOWS.map((def) => {
    const r = raw.find((x) => x.key === def.key) as RawWorkflow;
    const reference = def.compare === 'production' ? deployed : def.compare === 'master' ? master : null;
    return [def.key, r.ok ? workflowEvidence(def, r.run, r.ctx, reference) : null];
  })) as Record<WorkflowKey, WorkflowEvidence | null>;
  const evidence: ActionsEvidence = { head: master, workflows, unavailable: raw.filter((r) => !r.ok).map((r) => r.key), thresholds: THRESHOLDS, reportContext: REPORT_CONTEXT };

  // Each tool's own evidence. A source failing leaves that tool unavailable and never touches the others.
  const [statuses, sonar, codeScanning] = await Promise.all([toolStatuses(repo, workflows).catch(() => ({})), sonarEvidence(), codeScanningEvidence(repo)]);
  const tools = buildTools({ head: master, workflows, statuses, report: actions.ok ? actions.v.report : null, sonar, codeScanning });

  const outcome = jenkinsOutcome.ok ? jenkinsOutcome.v : null;
  const [jenkinsReport, jenkinsLastSuccessful] = await Promise.all([withOnMaster(repo, outcome?.latest ?? null), withOnMaster(repo, outcome?.lastSuccessful ?? null)]);
  const provenance: Provenance = {
    reportBranch: outcome?.latest?.branch || process.env.JENKINS_REPORT_BRANCH || DEFAULT_BRANCH,
    masterHead: master,
    branchHead: outcome?.branchHead ?? null,
    deployed,
  };

  return {
    fetchedAt: new Date().toISOString(),
    stale: false,
    commit: headCommit ? { ...headCommit.ref, message: headCommit.message, committedAt: headCommit.committedAt } : null,
    ci: actions.ok ? actions.v.ci : unavailable(SOURCE_DOWN),
    lastSuccessfulBuild: actions.ok ? actions.v.lastSuccessfulBuild : null,
    deployment: deploy.ok ? deploy.v.check : unavailable(SOURCE_DOWN),
    jenkins: outcome ? outcome.check : unavailable('Jenkins results could not be retrieved'),
    jenkinsReport,
    jenkinsLastSuccessful,
    provenance,
    report: actions.ok ? actions.v.report : null,
    actions: evidence,
    tools,
    sources: { githubActions: Object.values(workflows).some(Boolean), jenkins: Boolean(outcome?.latest), vercel: deploy.ok && deploy.v.check.state !== 'not_configured' },
  };
}

/** Fresh status, or the last good one flagged `stale` when GitHub is rate-limited or down. Throws only if there has never been a good answer. */
export async function getEngineeringStatus(): Promise<EngineeringStatus> {
  if (Date.now() < blockedUntil && lastGood) return { ...lastGood, stale: true };
  try {
    lastGood = await fetchFresh();
    return lastGood;
  } catch (error) {
    if (lastGood) return { ...lastGood, stale: true };
    throw error;
  }
}

/** The "nothing is known" answer: every check unavailable, no numbers. Used when GitHub has never answered. */
export function unavailableStatus(): EngineeringStatus {
  const unavailable: Check = { state: 'unavailable' };
  return { fetchedAt: new Date().toISOString(), stale: false, commit: null, ci: unavailable, lastSuccessfulBuild: null, deployment: unavailable, jenkins: { state: 'unavailable', detail: JENKINS_NOT_PUBLISHED }, jenkinsReport: null, jenkinsLastSuccessful: null, report: null, actions: null, tools: [], sources: { githubActions: false, jenkins: false, vercel: false } };
}
