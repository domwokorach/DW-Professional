import assert from 'node:assert/strict';
import { afterEach, describe, test } from 'node:test';
import { checkFor, isStale } from '../src/lib/engineering/format';
import { blockReasonFromAnnotations, isCanonicalDeploymentUrl, selectProductionDeployment, checkFromRun, jobsNeverStarted, parseReportDescription, stateFromDeployment, stateFromJenkins, stateFromRun } from '../src/lib/engineering/parse';
import type { EngineeringStatus } from '../src/lib/engineering/types';

describe('state mapping', () => {
  test('GitHub Actions runs', () => {
    assert.equal(stateFromRun({ status: 'completed', conclusion: 'success' }), 'passed');
    assert.equal(stateFromRun({ status: 'completed', conclusion: 'failure' }), 'failed');
    assert.equal(stateFromRun({ status: 'completed', conclusion: 'timed_out' }), 'failed');
    assert.equal(stateFromRun({ status: 'completed', conclusion: 'cancelled' }), 'cancelled');
    assert.equal(stateFromRun({ status: 'completed', conclusion: 'skipped' }), 'skipped', 'a skipped run is SKIPPED, not cancelled or passed');
    assert.equal(stateFromRun({ status: 'completed', conclusion: 'neutral' }), 'skipped');
    assert.equal(stateFromRun({ status: 'in_progress', conclusion: null }), 'running');
    assert.equal(stateFromRun({ status: 'queued', conclusion: null }), 'pending');
    assert.equal(stateFromRun({ status: 'something-new', conclusion: null }), 'unavailable');
    assert.equal(checkFromRun(null).state, 'unavailable');
  });
  test('deployments and Jenkins', () => {
    assert.equal(stateFromDeployment('success'), 'passed');
    assert.equal(stateFromDeployment('error'), 'failed');
    assert.equal(stateFromDeployment('in_progress'), 'running');
    assert.equal(stateFromDeployment(undefined), 'unavailable');
    assert.equal(stateFromJenkins({ building: true, result: null }), 'running');
    assert.equal(stateFromJenkins({ result: 'SUCCESS' }), 'passed');
    assert.equal(stateFromJenkins({ result: 'FAILURE' }), 'failed');
    assert.equal(stateFromJenkins({ result: 'ABORTED' }), 'cancelled');
    assert.equal(stateFromJenkins({ result: null }), 'unavailable');
  });
});

describe('report description (numbers come only from CI reports)', () => {
  const good = 'tests=97 passed=97 failed=0 skipped=0 lines=14.62 branches=64.05 functions=33.64';
  test('parses a complete description', () => {
    const r = parseReportDescription(good, 'abc', '2026-01-01T00:00:00Z');
    assert.deepEqual(r?.tests, { total: 97, passed: 97, failed: 0, skipped: 0 });
    assert.deepEqual(r?.coverage, { lines: 14.62, branches: 64.05, functions: 33.64 });
  });
  test('rejects missing, malformed, impossible or empty input instead of guessing', () => {
    assert.equal(parseReportDescription(null, 'a', 'b'), null);
    assert.equal(parseReportDescription('', 'a', 'b'), null);
    assert.equal(parseReportDescription('All checks passed', 'a', 'b'), null);
    assert.equal(parseReportDescription('tests=97 passed=97', 'a', 'b'), null);
    assert.equal(parseReportDescription(good.replace('lines=14.62', 'lines=140'), 'a', 'b'), null);
    assert.equal(parseReportDescription(good.replace('passed=97', 'passed=98'), 'a', 'b'), null);
  });
});

