// The seven Live engineering status tools: each one's state, numbers and attribution come from its own job, step, commit
// status or API answer. A workflow passing never makes a tool pass, and a pass for an older commit is Stale.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { WORKFLOWS, workflowEvidence, type JobLike, type RunLike } from '../src/lib/engineering/actions';
import { buildTools, CONTEXTS, freshnessOf, parsePairs, summariseTools, TOOL_ORDER, UNIT_FRAMEWORK, type ToolInputs } from '../src/lib/engineering/tools';
import type { CommitRef, TestReport, ToolStatus, WorkflowEvidence, WorkflowKey } from '../src/lib/engineering/types';

const sha = (c: string) => c.repeat(40);
const ref = (c: string): CommitRef => ({ sha: sha(c), shortSha: c.repeat(7), url: `https://github.com/domwokorach/DW-Professional/commit/${sha(c)}` });
const REPO = 'https://github.com/domwokorach/DW-Professional';
const def = (key: WorkflowKey) => WORKFLOWS.find((w) => w.key === key) as (typeof WORKFLOWS)[number];
const run = (id: number, c = 'a', over: Partial<RunLike> = {}): RunLike => ({ id, head_sha: sha(c), head_branch: 'master', event: 'push', status: 'completed', conclusion: 'success', html_url: `${REPO}/actions/runs/${id}`, run_started_at: '2026-12-01T10:00:00Z', updated_at: '2026-12-01T10:10:00Z', ...over });
const step = (name: string, conclusion: string | null = 'success', status = 'completed', secs = 30) => ({ name, status, conclusion, started_at: '2026-12-01T10:01:00Z', completed_at: new Date(Date.parse('2026-12-01T10:01:00Z') + secs * 1000).toISOString() });
const job = (id: number, name: string, steps: ReturnType<typeof step>[], conclusion: string | null = 'success', status = 'completed'): JobLike => ({ id, name, status, conclusion, runner_name: 'GitHub Actions 1', html_url: `${REPO}/actions/runs/1/job/${id}`, started_at: '2026-12-01T10:00:00Z', completed_at: '2026-12-01T10:05:00Z', steps });

const ciJobs = (over: Record<string, ReturnType<typeof step>[]> = {}, conclusion = 'success'): JobLike[] => [
  job(11, 'Lint and type-check', over.quality ?? [step('ESLint', 'success', 'completed', 42), step('TypeScript (web)', 'success', 'completed', 18)], conclusion),
  job(12, 'Unit, integration and component tests', over.test ?? [step('Tests with coverage (enforces thresholds in .c8rc.json)', 'success', 'completed', 95)], conclusion),
  job(13, 'Build and browser tests (Playwright, axe)', over.e2e ?? [step('Production build'), step('E2E, API and accessibility tests', 'success', 'completed', 210)], conclusion),
];

const ev = (key: WorkflowKey, r: RunLike | null, jobs: JobLike[] | null, reference: CommitRef | null = ref('a')) => workflowEvidence(def(key), r, { jobs }, reference, Date.parse('2026-12-01T11:00:00Z'));
const workflows = (over: Partial<Record<WorkflowKey, WorkflowEvidence | null>> = {}): Record<WorkflowKey, WorkflowEvidence | null> => ({
  ci: ev('ci', run(1), ciJobs()),
  accessibility: ev('accessibility', run(2, 'b', { event: 'schedule' }), [job(21, 'axe-core against https://www.dominicwokorach.me', [])], null),
  security: ev('security', run(3), []),
  codeql: ev('codeql', run(4), [job(41, 'Analyze (javascript-typescript)', [])]),
  deployment: ev('deployment', run(5), [job(51, 'Smoke test', [])]),
  ...over,
});

