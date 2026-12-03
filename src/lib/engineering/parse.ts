// Pure mapping from upstream payloads to our states. No I/O, so it is unit-tested with real payload shapes.
import type { Check, CheckState, CoverageMetrics, TestReport } from './types';

interface WorkflowRun {
  status?: string | null;
  conclusion?: string | null;
  html_url?: string;
  updated_at?: string;
  run_started_at?: string | null;
}

/** GitHub Actions run → state. `status` is queued/in_progress/completed; `conclusion` only exists once completed. */
export function stateFromRun(run: Pick<WorkflowRun, 'status' | 'conclusion'>): CheckState {
  switch (run.status) {
    case 'completed':
      switch (run.conclusion) {
        case 'success': return 'passed';
        case 'cancelled': return 'cancelled';
        case 'skipped':
        case 'neutral': return 'skipped';
        case 'failure':
        case 'timed_out':
        case 'startup_failure':
        case 'action_required': return 'failed';
        default: return 'unavailable';
      }
    case 'in_progress': return 'running';
    case 'queued':
    case 'waiting':
    case 'requested':
    case 'pending': return 'pending';
    default: return 'unavailable';
  }
}

export interface WorkflowJob {
  id?: number;
  runner_name?: string | null;
  steps?: unknown[] | null;
}

/**
 * True when none of a run's jobs ever started: no runner picked them up and no step ran. GitHub reports such a run
 * (for example when the account is billing-locked) with conclusion "failure", but no test executed, so it is "no data",
 * not a failed test run.
 */
export const jobsNeverStarted = (jobs: WorkflowJob[]): boolean =>
  jobs.length > 0 && jobs.every((job) => !job.runner_name && (job.steps?.length ?? 0) === 0);

/** The reason GitHub gives in a job annotation when an account or runner restriction stopped the run, else null. */
export function blockReasonFromAnnotations(annotations: { message?: string | null }[]): string | null {
  const hit = annotations.find((a) => /account is locked|billing issue|spending limit|recent account payments have failed/i.test(a.message ?? ''));
  return hit?.message?.trim().slice(0, 200) ?? null;
}

export function checkFromRun(run: WorkflowRun | null | undefined, options: { neverStarted?: boolean; blockReason?: string | null } = {}): Check {
  if (!run) return { state: 'unavailable', detail: 'No workflow runs found' };
  if (options.neverStarted && options.blockReason) {
    return { state: 'blocked', detail: `${options.blockReason} Nothing was tested.`, url: run.html_url, updatedAt: run.updated_at };
  }
  if (options.neverStarted) {
    return { state: 'unavailable', detail: 'Jobs did not start (GitHub account or runner problem), so nothing was tested', url: run.html_url, updatedAt: run.updated_at };
  }
  return {
    state: stateFromRun(run),
    detail: run.status === 'completed' ? run.conclusion ?? undefined : run.status ?? undefined,
    url: run.html_url,
    updatedAt: run.updated_at,
  };
}

/** The GitHub deployment environment the canonical Vercel project (`dw-professional`) publishes production deploys under. */
export const PRODUCTION_ENVIRONMENT = 'Production';
const SHA = /^[0-9a-f]{40}$/;
const VERCEL_SCOPE = '-domwokorachs-projects.vercel.app';

const COVERAGE_FIELDS = {
  stm: 'statements',
  lin: 'lines',
  brn: 'branches',
  fun: 'functions',
} as const;

/** Parses the compact c8 summary published from the real JSON and LCOV reports. */
export function parseCoverageDescription(description: string | null | undefined): CoverageMetrics | null {
  if (!description) return null;
  const fields = new Map<string, string>();
  for (const token of description.trim().split(/\s+/)) {
    const match = /^([a-z]+)=(.+)$/.exec(token);
    if (!match || fields.has(match[1])) return null;
    fields.set(match[1], match[2]);
  }
  const metrics = {} as CoverageMetrics;
  for (const [short, key] of Object.entries(COVERAGE_FIELDS) as [keyof typeof COVERAGE_FIELDS, (typeof COVERAGE_FIELDS)[keyof typeof COVERAGE_FIELDS]][]) {
    const value = /^(\d+(?:\.\d+)?):(\d+)\/(\d+)$/.exec(fields.get(short) ?? '');
    const threshold = fields.get(`${short}t`);
    if (!value || threshold === undefined) return null;
    const [pct, covered, total, min] = [Number(value[1]), Number(value[2]), Number(value[3]), Number(threshold)];
    if (!Number.isFinite(min) || min < 0 || min > 100 || total < 1 || covered > total || Math.abs(pct - (covered / total) * 100) > 0.01) return null;
    metrics[key] = { pct, covered, total, threshold: min };
  }
  if (fields.size !== 8 && fields.size !== 9) return null;
  if (fields.has('build') && !/^\d+$/.test(fields.get('build') ?? '')) return null;
  return metrics;
}

/** Only the canonical project's hosts count: its deployment URLs, its stable alias and the production domain. */
export function isCanonicalDeploymentUrl(url: string | undefined | null): boolean {
  if (!url) return false;
  let host: string;
  try { host = new URL(url).hostname.toLowerCase(); } catch { return false; }
  return host === 'www.dominicwokorach.me' || host === 'dw-professional.vercel.app' || (host.startsWith('dw-professional-') && host.endsWith(VERCEL_SCOPE));
}

