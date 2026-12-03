import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { WORKFLOWS, workflowEvidence, type JobLike, type RunLike } from '../src/lib/engineering/actions';
import { buildTools, CONTEXTS, freshnessOf, parsePairs, summariseTools, TOOL_ORDER, UNIT_FRAMEWORK, type ToolInputs } from '../src/lib/engineering/tools';
import type { CommitRef, TestReport, ToolStatus, WorkflowKey } from '../src/lib/engineering/types';

const sha = (c: string) => c.repeat(40);
const ref = (c: string): CommitRef => ({ sha: sha(c), shortSha: c.repeat(7), url: `https://github.com/domwokorach/DW-Professional/commit/${sha(c)}` });
const REPO = 'https://github.com/domwokorach/DW-Professional';
const def = (key: WorkflowKey) => WORKFLOWS.find((w) => w.key === key)!;
const run = (id: number, c = 'a', over: Partial<RunLike> = {}): RunLike => ({
  id, head_sha: sha(c), head_branch: 'master', event: 'push', status: 'completed', conclusion: 'success',
  html_url: `${REPO}/actions/runs/${id}`, run_started_at: '2026-12-01T10:00:00Z', updated_at: '2026-12-01T10:10:00Z', ...over,
});
const step = (name: string, conclusion: string | null = 'success', status = 'completed', seconds = 30) => ({
  name, status, conclusion, started_at: '2026-12-01T10:01:00Z',
  completed_at: new Date(Date.parse('2026-12-01T10:01:00Z') + seconds * 1000).toISOString(),
});
const job = (id: number, name: string, steps: ReturnType<typeof step>[], conclusion: string | null = 'success', status = 'completed'): JobLike => ({
  id, name, status, conclusion, runner_name: 'GitHub Actions 1', html_url: `${REPO}/actions/runs/1/job/${id}`,
  started_at: '2026-12-01T10:00:00Z', completed_at: '2026-12-01T10:05:00Z', steps,
});
const ciJobs = (testStep = step('Tests with coverage (enforces thresholds in .c8rc.json)')): JobLike[] => [
  job(11, 'Lint and type-check', [
    step('ESLint', 'success', 'completed', 42),
    step('TypeScript (web)', 'success', 'completed', 18),
    step('TypeScript (Expo)'),
  ]),
  job(12, 'Unit, integration and component tests', [testStep]),
  job(13, 'Build and browser tests (Playwright, axe)', [
    step('Production build'),
    step('E2E and accessibility tests', 'success', 'completed', 210),
  ]),
];
const ev = (key: WorkflowKey, r: RunLike | null, jobs: JobLike[] | null, reference: CommitRef | null = ref('a')) =>
  workflowEvidence(def(key), r, { jobs }, reference, Date.parse('2026-12-01T11:00:00Z'));
const st = (context: string, description: string, state = 'success') => ({ context, state, description, created_at: '2026-12-01T10:08:00Z' });
const report: TestReport = {
  tests: { total: 120, passed: 118, failed: 0, skipped: 2 },
  coverage: { lines: 81.2, branches: 80.5, functions: 86.1, statements: 80.9 },
  sha: sha('a'), verifiedAt: '2026-12-01T10:08:00Z', runUrl: `${REPO}/actions/runs/1`, published: 'success',
};
const inputs = ({ workflows: workflowOverrides, ...over }: Partial<ToolInputs> = {}): ToolInputs => ({
  ...over,
  head: Object.hasOwn(over, 'head') ? over.head ?? null : ref('a'),
  workflows: {
    ci: ev('ci', run(1), ciJobs()),
    security: ev('security', run(2), []),
    codeql: ev('codeql', run(3), [job(31, 'Analyze (javascript-typescript)', [])]),
    lighthouse: ev('lighthouse', run(4), [job(41, 'Lighthouse CI', [])]),
    sonar: ev('sonar', run(5), [job(51, 'SonarQube quality gate', [])]),
    ...workflowOverrides,
  },
  report: over.report === undefined ? report : over.report,
  statuses: over.statuses ?? {
    [sha('a')]: [
      st(CONTEXTS.eslint, 'errors=0 warnings=14 files=310'),
      st(CONTEXTS.typescript, 'errors=0 files=0'),
      st('engineering/lighthouse-mobile', 'perf=92 a11y=95 bp=96 seo=100 lcp=1500 tbt=20 fcp=600 cls=0.01'),
      st('engineering/lighthouse-desktop', 'perf=99 a11y=100 bp=100 seo=100 lcp=800 tbt=0 fcp=400 cls=0'),
    ],
  },
  codeScanning: over.codeScanning === undefined
    ? { outcome: 'ok', open: 3, critical: 0, high: 0, url: `${REPO}/security/code-scanning` }
    : over.codeScanning,
});
const by = (tools: ToolStatus[]) => Object.fromEntries(tools.map((tool) => [tool.id, tool])) as Record<ToolStatus['id'], ToolStatus>;
const metric = (tool: ToolStatus, key: string) => tool.metrics.find((item) => item.key === key)?.value;

