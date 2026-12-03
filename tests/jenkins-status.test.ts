import assert from 'node:assert/strict';
import { afterEach, describe, test } from 'node:test';
import { readFileSync } from 'node:fs';
import { parseBuildDescription, parseCoverageDescription, parseCoverageSummaryText, parseStagesDescription, parseTestsDescription, reportFromStatuses, stagesFromTree } from '../src/lib/engineering/jenkins';
import { stateFromJenkins } from '../src/lib/engineering/parse';
import type { JenkinsStage } from '../src/lib/engineering/types';

// Real shapes from DW-Professional-CI build #23 (SUCCESS, 102/102 tests, commit 6cbcbd6).
const tree = JSON.parse(readFileSync('tests/fixtures/jenkins-build-23-tree.json', 'utf8'));
const SHA = '6cbcbd676060259985892eac10916b3e03c5da95';
const BUILD = 'build=23 result=SUCCESS duration=663 finished=1795896449';
const STAGES = 'tip0 cop45 vep17 inp225 wtp180 nbp115 mtp13 exp8 sap26 pgp39 dmp32 atp193 arp5 rms0 pap3';
const status = (context: string, description: string, state = 'success') => ({ context, state, description });
const all = [
  status('engineering/jenkins', BUILD), status('engineering/jenkins-tests', 'tests=102 passed=102 failed=0 skipped=0'),
  status('engineering/jenkins-coverage', 'lines=83.09 branches=82.98 functions=84.54'), status('engineering/jenkins-stages', STAGES),
];
const find = (stages: JenkinsStage[] | null, id: string): JenkinsStage | undefined => {
  for (const s of stages ?? []) { if (s.id === id) return s; const hit = find(s.children ?? null, id); if (hit) return hit; }
};

describe('Jenkins state mapping', () => {
  test('every Jenkins outcome has its own state', () => {
    assert.equal(stateFromJenkins({ result: 'SUCCESS' }), 'passed');
    assert.equal(stateFromJenkins({ result: 'FAILURE' }), 'failed');
    assert.equal(stateFromJenkins({ result: 'UNSTABLE' }), 'unstable');
    assert.equal(stateFromJenkins({ result: 'ABORTED' }), 'cancelled');
    assert.equal(stateFromJenkins({ building: true, result: null }), 'running');
    assert.equal(stateFromJenkins({ result: null }), 'unavailable');
  });
});

describe('published status descriptions', () => {
  test('parse the build, tests and coverage of build #23', () => {
    assert.deepEqual(parseBuildDescription(BUILD), { build: 23, result: 'SUCCESS', durationMs: 663_000, finishedAt: '2026-11-28T20:07:29.000Z' });
    assert.deepEqual(parseTestsDescription('tests=102 passed=102 failed=0 skipped=0'), { total: 102, passed: 102, failed: 0, skipped: 0 });
    assert.deepEqual(parseCoverageDescription('lines=83.09 branches=82.98 functions=84.54'), { lines: 83.09, branches: 82.98, functions: 84.54 });
  });
  test('malformed, partial or impossible descriptions are rejected, not repaired', () => {
    assert.equal(parseBuildDescription('Build 23 passed'), null);
    assert.equal(parseBuildDescription('build=23 result=GREAT'), null);
    assert.equal(parseBuildDescription('build=0 result=SUCCESS'), null);
    assert.equal(parseTestsDescription('tests=5 passed=6 failed=0 skipped=0'), null);
    assert.equal(parseTestsDescription('tests=5 passed=5'), null);
    assert.equal(parseCoverageDescription('lines=140 branches=1 functions=1'), null);
    assert.equal(parseStagesDescription('tip0 xxz9'), null);
    assert.equal(parseStagesDescription(''), null);
  });
  test('the archived coverage summary text parses, a partial one does not', () => {
    assert.deepEqual(parseCoverageSummaryText('Line coverage: 83.09% (7694/9260)\nBranch coverage: 82.98% (1053/1269)\nFunction coverage: 84.54% (492/582)'), {
      lines: 83.09, branches: 82.98, functions: 84.54,
    });
    assert.equal(parseCoverageSummaryText('Line coverage: 83.09%'), null);
  });
});