export interface DeploymentRecord { id: number; sha?: string; environment?: string; creator?: { login?: string } | null }
export interface DeploymentStatusRecord { state: string; environment?: string; target_url?: string | null; environment_url?: string | null; created_at: string }

/**
 * Newest deployment that genuinely belongs to the canonical production project, with its latest status.
 * Deployments are never picked by age alone: wrong environment name (e.g. an obsolete "Production – <project>"),
 * a non-Vercel creator, a malformed SHA or a foreign project URL disqualify a record. `inactive` means a newer deploy
 * superseded it, so the walk continues; a newer failed deploy is NOT skipped, because that would hide the failure.
 */
export async function selectProductionDeployment<T extends DeploymentRecord>(
  deployments: T[],
  statusOf: (d: T) => Promise<DeploymentStatusRecord | undefined>,
): Promise<{ deployment: T; status: DeploymentStatusRecord | undefined } | null> {
  for (const d of deployments) {
    if (d.environment !== PRODUCTION_ENVIRONMENT) continue;
    if (d.creator?.login !== 'vercel[bot]') continue;
    if (!d.sha || !SHA.test(d.sha)) continue;
    const status = await statusOf(d);
    if (!status) return { deployment: d, status: undefined };
    if (status.environment && status.environment !== PRODUCTION_ENVIRONMENT) continue;
    if (!isCanonicalDeploymentUrl(status.environment_url ?? status.target_url)) continue;
    if (status.state === 'inactive') continue;
    return { deployment: d, status };
  }
  return null;
}

/** GitHub deployment status `state` → our state (Vercel reports through the Deployments API). */
export function stateFromDeployment(state: string | undefined): CheckState {
  switch (state) {
    case 'success': return 'passed';
    case 'failure':
    case 'error': return 'failed';
    case 'in_progress': return 'running';
    case 'queued':
    case 'pending': return 'pending';
    case 'inactive': return 'cancelled';
    default: return 'unavailable';
  }
}

/** Vercel deployment state → the dashboard state and its deployment-specific wording. */
export function stateFromVercel(state: string | undefined): { state: CheckState; label: string } {
  switch (state) {
    case 'READY': return { state: 'passed', label: 'Passed' };
    case 'ERROR': return { state: 'failed', label: 'Failed' };
    case 'BUILDING': return { state: 'running', label: 'Building' };
    case 'QUEUED': return { state: 'pending', label: 'Queued' };
    case 'INITIALIZING': return { state: 'running', label: 'Initialising' };
    case 'CANCELED': return { state: 'cancelled', label: 'Cancelled' };
    default: return { state: 'unavailable', label: 'Unavailable' };
  }
}

/** Jenkins `lastBuild` → state. `result` is null while building. */
export function stateFromJenkins(build: { building?: boolean; result?: string | null }): CheckState {
  if (build.building) return 'running';
  switch (build.result) {
    case 'SUCCESS': return 'passed';
    case 'UNSTABLE': return 'unstable';
    case 'FAILURE': return 'failed';
    case 'ABORTED':
    case 'NOT_BUILT': return 'cancelled';
    default: return 'unavailable';
  }
}

/**
 * CI publishes the numbers from its real JUnit and coverage reports as a commit status description:
 *   "tests=97 passed=97 failed=0 skipped=0 lines=14.62 branches=64.05 functions=33.64"
 * Anything that does not parse into every field is rejected, so a partial or edited description never
 * shows as a result.
 */
export function parseReportDescription(description: string | null | undefined, sha: string, verifiedAt: string, meta: { state?: string; targetUrl?: string | null } = {}): TestReport | null {
  if (!description) return null;
  const fields = new Map<string, number>();
  for (const part of description.trim().split(/\s+/)) {
    const m = /^([a-z]+)=(\d+(?:\.\d+)?)$/.exec(part);
    if (!m) return null;
    fields.set(m[1], Number(m[2]));
  }
  const need = ['tests', 'passed', 'failed', 'skipped', 'lines', 'branches', 'functions'];
  if (need.some((k) => !fields.has(k))) return null;
  const get = (k: string) => fields.get(k) as number;
  const pct = (k: string) => get(k) >= 0 && get(k) <= 100;
  if (!pct('lines') || !pct('branches') || !pct('functions')) return null;
  // Statements are optional (older reports omit them); when present they must be a valid percentage.
  if (fields.has('statements') && !pct('statements')) return null;
  if (get('passed') + get('failed') + get('skipped') > get('tests')) return null;
  const run = /^https:\/\/github\.com\/domwokorach\/DW-Professional\/actions\/runs\/\d+$/.test(meta.targetUrl ?? '') ? (meta.targetUrl as string) : null;
  return {
    tests: { total: get('tests'), passed: get('passed'), failed: get('failed'), skipped: get('skipped') },
    coverage: { lines: get('lines'), branches: get('branches'), functions: get('functions'), ...(fields.has('statements') ? { statements: get('statements') } : {}) },
    sha,
    verifiedAt,
    runUrl: run,
    published: meta.state === 'success' ? 'success' : meta.state === 'failure' ? 'failure' : 'other',
  };
}
