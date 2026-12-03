// Pure mapping from GitHub Actions payloads to the dashboard's evidence model. No I/O, so it is unit-tested with real
// payload shapes. Every state comes from a real run, job or step; nothing is filled in when GitHub did not report it.
import { blockReasonFromAnnotations, checkFromRun, jobsNeverStarted, stateFromRun } from './parse';
import { REPO_URL, type Check, type CheckState, type CommitRef, type WorkflowCheck, type WorkflowEvidence, type WorkflowKey } from './types';

export interface WorkflowDef {
  key: WorkflowKey;
  file: string;
  name: string;
  /** What a passing run is compared with: master's HEAD, the production deployment, or nothing (it tests a live URL). */
  compare: 'master' | 'production' | 'none';
  /** A passing run older than this is shown as stale (scheduled workflows). */
  maxAgeMs?: number;
}

const DAY = 24 * 60 * 60 * 1000;
export const WORKFLOWS: WorkflowDef[] = [
  { key: 'ci', file: 'ci.yml', name: 'CI', compare: 'master' },
  { key: 'security', file: 'security.yml', name: 'Security', compare: 'master' },
  { key: 'codeql', file: 'codeql.yml', name: 'CodeQL', compare: 'master' },
  { key: 'lighthouse', file: 'lighthouse.yml', name: 'Lighthouse CI', compare: 'master' },
  { key: 'sonar', file: 'sonar.yml', name: 'SonarQube', compare: 'master' },
];
export const workflowUrl = (file: string) => `${REPO_URL}/actions/workflows/${file}`;

interface StepLike { name?: string; status?: string | null; conclusion?: string | null; started_at?: string | null; completed_at?: string | null }
export interface JobLike { id?: number; name?: string; status?: string | null; conclusion?: string | null; runner_name?: string | null; html_url?: string | null; started_at?: string | null; completed_at?: string | null; steps?: StepLike[] | null }

/** Worst state wins, so one failing step is never hidden by passing neighbours; any skipped part means not everything ran. */
export function combineStates(states: CheckState[]): CheckState {
  if (!states.length) return 'unavailable';
  for (const s of ['failed', 'blocked', 'running', 'pending', 'cancelled', 'unavailable', 'stale', 'skipped'] as const) if (states.includes(s)) return s;
  return 'passed';
}

const stateOf = (x: StepLike): CheckState => stateFromRun({ status: x.status, conclusion: x.conclusion });

interface RowDef { id: string; label: string; job?: RegExp; steps?: RegExp[]; note?: string }

/** CI rows. Each is matched to real jobs/steps by name; a row with no match reads "not reported", never "passed". */
const CI_ROWS: RowDef[] = [
  { id: 'lint', label: 'Lint', job: /Lint and type-check/, steps: [/^ESLint$/] },
  { id: 'types', label: 'Type checking (web)', job: /Lint and type-check/, steps: [/^TypeScript \(web\)$/] },
  { id: 'expo-types', label: 'Type checking (Expo)', job: /Lint and type-check/, steps: [/^TypeScript \(Expo\)$/] },
  { id: 'tests', label: 'Unit, component and integration tests', job: /Unit, integration and component tests/, steps: [/^Tests with coverage/], note: 'These suites run as one step, so they are reported together.' },
  { id: 'browser', label: 'Browser and accessibility tests', job: /Build and browser tests/, steps: [/^E2E and accessibility tests$/] },
  { id: 'build', label: 'Next.js build', job: /Build and browser tests/, steps: [/^Production build$/] },
  { id: 'expo-tests', label: 'Expo tests', job: /Build design-token package and Expo bundles/, steps: [/^Expo tests/] },
  { id: 'expo', label: 'Expo bundles', job: /Build design-token package and Expo bundles/, steps: [/^Expo bundles/] },
  { id: 'tokens', label: 'Design-token build', job: /Build design-token package and Expo bundles/, steps: [/package:build/] },
];

const SECURITY_ROWS: RowDef[] = [
  { id: 'audit', label: 'Dependency audit', job: /Dependency audit/ },
  { id: 'hygiene', label: 'Repository hygiene', job: /Repository hygiene/ },
  { id: 'review', label: 'Dependency review', job: /Dependency review/, note: 'Runs on pull requests only.' },
];

/** Start, end and duration of a step or job, only when GitHub reported both ends. */
function timing(x: { started_at?: string | null; completed_at?: string | null } | undefined): Pick<WorkflowCheck, 'startedAt' | 'completedAt' | 'durationMs'> {
  const start = x?.started_at ? Date.parse(x.started_at) : NaN;
  const end = x?.completed_at ? Date.parse(x.completed_at) : NaN;
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return {};
  return { startedAt: x?.started_at as string, completedAt: x?.completed_at as string, durationMs: end - start };
}

