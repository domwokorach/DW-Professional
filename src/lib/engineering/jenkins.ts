// Pure Jenkins mapping: no I/O, so it is unit-tested with real payload shapes (see tests/jenkins-status.test.ts).
// Two inputs end up in the same JenkinsReport: statuses Jenkins published to GitHub (public site) and the Jenkins
// REST API (local development). Nothing here invents a value: a field that cannot be read is null.
import catalog from './jenkins-stages.json';
import legacyCatalog from './jenkins-stages.legacy.json';
import { parseCoverageDescription as parsePublishedCoverageDescription, stateFromJenkins } from './parse';
import { hasCompleteCoverageMetrics, verifiedCoverageState } from './coverage';
import type { CheckState, JenkinsReport, JenkinsStage, JenkinsSuites, SuiteKey } from './types';

/** Commit-status contexts published by scripts/ci/publish-status.mjs. */
export const JENKINS_CONTEXTS = {
  build: 'engineering/jenkins',
  tests: 'engineering/jenkins-tests',
  coverage: 'engineering/jenkins-coverage',
  stages: 'engineering/jenkins-stages',
  suites: 'engineering/jenkins-suites',
} as const;

interface CatalogStage { id?: string; name: string; label: string; parallel?: CatalogStage[]; children?: CatalogStage[] }
const CATALOG = catalog.stages as CatalogStage[];
/** Builds published before the v2 stage format (no "v2" prefix) use the original catalogue. */
const LEGACY_CATALOG = legacyCatalog.stages as CatalogStage[];

const RESULTS = new Set(['SUCCESS', 'FAILURE', 'UNSTABLE', 'ABORTED', 'RUNNING']);
const CODES: Record<string, CheckState> = { p: 'passed', f: 'failed', u: 'unstable', s: 'skipped', r: 'running', a: 'cancelled', q: 'pending' };
const CODE_FOR: Partial<Record<CheckState, string>> = { passed: 'p', failed: 'f', unstable: 'u', skipped: 's', running: 'r', cancelled: 'a', pending: 'q' };

/** "build=23 result=SUCCESS" → map. Anything that is not exactly key=number|WORD rejects the whole description. */
function keyValues(description: string | null | undefined): Map<string, string> | null {
  if (!description) return null;
  const map = new Map<string, string>();
  for (const part of description.trim().split(/\s+/)) {
    const m = /^([a-z]+)=([A-Za-z0-9.]+)$/.exec(part);
    if (!m) return null;
    map.set(m[1], m[2]);
  }
  return map;
}

const int = (v: string | undefined) => (v !== undefined && /^\d+$/.test(v) ? Number(v) : null);

/** `engineering/jenkins`: "build=23 result=SUCCESS duration=663 finished=1795896448" (seconds; finished is epoch seconds). */
export function parseBuildDescription(description: string | null | undefined): { build: number; result: string; durationMs: number | null; finishedAt: string | null } | null {
  const kv = keyValues(description);
  const build = int(kv?.get('build'));
  const result = kv?.get('result');
  if (!kv || !build || !result || !RESULTS.has(result)) return null;
  const duration = int(kv.get('duration'));
  const finished = int(kv.get('finished'));
  return {
    build,
    result,
    durationMs: duration === null ? null : duration * 1000,
    finishedAt: finished === null ? null : new Date(finished * 1000).toISOString(),
  };
}

/** `engineering/jenkins-tests`: "tests=102 passed=102 failed=0 skipped=0". Impossible totals are rejected. */
export function parseTestsDescription(description: string | null | undefined): JenkinsReport['tests'] {
  const kv = keyValues(description);
  if (!kv) return null;
  const [total, passed, failed, skipped] = ['tests', 'passed', 'failed', 'skipped'].map((k) => int(kv.get(k)));
  if (total === null || passed === null || failed === null || skipped === null) return null;
  if (passed + failed + skipped > total) return null;
  return { total, passed, failed, skipped };
}