const st = (context: string, description: string) => ({ context, state: 'success', description, created_at: '2026-12-01T10:08:00Z' });
const report: TestReport = { tests: { total: 120, passed: 118, failed: 0, skipped: 2 }, coverage: { lines: 71.2, branches: 80.5, functions: 66.1, statements: 70.9 }, sha: sha('a'), verifiedAt: '2026-12-01T10:08:00Z', runUrl: `${REPO}/actions/runs/1`, published: 'success' };
const inputs = (over: Partial<ToolInputs> = {}): ToolInputs => ({
  head: ref('a'), workflows: workflows(), report,
  statuses: {
    [sha('a')]: [
      st(CONTEXTS.eslint, 'errors=0 warnings=14 files=310'),
      st(CONTEXTS.playwright, 'total=64 passed=62 failed=0 skipped=2 flaky=1 secs=180 projects=chromium,mobile'),
      st(CONTEXTS.axeCi, 'pages=20 violations=0 critical=0 serious=0 moderate=0 minor=0'),
    ],
    [sha('b')]: [st(CONTEXTS.axeProduction, 'pages=10 violations=2 critical=0 serious=1 moderate=1 minor=0 target=www.dominicwokorach.me')],
  },
  codeScanning: { outcome: 'ok', open: 3, critical: 0, high: 0, url: `${REPO}/security/code-scanning` },
  ...over,
});
const by = (tools: ToolStatus[]) => Object.fromEntries(tools.map((t) => [t.id, t])) as Record<ToolStatus['id'], ToolStatus>;
const metric = (t: ToolStatus, key: string) => t.metrics.find((m) => m.key === key)?.value;

describe('six tools, in order', () => {
  test('buildTools returns exactly the six tools with their own names and categories', () => {
    const tools = buildTools(inputs());
    assert.deepEqual(tools.map((t) => t.id), TOOL_ORDER);
    assert.deepEqual(tools.map((t) => t.name), ['ESLint', 'TypeScript', UNIT_FRAMEWORK, 'Playwright', 'axe-core', 'CodeQL']);
    assert.deepEqual(tools.map((t) => t.category), ['Static analysis', 'Type checking', 'Unit & integration', 'E2E, browser & API', 'Accessibility', 'Security']);
  });
  test('the unit card is named after the framework actually used, never Jest or Vitest', () => {
    const t = by(buildTools(inputs())).unit;
    assert.equal(t.name, 'Node.js test runner');
    assert.doesNotMatch(`${t.name} ${t.category}`, /jest|vitest/i);
    assert.match(t.notes.join(' '), /no Jest or Vitest suite is configured/i);
  });
  test('parsePairs reads key=value tokens and ignores the rest', () => {
    assert.deepEqual(parsePairs('errors=0 warnings=14 files=310 noise'), { errors: '0', warnings: '14', files: '310' });
    assert.deepEqual(parsePairs(null), {});
  });
});