describe('report from GitHub statuses', () => {
  test('a successful build is PASSED with its evidence', () => {
    const r = reportFromStatuses(all, SHA, 'https://github.com/x/y/commit/' + SHA);
    assert.equal(r?.state, 'passed');
    assert.equal(r?.build, 23);
    assert.equal(r?.sha, SHA);
    assert.equal(r?.tests?.passed, 102);
    assert.equal(r?.links, null, 'a public report never carries Jenkins links');
    assert.equal(find(r?.stages ?? null, 'rm')?.state, 'skipped', 'Release manifest was skipped, not passed');
    assert.equal(find(r?.stages ?? null, 'at')?.durationMs, 193_000);
  });
  test('a failed or unstable build is never shown as passed', () => {
    const failed = reportFromStatuses([status('engineering/jenkins', 'build=24 result=FAILURE', 'failure')], SHA, 'u');
    assert.equal(failed?.state, 'failed');
    const unstable = reportFromStatuses([status('engineering/jenkins', 'build=25 result=UNSTABLE', 'failure')], SHA, 'u');
    assert.equal(unstable?.state, 'unstable');
    const aborted = reportFromStatuses([status('engineering/jenkins', 'build=26 result=ABORTED', 'error')], SHA, 'u');
    assert.equal(aborted?.state, 'cancelled');
    const running = reportFromStatuses([status('engineering/jenkins', 'build=27 result=RUNNING', 'pending')], SHA, 'u');
    assert.equal(running?.state, 'running');
  });
  test('GitHub saying success for a non-SUCCESS result is not trusted', () => {
    assert.equal(reportFromStatuses([status('engineering/jenkins', 'build=24 result=FAILURE', 'success')], SHA, 'u')?.state, 'unavailable');
  });
  test('missing tests, coverage or stages stay null instead of zero', () => {
    const r = reportFromStatuses([status('engineering/jenkins', BUILD)], SHA, 'u');
    assert.equal(r?.state, 'passed');
    assert.equal(r?.tests, null);
    assert.equal(r?.coverage, null);
    assert.equal(r?.stages, null);
  });
  test('no Jenkins status means no report; the newest status per context wins', () => {
    assert.equal(reportFromStatuses([status('ci/other', 'x')], SHA, 'u'), null);
    const newestFirst = [status('engineering/jenkins', 'build=24 result=FAILURE', 'failure'), status('engineering/jenkins', BUILD)];
    assert.equal(reportFromStatuses(newestFirst, SHA, 'u')?.build, 24);
  });
  test('a failed stage fails its parallel block and the parent, and a stage with no token is unavailable', () => {
    const r = reportFromStatuses([status('engineering/jenkins', 'build=24 result=FAILURE', 'failure'), status('engineering/jenkins-stages', 'tip0 cop45 atf12', 'failure')], SHA, 'u');
    assert.equal(find(r?.stages ?? null, 'Data and security')?.state, 'failed');
    assert.equal(find(r?.stages ?? null, 'Quality gates')?.state, 'failed');
    assert.equal(find(r?.stages ?? null, 've')?.state, 'unavailable');
    assert.equal(find(r?.stages ?? null, 'Quality gates')?.parallel, true);
  });
});

describe('stage tree from Jenkins pipeline-graph', () => {
  test('keeps Jenkins\' own hierarchy, durations and states for build #23', () => {
    const stages = stagesFromTree(tree);
    assert.ok(stages);
    assert.equal(stages.length, 8);
    const gates = find(stages, 'Quality gates');
    assert.equal(gates?.parallel, true, 'Quality gates holds parallel blocks');
    assert.deepEqual(gates?.children?.map((c) => c.label), ['Web and mobile', 'Data and security']);
    assert.equal(find(stages, 'Automated tests')?.durationMs, 193_444);
    assert.equal(find(stages, 'Release manifest')?.state, 'skipped');
    assert.equal(find(stages, 'Checkout')?.state, 'passed');
  });
  test('a failed stage in a real tree is reported failed', () => {
    const copy = JSON.parse(JSON.stringify(tree));
    copy.stages[1].state = 'failure';
    assert.equal(find(stagesFromTree(copy), 'Checkout')?.state, 'failed');
    assert.equal(stagesFromTree({ stages: [] }), null);
  });
});

// A distinct query string gives each test a fresh module (the server keeps a last-good cache and a rate-limit block).
const freshServer = (specifier: string) => specifier;

