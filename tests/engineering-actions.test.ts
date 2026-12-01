// GitHub Actions evidence: workflow rows come from real jobs and steps, results are attributed to the commit they tested,
// and a pass for any other commit is never presented as verification of the current one.
import assert from 'node:assert/strict';
import { afterEach, describe, test } from 'node:test';
import { ciAccessibilityCheck, combineStates, overallState, relationLabel, safeTarget, targetFromJobs, verifiedCount, WORKFLOWS, workflowEvidence, type JobLike, type RunLike } from '../src/lib/engineering/actions';
import { parseReportDescription } from '../src/lib/engineering/parse';
import type { CommitRef, WorkflowEvidence } from '../src/lib/engineering/types';

const sha = (c: string) => c.repeat(40);
const ref = (c: string): CommitRef => ({ sha: sha(c), shortSha: c.repeat(7), url: `https://github.com/domwokorach/DW-Professional/commit/${sha(c)}` });
const run = (over: Partial<RunLike> = {}): RunLike => ({ id: 9, head_sha: sha('a'), head_branch: 'master', event: 'push', status: 'completed', conclusion: 'success', html_url: 'https://github.com/domwokorach/DW-Professional/actions/runs/9', run_started_at: '2026-12-01T10:00:00Z', updated_at: '2026-12-01T10:10:00Z', ...over });
const def = (key: string) => WORKFLOWS.find((w) => w.key === key) as (typeof WORKFLOWS)[number];
const NOW = Date.parse('2026-12-01T11:00:00Z');
const step = (name: string, conclusion: string | null = 'success', status = 'completed') => ({ name, status, conclusion });
const job = (name: string, steps: ReturnType<typeof step>[] = [], conclusion: string | null = 'success', status = 'completed'): JobLike => ({ id: 1, name, status, conclusion, runner_name: 'GitHub Actions 1', steps });

// Shaped like the real jobs payload of .github/workflows/ci.yml.
const ciJobs = (over: Record<string, ReturnType<typeof step>[]> = {}): JobLike[] => [
  job('Lint and type-check', over.quality ?? [step('Run npm ci'), step('ESLint'), step('TypeScript (web)'), step('TypeScript (Expo)')]),
  job('Unit, integration and component tests', over.test ?? [step('Run npm ci'), step('Tests with coverage (enforces thresholds in .c8rc.json)')]),
  job('Build and browser tests (Playwright, axe)', over.e2e ?? [step('Production build'), step('E2E and accessibility tests')]),
  job('Build design-token package and Expo bundles', over.tokens ?? [step('Run npm run package:build'), step('Expo Doctor'), step('Expo tests (jest-expo, JUnit)'), step('Expo bundles (web, iOS, Android)')]),
];

