// Pure mapping from real evidence to the eight tools of the Live engineering status dashboard. No I/O, so it is unit-tested with
// real payload shapes. A tool is Passed only when its own job, step, commit status or API answer says so for the commit shown:
// the overall workflow conclusion never stands in for an individual tool, and a missing piece reads as unavailable, never as zero.
import { combineStates } from './actions';
import { REPO_URL, type CheckState, type CommitRef, type Freshness, type TestReport, type ToolId, type ToolItem, type ToolMetric, type ToolStatus, type WorkflowCheck, type WorkflowEvidence, type WorkflowKey } from './types';

/** A commit status as the GitHub API returns it (newest first). */
export interface StatusRecord { context: string; state?: string; description: string | null; created_at?: string; target_url?: string | null }

/** SonarQube Cloud answer, already reduced by the server fetcher. */
export interface SonarEvidence {
  outcome: 'ok' | 'not_configured' | 'not_run' | 'unavailable';
  /** Quality gate status as Sonar reports it. */
  gate?: string;
  analysedAt?: string | null;
  revision?: string | null;
  measures?: Record<string, string>;
  url: string;
  reason?: string;
}

/** Open GitHub code-scanning alerts on master. Needs a token with security_events; without one the answer is unavailable. */
export interface CodeScanningEvidence { outcome: 'ok' | 'unavailable'; open?: number; critical?: number; high?: number; reason?: string; url: string }

export interface ToolInputs {
  head: CommitRef | null;
  workflows: Record<WorkflowKey, WorkflowEvidence | null>;
  /** Commit statuses by commit SHA, for the commits the tool results were published on. */
  statuses: Record<string, StatusRecord[]>;
  report: TestReport | null;
  sonar: SonarEvidence | null;
  codeScanning: CodeScanningEvidence | null;
}

export const TOOL_ORDER: ToolId[] = ['eslint', 'typescript', 'unit', 'playwright', 'axe', 'codeql', 'sonarqube', 'lighthouse'];

/** Commit-status contexts CI publishes (see scripts/ci/tool-evidence.mjs). */
export const CONTEXTS = {
  eslint: 'engineering/eslint',
  playwright: 'engineering/playwright',
  axeCi: 'engineering/axe-ci',
  axeProduction: 'engineering/axe-production',
  lighthouseMobile: 'engineering/lighthouse-mobile',
  lighthouseDesktop: 'engineering/lighthouse-desktop',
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
  id, name, category, state: 'unavailable', source: 'none', sha: null, shortSha: null, runId: null, jobId: null, executedAt: null, durationMs: null,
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
  tool.metrics = [metric('errors', 'Type errors', null)];
  tool.notes.push('This is the web application type check (tsc --noEmit). A pass means the compiler reported no errors; the error count is not published separately.');
  const expo = rowOf(ci, 'expo-types');
  if (expo) tool.items = [{ id: 'expo', label: 'Expo app type check (separate result, not part of this card)', state: freshen(expo.state, tool.freshness), ...(expo.jobUrl ? { url: expo.jobUrl } : {}) }];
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
    tool.reportUrl = r.runUrl ?? ci.runUrl;
  } else {
    tool.metrics = [['total', 'Total tests'], ['passed', 'Passed'], ['failed', 'Failed'], ['skipped', 'Skipped'], ['statements', 'Statements'], ['branches', 'Branches'], ['functions', 'Functions'], ['lines', 'Lines']].map(([k, l]) => metric(k, l, null));
    tool.notes.push('No test and coverage report has been published for this commit.');
    tool.reportUrl = ci.runUrl;
  }
  tool.notes.push('JUnit and coverage reports are kept in the run\'s test-reports artefact. The web application uses the Node.js test runner with c8 coverage; no Jest or Vitest suite is configured, so none is reported.');
  return tool;
}

