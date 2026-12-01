import assert from 'node:assert/strict';
import { afterEach, describe, test } from 'node:test';
import { ageLabel, checkFor, commitComparison, describeScope, passRate, selectTestReport } from '../src/lib/engineering/format';
import type { CommitRef, EngineeringStatus, JenkinsReport, Provenance } from '../src/lib/engineering/types';

const ref = (c: string): CommitRef => ({ sha: c.repeat(40), shortSha: c.repeat(7), url: `https://github.com/o/r/commit/${c.repeat(40)}` });
const report = (over: Partial<JenkinsReport> = {}): JenkinsReport => ({
  build: 7, result: 'SUCCESS', state: 'passed', durationMs: 60_000, finishedAt: '2026-01-01T10:00:00.000Z', sha: 'b'.repeat(40), branch: 'feat/x',
  tests: { total: 10, passed: 10, failed: 0, skipped: 0 }, coverage: { lines: 80, branches: 70, functions: 90 }, stages: null, source: 'github-statuses', evidenceUrl: 'https://github.com/o/r/commit/' + 'b'.repeat(40), links: null, onMaster: false, ...over,
});
const prov = (over: Partial<Provenance> = {}): Provenance => ({ reportBranch: 'feat/x', masterHead: ref('a'), branchHead: ref('b'), deployed: ref('a'), ...over });
const status = (over: Partial<EngineeringStatus> = {}): EngineeringStatus => ({
  fetchedAt: '2026-01-01T12:00:00.000Z', stale: false, commit: null, ci: { state: 'blocked' }, lastSuccessfulBuild: null, deployment: { state: 'passed' }, jenkins: { state: 'passed' },
  jenkinsReport: report(), jenkinsLastSuccessful: report(), provenance: prov(), report: null, ...over,
});

describe('test report selection', () => {
  test('falls back to Jenkins when GitHub Actions has no report, and names the source, branch, commit and build', () => {
    const r = selectTestReport(status());
    assert.equal(r?.source, 'jenkins');
    assert.equal(r?.build, 7);
    assert.equal(r?.branch, 'feat/x');
    assert.equal(r?.sha, 'b'.repeat(40));
    assert.equal(r?.tests.total, 10);
  });
  test('GitHub Actions wins when it has a report, and Jenkins is not relabelled', () => {
    const gh = { tests: { total: 3, passed: 3, failed: 0, skipped: 0 }, coverage: { lines: 50, branches: 50, functions: 50 }, sha: 'c'.repeat(40), verifiedAt: '2026-01-01T00:00:00Z' };
    assert.equal(selectTestReport(status({ report: gh }))?.source, 'github-actions');
  });
  test('no report anywhere is null, never zero; missing Jenkins tests or coverage are not used', () => {
    assert.equal(selectTestReport(status({ jenkinsReport: null })), null);
    assert.equal(selectTestReport(status({ jenkinsReport: report({ coverage: null }) })), null);
    assert.equal(selectTestReport(null), null);
  });
  test('the Jenkins fallback never changes the GitHub Actions check', () => {
    const s = status();
    assert.equal(s.ci.state, 'blocked');
    assert.equal(checkFor(s, 'ci')?.state, 'blocked');
    assert.match(checkFor(s, 'report')?.detail ?? '', /Jenkins #7 on feat\/x/);
  });
  test('pass rate is passed ÷ executed (skipped excluded), null when nothing executed', () => {
    assert.equal(passRate({ passed: 102, failed: 0 }), 100);
    assert.equal(passRate({ passed: 2, failed: 1 }), 66.7);
    assert.equal(passRate({ passed: 0, failed: 0 }), null);
  });
});

describe('commit relation, separate from age', () => {
  test('feature-branch head: not verified on master, and production differs', () => {
    const s = describeScope(report(), prov());
    assert.equal(s.scope, 'branch-head');
    assert.match(s.label, /feat\/x.*not verified on master/);
    assert.equal(s.deployed, 'differs');
    assert.match(s.deployedLabel, /Does not verify the deployed code/);
  });
  test('earlier commit on the branch is labelled as such, result kept', () => {
    assert.equal(describeScope(report(), prov({ branchHead: ref('d') })).scope, 'previous-branch');
  });
  test('on master and at its head, matching the deployment', () => {
    const s = describeScope(report({ sha: 'a'.repeat(40), onMaster: true }), prov());
    assert.equal(s.scope, 'master-head');
    assert.equal(s.deployed, 'matches');
  });
  test('on master but behind its head is a previous master commit', () => {
    assert.equal(describeScope(report({ sha: 'e'.repeat(40), onMaster: true }), prov()).scope, 'previous-master');
  });
  test('unverifiable relation stays unknown and is never claimed as master', () => {
    const s = describeScope(report({ onMaster: null }), prov({ deployed: null }));
    assert.equal(s.scope, 'unknown');
    assert.equal(s.deployed, 'unknown');
  });
  test('age is its own value and ignores commit relation', () => {
    const now = Date.parse('2026-01-03T10:00:00Z');
    assert.equal(ageLabel('2026-01-01T10:00:00Z', now), '2 days old');
    assert.equal(ageLabel('2026-01-03T09:30:00Z', now), '30 min old');
    assert.equal(ageLabel(null, now), null);
    assert.equal(ageLabel('2026-02-01T00:00:00Z', now), null);
  });
});

// A distinct query string gives the test a fresh module (the server keeps a last-good cache and a rate-limit block).
const freshServer = (specifier: string) => specifier;

describe('independent sources', () => {
  const realFetch = globalThis.fetch;
  afterEach(() => { globalThis.fetch = realFetch; });
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

  test('Actions failing does not hide Jenkins or the deployment, and nothing is reported as passed', async () => {
    const sha = 'b'.repeat(40);
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes('/actions/')) return json({}, 500);
      if (url.includes('/commits?sha=')) return json([{ sha }]);
      if (url.endsWith(`/commits/${sha}/statuses?per_page=100`)) return json([
        { context: 'engineering/jenkins', state: 'success', description: 'build=7 result=SUCCESS duration=60 finished=1767261600' },
        { context: 'engineering/jenkins-tests', state: 'success', description: 'tests=10 passed=10 failed=0 skipped=0' },
        { context: 'engineering/jenkins-coverage', state: 'success', description: 'lines=80 branches=70 functions=90' },
      ]);
      if (url.includes('/compare/')) return json({ status: 'ahead' });
      if (url.includes('/commits/master')) return json({ sha: 'a'.repeat(40) });
      if (url.includes('/deployments?')) return json([]);
      return json({}, 404);
    }) as typeof fetch;
    process.env.JENKINS_REPORT_BRANCH = 'feat/x';
    const mod = (await import(freshServer('../src/lib/engineering/status.server?independent'))) as typeof import('../src/lib/engineering/status.server');
    const s = await mod.getEngineeringStatus();
    delete process.env.JENKINS_REPORT_BRANCH;
    assert.equal(s.ci.state, 'unavailable');
    assert.equal(s.jenkins.state, 'passed');
    assert.equal(s.jenkinsReport?.branch, 'feat/x');
    assert.equal(s.jenkinsReport?.onMaster, false);
    assert.equal(s.provenance?.masterHead?.sha, 'a'.repeat(40));
    assert.equal(s.provenance?.branchHead?.sha, sha);
    assert.equal(s.report, null, 'a missing report is null, never zero');
  });
});

