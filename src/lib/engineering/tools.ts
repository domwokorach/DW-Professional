// Pure mapping from real evidence to the six tools of the Live engineering status dashboard. No I/O, so it is unit-tested with
// real payload shapes. A tool is Passed only when its own job, step, commit status or API answer says so for the commit shown:
// the overall workflow conclusion never stands in for an individual tool, and a missing piece reads as unavailable, never as zero.
import { combineStates } from './actions';
import { REPO_URL, type CheckState, type CommitRef, type Freshness, type TestReport, type ToolId, type ToolItem, type ToolMetric, type ToolStatus, type WorkflowCheck, type WorkflowEvidence, type WorkflowKey } from './types';

/** A commit status as the GitHub API returns it (newest first). */
export interface StatusRecord { context: string; state?: string; description: string | null; created_at?: string; target_url?: string | null }

/** Open GitHub code-scanning alerts on master. Needs a token with security_events; without one the answer is unavailable. */
export interface CodeScanningEvidence { outcome: 'ok' | 'unavailable'; open?: number; critical?: number; high?: number; reason?: string; url: string }

export interface ToolInputs {
  head: CommitRef | null;
  workflows: Partial<Record<WorkflowKey, WorkflowEvidence | null>>;
  /** Commit statuses by commit SHA, for the commits the tool results were published on. */
  statuses: Record<string, StatusRecord[]>;
  report: TestReport | null;
  codeScanning: CodeScanningEvidence | null;
}

export const TOOL_ORDER: ToolId[] = ['eslint', 'typescript', 'unit', 'codeql', 'sonar', 'lighthouse'];

/** Commit-status contexts CI publishes (see scripts/ci/tool-evidence.mjs). */
export const CONTEXTS = {
  eslint: 'engineering/eslint',
  typescript: 'engineering/typescript',
} as const;

/** The framework the web application really uses. Changes only when an authorised Jest or Vitest suite replaces it. */
export const UNIT_FRAMEWORK = 'Node.js test runner';

/** `k=v` pairs of a commit-status description. Values are untrusted text, so they are parsed, never evaluated. */
export function parsePairs(description: string | null | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  for (const token of (description ?? '').split(/\s+/)) {
    const i = token.indexOf('=');
    if (i > 0) out[token.slice(0, i)] = token.slice(i + 1);
  }
  return out;
}