describe('CI rows come from real jobs and steps', () => {
  test('every row is derived from a matching step and carries its own state', () => {
    const ev = workflowEvidence(def('ci'), run(), { jobs: ciJobs() }, ref('a'), NOW);
    assert.deepEqual(ev.checks.map((c) => c.id), ['lint', 'types', 'tests', 'browser', 'build', 'expo-tests', 'expo', 'tokens']);
    assert.ok(ev.checks.every((c) => c.state === 'passed'));
    assert.equal(ev.check.state, 'passed');
  });
  test('one failing step fails its row without touching the others', () => {
    const ev = workflowEvidence(def('ci'), run({ conclusion: 'failure' }), { jobs: ciJobs({ e2e: [step('Production build'), step('E2E and accessibility tests', 'failure')] }) }, ref('a'), NOW);
    const by = Object.fromEntries(ev.checks.map((c) => [c.id, c.state]));
    assert.equal(by.browser, 'failed');
    assert.equal(by.build, 'passed');
    assert.equal(by.lint, 'passed');
    assert.equal(ev.check.state, 'failed', 'a failed workflow stays visible as failed');
  });
  test('type checking combines the web and Expo steps: either failing fails the row', () => {
    const ev = workflowEvidence(def('ci'), run({ conclusion: 'failure' }), { jobs: ciJobs({ quality: [step('ESLint'), step('TypeScript (web)'), step('TypeScript (Expo)', 'failure')] }) }, ref('a'), NOW);
    assert.equal(ev.checks.find((c) => c.id === 'types')?.state, 'failed');
    assert.equal(ev.checks.find((c) => c.id === 'lint')?.state, 'passed');
  });
  test('a step GitHub did not report is unavailable, never passed', () => {
    const ev = workflowEvidence(def('ci'), run(), { jobs: ciJobs({ e2e: [step('Production build')] }) }, ref('a'), NOW);
    const browser = ev.checks.find((c) => c.id === 'browser');
    assert.equal(browser?.state, 'unavailable');
    assert.match(browser?.note ?? '', /did not report/);
  });
  test('without jobs there are no rows to invent', () => {
    assert.deepEqual(workflowEvidence(def('ci'), run(), { jobs: null }, ref('a'), NOW).checks, []);
  });
  test('skipped and running steps keep their own state', () => {
    const ev = workflowEvidence(def('ci'), run({ status: 'in_progress', conclusion: null }), { jobs: ciJobs({ e2e: [step('Production build', null, 'in_progress'), step('E2E and accessibility tests', 'skipped')] }) }, ref('a'), NOW);
    const by = Object.fromEntries(ev.checks.map((c) => [c.id, c.state]));
    assert.equal(by.build, 'running');
    assert.equal(by.browser, 'skipped');
    assert.equal(ev.check.state, 'running');
  });
  test('the axe checks inside CI are exposed separately from the standalone accessibility workflow', () => {
    const ci = workflowEvidence(def('ci'), run(), { jobs: ciJobs() }, ref('a'), NOW);
    assert.equal(ciAccessibilityCheck(ci)?.label, 'Browser and accessibility tests');
    assert.equal(ciAccessibilityCheck(null), null);
    const standalone = workflowEvidence(def('accessibility'), run({ event: 'schedule' }), { jobs: [job('axe-core against https://www.dominicwokorach.me')] }, null, NOW);
    assert.equal(standalone.checks[0].label, 'axe-core audit of the live site');
    assert.equal(standalone.target, 'https://www.dominicwokorach.me');
  });
});

describe('Security rows', () => {
  test('audit, hygiene and dependency review map from their jobs; a skipped review is skipped, not passed', () => {
    const jobs = [job('Dependency audit'), job('Repository hygiene'), job('Dependency review', [], null, 'completed')].map((j, i) => (i === 2 ? { ...j, conclusion: 'skipped' } : j));
    const ev = workflowEvidence(def('security'), run(), { jobs }, ref('a'), NOW);
    assert.deepEqual(ev.checks.map((c) => [c.id, c.state]), [['audit', 'passed'], ['hygiene', 'passed'], ['review', 'skipped']]);
    assert.match(ev.checks[2].note ?? '', /pull requests only/);
  });
  test('CodeQL reports the analysis job and its date, commit and link', () => {
    const ev = workflowEvidence(def('codeql'), run(), { jobs: [job('Analyze (javascript-typescript)')] }, ref('a'), NOW);
    assert.equal(ev.checks[0].label, 'JavaScript and TypeScript analysis');
    assert.equal(ev.shortSha, 'aaaaaaa');
    assert.equal(ev.updatedAt, '2026-12-01T10:10:00Z');
    assert.match(ev.runUrl ?? '', /actions\/runs\/9$/);
  });
});

