import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { branchFromRevision, localLinks, parseBuildDescription, reportFromStatuses, testsFromTestResult } from '../src/lib/engineering/jenkins';
import { jenkinsTestingStatus as testingStatus } from '../src/lib/engineering/format';
import type { EngineeringStatus, JenkinsReport } from '../src/lib/engineering/types';

// Shapes copied from DW-Professional-CI build #24 (SUCCESS, 102/102, 6cbcbd6): `testReport/api/json` carries passCount,
// failCount and skipCount, never totalCount.
const SHA = '6cbcbd676060259985892eac10916b3e03c5da95';

describe('Jenkins TestResult JSON → tests', () => {
  test('build #24: 102 passed is read from passCount + failCount + skipCount', () => {
    assert.deepEqual(testsFromTestResult({ empty: false, passCount: 102, failCount: 0, skipCount: 0 }), { total: 102, passed: 102, failed: 0, skipped: 0 });
  });
  test('failed and skipped tests are counted, not folded into passed', () => {
    assert.deepEqual(testsFromTestResult({ empty: false, passCount: 90, failCount: 4, skipCount: 8 }), { total: 102, passed: 90, failed: 4, skipped: 8 });
  });
  test('a missing, empty, partial or non-numeric report is null, never zero', () => {
    assert.equal(testsFromTestResult(null), null);
    assert.equal(testsFromTestResult({ empty: true, passCount: 0, failCount: 0, skipCount: 0 }), null);
    assert.equal(testsFromTestResult({ passCount: 5, failCount: 0 }), null);
    assert.equal(testsFromTestResult({ passCount: '5', failCount: 0, skipCount: 0 }), null);
    assert.equal(testsFromTestResult({ passCount: -1, failCount: 0, skipCount: 0 }), null);
    assert.equal(testsFromTestResult({ passCount: 0, failCount: 0, skipCount: 0 }), null);
  });
  test('regression: a payload with only totalCount (a field Jenkins never sends) yields nothing', () => {
    assert.equal(testsFromTestResult({ totalCount: 102, failCount: 0, skipCount: 0 } as never), null);
  });
});

describe('branch and evidence links', () => {
  test('the tested branch is read from the build revision', () => {
    assert.equal(branchFromRevision('refs/remotes/origin/feat/jenkins-ci-cd'), 'feat/jenkins-ci-cd');
    assert.equal(branchFromRevision('origin/master'), 'master');
    assert.equal(branchFromRevision(undefined), null);
  });
  test('the test report link uses the actual build number, never a fixed one', () => {
    assert.equal(localLinks('http://localhost:8080/', 'DW-Professional-CI', 24).tests, 'http://localhost:8080/job/DW-Professional-CI/24/testReport/');
    assert.equal(localLinks('http://localhost:8080', 'DW-Professional-CI', 25).tests, 'http://localhost:8080/job/DW-Professional-CI/25/testReport/');
  });
  test('no test report fetched, no test report link', () => {
    assert.equal(localLinks('http://localhost:8080', 'DW-Professional-CI', 24, false).tests, null);
  });
});

describe('GitHub status descriptions', () => {
  const st = (context: string, description: string, state = 'success') => ({ context, state, description });
  const build24 = st('engineering/jenkins', 'build=24 result=SUCCESS duration=496 finished=1795971331');
  test('tests tagged with another build are not attached to this build', () => {
    const r = reportFromStatuses([build24, st('engineering/jenkins-tests', 'build=23 tests=102 passed=102 failed=0 skipped=0')], SHA, 'https://example.test');
    assert.equal(r?.build, 24);
    assert.equal(r?.tests, null);
  });
  test('tests tagged with this build are attached', () => {
    const r = reportFromStatuses([build24, st('engineering/jenkins-tests', 'build=24 tests=102 passed=102 failed=0 skipped=0')], SHA, 'https://example.test');
    assert.equal(r?.tests?.total, 102);
  });
  test('invalid descriptions are rejected rather than repaired', () => {
    assert.equal(parseBuildDescription('build=abc result=SUCCESS'), null);
    const r = reportFromStatuses([build24, st('engineering/jenkins-tests', 'tests=many passed=102 failed=0 skipped=0')], SHA, 'https://example.test');
    assert.equal(r?.tests, null);
  });
});

describe('Automated Testing verdict for a Jenkins build', () => {
  const report = (over: Partial<JenkinsReport> = {}): JenkinsReport => ({
    build: 24, result: 'SUCCESS', state: 'passed', durationMs: 495_962, finishedAt: '2026-11-29T16:55:30.515Z', sha: SHA, branch: 'feat/jenkins-ci-cd',
    tests: { total: 102, passed: 102, failed: 0, skipped: 0 }, coverage: { lines: 83.08, branches: 82.91, functions: 84.54 }, stages: null,
    source: 'jenkins-api', evidenceUrl: `https://github.com/domwokorach/DW-Professional/commit/${SHA}`, links: null, ...over,
  });
  const status = (j: JenkinsReport | null, branchHead: string | null = SHA): EngineeringStatus => ({
    fetchedAt: '2026-12-01T00:00:00Z', stale: false, commit: null, ci: { state: 'not_configured' }, lastSuccessfulBuild: null, deployment: { state: 'unavailable' },
    jenkins: { state: j?.state ?? 'unavailable' }, jenkinsReport: j, jenkinsLastSuccessful: null,
    provenance: { reportBranch: 'feat/jenkins-ci-cd', masterHead: null, branchHead: branchHead ? { sha: branchHead, shortSha: branchHead.slice(0, 7), url: '' } : null, deployed: null }, report: null,
  });
  test('valid reports: Passed with the real totals and no coverage dependency', () => {
    const t = testingStatus(status(report({ coverage: null })));
    assert.equal(t.kind, 'passed');
    assert.equal(t.coverageAvailable, false);
    assert.match(t.detail, /102\/102 tests/);
  });
  test('a finished build with no test report is "Report not published", with the real build number', () => {
    const t = testingStatus(status(report({ tests: null })));
    assert.equal(t.kind, 'not_published');
    assert.match(t.detail, /#24/);
  });
  test('failed tests are Failed', () => {
    assert.equal(testingStatus(status(report({ state: 'failed', result: 'FAILURE', tests: { total: 102, passed: 99, failed: 3, skipped: 0 } }))).kind, 'failed');
  });
  test('a partial report is Incomplete, never Passed', () => {
    assert.equal(testingStatus(status(report({ testsComplete: false }))).kind, 'incomplete');
  });
  test('evidence for an older commit than the branch head is Stale', () => {
    assert.equal(testingStatus(status(report(), 'f'.repeat(40))).kind, 'stale');
  });
});