describe('ESLint and TypeScript come from their own steps', () => {
  test('ESLint passed with published counts, commit, time, duration and job link', () => {
    const t = by(buildTools(inputs())).eslint;
    assert.equal(t.state, 'passed');
    assert.equal(metric(t, 'errors'), '0');
    assert.equal(metric(t, 'warnings'), '14');
    assert.equal(t.sha, sha('a'));
    assert.equal(t.durationMs, 42_000);
    assert.equal(t.executedAt, '2026-12-01T10:01:42.000Z');
    assert.equal(t.runId, 1);
    assert.equal(t.jobId, 11);
    assert.match(t.jobUrl ?? '', /\/job\/11$/);
    assert.equal(t.freshness, 'current');
  });
  test('a failing TypeScript step does not fail ESLint, and the reverse', () => {
    const ci = ev('ci', run(1, 'a', { conclusion: 'failure' }), ciJobs({ quality: [step('ESLint'), step('TypeScript (web)', 'failure')] }, 'failure'));
    const t = by(buildTools(inputs({ workflows: workflows({ ci }) })));
    assert.equal(t.typescript.state, 'failed');
    assert.equal(t.eslint.state, 'passed');
  });
  test('the TypeScript card reports only the application type check', () => {
    const ci = ev('ci', run(1), ciJobs({ quality: [step('ESLint'), step('TypeScript (web)')] }));
    const t = by(buildTools(inputs({ workflows: workflows({ ci }) }))).typescript;
    assert.equal(t.state, 'passed');
    assert.equal(t.items?.length ?? 0, 0);
  });
  test('a published error count above zero overrides a passing step', () => {
    const i = inputs();
    i.statuses[sha('a')] = [st(CONTEXTS.eslint, 'errors=3 warnings=0 files=10')];
    assert.equal(by(buildTools(i)).eslint.state, 'failed');
  });
  test('missing counts read Not published, never zero', () => {
    const i = inputs({ statuses: {} });
    const t = by(buildTools(i)).eslint;
    assert.equal(t.state, 'passed');
    assert.equal(metric(t, 'errors'), 'Not published');
    assert.match(t.notes.join(' '), /none were published/);
  });
  test('type errors are never invented', () => {
    assert.equal(metric(by(buildTools(inputs())).typescript, 'errors'), 'Not published');
  });
});

describe('stale commits, running and failed workflows', () => {
  test('a pass for an older commit than master is Stale and says which commits differ', () => {
    const t = by(buildTools(inputs({ head: ref('c') })));
    for (const id of ['eslint', 'typescript', 'unit', 'playwright'] as const) {
      assert.equal(t[id].state, 'stale', id);
      assert.equal(t[id].freshness, 'stale');
      assert.match(t[id].reason ?? '', /master is now at ccccccc/);
    }
  });
  test('when master cannot be confirmed the freshness is unknown, not current', () => {
    const t = by(buildTools(inputs({ head: null })));
    assert.equal(t.eslint.freshness, 'unknown');
    assert.equal(freshnessOf(null, ref('a')), 'unknown');
    assert.equal(freshnessOf(sha('a'), ref('a')), 'current');
  });
  test('a running step is Running and a failed one Failed, independent of the rest', () => {
    const ci = ev('ci', run(1, 'a', { status: 'in_progress', conclusion: null }), ciJobs({ e2e: [step('Production build'), step('E2E, API and accessibility tests', null, 'in_progress')] }, 'success'));
    const t = by(buildTools(inputs({ workflows: workflows({ ci }) })));
    assert.equal(t.playwright.state, 'running');
    assert.equal(t.eslint.state, 'passed');
    const failed = ev('ci', run(1, 'a', { conclusion: 'failure' }), ciJobs({ test: [step('Tests with coverage (enforces thresholds in .c8rc.json)', 'failure')] }, 'failure'));
    assert.equal(by(buildTools(inputs({ workflows: workflows({ ci: failed }) }))).unit.state, 'failed');
  });
  test('workflows GitHub could not answer for make their tools Unavailable', () => {
    const t = by(buildTools(inputs({ workflows: workflows({ ci: null, codeql: null }) })));
    for (const id of ['eslint', 'typescript', 'unit', 'playwright', 'codeql'] as const) assert.equal(t[id].state, 'unavailable', id);
  });
});

describe('Node.js test runner and coverage', () => {
  test('shows every count and coverage percentage from the published report', () => {
    const t = by(buildTools(inputs())).unit;
    assert.deepEqual(['total', 'passed', 'failed', 'skipped', 'statements', 'branches', 'functions', 'lines'].map((k) => metric(t, k)), ['120', '118', '0', '2', '70.9%', '80.5%', '66.1%', '71.2%']);
    assert.equal(t.durationMs, 95_000);
    assert.equal(t.state, 'passed');
  });
  test('a failure status for the same commit fails the card even if the step passed', () => {
    const t = by(buildTools(inputs({ report: { ...report, published: 'failure' } }))).unit;
    assert.equal(t.state, 'failed');
  });
  test('without a report every metric says Not published', () => {
    const t = by(buildTools(inputs({ report: null }))).unit;
    assert.ok(t.metrics.every((m) => m.value === 'Not published'));
  });
  test('a report for another commit is labelled with that commit', () => {
    const t = by(buildTools(inputs({ report: { ...report, sha: sha('d') } }))).unit;
    assert.match(t.notes.join(' '), /published for ddddddd/);
  });
});