describe('six engineering tools', () => {
  test('buildTools returns the supported tools in dashboard order', () => {
    const tools = buildTools(inputs());
    assert.deepEqual(tools.map((tool) => tool.id), TOOL_ORDER);
    assert.deepEqual(tools.map((tool) => tool.name), ['ESLint', 'TypeScript', UNIT_FRAMEWORK, 'CodeQL', 'SonarQube', 'Lighthouse CI']);
  });

  test('parsePairs reads key=value tokens and ignores unrelated text', () => {
    assert.deepEqual(parsePairs('errors=0 warnings=14 files=310 noise'), { errors: '0', warnings: '14', files: '310' });
    assert.deepEqual(parsePairs(null), {});
  });
});

describe('ESLint and TypeScript evidence', () => {
  test('uses the specific CI steps and matching commit-status counts', () => {
    const tools = by(buildTools(inputs()));
    assert.equal(tools.eslint.state, 'passed');
    assert.equal(metric(tools.eslint, 'errors'), '0');
    assert.equal(metric(tools.eslint, 'warnings'), '14');
    assert.equal(tools.eslint.sha, sha('a'));
    assert.equal(tools.eslint.durationMs, 42_000);
    assert.equal(tools.eslint.jobId, 11);
    assert.equal(tools.typescript.state, 'passed');
    assert.equal(metric(tools.typescript, 'errors'), '0');
    assert.equal(tools.typescript.items[0]?.state, 'passed');
  });

  test('a failing TypeScript step does not fail ESLint', () => {
    const ci = ev('ci', run(1, 'a', { conclusion: 'failure' }), [
      job(11, 'Lint and type-check', [step('ESLint'), step('TypeScript (web)', 'failure'), step('TypeScript (Expo)')], 'failure'),
    ]);
    const tools = by(buildTools(inputs({ workflows: { ci } })));
    assert.equal(tools.typescript.state, 'failed');
    assert.equal(tools.eslint.state, 'passed');
  });

  test('a published lint error count overrides a passing step; missing counts are not invented', () => {
    const failing = inputs();
    failing.statuses[sha('a')] = [st(CONTEXTS.eslint, 'errors=3 warnings=0 files=10')];
    assert.equal(by(buildTools(failing)).eslint.state, 'failed');

    const missing = by(buildTools(inputs({ statuses: {} }))).eslint;
    assert.equal(missing.state, 'passed');
    assert.equal(metric(missing, 'errors'), 'Not published');
    assert.match(missing.notes.join(' '), /none were published/);
  });
});

describe('commit freshness and workflow states', () => {
  test('passing results for an older master commit are stale', () => {
    const tools = by(buildTools(inputs({ head: ref('c') })));
    for (const id of TOOL_ORDER) {
      assert.equal(tools[id].state, 'stale', id);
      assert.equal(tools[id].freshness, 'stale');
    }
    assert.match(tools.eslint.reason ?? '', /master is now at ccccccc/);
  });

  test('unknown master identity stays unknown', () => {
    const tools = by(buildTools(inputs({ head: null })));
    assert.equal(tools.eslint.freshness, 'unknown');
    assert.equal(freshnessOf(null, ref('a')), 'unknown');
    assert.equal(freshnessOf(sha('a'), ref('a')), 'current');
  });

  test('a running test step stays running without changing the lint result', () => {
    const ci = ev('ci', run(1, 'a', { status: 'in_progress', conclusion: null }), ciJobs(step(
      'Tests with coverage (enforces thresholds in .c8rc.json)', null, 'in_progress',
    )));
    const tools = by(buildTools(inputs({ workflows: { ci } })));
    assert.equal(tools.unit.state, 'running');
    assert.equal(tools.eslint.state, 'passed');
  });

  test('missing workflow evidence is unavailable, not passed', () => {
    const tools = by(buildTools(inputs({ workflows: { ci: null, codeql: null } })));
    for (const id of ['eslint', 'typescript', 'unit', 'codeql'] as const) assert.equal(tools[id].state, 'unavailable');
  });
});