const num = (v: string | undefined): number | null => {
  if (v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

/** The newest status of one context on one commit. GitHub lists statuses newest first. */
export const statusFor = (statuses: Record<string, StatusRecord[]>, sha: string | null | undefined, context: string): StatusRecord | null =>
  (sha ? statuses[sha] ?? [] : []).find((s) => s.context === context) ?? null;

const runIdOf = (url: string | null | undefined): number | null => {
  const m = /\/actions\/runs\/(\d+)/.exec(url ?? '');
  return m ? Number(m[1]) : null;
};

export const freshnessOf = (sha: string | null | undefined, head: CommitRef | null): Freshness => (!sha || !head ? 'unknown' : sha === head.sha ? 'current' : 'stale');

/** A pass for any commit other than master's latest is real evidence, but it does not verify the current code. */
const freshen = (state: CheckState, fresh: Freshness): CheckState => (state === 'passed' && fresh === 'stale' ? 'stale' : state);

const metric = (key: string, label: string, value: string | number | null | undefined, unit = ''): ToolMetric => ({
  key, label, value: value === null || value === undefined || value === '' ? 'Not published' : `${typeof value === 'number' ? value.toLocaleString('en-GB') : value}${unit}`,
});

const blank = (id: ToolId, name: string, category: string): ToolStatus => ({
  id, name, category, state: 'unavailable', source: 'none', sha: null, shortSha: null, branch: null, runId: null, jobId: null, executedAt: null, durationMs: null,
  target: null, environment: null, reportUrl: null, jobUrl: null, runUrl: null, metrics: [], items: [], freshness: 'unknown', reason: null, notes: [],
});

/** Fills the attribution every GitHub Actions backed tool shares: commit, run, job, time and duration. */
function fromRun(tool: ToolStatus, wf: WorkflowEvidence, row: WorkflowCheck | undefined, head: CommitRef | null): ToolStatus {
  const freshness = freshnessOf(wf.sha, head);
  const state = row ? freshen(row.state, freshness) : 'unavailable';
  const stale = state === 'stale' && row?.state === 'passed';
  return {
    ...tool,
    state,
    source: 'github-actions',
    sha: wf.sha,
    shortSha: wf.shortSha,
    branch: wf.branch,
    runId: runIdOf(wf.runUrl),
    jobId: row?.jobId ?? null,
    executedAt: row?.completedAt ?? row?.startedAt ?? wf.updatedAt,
    durationMs: row?.durationMs ?? null,
    runUrl: wf.runUrl,
    jobUrl: row?.jobUrl ?? wf.runUrl,
    environment: 'ci',
    freshness,
    reason: !row ? row === undefined && wf.checks.length === 0 ? 'GitHub did not report the jobs of this run.' : 'GitHub did not report this step for the run.' : stale ? `Passed for ${wf.shortSha}; master is now at ${head?.shortSha}. This does not verify the latest commit.` : row.note && row.state === 'unavailable' ? row.note : null,
  };
}

const noWorkflow = (tool: ToolStatus, why = 'GitHub Actions did not return this workflow.'): ToolStatus => ({ ...tool, state: 'unavailable', reason: why });

const rowOf = (wf: WorkflowEvidence | null, id: string) => wf?.checks.find((c) => c.id === id);

function eslint(i: ToolInputs): ToolStatus {
  const base = blank('eslint', 'ESLint', 'Static analysis');
  const ci = i.workflows.ci;
  if (!ci) return noWorkflow(base);
  const tool = fromRun(base, ci, rowOf(ci, 'lint'), i.head);
  const published = statusFor(i.statuses, ci.sha, CONTEXTS.eslint);
  const pairs = parsePairs(published?.description);
  const errors = num(pairs.errors);
  tool.metrics = [metric('errors', 'Errors', errors), metric('warnings', 'Warnings', num(pairs.warnings)), ...(num(pairs.files) !== null ? [metric('files', 'Files linted', num(pairs.files))] : [])];
  if (!published) tool.notes.push('Error and warning counts are published by CI for master pushes; none were published for this commit.');
  // A published error count contradicts a pass: report what the linter said.
  if (tool.state === 'passed' && errors !== null && errors > 0) tool.state = 'failed';
  return tool;
}

function typescript(i: ToolInputs): ToolStatus {
  const base = blank('typescript', 'TypeScript', 'Type checking');
  const ci = i.workflows.ci;
  if (!ci) return noWorkflow(base);
  const tool = fromRun(base, ci, rowOf(ci, 'types'), i.head);
  const published = statusFor(i.statuses, ci.sha, CONTEXTS.typescript);
  const pairs = parsePairs(published?.description);
  const errors = num(pairs.errors);
  const files = num(pairs.files);
  tool.metrics = [
    metric('errors', 'Type errors', errors),
    ...(files !== null ? [metric('files', 'Files with errors', files)] : []),
  ];
  if (!published) tool.notes.push('Error counts are published by CI for master pushes; none were published for this commit.');
  // A published error count contradicts a pass: report what tsc said.
  if (tool.state === 'passed' && errors !== null && errors > 0) tool.state = 'failed';
  const expo = rowOf(ci, 'expo-types');
  if (expo) tool.items = [{ id: 'expo', label: 'Expo app type check (separate result, not part of this card)', state: freshen(expo.state, tool.freshness), ...(expo.jobUrl ? { url: expo.jobUrl } : {}) }];
  tool.notes.push('Type checking runs tsc --noEmit --pretty false. A pass means zero TypeScript compilation errors; error counts are published as a commit status for master pushes.');
  return tool;
}

function unit(i: ToolInputs): ToolStatus {
  const base = blank('unit', UNIT_FRAMEWORK, 'Unit & integration');
  const ci = i.workflows.ci;
  if (!ci) return noWorkflow(base);
  const tool = fromRun(base, ci, rowOf(ci, 'tests'), i.head);
  const r = i.report;
  const sameCommit = Boolean(r && r.sha === ci.sha);
  if (r) {
    if (sameCommit && r.published === 'failure' && tool.state === 'passed') tool.state = 'failed';
    const t = r.tests;
    const pct = (v: number | undefined) => (typeof v === 'number' ? v.toFixed(1) : null);
    tool.metrics = [
      metric('total', 'Total tests', t.total), metric('passed', 'Passed', t.passed), metric('failed', 'Failed', t.failed), metric('skipped', 'Skipped', t.skipped),
      metric('statements', 'Statements', pct(r.coverage.statements), '%'), metric('branches', 'Branches', pct(r.coverage.branches), '%'),
      metric('functions', 'Functions', pct(r.coverage.functions), '%'), metric('lines', 'Lines', pct(r.coverage.lines), '%'),
    ];
    if (!sameCommit) tool.notes.push(`These counts were published for ${r.sha.slice(0, 7)}, not for ${ci.shortSha}.`);
    tool.reportUrl = r.artifactUrl ?? r.runUrl ?? ci.runUrl;
  } else {
    tool.metrics = [['total', 'Total tests'], ['passed', 'Passed'], ['failed', 'Failed'], ['skipped', 'Skipped'], ['statements', 'Statements'], ['branches', 'Branches'], ['functions', 'Functions'], ['lines', 'Lines']].map(([k, l]) => metric(k, l, null));
    tool.notes.push('No test and coverage report has been published for this commit.');
    tool.reportUrl = ci.runUrl;
  }
  tool.notes.push('JUnit and coverage reports are kept in the run\'s test-reports artefact. The web application uses the Node.js test runner with c8 coverage; no Jest or Vitest suite is configured, so none is reported.');
  return tool;
}

function codeql(i: ToolInputs): ToolStatus {
  const base = blank('codeql', 'CodeQL', 'Security');
  const wf = i.workflows.codeql;
  if (!wf) return noWorkflow(base);
  if (!wf.sha) return { ...base, state: 'not_run', reason: 'No CodeQL run was found on master.', reportUrl: wf.workflowUrl, source: 'github-actions' };
  const row = wf.checks[0];
  const tool = fromRun(base, wf, row, i.head);
  // The workflow's own verdict carries the stale and blocked rules; the job only supplies the timing and link.
  tool.state = freshen(wf.check.state, tool.freshness);
  const languages = /\(([^)]+)\)/.exec(row?.jobName ?? '')?.[1]?.split(',').map((l) => l.trim()).filter(Boolean) ?? [];
  const cs = i.codeScanning;
  const critical = cs?.outcome === 'ok' ? cs.critical ?? 0 : null;
  const high = cs?.outcome === 'ok' ? cs.high ?? 0 : null;
  tool.metrics = [
    metric('languages', 'Languages analysed', languages.length ? languages.join(', ') : null),
    metric('open', 'Open findings', cs?.outcome === 'ok' ? cs.open ?? 0 : null), metric('critical', 'Critical findings', critical), metric('high', 'High-severity findings', high),
  ];
  tool.reportUrl = cs?.url ?? `${REPO_URL}/security/code-scanning`;
  if (cs?.outcome !== 'ok') tool.notes.push(`Finding counts are not available: ${cs?.reason ?? 'code scanning results could not be read'}. A completed analysis does not mean there are no findings.`);
  else tool.notes.push('Counts are the open code-scanning alerts on master at the time of the check.');
  if (cs?.outcome === 'ok' && ((critical ?? 0) > 0 || (high ?? 0) > 0)) {
    tool.state = 'failed';
    tool.reason = `${(critical ?? 0) + (high ?? 0)} open critical or high-severity finding(s).`;
  }
  tool.notes.push('A successful CodeQL workflow does not imply zero vulnerabilities.');
  return tool;
}

function sonar(i: ToolInputs): ToolStatus {
  const base = blank('sonar', 'SonarQube', 'Code quality');
  const wf = i.workflows.sonar;
  if (!wf) return noWorkflow(base);
  const tool = fromRun(base, wf, wf.checks[0], i.head);
  tool.state = freshen(wf.check.state, tool.freshness);
  tool.reportUrl = wf.runUrl;
  tool.reason = wf.check.detail ?? null;
  tool.notes.push('The SonarQube workflow waits for its own quality gate. Detailed findings remain in the SonarQube analysis, not in GitHub test counts.');
  return tool;
}

function lighthouse(i: ToolInputs): ToolStatus {
  const base = blank('lighthouse', 'Lighthouse CI', 'Performance & accessibility');
  const wf = i.workflows.lighthouse;
  if (!wf) return noWorkflow(base);
  const tool = fromRun(base, wf, wf.checks[0], i.head);
  const profiles = (['mobile', 'desktop'] as const).map((profile) => {
    const status = statusFor(i.statuses, wf.sha, `engineering/lighthouse-${profile}`);
    const values = parsePairs(status?.description);
    const state: CheckState = status
      ? status.state === 'success' ? 'passed' : status.state === 'failure' || status.state === 'error' ? 'failed' : status.state === 'pending' ? 'pending' : 'unavailable'
      : 'unavailable';
    const suffix = profile === 'mobile' ? 'Mobile' : 'Desktop';
    const metrics = [
      metric(`${profile}-performance`, `${suffix} performance`, num(values.perf), '%'),
      metric(`${profile}-accessibility`, `${suffix} accessibility`, num(values.a11y), '%'),
      metric(`${profile}-best-practices`, `${suffix} best practices`, num(values.bp), '%'),
      metric(`${profile}-seo`, `${suffix} SEO`, num(values.seo), '%'),
      metric(`${profile}-lcp`, `${suffix} LCP`, num(values.lcp), ' ms'),
      metric(`${profile}-tbt`, `${suffix} TBT`, num(values.tbt), ' ms'),
      metric(`${profile}-fcp`, `${suffix} FCP`, num(values.fcp), ' ms'),
      metric(`${profile}-cls`, `${suffix} CLS`, values.cls),
    ];
    return {
      state,
      metrics,
      item: {
        id: profile,
        label: `${suffix} Lighthouse audit`,
        state,
        note: status ? undefined : 'This profile has not published a GitHub commit status.',
        ...(status?.target_url ? { url: status.target_url } : {}),
        metrics,
      } satisfies ToolItem,
    };
  });
  tool.state = combineStates([freshen(wf.check.state, tool.freshness), ...profiles.map((profile) => profile.state).filter((state) => state !== 'unavailable')]);
  tool.metrics = profiles.flatMap((profile) => profile.metrics);
  tool.items = profiles.map((profile) => profile.item);
  tool.reportUrl = wf.reportUrl ?? wf.runUrl;
  tool.reason = wf.check.detail ?? null;
  tool.notes.push('Mobile and desktop scores come from Lighthouse reports published by the workflow. Missing profile metrics are shown as not published.');
  return tool;
}

const BUILDERS: Record<ToolId, (i: ToolInputs) => ToolStatus> = { eslint, typescript, unit, codeql, sonar, lighthouse };

/** The six tools, in dashboard order. */
export const buildTools = (i: ToolInputs): ToolStatus[] => TOOL_ORDER.map((id) => BUILDERS[id](i));

export interface ToolSummary { verified: number; total: number; state: CheckState; label: string }

/** Verified = Passed for the latest master commit's evidence; stale, unavailable and unconfigured tools never count. */
export function summariseTools(tools: ToolStatus[]): ToolSummary {
  const total = tools.length;
  const verified = tools.filter((t) => t.state === 'passed').length;
  const worst = combineStates(tools.map((t) => t.state).filter((s) => !['not_run', 'not_configured', 'not_applicable'].includes(s)));
  if (tools.some((t) => t.state === 'failed')) return { verified, total, state: 'failed', label: 'Failing checks' };
  if (verified === total && total > 0) return { verified, total, state: 'passed', label: 'All checks verified' };
  if (worst === 'running' || worst === 'pending' || worst === 'blocked') return { verified, total, state: worst, label: worst === 'blocked' ? 'Blocked' : worst === 'running' ? 'Running' : 'Pending' };
  if (verified === 0 && tools.every((t) => t.state === 'unavailable')) return { verified, total, state: 'unavailable', label: 'Unavailable' };
  return { verified, total, state: 'stale', label: 'Partially verified' };
}