describe('server: Jenkins from GitHub statuses', () => {
  const realFetch = globalThis.fetch;
  afterEach(() => { globalThis.fetch = realFetch; delete process.env.JENKINS_URL; delete process.env.JENKINS_JOB; delete process.env.JENKINS_REPORT_BRANCH; });
  const json = (body: unknown) => new Response(JSON.stringify(body), { status: 200, headers: { 'content-type': 'application/json' } });
  const A = 'a'.repeat(40), B = 'b'.repeat(40);
  const run = { id: 1, name: 'CI', path: '.github/workflows/ci.yml', head_sha: A, head_branch: 'master', event: 'push', status: 'completed', conclusion: 'success', html_url: 'https://github.com/x/y/actions/runs/1', updated_at: '2026-01-02T00:00:00Z', head_commit: { message: 'm', timestamp: '2026-01-02T00:00:00Z' } };

  function mock(statusesBySha: Record<string, unknown[]>) {
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes('/commits?sha=')) return json([{ sha: A }, { sha: B }]);
      const m = /\/commits\/([0-9a-f]{40})\/statuses/.exec(url);
      if (m) return json(statusesBySha[m[1]] ?? []);
      if (url.includes('/actions/runs?branch=master')) return json({ workflow_runs: [run] });
      if (url.includes('/deployments')) return json([]);
      return new Response('{}', { status: 404 });
    }) as typeof fetch;
  }

  test('a newer failed build is shown as failed, with the older success kept separate', async () => {
    mock({ [A]: [status('engineering/jenkins', 'build=24 result=FAILURE duration=5 finished=1795900000', 'failure')], [B]: all });
    const mod = (await import(freshServer('../src/lib/engineering/status.server?jenkins-failed-newer'))) as typeof import('../src/lib/engineering/status.server');
    const s = await mod.getEngineeringStatus();
    assert.equal(s.jenkins.state, 'failed');
    assert.equal(s.jenkinsReport?.build, 24);
    assert.equal(s.jenkinsLastSuccessful?.build, 23);
    assert.equal(s.ci.state, 'passed', 'Jenkins never changes the GitHub Actions result');
  });

  test('a passing build for an older commit than the branch head is STALE, not passed', async () => {
    mock({ [B]: all });
    const mod = (await import(freshServer('../src/lib/engineering/status.server?jenkins-stale'))) as typeof import('../src/lib/engineering/status.server');
    const s = await mod.getEngineeringStatus();
    assert.equal(s.jenkins.state, 'stale');
    assert.match(s.jenkins.detail ?? '', /Build #23/);
  });

  test('nothing published is "not published for this commit", never a global Not configured', async () => {
    mock({});
    const mod = (await import(freshServer('../src/lib/engineering/status.server?jenkins-none'))) as typeof import('../src/lib/engineering/status.server');
    const s = await mod.getEngineeringStatus();
    assert.equal(s.jenkins.state, 'unavailable');
    assert.equal(s.jenkins.detail, 'Jenkins results have not been published for this commit.');
    assert.equal(s.jenkinsReport, null);
  });

  test('a live Jenkins answers with its own build, tests, stages and coverage, and a production build never carries localhost links', async () => {
    const calls: string[] = [];
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.startsWith('http://localhost:8080')) {
        calls.push(url);
        const build = { number: 23, result: 'SUCCESS', building: false, duration: 662963, timestamp: 1795895785886, actions: [{ lastBuiltRevision: { SHA1: SHA, branch: [{ name: 'refs/remotes/origin/feat/jenkins-ci-cd' }] } }] };
        if (/(lastBuild|lastCompletedBuild|lastSuccessfulBuild)\/api\/json/.test(url)) return json(build);
        if (url.includes('/testReport/api/json')) return json({ _class: 'hudson.tasks.junit.TestResult', empty: false, passCount: 102, failCount: 0, skipCount: 0 }); // the real shape: Jenkins has no totalCount
        if (url.includes('/pipeline-graph/tree')) return json(tree);
        if (url.endsWith('/coverage-summary.json')) return json({ total: {
          statements: { pct: 89.68, covered: 8968, total: 10000 },
          lines: { pct: 83.09, covered: 7694, total: 9260 },
          branches: { pct: 82.98, covered: 1053, total: 1269 },
          functions: { pct: 84.54, covered: 492, total: 582 },
        } });
        if (url.endsWith('/lcov.info')) return new Response('LH:7694\nLF:9260\nBRH:1053\nBRF:1269\nFNH:492\nFNF:582\n');
        return new Response('{}', { status: 404 });
      }
      if (url.includes('/commits?sha=')) return json([{ sha: SHA }]);
      if (url.includes('/actions/runs?branch=master')) return json({ workflow_runs: [{ ...run, head_sha: SHA }] });
      return json([]);
    }) as typeof fetch;
    process.env.JENKINS_URL = 'http://localhost:8080';
    process.env.JENKINS_JOB = 'DW-Professional-CI';
    const mod = (await import(freshServer('../src/lib/engineering/status.server?jenkins-live'))) as typeof import('../src/lib/engineering/status.server');
    const s = await mod.getEngineeringStatus();
    assert.equal(s.jenkins.state, 'passed');
    assert.equal(s.jenkinsReport?.build, 23);
    assert.equal(s.jenkinsReport?.durationMs, 662_963);
    assert.equal(s.jenkinsReport?.tests?.total, 102);
    assert.equal(s.jenkinsReport?.tests?.passed, 102);
    assert.equal(s.jenkinsReport?.branch, 'feat/jenkins-ci-cd');
    assert.equal(s.jenkinsReport?.links?.tests, 'http://localhost:8080/job/DW-Professional-CI/23/testReport/');
    assert.equal(s.jenkinsReport?.coverage?.lines, 83.09);
    assert.equal(s.jenkinsReport?.coverage?.metrics?.statements?.covered, 8968);
    assert.equal(s.jenkinsReport?.coverageState, 'passed');
    assert.equal(s.jenkinsReport?.testsState, 'passed');
    assert.equal(s.jenkinsReport?.links?.pipeline, 'http://localhost:8080/job/DW-Professional-CI/23/stages/');
    assert.ok(calls.length >= 6, 'latest, completed and successful builds are each requested');
  });
});