describe('test report and CodeQL evidence', () => {
  test('test counts and coverage are taken from the report for the same commit', () => {
    const tool = by(buildTools(inputs())).unit;
    assert.deepEqual(
      ['total', 'passed', 'failed', 'skipped', 'statements', 'branches', 'functions', 'lines'].map((key) => metric(tool, key)),
      ['120', '118', '0', '2', '80.9%', '80.5%', '86.1%', '81.2%'],
    );
    assert.equal(tool.state, 'passed');
    assert.equal(tool.durationMs, 30_000);
    assert.equal(tool.reportUrl, report.runUrl);
  });

  test('a failed report status fails the test tool even when the step passes', () => {
    const tool = by(buildTools(inputs({ report: { ...report, published: 'failure' } }))).unit;
    assert.equal(tool.state, 'failed');
  });

  test('CodeQL findings stay distinct from workflow success', () => {
    const tool = by(buildTools(inputs())).codeql;
    assert.equal(tool.state, 'passed');
    assert.equal(metric(tool, 'open'), '3');
    assert.equal(metric(tool, 'critical'), '0');

    const findings = by(buildTools(inputs({
      codeScanning: { outcome: 'ok', open: 5, critical: 1, high: 1, url: `${REPO}/security/code-scanning` },
    }))).codeql;
    assert.equal(findings.state, 'failed');
    assert.match(findings.reason ?? '', /2 open critical or high/);
  });

  test('unknown CodeQL findings are not reported as zero', () => {
    const tool = by(buildTools(inputs({
      codeScanning: { outcome: 'unavailable', reason: 'permission unavailable', url: `${REPO}/security/code-scanning` },
    }))).codeql;
    assert.equal(tool.state, 'passed');
    assert.equal(metric(tool, 'open'), 'Not published');
    assert.match(tool.notes.join(' '), /does not imply zero vulnerabilities/);
  });
});

describe('Lighthouse evidence', () => {
  test('mobile and desktop scores are attributed to the CI commit', () => {
    const tool = by(buildTools(inputs())).lighthouse;
    assert.equal(tool.state, 'passed');
    assert.equal(tool.items.length, 2);
    assert.equal(tool.items[0]?.state, 'passed');
    assert.equal(metric(tool, 'mobile-performance'), '92%');
    assert.equal(metric(tool, 'desktop-accessibility'), '100%');
  });

  test('a failed profile status makes the Lighthouse tool fail', () => {
    const i = inputs();
    i.statuses[sha('a')] = [
      st('engineering/lighthouse-mobile', 'perf=40 a11y=80 bp=70 seo=90', 'failure'),
      st('engineering/lighthouse-desktop', 'perf=99 a11y=100 bp=100 seo=100'),
    ];
    assert.equal(by(buildTools(i)).lighthouse.state, 'failed');
  });
});

describe('tool summary', () => {
  test('only passed evidence counts as verified and any failed tool fails the summary', () => {
    const tools = by(buildTools(inputs()));
    const summary = summariseTools(Object.values(tools));
    assert.equal(summary.total, 6);
    assert.equal(summary.verified, 6);
    assert.equal(summary.state, 'passed');

    tools.codeql.state = 'failed';
    const failing = summariseTools(Object.values(tools));
    assert.equal(failing.verified, 5);
    assert.equal(failing.state, 'failed');
  });

  test('stale or absent evidence never becomes a passing summary', () => {
    const stale = buildTools(inputs({ head: ref('c') }));
    assert.notEqual(summariseTools(stale).state, 'passed');

    const none = buildTools(inputs({ workflows: { ci: null, codeql: null, sonar: null, lighthouse: null } }));
    assert.equal(summariseTools(none).state, 'unavailable');
  });
});