describe('Playwright reports only what ran', () => {
  const items = (t: ToolStatus) => Object.fromEntries(t.items.map((i) => [i.id, i]));
  test('Chromium and Pixel emulation only is not cross-browser testing', () => {
    const t = by(buildTools(inputs())).playwright;
    const i = items(t);
    assert.equal(i.e2e.state, 'passed');
    assert.equal(i.mobile.state, 'passed');
    assert.equal(i.cross.state, 'not_run');
    assert.match(i.cross.note ?? '', /Only Chromium was executed/);
    for (const id of ['api', 'responsive', 'visual', 'auth']) assert.equal(i[id].state, 'not_run', id);
    assert.equal(metric(t, 'browsers'), 'Chromium');
    assert.equal(metric(t, 'flaky'), '1');
    assert.equal(t.durationMs, 180_000);
  });
  test('two engines make cross-browser testing real', () => {
    const i = inputs();
    i.statuses[sha('a')] = [st(CONTEXTS.playwright, 'total=90 passed=90 failed=0 skipped=0 flaky=0 secs=300 projects=chromium,firefox,webkit,api')];
    const t = by(buildTools(i)).playwright;
    assert.equal(items(t).cross.state, 'passed');
    assert.equal(items(t).api.state, 'passed');
    assert.equal(metric(t, 'browsers'), 'Chromium, Firefox, WebKit');
  });
  test('without the published project list no category is claimed', () => {
    const t = by(buildTools(inputs({ statuses: {} }))).playwright;
    assert.ok(t.items.every((x) => x.state === 'unavailable'));
    assert.equal(metric(t, 'total'), 'Not published');
  });
  test('published failures fail the card and no category is credited with a pass', () => {
    const i = inputs();
    i.statuses[sha('a')] = [st(CONTEXTS.playwright, 'total=64 passed=60 failed=4 skipped=0 flaky=0 secs=180 projects=chromium,mobile')];
    const t = by(buildTools(i)).playwright;
    assert.equal(t.state, 'failed');
    assert.ok(t.items.every((x) => x.state !== 'passed'));
  });
});

describe('axe-core separates the commit check from the production audit', () => {
  test('a failing production audit shows as Failed even when the CI check passed, and each part keeps its own counts', () => {
    const t = by(buildTools(inputs())).axe;
    assert.equal(t.state, 'failed');
    const ci = t.items.find((i) => i.id === 'ci');
    const audit = t.items.find((i) => i.id === 'audit');
    assert.equal(ci?.state, 'passed');
    assert.equal(audit?.state, 'failed');
    assert.match(audit?.label ?? '', /www\.dominicwokorach\.me/);
    assert.equal(ci?.metrics?.find((m) => m.key === 'violations')?.value, '0');
    assert.equal(audit?.metrics?.find((m) => m.key === 'serious')?.value, '1');
  });
  test('headline counts are the commit-based ones and never claim WCAG conformance', () => {
    const t = by(buildTools(inputs())).axe;
    assert.equal(metric(t, 'pages'), '20');
    assert.match(t.notes.join(' '), /does not establish WCAG conformance/);
    assert.match(t.notes.join(' '), /WCAG 2\.1 AA and WCAG 2\.2 AA/);
  });
  test('an audit that has not run yet is Not run and does not drag the CI result', () => {
    const t = by(buildTools(inputs({ workflows: workflows({ accessibility: ev('accessibility', null, null, null) }) }))).axe;
    assert.equal(t.items.find((i) => i.id === 'audit')?.state, 'not_run');
    assert.equal(t.state, 'passed');
  });
});