describe('attribution: a run only verifies the commit it tested', () => {
  test('a passing run for the current master commit is Passed', () => {
    const ev = workflowEvidence(def('security'), run(), { jobs: [] }, ref('a'), NOW);
    assert.equal(ev.check.state, 'passed');
    assert.equal(ev.relation.matches, true);
    assert.match(relationLabel(ev), /Tested master's latest commit \(aaaaaaa\)/);
  });
  test('a passing run for an older commit is Stale and says it does not verify the latest commit', () => {
    const ev = workflowEvidence(def('security'), run(), { jobs: [] }, ref('b'), NOW);
    assert.equal(ev.check.state, 'stale');
    assert.equal(ev.relation.matches, false);
    assert.match(ev.check.detail ?? '', /Passed for aaaaaaa; master is now at bbbbbbb/);
    assert.match(relationLabel(ev), /does not verify master's latest commit/);
  });
  test('failed, running and cancelled runs keep their state even for an older commit', () => {
    for (const [conclusion, status, state] of [['failure', 'completed', 'failed'], [null, 'in_progress', 'running'], ['cancelled', 'completed', 'cancelled']] as const) {
      assert.equal(workflowEvidence(def('security'), run({ conclusion, status }), { jobs: [] }, ref('b'), NOW).check.state, state);
    }
  });
  test('when master HEAD could not be read the pass is not claimed to be current', () => {
    const ev = workflowEvidence(def('codeql'), run(), { jobs: [] }, null, NOW);
    assert.equal(ev.relation.matches, null);
    assert.match(relationLabel(ev), /could not be confirmed/);
  });
  test('deployment verification is compared with the production commit, not master', () => {
    const ev = workflowEvidence(def('deployment'), run({ event: 'deployment_status' }), { jobs: [job('Smoke test', [step('Smoke tests against https://www.dominicwokorach.me')])] }, ref('b'), NOW);
    assert.equal(ev.check.state, 'stale');
    assert.match(ev.check.detail ?? '', /production runs bbbbbbb/);
    assert.equal(ev.target, 'https://www.dominicwokorach.me');
    assert.equal(workflowEvidence(def('deployment'), run(), { jobs: [] }, ref('a'), NOW).check.state, 'passed');
  });
  test('the accessibility audit tests a live URL, so it is not tied to a commit, but an old schedule is stale', () => {
    const fresh = workflowEvidence(def('accessibility'), run(), { jobs: [] }, ref('b'), NOW);
    assert.equal(fresh.check.state, 'passed');
    assert.equal(fresh.relation.to, 'none');
    assert.match(relationLabel(fresh), /not tied to a commit/);
    const old = workflowEvidence(def('accessibility'), run({ updated_at: '2026-11-01T00:00:00Z' }), { jobs: [] }, ref('b'), NOW);
    assert.equal(old.check.state, 'stale');
  });
  test('no run at all is unavailable', () => {
    const ev = workflowEvidence(def('ci'), null, { jobs: null }, ref('a'), NOW);
    assert.equal(ev.check.state, 'unavailable');
    assert.equal(ev.sha, null);
  });
  test('a run whose jobs never started is unavailable or blocked, never failed, and the account text only appears when GitHub confirmed it', () => {
    const jobs = [{ id: 5, name: 'x', runner_name: '', steps: [] }];
    assert.equal(workflowEvidence(def('ci'), run({ conclusion: 'failure' }), { jobs }, ref('a'), NOW).check.state, 'unavailable');
    const blocked = workflowEvidence(def('ci'), run({ conclusion: 'failure' }), { jobs, annotations: [{ message: 'Your account is locked due to a billing issue.' }] }, ref('a'), NOW);
    assert.equal(blocked.check.state, 'blocked');
  });
});

describe('summary helpers', () => {
  const wf = (state: WorkflowEvidence['check']['state']): WorkflowEvidence => ({ ...workflowEvidence(def('ci'), run(), { jobs: [] }, ref('a'), NOW), check: { state } });
  const all = (states: WorkflowEvidence['check']['state'][]) => ({ ci: wf(states[0]), accessibility: wf(states[1]), security: wf(states[2]), codeql: wf(states[3]), deployment: wf(states[4]) });
  test('the worst workflow decides the overall state, so one failure is never averaged away', () => {
    assert.equal(overallState(all(['passed', 'passed', 'passed', 'passed', 'passed'])), 'passed');
    assert.equal(overallState(all(['passed', 'passed', 'failed', 'passed', 'passed'])), 'failed');
    assert.equal(overallState(all(['passed', 'stale', 'passed', 'passed', 'passed'])), 'stale');
    assert.equal(overallState({ ...all(['passed', 'passed', 'passed', 'passed', 'passed']), codeql: null }), 'unavailable');
  });
  test('only passed workflows count as verified', () => {
    assert.deepEqual(verifiedCount(all(['passed', 'stale', 'failed', 'unavailable', 'passed'])), { verified: 2, total: 5 });
  });
  test('combineStates orders by severity and treats empty as unavailable', () => {
    assert.equal(combineStates([]), 'unavailable');
    assert.equal(combineStates(['passed', 'skipped']), 'skipped');
    assert.equal(combineStates(['passed', 'running', 'failed']), 'failed');
    assert.equal(combineStates(['passed', 'passed']), 'passed');
  });
});

describe('targets', () => {
  test('safeTarget keeps http(s) origins and drops credentials and other schemes', () => {
    assert.equal(safeTarget('https://www.dominicwokorach.me/'), 'https://www.dominicwokorach.me');
    assert.equal(safeTarget('https://www.dominicwokorach.me/path),'), 'https://www.dominicwokorach.me/path');
    assert.equal(safeTarget('https://user:secret@example.com'), null);
    assert.equal(safeTarget('javascript:alert(1)'), null);
    assert.equal(safeTarget('not a url'), null);
    assert.equal(safeTarget(null), null);
  });
  test('the target is read from the real job or step name', () => {
    assert.equal(targetFromJobs([job('axe-core against https://example.test')]), 'https://example.test');
    assert.equal(targetFromJobs([job('Smoke test', [step('Smoke tests against https://dw-professional.vercel.app')])]), 'https://dw-professional.vercel.app');
    assert.equal(targetFromJobs([job('Smoke test')]), null);
  });
});

describe('the engineering/test-report description', () => {
  const D = 'tests=577 passed=577 failed=0 skipped=0 lines=80.55 branches=84.89 functions=84.29';
  test('parses the published numbers, with statements optional', () => {
    const r = parseReportDescription(D, sha('a'), '2026-12-01T00:00:00Z', { state: 'success', targetUrl: 'https://github.com/domwokorach/DW-Professional/actions/runs/46729553948' });
    assert.deepEqual(r?.tests, { total: 577, passed: 577, failed: 0, skipped: 0 });
    assert.deepEqual(r?.coverage, { lines: 80.55, branches: 84.89, functions: 84.29 });
    assert.equal(r?.coverage.statements, undefined, 'a metric that was not published stays absent');
    assert.equal(r?.published, 'success');
    assert.match(r?.runUrl ?? '', /runs\/46729553948$/);
    assert.equal(parseReportDescription(`${D} statements=80.2`, sha('a'), 'x')?.coverage.statements, 80.2);
  });
  test('rejects partial, invalid and foreign-link reports', () => {
    assert.equal(parseReportDescription('tests=1 passed=1', sha('a'), 'x'), null);
    assert.equal(parseReportDescription(`${D} statements=140`, sha('a'), 'x'), null);
    assert.equal(parseReportDescription(D.replace('passed=577', 'passed=600'), sha('a'), 'x'), null);
    assert.equal(parseReportDescription(D, sha('a'), 'x', { targetUrl: 'https://evil.example/actions/runs/1' })?.runUrl, null);
    assert.equal(parseReportDescription(D, sha('a'), 'x', { state: 'failure' })?.published, 'failure');
  });
});

describe('server: independent attribution, public evidence and credentials', () => {
  const realFetch = globalThis.fetch;
  afterEach(() => { globalThis.fetch = realFetch; delete process.env.GITHUB_TOKEN; });
  const json = (body: unknown) => new Response(JSON.stringify(body), { status: 200, headers: { 'content-type': 'application/json' } });
  const HEAD = sha('d');
  const OLD = sha('a');

  function mock(opts: { headFails?: boolean; seen?: string[] } = {}) {
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      opts.seen?.push(`${url}|${(init?.headers as Record<string, string> | undefined)?.Authorization ?? ''}`);
      if (url.endsWith('/commits/master')) return opts.headFails ? new Response('{}', { status: 500 }) : json({ sha: HEAD, commit: { message: 'feat: head\n\nbody', committer: { date: '2026-12-01T09:00:00Z' } } });
      const m = /\/actions\/workflows\/([a-z-]+)\.yml\/runs/.exec(url);
      if (m && m[1] === 'deployment-verification') {
        const skipped = { id: 5, head_sha: HEAD, head_branch: 'master', event: 'deployment_status', status: 'completed', conclusion: 'skipped', html_url: 'https://github.com/domwokorach/DW-Professional/actions/runs/5', updated_at: '2026-12-01T10:30:00Z' };
        return json({ workflow_runs: [skipped, { ...skipped, id: 4, conclusion: 'success', updated_at: '2026-12-01T10:20:00Z', html_url: 'https://github.com/domwokorach/DW-Professional/actions/runs/4' }] });
      }
      if (m) return json({ workflow_runs: [{ id: 1, head_sha: m[1] === 'security' ? HEAD : OLD, head_branch: 'master', event: 'push', status: 'completed', conclusion: 'success', html_url: `https://github.com/domwokorach/DW-Professional/actions/runs/${m[1].length}`, updated_at: '2026-12-01T10:00:00Z' }] });
      if (url.includes('/actions/runs/') && url.includes('/jobs')) return json({ jobs: [{ id: 2, name: 'Dependency audit', status: 'completed', conclusion: 'success', runner_name: 'r', steps: [] }] });
      if (url.includes('/deployments')) return json([]);
      if (url.includes('/statuses?per_page=30')) return json([{ context: 'engineering/test-report', state: 'success', description: 'tests=10 passed=10 failed=0 skipped=0 lines=81 branches=82 functions=83', created_at: '2026-12-01T10:05:00Z', target_url: 'https://github.com/domwokorach/DW-Professional/actions/runs/1' }]);
      return new Response('{}', { status: 404 });
    }) as typeof fetch;
  }

  test('HEAD is read from master, so a workflow run for an older commit is Stale rather than current', async () => {
    mock();
    const specifier = '../src/lib/engineering/status.server?attribution';
    const mod = (await import(specifier)) as typeof import('../src/lib/engineering/status.server');
    const s = await mod.getEngineeringStatus();
    assert.equal(s.commit?.sha, HEAD);
    assert.equal(s.actions?.head?.sha, HEAD);
    assert.equal(s.actions?.workflows.security?.check.state, 'passed', 'security ran on HEAD');
    assert.equal(s.actions?.workflows.ci?.check.state, 'stale', 'CI ran on an older commit');
    assert.equal(s.actions?.workflows.codeql?.relation.matches, false);
    assert.equal(s.actions?.workflows.security?.checks.length, 3);
    assert.equal(s.sources?.githubActions, true);
  });
  test('a skipped deployment_status run (pending deploy) does not hide the real verification run', async () => {
    mock();
    const specifier = '../src/lib/engineering/status.server?skipped-deploy';
    const mod = (await import(specifier)) as typeof import('../src/lib/engineering/status.server');
    const s = await mod.getEngineeringStatus();
    assert.match(s.actions?.workflows.deployment?.runUrl ?? '', /runs\/4$/);
    assert.notEqual(s.actions?.workflows.deployment?.check.state, 'skipped');
  });
  test('the test report is attributed to the commit CI ran for, and thresholds come from .c8rc.json', async () => {
    mock();
    const specifier = '../src/lib/engineering/status.server?report';
    const mod = (await import(specifier)) as typeof import('../src/lib/engineering/status.server');
    const s = await mod.getEngineeringStatus();
    assert.equal(s.report?.sha, OLD);
    assert.equal(s.report?.tests.passed, 10);
    assert.equal(s.report?.published, 'success');
    const rc = JSON.parse((await import('node:fs')).readFileSync('.c8rc.json', 'utf8')) as Record<string, number>;
    assert.deepEqual(s.actions?.thresholds, { lines: rc.lines, branches: rc.branches, functions: rc.functions, statements: rc.statements });
  });
  test('when HEAD cannot be read there is no latest commit and no run is called current', async () => {
    mock({ headFails: true });
    const specifier = '../src/lib/engineering/status.server?no-head';
    const mod = (await import(specifier)) as typeof import('../src/lib/engineering/status.server');
    const s = await mod.getEngineeringStatus();
    assert.equal(s.commit, null, 'a run commit is never substituted for HEAD');
    assert.equal(s.actions?.head, null);
    assert.equal(s.actions?.workflows.security?.relation.matches, null);
  });
  test('GITHUB_TOKEN stays server-side: it authorises GitHub calls and appears nowhere in the response', async () => {
    process.env.GITHUB_TOKEN = 'ghp_SECRET_TOKEN_VALUE';
    const seen: string[] = [];
    mock({ seen });
    const specifier = '../src/lib/engineering/status.server?token';
    const mod = (await import(specifier)) as typeof import('../src/lib/engineering/status.server');
    const s = await mod.getEngineeringStatus();
    assert.ok(seen.every((c) => c.endsWith('Bearer ghp_SECRET_TOKEN_VALUE')), 'every GitHub call is authorised server-side');
    assert.doesNotMatch(JSON.stringify(s), /ghp_|SECRET_TOKEN|Bearer|JENKINS_API_TOKEN/);
  });
  test('the route is cached, rate limited and returns the shared typed model', async () => {
    mock();
    const { GET } = await import('../src/app/api/engineering/status/route');
    const res = await GET(new Request('http://localhost/api/engineering/status', { headers: { 'x-forwarded-for': '203.0.113.9' } }));
    assert.equal(res.status, 200);
    assert.match(res.headers.get('cache-control') ?? '', /s-maxage=300/);
    const body = (await res.json()) as { actions: { workflows: Record<string, unknown> }; sources: Record<string, boolean> };
    assert.deepEqual(Object.keys(body.actions.workflows).sort(), ['accessibility', 'ci', 'codeql', 'deployment', 'security']);
    assert.deepEqual(Object.keys(body.sources).sort(), ['githubActions', 'jenkins', 'vercel']);
  });
});