/** Playwright projects → the engine each one drives. Device emulation is not a different engine. */
const ENGINE: [RegExp, string][] = [[/^(firefox)$/, 'Firefox'], [/^(webkit|mobile-safari|tablet-ipad(-landscape)?)$/, 'WebKit'], [/^(chromium|chrome|msedge|mobile|mobile-galaxy|tablet-android)$/, 'Chromium']];
const CATEGORIES: { id: string; label: string; match: RegExp }[] = [
  { id: 'e2e', label: 'End-to-end', match: /^(chromium|firefox|webkit|chrome|msedge)$/ },
  { id: 'api', label: 'API', match: /^api$/ },
  { id: 'mobile', label: 'Mobile browser emulation', match: /^(mobile|mobile-galaxy|mobile-safari|tablet-.+)$/ },
  { id: 'responsive', label: 'Responsive', match: /^responsive$/ },
  { id: 'visual', label: 'Visual regression', match: /^visual-/ },
  { id: 'auth', label: 'Authentication', match: /^auth$/ },
];

function playwright(i: ToolInputs): ToolStatus {
  const base = blank('playwright', 'Playwright', 'E2E, browser & API');
  const ci = i.workflows.ci;
  if (!ci) return noWorkflow(base);
  const tool = fromRun(base, ci, rowOf(ci, 'browser'), i.head);
  const published = statusFor(i.statuses, ci.sha, CONTEXTS.playwright);
  const p = parsePairs(published?.description);
  const projects = (p.projects ?? '').split(',').filter(Boolean);
  const total = num(p.total);
  const failed = num(p.failed);
  if (tool.state === 'passed' && failed !== null && failed > 0) tool.state = 'failed';
  const engines = [...new Set(projects.flatMap((n) => ENGINE.filter(([re]) => re.test(n)).map(([, e]) => e)))];
  tool.metrics = [
    metric('total', 'Total tests', total), metric('passed', 'Passed', num(p.passed)), metric('failed', 'Failed', failed), metric('skipped', 'Skipped', num(p.skipped)), metric('flaky', 'Flaky', num(p.flaky)),
    metric('browsers', 'Browser engines', published ? engines.join(', ') || 'None' : null), metric('projects', 'Projects run', published ? projects.join(', ') : null),
  ];
  const seconds = num(p.secs);
  if (seconds !== null) tool.durationMs = seconds * 1000;

  const evidenced = (state: CheckState) => (state === 'passed' || state === 'stale') && failed === 0;
  tool.items = CATEGORIES.map((c): ToolItem => {
    if (!published) return { id: c.id, label: c.label, state: 'unavailable', note: 'The projects that ran were not published for this commit.' };
    const ran = projects.some((n) => c.match.test(n));
    if (!ran) return { id: c.id, label: c.label, state: 'not_run', note: `No ${c.label.toLowerCase()} project ran in this CI run.` };
    return evidenced(tool.state) ? { id: c.id, label: c.label, state: tool.state } : { id: c.id, label: c.label, state: 'unavailable', note: 'The run does not attribute results to a single category.' };
  });
  // Cross-browser testing needs at least two engines; Chromium alone, including its device emulations, is not that.
  const cross: ToolItem = !published ? { id: 'cross', label: 'Cross-browser', state: 'unavailable', note: 'The projects that ran were not published for this commit.' }
    : engines.length >= 2 ? { id: 'cross', label: 'Cross-browser', state: evidenced(tool.state) ? tool.state : 'unavailable', note: engines.join(', ') }
      : { id: 'cross', label: 'Cross-browser', state: 'not_run', note: `Only ${engines[0] ?? 'no browser engine'} was executed.` };
  tool.items.splice(2, 0, cross);
  tool.reportUrl = ci.runUrl;
  tool.notes.push('The HTML report, JUnit file, traces and screenshots are kept in the run\'s playwright-reports artefact (traces and screenshots on failure, video on first retry). Accessibility projects are reported under axe-core.');
  return tool;
}

const IMPACTS = ['critical', 'serious', 'moderate', 'minor'] as const;