/** `engineering/jenkins-coverage`: "build=24 statements=80.26 lines=80.26 branches=82.98 functions=84.54" (build and statements optional). */
export function parseCoverageDescription(description: string | null | undefined): JenkinsReport['coverage'] {
  const metrics = parsePublishedCoverageDescription(description);
  if (metrics) {
    return {
      statements: metrics.statements.pct,
      lines: metrics.lines.pct,
      branches: metrics.branches.pct,
      functions: metrics.functions.pct,
      metrics,
    };
  }
  const kv = keyValues(description);
  if (!kv) return null;
  const [lines, branches, functions] = ['lines', 'branches', 'functions'].map((k) => (kv.has(k) ? Number(kv.get(k)) : NaN));
  if ([lines, branches, functions].some((n) => !Number.isFinite(n) || n < 0 || n > 100)) return null;
  if (!kv.has('statements')) return { lines, branches, functions };
  const statements = Number(kv.get('statements'));
  return Number.isFinite(statements) && statements >= 0 && statements <= 100 ? { statements, lines, branches, functions } : null;
}

const SUITE_CODES: Record<string, SuiteKey> = { un: 'unit', co: 'component', in: 'integration', e2: 'e2e', mo: 'mobile', ax: 'a11y', sm: 'smoke', nt: 'native' };
export const SUITE_CODE_FOR = Object.fromEntries(Object.entries(SUITE_CODES).map(([c, k]) => [k, c])) as Record<SuiteKey, string>;

/** `engineering/jenkins-suites`: "build=24 un=267/0/0 co=197/0/0 in=4/0/7" (passed/failed/skipped per suite). Any malformed token rejects it. */
export function parseSuitesDescription(description: string | null | undefined): JenkinsSuites | null {
  if (!description) return null;
  const out: JenkinsSuites = {};
  for (const part of description.trim().split(/\s+/)) {
    if (/^build=\d+$/.test(part)) continue;
    const m = /^([a-z0-9]{2})=(\d+)\/(\d+)\/(\d+)$/.exec(part);
    const key = m && SUITE_CODES[m[1]];
    if (!m || !key) return null;
    out[key] = { passed: Number(m[2]), failed: Number(m[3]), skipped: Number(m[4]) };
  }
  return Object.keys(out).length ? out : null;
}

/** The build number a tests/coverage/suites status says it belongs to, or null for statuses published before the tag existed. */
export const buildTag = (description: string | null | undefined): number | null => {
  const m = /(?:^|\s)build=(\d+)(?:\s|$)/.exec(description ?? '');
  return m ? Number(m[1]) : null;
};

const leaves = (stages: CatalogStage[]): CatalogStage[] =>
  stages.flatMap((s) => [...(s.id ? [s] : []), ...leaves(s.parallel ?? []), ...leaves(s.children ?? [])]);

/** Encodes {stage id → state, seconds} as "v2coc3vep1…" for the `engineering/jenkins-stages` status. */
export function encodeStages(stages: { id: string; state: CheckState; durationMs?: number }[]): string {
  return `v2${stages
    .map((s) => `${s.id}${CODE_FOR[s.state] ?? 'q'}${Math.max(0, Math.round((s.durationMs ?? 0) / 1000))}`)
    .join('')}`;
}

/** Rebuilds the hierarchy from the shared catalog and the published tokens. A stage with no token is "unavailable". */
export function parseStagesDescription(description: string | null | undefined): JenkinsStage[] | null {
  if (!description) return null;
  // "v2" + tokens joined without spaces (new format, current catalogue); otherwise space-separated tokens (legacy catalogue).
  const v2 = description.startsWith('v2');
  const body = v2 ? description.slice(2).trim() : description.trim();
  const tokens = v2 ? body.match(/[a-z]{2}[a-z]\d+/g) ?? [] : body.split(/\s+/);
  if (v2 && tokens.join('') !== body) return null;
  const published = new Map<string, { state: CheckState; durationMs: number }>();
  for (const token of tokens) {
    const m = /^([a-z]{2})([a-z])(\d+)$/.exec(token);
    if (!m || !CODES[m[2]]) return null;
    published.set(m[1], { state: CODES[m[2]], durationMs: Number(m[3]) * 1000 });
  }
  if (published.size === 0) return null;
  const build = (node: CatalogStage): JenkinsStage => {
    if (node.parallel) return withRollup({ id: node.name, label: node.label, state: 'unavailable', children: node.parallel.map(build), parallel: true });
    if (node.children) return withRollup({ id: node.name, label: node.label, state: 'unavailable', children: node.children.map(build) });
    const hit = node.id ? published.get(node.id) : undefined;
    return hit ? { id: node.id as string, label: node.label, ...hit } : { id: node.id as string, label: node.label, state: 'unavailable' };
  };
  return (v2 ? CATALOG : LEGACY_CATALOG).map(build);
}