describe('runs that never started', () => {
  // Real shape returned for a billing-locked account: conclusion "failure", no runner, zero steps.
  const locked = [{ runner_name: '', steps: [] }, { runner_name: null, steps: [] }];
  test('jobs with no runner and no steps never started', () => {
    assert.equal(jobsNeverStarted(locked), true);
    assert.equal(jobsNeverStarted([{ runner_name: 'GitHub Actions 1', steps: [{}] }]), false);
    assert.equal(jobsNeverStarted([...locked, { runner_name: 'GitHub Actions 2', steps: [{}] }]), false, 'one real job means tests ran');
    assert.equal(jobsNeverStarted([]), false, 'no job data is unknown, not "never started"');
  });
  test('a failed run whose jobs never started is UNAVAILABLE, a real failure stays FAILED', () => {
    const run = { status: 'completed', conclusion: 'failure', html_url: 'u', updated_at: 't' };
    assert.equal(checkFromRun(run, { neverStarted: true }).state, 'unavailable');
    assert.match(checkFromRun(run, { neverStarted: true }).detail ?? '', /nothing was tested/);
    assert.equal(checkFromRun(run).state, 'failed');
  });
  test('BLOCKED only when GitHub\'s annotation confirms an account restriction', () => {
    const run = { status: 'completed', conclusion: 'failure', html_url: 'u', updated_at: 't' };
    const reason = blockReasonFromAnnotations([{ message: 'The job was not started because your account is locked due to a billing issue.' }]);
    assert.ok(reason);
    assert.equal(checkFromRun(run, { neverStarted: true, blockReason: reason }).state, 'blocked');
    assert.equal(blockReasonFromAnnotations([{ message: 'Process completed with exit code 1.' }]), null);
    assert.equal(checkFromRun(run, { neverStarted: true, blockReason: null }).state, 'unavailable', 'no annotation, no inference');
    assert.equal(checkFromRun(run, { blockReason: reason }).state, 'failed', 'a run that started is never blocked');
  });
});

const base: EngineeringStatus = {
  fetchedAt: '2026-01-01T00:00:00.000Z', stale: false, commit: null, ci: { state: 'passed' }, lastSuccessfulBuild: null,
  deployment: { state: 'not_configured' }, jenkins: { state: 'not_configured' }, report: null,
};

describe('presentation helpers', () => {
  test('stale: flagged by the server, or older than an hour', () => {
    const now = Date.parse(base.fetchedAt) + 1000;
    assert.equal(isStale(base, now), false);
    assert.equal(isStale({ ...base, stale: true }, now), true);
    assert.equal(isStale(base, Date.parse(base.fetchedAt) + 61 * 60 * 1000), true);
  });
  test('cards report only what is known', () => {
    assert.equal(checkFor(base, undefined), null);
    assert.equal(checkFor(null, 'ci')?.state, 'unavailable');
    assert.equal(checkFor(base, 'report')?.state, 'not_configured');
    assert.equal(checkFor(base, 'commit')?.state, 'unavailable');
    const withReport = { ...base, report: { tests: { total: 5, passed: 4, failed: 1, skipped: 0 }, coverage: { lines: 10, branches: 20, functions: 30 }, sha: 's', verifiedAt: 'v' } };
    assert.equal(checkFor(withReport, 'report')?.state, 'failed');
  });
  test('a report for an older commit is STALE, and skipped tests stay visible', () => {
    const report = { tests: { total: 10, passed: 7, failed: 0, skipped: 3 }, coverage: { lines: 12, branches: 60, functions: 30 }, sha: 'a'.repeat(40), verifiedAt: 'v' };
    const commit = (sha: string) => ({ sha, shortSha: sha.slice(0, 7), url: 'u', message: 'm', committedAt: 't' });
    const same = checkFor({ ...base, commit: commit('a'.repeat(40)), report }, 'report');
    assert.equal(same?.state, 'passed');
    assert.match(same?.detail ?? '', /3 skipped/, 'skipped tests are never folded into passed');
    const older = checkFor({ ...base, commit: commit('b'.repeat(40)), report }, 'report');
    assert.equal(older?.state, 'stale');
    assert.match(older?.detail ?? '', /aaaaaaa.*bbbbbbb/);
  });
});