describe('commit comparison shared by the website and the Expo app', () => {
  const ref = (sha: string) => ({ sha, shortSha: sha.slice(0, 7), url: `https://example.test/${sha}` });
  const A = 'a'.repeat(40);
  const B = 'b'.repeat(40);
  const report = { sha: A, branch: null, onMaster: true, finishedAt: null, evidenceUrl: 'https://example.test/a' } as Parameters<typeof commitComparison>[0];
  const prov = { reportBranch: 'master', masterHead: ref(A), branchHead: null, deployed: ref(B) };

  test('compares each commit with the one Jenkins tested; the reference row and unknown commits are not compared', () => {
    const c = commitComparison(report, prov);
    assert.deepEqual(c.rows.map((r) => [r.key, r.match]), [['master', true], ['branch', null], ['tested', null], ['deployed', false]]);
    assert.equal(c.rows.find((r) => r.key === 'tested')?.commit?.shortSha, 'aaaaaaa');
    assert.equal(c.onMaster, true);
    assert.equal(c.scope.deployed, 'differs');
  });

  test('a feature-branch result is not on master and names the branch', () => {
    const c = commitComparison({ ...report, onMaster: false, branch: 'feat/x' }, { ...prov, reportBranch: 'feat/x', branchHead: ref(A) });
    assert.equal(c.onMaster, false);
    assert.equal(c.branch, 'feat/x');
    assert.equal(c.rows.find((r) => r.key === 'branch')?.label, 'Latest feat/x commit');
    assert.equal(c.rows.find((r) => r.key === 'branch')?.match, true);
  });

  test('without provenance nothing is compared and nothing is invented', () => {
    const c = commitComparison(report, null);
    assert.equal(c.rows.every((r) => r.tested || (r.commit === null && r.match === null)), true);
    assert.equal(c.scope.deployed, 'unknown');
    assert.equal(c.age, null);
  });

  test('age is reported separately from the commit match', () => {
    const now = Date.parse('2026-12-02T12:00:00Z');
    const c = commitComparison({ ...report, finishedAt: '2026-12-02T09:00:00Z' }, prov, now);
    assert.equal(c.age, ageLabel('2026-12-02T09:00:00Z', now));
    assert.equal(c.rows.find((r) => r.key === 'master')?.match, true);
  });
});