/** A container is as bad as its worst child; "skipped" only when every child was skipped. */
function withRollup(node: JenkinsStage): JenkinsStage {
  const states = (node.children ?? []).map((c) => c.state);
  const pick = (...wanted: CheckState[]) => wanted.find((w) => states.includes(w));
  const state: CheckState = states.length === 0 ? 'unavailable'
    : pick('failed', 'unstable', 'cancelled', 'running', 'pending', 'unavailable')
    ?? (states.every((s) => s === 'skipped') ? 'skipped' : 'passed');
  return { ...node, state };
}

export const stageIds = () => leaves(CATALOG).map((s) => ({ id: s.id as string, name: s.name }));

/** Jenkins' pipeline-graph `state` words → our states. Unknown words are "unavailable", never "passed". */
export function stateFromStageWord(word: string | undefined): CheckState {
  switch (word) {
    case 'success': return 'passed';
    case 'failure': return 'failed';
    case 'unstable': return 'unstable';
    case 'skipped': return 'skipped';
    case 'running': case 'paused': return 'running';
    case 'queued': return 'pending';
    case 'aborted': case 'not_built': return 'cancelled';
    default: return 'unavailable';
  }
}

interface TreeNode { name?: string; state?: string; type?: string; totalDurationMillis?: number; children?: TreeNode[]; placeholder?: boolean }

const labelFor = (name: string) => {
  const find = (stages: CatalogStage[]): string | undefined => {
    for (const s of stages) {
      if (s.name === name) return s.label;
      const hit = find([...(s.parallel ?? []), ...(s.children ?? [])]);
      if (hit) return hit;
    }
  };
  return find(CATALOG) ?? find(LEGACY_CATALOG) ?? name.slice(0, 60);
};

/**
 * Jenkins pipeline-graph `tree` → stages, keeping Jenkins' own structure: children of a node whose type is PARALLEL
 * are siblings that ran at the same time; a STAGE with PARALLEL children is a parallel block.
 */
export function stagesFromTree(tree: { stages?: TreeNode[] } | null | undefined): JenkinsStage[] | null {
  if (!tree?.stages?.length) return null;
  const convert = (node: TreeNode): JenkinsStage => {
    const children = (node.children ?? []).filter((c) => !c.placeholder).map(convert);
    const name = node.name ?? 'Stage';
    return {
      id: name,
      label: labelFor(name),
      state: stateFromStageWord(node.state),
      ...(typeof node.totalDurationMillis === 'number' ? { durationMs: node.totalDurationMillis } : {}),
      ...(children.length ? { children, parallel: (node.children ?? []).some((c) => c.type === 'PARALLEL') } : {}),
    };
  };
  return tree.stages.filter((s) => !s.placeholder).map(convert);
}

/** "Line coverage: 83.09% (7694/9260)" lines from the archived coverage-summary.txt. All three must be present. */
export function parseCoverageSummaryText(text: string): JenkinsReport['coverage'] {
  const pick = (label: string) => {
    const m = new RegExp(`${label} coverage:\\s*(\\d+(?:\\.\\d+)?)%(?:\\s*\\((\\d+)\\/(\\d+)\\))?`).exec(text);
    return m ? Number(m[1]) : null;
  };
  const [line, branch, fn] = [pick('Line'), pick('Branch'), pick('Function')];
  if (line === null || branch === null || fn === null || [line, branch, fn].some((n) => !Number.isFinite(n) || n > 100)) return null;
  return { lines: line, branches: branch, functions: fn };
}

/** Jenkins result word (or an in-progress build) → state. */
export const stateForBuild = (result: string | null | undefined, building: boolean): CheckState => stateFromJenkins({ result, building });