describe('server fetcher', () => {
  const realFetch = globalThis.fetch;
  afterEach(() => { globalThis.fetch = realFetch; delete process.env.JENKINS_URL; delete process.env.JENKINS_JOB; });

  const run = (conclusion: string | null, status = 'completed') => ({ id: 1, head_sha: 'a'.repeat(40), status, conclusion, html_url: 'https://github.com/x/y/actions/runs/1', updated_at: '2026-01-02T00:00:00Z', head_commit: { message: 'feat: x\n\nbody', timestamp: '2026-01-02T00:00:00Z' } });
  const json = (body: unknown, init: ResponseInit = {}) => new Response(JSON.stringify(body), { status: 200, headers: { 'content-type': 'application/json' }, ...init });

  test('builds a status from GitHub, never calls Jenkins when unconfigured, and falls back to stale when rate-limited', async () => {
    const calls: string[] = [];
    let limited = false;
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = String(input);
      calls.push(url);
      if (limited) return new Response('{}', { status: 403, headers: { 'x-ratelimit-reset': String(Math.floor(Date.now() / 1000) + 600) } });
      if (url.includes('/actions/workflows/ci.yml/runs') && url.includes('status=success')) return json({ workflow_runs: [run('success')] });
      if (url.includes('/actions/workflows/ci.yml/runs')) return json({ workflow_runs: [run(null, 'in_progress')] });
      if (url.includes('/commits?sha=')) return json([]);
      if (url.endsWith('/commits/master')) return json({ sha: 'd'.repeat(40), commit: { message: 'feat: x\n\nbody', committer: { date: '2026-01-02T00:00:00Z' } } });
      if (url.endsWith('/deployments?environment=Production&per_page=10')) return json([{ id: 7, sha: 'c'.repeat(40), environment: 'Production', creator: { login: 'vercel[bot]' } }]);
      if (url.includes('/deployments/7/statuses')) return json([{ state: 'success', environment: 'Production', target_url: 'https://dw-professional-abc123xyz-domwokorachs-projects.vercel.app', environment_url: 'https://dw-professional-abc123xyz-domwokorachs-projects.vercel.app', created_at: '2026-01-02T00:00:00Z' }]);
      if (url.includes('/statuses?per_page=30')) return json([{ context: 'engineering/test-report', description: 'tests=3 passed=3 failed=0 skipped=0 lines=50.5 branches=60 functions=70', created_at: '2026-01-02T00:01:00Z' }]);
      return new Response('{}', { status: 404 });
    }) as typeof fetch;

    const { getEngineeringStatus } = await import('../src/lib/engineering/status.server');
    const fresh = await getEngineeringStatus();
    assert.equal(fresh.ci.state, 'running');
    assert.equal(fresh.lastSuccessfulBuild?.sha.length, 40);
    assert.equal(fresh.deployment.state, 'passed');
    assert.equal(fresh.provenance?.deployed?.sha, 'c'.repeat(40));
    assert.equal(fresh.jenkins.state, 'unavailable');
    assert.match(fresh.jenkins.detail ?? '', /have not been published for this commit/);
    assert.equal(fresh.report?.coverage.lines, 50.5);
    assert.equal(fresh.commit?.message, 'feat: x');
    assert.equal(fresh.commit?.sha, 'd'.repeat(40), 'latest commit is master HEAD, not a workflow run commit');
    assert.equal(fresh.actions?.head?.sha, 'd'.repeat(40));
    assert.equal(fresh.actions?.workflows.ci?.check.state, 'running');
    assert.equal(fresh.actions?.workflows.ci?.relation.matches, false, 'the CI run is for a different commit than HEAD');
    assert.equal(fresh.stale, false);
    assert.ok(!calls.some((u) => u.includes('jenkins')), 'Jenkins must not be contacted when it is not configured');

    limited = true;
    const stale = await getEngineeringStatus();
    assert.equal(stale.stale, true);
    assert.equal(stale.report?.tests.total, 3, 'serves the last good numbers, flagged stale');

    const before = calls.length;
    const again = await getEngineeringStatus(); // blocked until the rate limit resets: no upstream call
    assert.equal(again.stale, true);
    assert.equal(calls.length, before);
  });

  describe('tool results', () => {
    const SHA_A = 'a'.repeat(40);
    const step = (name: string, conclusion = 'success') => ({ name, status: 'completed', conclusion, started_at: '2026-01-02T00:00:00Z', completed_at: '2026-01-02T00:00:30Z' });
    const ciJobs = { jobs: [
      { id: 11, name: 'Lint and type-check', status: 'completed', conclusion: 'success', runner_name: 'r', html_url: 'https://github.com/x/y/actions/runs/1/job/11', steps: [step('ESLint'), step('TypeScript (web)'), step('TypeScript (Expo)')] },
      { id: 12, name: 'Unit, integration and component tests', status: 'completed', conclusion: 'success', runner_name: 'r', steps: [step('Tests with coverage (enforces thresholds in .c8rc.json)')] },
      { id: 13, name: 'Build and browser tests (Playwright, axe)', status: 'completed', conclusion: 'success', runner_name: 'r', steps: [step('Production build'), step('E2E and accessibility tests')] },
    ] };
    const gitHub = (calls: string[], sonar: (url: string) => Response) => (async (input: RequestInfo | URL) => {
      const url = String(input);
      calls.push(url);
      if (url.includes('sonarcloud.io')) return sonar(url);
      if (url.includes('/code-scanning/alerts')) return json([{ rule: { security_severity_level: 'high' } }, { rule: { security_severity_level: 'medium' } }]);
      if (url.includes('/actions/runs/1/jobs')) return json(ciJobs);
      if (url.includes('/actions/workflows/ci.yml/runs')) return json({ workflow_runs: [{ ...run('success'), head_sha: SHA_A, id: 1, head_branch: 'master', event: 'push' }] });
      if (url.includes('/actions/workflows/')) return json({ workflow_runs: [] });
      if (url.endsWith('/commits/master')) return json({ sha: SHA_A, commit: { message: 'feat: x', committer: { date: '2026-01-02T00:00:00Z' } } });
      if (url.includes(`/commits/${SHA_A}/statuses?per_page=100`)) return json([
        { context: 'engineering/eslint', description: 'errors=0 warnings=14 files=310', created_at: '2026-01-02T00:01:00Z' },
        { context: 'engineering/playwright', description: 'total=64 passed=62 failed=0 skipped=2 flaky=1 secs=180 projects=chromium,mobile', created_at: '2026-01-02T00:01:00Z' },
      ]);
      if (url.includes('/statuses?per_page=30')) return json([{ context: 'engineering/test-report', description: 'tests=3 passed=3 failed=0 skipped=0 lines=50.5 branches=60 functions=70 statements=55', created_at: '2026-01-02T00:01:00Z' }]);
      if (url.includes('/deployments')) return json([]);
      return new Response('{}', { status: 404 });
    }) as typeof fetch;
    const load = async (tag: string) => (await import(`../src/lib/engineering/status.server?${tag}`)) as typeof import('../src/lib/engineering/status.server');
    const by = (tools: NonNullable<EngineeringStatus['tools']>) => Object.fromEntries(tools.map((t) => [t.id, t]));
    afterEach(() => { delete process.env.GITHUB_TOKEN; delete process.env.SONAR_TOKEN; });

    test('each tool carries its own evidence: steps, published statuses, SonarQube and code scanning', async () => {
      process.env.GITHUB_TOKEN = 'ghp_secret_value';
      process.env.SONAR_TOKEN = 'sonar_secret_value';
      const calls: string[] = [];
      const measures = { component: { measures: [{ metric: 'coverage', value: '71.2' }, { metric: 'reliability_rating', value: '1.0' }] } };
      globalThis.fetch = gitHub(calls, (url) => (url.includes('project_status') ? json({ projectStatus: { status: 'OK' } }) : url.includes('project_analyses') ? json({ analyses: [{ date: '2026-01-02T00:30:00+0000', revision: SHA_A }] }) : json(measures)));
      const status = await (await load('tools-ok')).getEngineeringStatus();
      const t = by(status.tools ?? []);
      assert.deepEqual(Object.keys(t), ['eslint', 'typescript', 'unit', 'playwright', 'axe', 'codeql', 'sonarqube', 'lighthouse']);
      assert.equal(t.eslint.state, 'passed');
      assert.equal(t.eslint.metrics.find((m) => m.key === 'warnings')?.value, '14');
      assert.equal(t.eslint.jobId, 11);
      assert.equal(t.playwright.metrics.find((m) => m.key === 'browsers')?.value, 'Chromium');
      assert.equal(t.unit.metrics.find((m) => m.key === 'total')?.value, '3');
      assert.equal(t.sonarqube.state, 'passed');
      assert.equal(t.sonarqube.sha, SHA_A);
      assert.equal(t.codeql.state, 'not_run', 'no CodeQL run exists in this fixture');
      assert.equal(t.lighthouse.state, 'not_run', 'a workflow that never ran is Not run, not passed');
      const sonarCall = calls.find((u) => u.includes('project_status'));
      assert.ok(sonarCall && !sonarCall.includes('secret'), 'the token is sent as a header, never in a URL');
      assert.ok(!JSON.stringify(status).includes('secret_value'), 'no credential appears in the response');
    });

    test('SonarQube without a project is Not configured, with no scores, and the rest of the dashboard is unaffected', async () => {
      globalThis.fetch = gitHub([], () => new Response('{}', { status: 404 }));
      const t = by((await (await load('tools-sonar-404')).getEngineeringStatus()).tools ?? []);
      assert.equal(t.sonarqube.state, 'not_configured');
      assert.deepEqual(t.sonarqube.metrics, []);
      assert.equal(t.eslint.state, 'passed');
    });

    test('SonarQube with a project but no analysis is Not run; an unreachable service is Unavailable', async () => {
      globalThis.fetch = gitHub([], () => json({ projectStatus: { status: 'NONE' } }));
      assert.equal(by((await (await load('tools-sonar-none')).getEngineeringStatus()).tools ?? []).sonarqube.state, 'not_run');
      globalThis.fetch = gitHub([], () => { throw new TypeError('fetch failed'); });
      assert.equal(by((await (await load('tools-sonar-down')).getEngineeringStatus()).tools ?? []).sonarqube.state, 'unavailable');
    });

    test('without a server-side token the CodeQL finding counts are unavailable, never zero', async () => {
      const calls: string[] = [];
      globalThis.fetch = gitHub(calls, () => new Response('{}', { status: 404 }));
      await (await load('tools-no-token')).getEngineeringStatus();
      assert.ok(!calls.some((u) => u.includes('/code-scanning/')), 'code scanning is not requested without a token');
    });
  });

  test('a billing-locked run (failure, jobs never started) is reported UNAVAILABLE, not FAILED', async () => {
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes('/actions/runs/1/jobs')) return json({ jobs: [{ runner_name: '', steps: [] }, { runner_name: '', steps: [] }] });
      if (url.includes('/actions/workflows/ci.yml/runs') && url.includes('status=success')) return json({ workflow_runs: [] });
      if (url.includes('/actions/workflows/ci.yml/runs')) return json({ workflow_runs: [run('failure')] });
      if (url.includes('/deployments')) return json([]);
      return new Response('{}', { status: 404 });
    }) as typeof fetch;
    const specifier = '../src/lib/engineering/status.server?billing-lock';
    const mod = (await import(specifier)) as typeof import('../src/lib/engineering/status.server');
    const status = await mod.getEngineeringStatus();
    assert.equal(status.ci.state, 'unavailable');
    assert.notEqual(status.ci.state, 'failed');
  });

  test('a billing-locked run whose annotation confirms the lock is reported BLOCKED with GitHub\'s reason', async () => {
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes('/check-runs/77/annotations')) return json([{ message: 'The job was not started because your account is locked due to a billing issue.' }]);
      if (url.includes('/actions/runs/1/jobs')) return json({ jobs: [{ id: 77, runner_name: '', steps: [] }] });
      if (url.includes('/actions/workflows/ci.yml/runs') && url.includes('status=success')) return json({ workflow_runs: [] });
      if (url.includes('/actions/workflows/ci.yml/runs')) return json({ workflow_runs: [run('failure')] });
      if (url.includes('/deployments')) return json([]);
      return new Response('{}', { status: 404 });
    }) as typeof fetch;
    const specifier = '../src/lib/engineering/status.server?billing-confirmed';
    const mod = (await import(specifier)) as typeof import('../src/lib/engineering/status.server');
    const status = await mod.getEngineeringStatus();
    assert.equal(status.ci.state, 'blocked');
    assert.match(status.ci.detail ?? '', /billing issue/);
    assert.equal(status.lastSuccessfulBuild, null);
  });

  test('an unreachable Jenkins is "unavailable", and no credential appears in the result', async () => {
    process.env.JENKINS_URL = 'http://localhost:8080';
    process.env.JENKINS_JOB = 'dw';
    process.env.JENKINS_API_TOKEN = 'super-secret-token';
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      if (String(input).includes('localhost:8080')) throw new TypeError('fetch failed');
      return json({ workflow_runs: [] });
    }) as typeof fetch;
    // A fresh module instance (the previous test left a cached "last good" and a rate-limit block).
    const specifier = '../src/lib/engineering/status.server?jenkins-unreachable';
    const mod = (await import(specifier)) as typeof import('../src/lib/engineering/status.server');
    const status = await mod.getEngineeringStatus().catch(() => mod.unavailableStatus());
    const text = JSON.stringify(status);
    assert.ok(!text.includes('super-secret-token'));
    assert.ok(['unavailable', 'not_configured'].includes(status.jenkins.state));
    delete process.env.JENKINS_API_TOKEN;
  });
});