function axe(i: ToolInputs): ToolStatus {
  const base = blank('axe', 'axe-core', 'Accessibility');
  const ci = i.workflows.ci;
  const audit = i.workflows.accessibility;
  const items: ToolItem[] = [];
  const countMetrics = (p: Record<string, string>): ToolMetric[] => [
    metric('pages', 'Pages audited', num(p.pages)), metric('violations', 'Total violations', num(p.violations)),
    ...IMPACTS.map((k) => metric(k, `${k[0].toUpperCase()}${k.slice(1)} violations`, num(p[k]))),
  ];

  let ciPart: ToolStatus | null = null;
  let ciPairs: Record<string, string> = {};
  if (ci) {
    ciPart = fromRun(base, ci, rowOf(ci, 'browser'), i.head);
    const published = statusFor(i.statuses, ci.sha, CONTEXTS.axeCi);
    ciPairs = parsePairs(published?.description);
    if (ciPart.state === 'passed' && (num(ciPairs.violations) ?? 0) > 0) ciPart.state = 'failed';
    items.push({ id: 'ci', label: `Commit check in CI (${ci.shortSha ?? 'no run'})`, state: ciPart.state, note: published ? undefined : 'Violation counts were not published for this commit.', metrics: published ? countMetrics(ciPairs) : undefined, ...(ciPart.jobUrl ? { url: ciPart.jobUrl } : {}) });
  }

  let auditState: CheckState | null = null;
  let auditPairs: Record<string, string> = {};
  let auditTarget: string | null = null;
  if (audit && audit.sha) {
    const published = statusFor(i.statuses, audit.sha, CONTEXTS.axeProduction);
    auditPairs = parsePairs(published?.description);
    auditTarget = audit.target ?? (auditPairs.target ? `https://${auditPairs.target}` : null);
    auditState = audit.check.state;
    if (auditState === 'passed' && (num(auditPairs.violations) ?? 0) > 0) auditState = 'failed';
    items.push({ id: 'audit', label: `Standalone audit of ${auditTarget ?? 'the live site'}`, state: auditState, note: audit.check.state === 'stale' ? audit.check.detail : published ? `Run for ${audit.shortSha}; not tied to the latest commit.` : 'Violation counts were not published for this run.', metrics: published ? countMetrics(auditPairs) : undefined, ...(audit.runUrl ? { url: audit.runUrl } : {}) });
  } else if (audit === null) {
    items.push({ id: 'audit', label: 'Standalone audit of the live site', state: 'unavailable', note: 'GitHub Actions did not return this workflow.' });
  } else {
    items.push({ id: 'audit', label: 'Standalone audit of the live site', state: 'not_run', note: 'The scheduled audit has not run yet.' });
  }

  const states = items.map((x) => x.state).filter((s) => s !== 'unavailable' && s !== 'not_run');
  const published = Object.keys(ciPairs).length ? ciPairs : auditPairs;
  const tool: ToolStatus = {
    ...(ciPart ?? base),
    state: states.length ? combineStates(states) : !ci && audit === null ? 'unavailable' : ciPart?.state === 'unavailable' ? 'unavailable' : 'not_run',
    source: ciPart ? 'github-actions' : audit?.sha ? 'github-actions' : 'none',
    metrics: countMetrics(published),
    items,
    target: auditTarget ?? 'Production build of the commit (CI)',
    environment: ciPart ? 'ci' : 'production',
    reportUrl: ci?.runUrl ?? audit?.runUrl ?? null,
  };
  if (!ciPart && audit?.sha) {
    tool.sha = audit.sha; tool.shortSha = audit.shortSha; tool.runId = runIdOf(audit.runUrl); tool.executedAt = audit.updatedAt; tool.runUrl = audit.runUrl; tool.jobUrl = audit.checks[0]?.jobUrl ?? audit.runUrl; tool.durationMs = audit.checks[0]?.durationMs ?? null; tool.freshness = 'unknown';
  }
  tool.reason = ciPart?.reason ?? null;
  tool.notes.push('Applies the axe-core WCAG 2.1 AA and WCAG 2.2 AA rule sets in light and dark themes. Automated testing finds only a subset of accessibility issues and does not establish WCAG conformance.');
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
  tool.state = wf.check.state;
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

const RATING = ['', 'A', 'B', 'C', 'D', 'E'];
const rating = (v: string | undefined) => RATING[Math.round(Number(v))] || null;

function sonarqube(i: ToolInputs): ToolStatus {
  const base = { ...blank('sonarqube', 'SonarQube', 'Code quality'), source: 'sonarqube-cloud' as const, environment: 'service' as const };
  const s = i.sonar;
  if (!s) return { ...base, state: 'unavailable', reason: 'The SonarQube Cloud answer could not be retrieved.' };
  const tool: ToolStatus = { ...base, reportUrl: s.url, jobUrl: s.url };
  if (s.outcome !== 'ok') return { ...tool, state: s.outcome, reason: s.reason ?? null, notes: ['No quality score is shown without a real analysis.'] };

  const gate = s.gate?.toUpperCase();
  const freshness = freshnessOf(s.revision, i.head);
  const state: CheckState = gate === 'OK' ? 'passed' : gate === 'ERROR' || gate === 'WARN' ? 'failed' : 'not_run';
  const m = s.measures ?? {};
  const pct = (k: string) => (m[k] !== undefined && Number.isFinite(Number(m[k])) ? `${Number(m[k]).toFixed(1)}` : null);
  return {
    ...tool,
    state: freshen(state, freshness),
    label: gate === 'OK' ? 'Quality gate passed' : gate === 'ERROR' || gate === 'WARN' ? 'Quality gate failed' : undefined,
    sha: s.revision ?? null,
    shortSha: s.revision ? s.revision.slice(0, 7) : null,
    executedAt: s.analysedAt ?? null,
    freshness,
    reason: state === 'passed' && freshness === 'stale' ? `Analysed ${s.revision?.slice(0, 7)}; master is now at ${i.head?.shortSha}. This does not verify the latest commit.` : null,
    metrics: [
      metric('gate', 'Quality gate', gate === 'OK' ? 'Passed' : gate === 'ERROR' || gate === 'WARN' ? 'Failed' : null),
      metric('reliability', 'Reliability', rating(m.reliability_rating)), metric('security', 'Security', rating(m.security_rating)), metric('maintainability', 'Maintainability', rating(m.sqale_rating)),
      metric('coverage', 'Coverage', pct('coverage'), '%'), metric('duplication', 'Duplication', pct('duplicated_lines_density'), '%'),
      metric('smells', 'Code smells', num(m.code_smells)), metric('hotspots', 'Security hotspots', num(m.security_hotspots)),
    ],
    notes: ['Read from SonarQube Cloud\'s own analysis and quality gate. The GitHub Actions workflow passing does not prove an analysis ran.'],
  };
}

function lighthouse(i: ToolInputs): ToolStatus {
  const base = blank('lighthouse', 'Lighthouse CI', 'Performance');
  const wf = i.workflows.lighthouse;
  if (!wf) return noWorkflow(base);
  if (!wf.sha) return { ...base, state: 'not_run', reason: 'Lighthouse CI has not run on master yet.', source: 'github-actions', reportUrl: wf.workflowUrl };
  const tool = fromRun(base, wf, wf.checks[0], i.head);
  tool.target = 'Production build of the commit, served on the CI runner (/en-gb)';
  const profiles = (['mobile', 'desktop'] as const).map((form) => ({ form, p: parsePairs(statusFor(i.statuses, wf.sha, form === 'mobile' ? CONTEXTS.lighthouseMobile : CONTEXTS.lighthouseDesktop)?.description) })).filter((x) => Object.keys(x.p).length > 0);
  const detail = (p: Record<string, string>): ToolMetric[] => [
    metric('perf', 'Performance', num(p.perf)), metric('a11y', 'Accessibility', num(p.a11y)), metric('bp', 'Best practices', num(p.bp)), metric('seo', 'SEO', num(p.seo)),
    metric('lcp', 'Largest Contentful Paint', num(p.lcp), ' ms'), metric('cls', 'Cumulative Layout Shift', num(p.cls)), metric('tbt', 'Total Blocking Time', num(p.tbt), ' ms'), metric('fcp', 'First Contentful Paint', num(p.fcp), ' ms'),
  ];
  const head = profiles[0];
  tool.metrics = detail(head?.p ?? {});
  tool.items = profiles.map((x) => ({ id: x.form, label: `${x.form[0].toUpperCase()}${x.form.slice(1)} profile`, state: tool.state, metrics: detail(x.p) }));
  if (!head) tool.notes.push('The scores for this run were not published, so none are shown.');
  else tool.notes.push(`Headline scores are the ${head.form} profile.`);
  tool.reportUrl = wf.runUrl;
  tool.notes.push('The HTML and JSON reports are kept in the run\'s lighthouse-reports artefact. The audit runs against the commit\'s own production build, not the deployed site.');
  return tool;
}

const BUILDERS: Record<ToolId, (i: ToolInputs) => ToolStatus> = { eslint, typescript, unit, playwright, axe, codeql, sonarqube, lighthouse };

/** The eight tools, in dashboard order. */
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