const jobRef = (job: JobLike): Pick<WorkflowCheck, 'jobId' | 'jobUrl' | 'jobName'> => ({ ...(job.id ? { jobId: job.id } : {}), ...(job.html_url ? { jobUrl: job.html_url } : {}), ...(job.name ? { jobName: job.name } : {}) });

function rowsFrom(defs: RowDef[], jobs: JobLike[]): WorkflowCheck[] {
  return defs.map((d) => {
    const job = jobs.find((j) => d.job?.test(j.name ?? ''));
    if (!job) return { id: d.id, label: d.label, state: 'unavailable', note: 'GitHub did not report this job for the run.' };
    if (!d.steps) return { id: d.id, label: d.label, state: stateOf(job), note: stateOf(job) === 'skipped' ? d.note : undefined, ...jobRef(job), ...timing(job) };
    const matched = d.steps.map((re) => (job.steps ?? []).find((s) => re.test(s.name ?? '')));
    if (matched.some((m) => !m)) {
      // The job may have been skipped or cancelled before its steps were listed; say so instead of guessing.
      return { id: d.id, label: d.label, state: 'unavailable', note: 'GitHub did not report this step for the run.', ...jobRef(job) };
    }
    const steps = matched as StepLike[];
    // One step is timed as itself; several steps are timed from the first start to the last end.
    const first = steps[0];
    const last = steps[steps.length - 1];
    // For a single-step row, link directly to that step within the job page so the evidence URL is precise.
    // GitHub steps are 1-indexed in the URL and the API includes the implicit "Set up job" step as index 0.
    const stepIdx = d.steps.length === 1 ? (job.steps ?? []).findIndex((s) => d.steps![0].test(s.name ?? '')) : -1;
    const stepUrl = stepIdx >= 0 && job.html_url ? { jobUrl: `${job.html_url}#step:${stepIdx + 1}:1` } : {};
    return { id: d.id, label: d.label, state: combineStates(steps.map(stateOf)), note: d.note, ...jobRef(job), ...stepUrl, ...timing({ started_at: first.started_at, completed_at: last.completed_at }) };
  });
}

/** The single job of a one-job workflow (accessibility, CodeQL, deployment verification), labelled with its real name. */
function singleJob(label: string, job: JobLike | undefined): WorkflowCheck[] {
  return [job ? { id: 'job', label, state: stateOf(job), ...jobRef(job), ...timing(job) } : { id: 'job', label, state: 'unavailable', note: 'GitHub did not report the job for the run.' }];
}

/** Only an http(s) URL is shown as a target; anything else (including credentials in a URL) is dropped. */
export function safeTarget(raw: string | undefined | null): string | null {
  if (!raw) return null;
  try {
    const u = new URL(raw.replace(/[),.;]+$/, ''));
    if ((u.protocol !== 'https:' && u.protocol !== 'http:') || u.username || u.password) return null;
    return `${u.origin}${u.pathname === '/' ? '' : u.pathname}`.slice(0, 200);
  } catch {
    return null;
  }
}

/** The URL a run tested, read from the real job or step name ("axe-core against <url>", "Smoke tests against <url>"). */
export function targetFromJobs(jobs: JobLike[]): string | null {
  for (const j of jobs) {
    for (const text of [j.name, ...(j.steps ?? []).map((s) => s.name)]) {
      const m = /\bagainst (https?:\/\/\S+)/.exec(text ?? '');
      const t = m ? safeTarget(m[1]) : null;
      if (t) return t;
    }
  }
  return null;
}

export interface RunLike {
  id: number; head_sha: string; head_branch?: string | null; event?: string | null; status: string | null; conclusion: string | null;
  html_url: string; run_started_at?: string | null; updated_at: string; path?: string | null; name?: string | null;
}

/** The blocked-account annotation GitHub attaches when jobs never start; read separately because it needs one more call. */
export interface RunContext { jobs: JobLike[] | null; annotations?: { message?: string | null }[] }

/**
 * One workflow's evidence. `reference` is the commit the run is compared with. A passing run for any other commit is
 * "stale": it is real evidence, but not verification of the current code. Failed, running and cancelled runs keep their state.
 */