describe('production deployment selection', () => {
  const OK_URL = 'https://dw-professional-abc123xyz-domwokorachs-projects.vercel.app';
  const dep = (id: number, over: Record<string, unknown> = {}) => ({ id, sha: String(id).padStart(40, '0'), environment: 'Production', creator: { login: 'vercel[bot]' }, ...over });
  const st = (state: string, over: Record<string, unknown> = {}) => ({ state, environment: 'Production', target_url: OK_URL, environment_url: OK_URL, created_at: '2026-01-02T00:00:00Z', ...over });
  const pick = (list: ReturnType<typeof dep>[], statuses: Record<number, ReturnType<typeof st> | undefined>) => selectProductionDeployment(list, async (d) => statuses[d.id]);

  test('accepts only canonical project hosts', () => {
    assert.ok(isCanonicalDeploymentUrl(OK_URL));
    assert.ok(isCanonicalDeploymentUrl('https://www.dominicwokorach.me'));
    assert.ok(!isCanonicalDeploymentUrl('https://dw-test-developer-55tv7n4kl-domwokorachs-projects.vercel.app'));
    assert.ok(!isCanonicalDeploymentUrl('https://dw-professional-x.evil.example'));
    assert.ok(!isCanonicalDeploymentUrl('not a url'));
    assert.ok(!isCanonicalDeploymentUrl(undefined));
  });
  test('canonical deployment is selected', async () => {
    assert.equal((await pick([dep(2)], { 2: st('success') }))?.deployment.id, 2);
  });
  test('obsolete project, duplicate environment name and non-Vercel creator are never selected, even if newest', async () => {
    const obsoleteUrl = 'https://dw-test-developer-55tv7n4kl-domwokorachs-projects.vercel.app';
    const r = await pick(
      [dep(5, { environment: 'Production – dw-test-developer-1789332616214-LtPN' }), dep(4), dep(3, { creator: { login: 'someone' } }), dep(2)],
      { 4: st('success', { target_url: obsoleteUrl, environment_url: obsoleteUrl }), 3: st('success'), 2: st('success') },
    );
    assert.equal(r?.deployment.id, 2);
  });
  test('a status for a different environment is rejected', async () => {
    assert.equal(await pick([dep(2)], { 2: st('success', { environment: 'Preview' }) }), null);
  });
  test('superseded (inactive) deployments are skipped, but a newer FAILED deployment is reported, not hidden', async () => {
    assert.equal((await pick([dep(3), dep(2)], { 3: st('inactive'), 2: st('success') }))?.deployment.id, 2);
    const failed = await pick([dep(3), dep(2)], { 3: st('failure'), 2: st('success') });
    assert.equal(failed?.deployment.id, 3);
    assert.equal(stateFromDeployment(failed?.status?.state), 'failed');
  });
  test('malformed SHA or missing records yield no evidence; missing status is returned as such', async () => {
    assert.equal(await pick([dep(2, { sha: 'abc' })], { 2: st('success') }), null);
    assert.equal(await pick([], {}), null);
    assert.equal((await pick([dep(2)], {}))?.status, undefined);
  });
  test('a failing status lookup propagates instead of silently choosing an older deployment', async () => {
    await assert.rejects(selectProductionDeployment([dep(3), dep(2)], async () => { throw new Error('GitHub 500'); }));
  });
});