describe('CodeQL never turns a green workflow into zero vulnerabilities', () => {
  test('without a code scanning answer the counts are Not published and the note says so', () => {
    const t = by(buildTools(inputs({ codeScanning: { outcome: 'unavailable', reason: 'no server-side token with code scanning access is configured', url: `${REPO}/security/code-scanning` } }))).codeql;
    assert.equal(t.state, 'passed');
    assert.equal(metric(t, 'open'), 'Not published');
    assert.equal(metric(t, 'critical'), 'Not published');
    assert.equal(metric(t, 'languages'), 'javascript-typescript');
    assert.match(t.notes.join(' '), /does not mean there are no findings/);
    assert.match(t.notes.join(' '), /does not imply zero vulnerabilities/);
  });
  test('critical or high findings fail the card even though the workflow passed', () => {
    const t = by(buildTools(inputs({ codeScanning: { outcome: 'ok', open: 5, critical: 1, high: 1, url: `${REPO}/security/code-scanning` } }))).codeql;
    assert.equal(t.state, 'failed');
    assert.match(t.reason ?? '', /2 open critical or high/);
  });
  test('open medium findings are reported but do not fail the card', () => {
    const t = by(buildTools(inputs())).codeql;
    assert.equal(t.state, 'passed');
    assert.equal(metric(t, 'open'), '3');
    assert.equal(t.reportUrl, `${REPO}/security/code-scanning`);
  });
  test('no CodeQL run at all is Not run', () => {
    assert.equal(by(buildTools(inputs({ workflows: workflows({ codeql: ev('codeql', null, null) }) }))).codeql.state, 'not_run');
  });
});

describe('summary', () => {
  const green = () => {
    const i = inputs();
    i.statuses[sha('b')] = [st(CONTEXTS.axeProduction, 'pages=10 violations=0 critical=0 serious=0 moderate=0 minor=0 target=www.dominicwokorach.me')];
    return i;
  };
  test('every tool passing verifies six of six', () => {
    const s = summariseTools(buildTools(green()));
    assert.deepEqual([s.verified, s.total, s.state, s.label], [6, 6, 'passed', 'All checks verified']);
  });
  test('one failing tool makes the overall status Failing and the count excludes it', () => {
    const s = summariseTools(buildTools(inputs()));
    assert.deepEqual([s.verified, s.state, s.label], [5, 'failed', 'Failing checks']);
  });
  test('stale results verify nothing', () => {
    const codeql = ev('codeql', run(4), [job(41, 'Analyze (javascript-typescript)', [])], ref('c'));
    const tools = buildTools({ ...green(), head: ref('c'), workflows: workflows({ codeql }) });
    const s = summariseTools(tools);
    assert.equal(s.verified, 0);
    assert.notEqual(s.state, 'passed');
  });
  test('a running tool is reported as Running', () => {
    const ci = ev('ci', run(1, 'a', { status: 'in_progress', conclusion: null }), ciJobs({ e2e: [step('Production build'), step('E2E, API and accessibility tests', null, 'in_progress')] }));
    const s = summariseTools(buildTools({ ...green(), workflows: workflows({ ci }) }));
    assert.deepEqual([s.state, s.label], ['running', 'Running']);
  });
  test('no evidence at all is Unavailable', () => {
    const tools = buildTools({ ...green(), workflows: workflows({ ci: null, codeql: null, accessibility: null }) });
    const s = summariseTools(tools);
    assert.equal(s.state, 'unavailable');
  });
});