/** Public statuses → report. Needs the build status; the rest is optional and stays null when not published. */
export function reportFromStatuses(
  statuses: { context: string; state?: string; description: string | null }[],
  sha: string,
  evidenceUrl: string,
): JenkinsReport | null {
  // Newest status per context wins (GitHub lists newest first).
  const latest = new Map<string, { state?: string; description: string | null }>();
  for (const s of statuses) if (!latest.has(s.context)) latest.set(s.context, s);
  const buildStatus = latest.get(JENKINS_CONTEXTS.build);
  const build = parseBuildDescription(buildStatus?.description);
  if (!buildStatus || !build) return null;
  const running = build.result === 'RUNNING';
  // A tests/coverage/suites status carries the build it came from. One from a different build is never attached to this
  // build (a rebuild of the same commit must not inherit an older build's numbers). Untagged (older) statuses are accepted.
  const own = (context: string) => {
    const entry = latest.get(context);
    const tag = buildTag(entry?.description);
    return tag === null || tag === build.build ? entry : undefined;
  };
  const testsEntry = own(JENKINS_CONTEXTS.tests);
  const tests = parseTestsDescription(testsEntry?.description);
  const testsState = testsEntry?.state === 'success' ? 'passed' : testsEntry?.state === 'failure' ? 'failed' : testsEntry?.state === 'pending' ? 'running' : 'unavailable';
  const coverageEntry = own(JENKINS_CONTEXTS.coverage);
  const coverage = parseCoverageDescription(coverageEntry?.description);
  // GitHub's own state must agree with Jenkins' result; "success" with a non-SUCCESS result is not trusted.
  const agrees = buildStatus.state === undefined || (build.result === 'SUCCESS' ? buildStatus.state === 'success' : buildStatus.state !== 'success');
  return {
    build: build.build,
    result: build.result,
    state: agrees ? stateForBuild(running ? null : build.result, running) : 'unavailable',
    durationMs: build.durationMs,
    finishedAt: build.finishedAt,
    sha,
    tests,
    testsState,
    suites: parseSuitesDescription(own(JENKINS_CONTEXTS.suites)?.description),
    testsComplete: !(tests && testsEntry?.state === 'failure' && tests.failed === 0),
    coverage,
    ...(coverage?.metrics && hasCompleteCoverageMetrics(coverage.metrics)
      ? { coverageState: verifiedCoverageState(coverage.metrics, coverageEntry?.state) }
      : { coverageState: 'unavailable' as const }),
    stages: parseStagesDescription(latest.get(JENKINS_CONTEXTS.stages)?.description),
    source: 'github-statuses',
    evidenceUrl,
    links: null,
  };
}

/**
 * Jenkins' `hudson.tasks.junit.TestResult` JSON: `passCount`, `failCount` and `skipCount` (there is no `totalCount`, and asking
 * for one yields nothing). The total is their sum. Null when the report is missing, empty or not numeric: never a zero.
 */
export function testsFromTestResult(json: { passCount?: unknown; failCount?: unknown; skipCount?: unknown; empty?: unknown } | null | undefined): JenkinsReport['tests'] {
  if (!json || json.empty === true) return null;
  const [passed, failed, skipped] = [json.passCount, json.failCount, json.skipCount].map((n) => (typeof n === 'number' && Number.isInteger(n) && n >= 0 ? n : null));
  if (passed === null || failed === null || skipped === null) return null;
  const total = passed + failed + skipped;
  return total > 0 ? { total, passed, failed, skipped } : null;
}

/** "refs/remotes/origin/feat/x" or "origin/master" → "feat/x" / "master". */
export const branchFromRevision = (name: string | null | undefined): string | null => {
  const branch = name?.replace(/^(?:refs\/remotes\/)?origin\//, '').replace(/^refs\/heads\//, '');
  return branch || null;
};

/** `links.tests` is only present when that build's test report was actually fetched, so a dead link is never offered. */
export function localLinks(base: string, job: string, build: number, hasTestReport = true): NonNullable<JenkinsReport['links']> {
  const root = `${base.replace(/\/+$/, '')}/job/${encodeURIComponent(job)}/${build}`;
  return { overview: `${root}/`, pipeline: `${root}/stages/`, console: `${root}/console`, tests: hasTestReport ? `${root}/testReport/` : null };
}