export function workflowEvidence(def: WorkflowDef, run: RunLike | null, ctx: RunContext, reference: CommitRef | null, now = Date.now()): WorkflowEvidence {
  const base = { key: def.key, name: def.name, workflowUrl: workflowUrl(def.file) };
  if (!run) {
    return { ...base, check: { state: 'unavailable', detail: 'No workflow runs found' }, sha: null, shortSha: null, branch: null, event: null, runUrl: null, startedAt: null, updatedAt: null, durationMs: null, checks: [], target: null, relation: { to: def.compare, reference, matches: null } };
  }
  const jobs = ctx.jobs ?? [];
  const failedToRun = run.status === 'completed' && (run.conclusion === 'failure' || run.conclusion === 'startup_failure');
  const neverStarted = failedToRun && ctx.jobs ? jobsNeverStarted(ctx.jobs) : false;
  let check: Check = checkFromRun({ ...run, run_started_at: run.run_started_at ?? undefined }, { neverStarted, blockReason: neverStarted ? blockReasonFromAnnotations(ctx.annotations ?? []) : null });

  const matches = def.compare === 'none' || !reference ? null : reference.sha === run.head_sha;
  const age = now - Date.parse(run.updated_at);
  const startedAt = run.run_started_at ?? null;
  const startedMs = startedAt ? Date.parse(startedAt) : NaN;
  const updatedMs = Date.parse(run.updated_at);
  const durationMs = run.status === 'completed' && Number.isFinite(startedMs) && Number.isFinite(updatedMs) && updatedMs >= startedMs
    ? updatedMs - startedMs
    : null;
  if (check.state === 'passed' && matches === false) {
    const against = def.compare === 'production' ? `production runs ${reference?.shortSha}` : `master is now at ${reference?.shortSha}`;
    check = { ...check, state: 'stale', detail: `Passed for ${run.head_sha.slice(0, 7)}; ${against}` };
  } else if (check.state === 'passed' && def.maxAgeMs && Number.isFinite(age) && age > def.maxAgeMs) {
    check = { ...check, state: 'stale', detail: 'Passed, but the last run is older than the weekly schedule allows' };
  }

  const checks = def.key === 'ci' ? rowsFrom(CI_ROWS, jobs)
    : def.key === 'security' ? rowsFrom(SECURITY_ROWS, jobs)
      : def.key === 'codeql' ? singleJob('JavaScript and TypeScript analysis', jobs.find((j) => /Analyze/.test(j.name ?? '')) ?? jobs[0])
        : def.key === 'accessibility' ? singleJob('axe-core audit of the live site', jobs[0])
          : def.key === 'deployment' ? singleJob('Smoke tests', jobs[0])
            : singleJob(jobs[0]?.name ?? def.name, jobs[0]);
  // Rows only describe what a finished or running run reports; with no jobs at all there is nothing to list.
  const reported = jobs.length > 0 ? checks : [];

  return {
    ...base,
    check,
    sha: run.head_sha,
    shortSha: run.head_sha.slice(0, 7),
    branch: run.head_branch ?? null,
    event: run.event ?? null,
    runUrl: run.html_url,
    startedAt,
    updatedAt: run.updated_at,
    durationMs,
    checks: reported,
    target: def.compare === 'master' ? null : targetFromJobs(jobs),
    relation: { to: def.compare, reference, matches },
  };
}

/** Standalone accessibility audit and the axe checks inside CI are different evidence; this returns the CI one. */
export const ciAccessibilityCheck = (ci: WorkflowEvidence | null): WorkflowCheck | null => ci?.checks.find((c) => c.id === 'browser') ?? null;

/** Passed workflows that verify the current commit, out of those the dashboard tracks. Stale and unavailable never count. */
export function verifiedCount(workflows: Partial<Record<WorkflowKey, WorkflowEvidence | null>>): { verified: number; total: number } {
  const all = WORKFLOWS.map((definition) => workflows[definition.key] ?? null);
  return { verified: all.filter((w) => w?.check.state === 'passed').length, total: all.length };
}

/** One sentence on what a workflow result does and does not verify. A pass for an older commit never reads as current. */
export function relationLabel(w: WorkflowEvidence): string {
  const { to, reference, matches } = w.relation;
  if (to === 'none') return 'Audits the live site, so it is not tied to a commit.';
  const what = to === 'production' ? 'the commit production runs' : "master's latest commit";
  if (!w.sha) return 'No run to compare.';
  if (matches === true) return `Tested ${what} (${w.shortSha}).`;
  if (matches === false) return `Tested ${w.shortSha}; ${to === 'production' ? 'production runs' : 'master is now at'} ${reference?.shortSha}. This does not verify ${what}.`;
  return `Tested ${w.shortSha}; ${what} could not be confirmed.`;
}

/** Overall state of the GitHub Actions card: the worst workflow wins, so one failure is never averaged away. */
export const overallState = (workflows: Partial<Record<WorkflowKey, WorkflowEvidence | null>>): CheckState =>
  combineStates(WORKFLOWS.map((definition) => workflows[definition.key]?.check.state ?? 'unavailable'));