describe('tool fallbacks when evidence is partial', () => {
  const noJobs = (key: WorkflowKey, r: RunLike) => ev(key, r, []);

  test('no CI workflow makes every CI-backed tool unavailable with a reason', () => {
    const t = by(buildTools(inputs({ workflows: workflows({ ci: null }) })));
    for (const id of ['eslint', 'typescript', 'unit', 'playwright'] as const) {
      assert.equal(t[id].state, 'unavailable', id);
      assert.match(t[id].reason ?? '', /did not return this workflow/);
    }
  });

  test('a run with no jobs, or without the step, says which piece GitHub did not report', () => {
    const empty = by(buildTools(inputs({ workflows: workflows({ ci: noJobs('ci', run(1)) }) })));
    assert.match(empty.eslint.reason ?? '', /did not report the jobs of this run/);
    const missing = by(buildTools(inputs({ workflows: workflows({ ci: ev('ci', run(1), ciJobs({ quality: [step('Something else')] })) }) })));
    assert.match(missing.eslint.reason ?? '', /did not report this step/);
    assert.equal(missing.eslint.jobUrl, `${REPO}/actions/runs/1/job/11`, 'the job link is kept even when the step is missing');
  });

  test('statusFor and parsePairs tolerate missing input', () => {
    assert.deepEqual(parsePairs(null), {});
    assert.deepEqual(parsePairs('=x y= bare'), { y: '' });
    const t = by(buildTools(inputs({ statuses: {} })));
    assert.match(t.eslint.notes.join(' '), /none were published/);
    assert.equal(metric(t.playwright, 'browsers'), 'Not published');
    assert.equal(t.playwright.items.every((x) => x.state === 'unavailable'), true);
  });

  test('negative or non-numeric counts are not published as numbers', () => {
    const t = by(buildTools(inputs({ statuses: { [sha('a')]: [st(CONTEXTS.eslint, 'errors=-3 warnings=abc files=')] } })));
    assert.equal(metric(t.eslint, 'errors'), 'Not published');
    assert.equal(metric(t.eslint, 'warnings'), 'Not published');
    assert.equal(t.eslint.metrics.some((m) => m.key === 'files'), false);
  });

  test('Playwright failures fail the card, record the duration and list the engines', () => {
    const t = by(buildTools(inputs({ statuses: { [sha('a')]: [st(CONTEXTS.playwright, 'total=10 passed=8 failed=2 skipped=0 secs=90 projects=firefox,webkit,api,visual-chromium')] } }))).playwright;
    assert.equal(t.state, 'failed');
    assert.equal(t.durationMs, 90_000);
    assert.equal(metric(t, 'browsers'), 'Firefox, WebKit');
    assert.equal(t.items.find((x) => x.id === 'cross')?.state, 'unavailable', 'two engines but failures: no pass is credited');
    assert.equal(t.items.find((x) => x.id === 'visual')?.state, 'unavailable');
    assert.equal(t.items.find((x) => x.id === 'auth')?.state, 'not_run');
  });

  test('a published project list with no browser engine says so', () => {
    const t = by(buildTools(inputs({ statuses: { [sha('a')]: [st(CONTEXTS.playwright, 'total=3 passed=3 failed=0 skipped=0 projects=api')] } }))).playwright;
    assert.equal(metric(t, 'browsers'), 'None');
    assert.match(t.items.find((x) => x.id === 'cross')?.note ?? '', /Only no browser engine was executed/);
  });

  test('axe without a CI run falls back to the standalone audit, or to nothing', () => {
    const auditOnly = by(buildTools(inputs({ workflows: workflows({ ci: null }) }))).axe;
    assert.equal(auditOnly.environment, 'production');
    assert.equal(auditOnly.source, 'github-actions');
    assert.equal(auditOnly.freshness, 'unknown');
    assert.equal(auditOnly.sha, sha('b'));
    assert.match(auditOnly.target ?? '', /dominicwokorach\.me/);
    const nothing = by(buildTools(inputs({ workflows: workflows({ ci: null, accessibility: null }) }))).axe;
    assert.equal(nothing.state, 'unavailable');
    assert.equal(nothing.source, 'none');
    assert.equal(nothing.target, 'Production build of the commit (CI)');
    const neverRun = by(buildTools(inputs({ workflows: workflows({ ci: null, accessibility: noJobs('accessibility', run(2, 'b')) }) }))).axe;
    assert.equal(neverRun.state, 'failed', 'the published production audit reports two violations');
  });

  test('an audit with no workflow run yet is Not run, and its target comes from the published status', () => {
    const wf = { ...workflows().accessibility as WorkflowEvidence, sha: null, shortSha: null };
    const unrun = by(buildTools(inputs({ workflows: workflows({ accessibility: wf }) }))).axe;
    assert.equal(unrun.items.find((x) => x.id === 'audit')?.state, 'not_run');
    const noTarget = { ...workflows().accessibility as WorkflowEvidence, target: null };
    const fromStatus = by(buildTools(inputs({ workflows: workflows({ accessibility: noTarget }) }))).axe;
    assert.match(fromStatus.items.find((x) => x.id === 'audit')?.label ?? '', /https:\/\/www\.dominicwokorach\.me/);
    const unpublished = by(buildTools(inputs({ statuses: { [sha('a')]: [] } }))).axe;
    assert.match(unpublished.items.find((x) => x.id === 'audit')?.note ?? '', /not published|not tied/i);
    assert.match(unpublished.items.find((x) => x.id === 'ci')?.note ?? '', /not published/);
  });

  test('CodeQL names its languages, and a missing run or sha is explained', () => {
    const named = by(buildTools(inputs({ workflows: workflows({ codeql: ev('codeql', run(4), [job(41, 'Analyze (javascript-typescript, python)', [])]) }) }))).codeql;
    assert.equal(metric(named, 'languages'), 'javascript-typescript, python');
    const bare = by(buildTools(inputs({ workflows: workflows({ codeql: ev('codeql', run(4), [job(41, 'Analyze', [])]) }) }))).codeql;
    assert.equal(metric(bare, 'languages'), 'Not published');
    const noSha = by(buildTools(inputs({ workflows: workflows({ codeql: noJobs('codeql', run(4)) }) }))).codeql;
    assert.ok(noSha.reportUrl);
    const lost = { ...workflows().codeql as WorkflowEvidence, sha: null };
    assert.equal(by(buildTools(inputs({ workflows: workflows({ codeql: lost }) }))).codeql.state, 'not_run');
    const unreadable = by(buildTools(inputs({ codeScanning: { outcome: 'unavailable', url: 'https://x.example/scan' } }))).codeql;
    assert.match(unreadable.notes.join(' '), /code scanning results could not be read/);
    assert.equal(unreadable.reportUrl, 'https://x.example/scan');
    const reasoned = by(buildTools(inputs({ codeScanning: { outcome: 'unavailable', reason: 'token lacks scope', url: 'u' } }))).codeql;
    assert.match(reasoned.notes.join(' '), /token lacks scope/);
    const defaulted = by(buildTools(inputs({ codeScanning: { outcome: 'ok', url: 'u' } }))).codeql;
    assert.equal(metric(defaulted, 'open'), '0');
    assert.equal(by(buildTools(inputs({ codeScanning: null }))).codeql.reportUrl, `${REPO}/security/code-scanning`);
  });

  test('the roll-up names blocked and pending, and is partial when nothing else applies', () => {
    const tool = (state: ToolStatus['state']): ToolStatus => ({ ...by(buildTools(inputs())).eslint, state });
    assert.equal(summariseTools([tool('blocked'), tool('passed')]).label, 'Blocked');
    assert.equal(summariseTools([tool('pending'), tool('passed')]).label, 'Pending');
    assert.equal(summariseTools([tool('not_run'), tool('passed')]).label, 'Partially verified');
    assert.equal(summariseTools([]).state, 'unavailable');
  });
});
