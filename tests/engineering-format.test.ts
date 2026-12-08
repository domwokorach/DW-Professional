// Branch coverage for the testing-verdict helpers in src/lib/engineering/format.ts: the fallbacks, the
// "not published" wording and every verdict the Automated Testing and Jenkins panels can reach.
import assert from 'node:assert/strict';
import { afterEach, describe, test } from 'node:test';
import {
  ageLabel, checkFor, commitComparison, describeScope, formatWhen, isStale, jenkinsNotPublished, jenkinsTestingStatus, publicStatus,
  selectJenkinsReport, selectTestReport, showActionsDiagnostics, testingStatus,
} from '../src/lib/engineering/format';
import type { Check, CommitRef, EngineeringStatus, JenkinsReport, Provenance, TestReport, WorkflowEvidence } from '../src/lib/engineering/types';

const ref = (sha: string): CommitRef => ({ sha, shortSha: sha.slice(0, 7), url: `https://example.test/${sha}` });
const A = 'a'.repeat(40);
const B = 'b'.repeat(40);

const status = (over: Partial<EngineeringStatus> = {}): EngineeringStatus => ({
  fetchedAt: '2026-12-01T10:00:00.000Z', stale: false, commit: null,
  ci: { state: 'passed' }, lastSuccessfulBuild: null, deployment: { state: 'passed' }, jenkins: { state: 'passed' }, report: null,
  ...over,
});
const report = (over: Partial<TestReport> = {}): TestReport => ({
  tests: { total: 10, passed: 10, failed: 0, skipped: 0 }, coverage: { lines: 90, branches: 90, functions: 90 },
  sha: A, verifiedAt: '2026-12-01T10:00:00.000Z', ...over,
});
const jenkins = (over: Partial<JenkinsReport> = {}): JenkinsReport => ({
  build: 7, result: 'SUCCESS', state: 'passed', durationMs: 1000, finishedAt: '2026-12-01T10:00:00.000Z', sha: A, branch: 'feat/x',
  tests: { total: 10, passed: 10, failed: 0, skipped: 0 }, coverage: { lines: 91, branches: 90, functions: 90 }, stages: null,
  source: 'github-statuses', onMaster: false, evidenceUrl: 'https://example.test/e', links: null, ...over,
});
const workflow = (state: Check['state']): WorkflowEvidence => ({
  key: 'ci', name: 'CI', workflowUrl: '', check: { state }, sha: null, shortSha: null, branch: null, event: null, runUrl: null,
  startedAt: null, updatedAt: null, checks: [], target: null, relation: { to: 'master', reference: null, matches: null },
});
const actions = (ci: WorkflowEvidence | null, extra: Partial<NonNullable<EngineeringStatus['actions']>> = {}): NonNullable<EngineeringStatus['actions']> => ({
  head: null, workflows: { ci, accessibility: null, security: null, codeql: null, deployment: null }, unavailable: [],
  thresholds: { lines: 80, branches: 80, functions: 80, statements: 80 }, reportContext: 'engineering/test-report', ...extra,
});

describe('small formatters', () => {
  test('formatWhen shows UTC and a dash for missing or unparseable input', () => {
    assert.match(formatWhen('2026-12-01T10:05:00Z'), /UTC$/);
    assert.equal(formatWhen(undefined), '—');
    assert.equal(formatWhen('not a date'), '—');
  });

  test('isStale trusts the server flag, then the age of the answer', () => {
    const now = Date.parse('2026-12-01T12:00:00Z');
    assert.equal(isStale({ stale: true, fetchedAt: '2026-12-01T11:59:00Z' }, now), true);
    assert.equal(isStale({ stale: false, fetchedAt: '2026-12-01T11:59:00Z' }, now), false);
    assert.equal(isStale({ stale: false, fetchedAt: '2026-12-01T10:00:00Z' }, now), true);
  });

  test('ageLabel covers minutes, hours, days and unusable input', () => {
    const now = Date.parse('2026-12-10T12:00:00Z');
    assert.equal(ageLabel(null, now), null);
    assert.equal(ageLabel('garbage', now), null);
    assert.equal(ageLabel('2026-12-10T13:00:00Z', now), null, 'a future time is not an age');
    assert.equal(ageLabel('2026-12-10T11:59:50Z', now), '1 min old');
    assert.equal(ageLabel('2026-12-10T11:15:00Z', now), '45 min old');
    assert.equal(ageLabel('2026-12-10T07:00:00Z', now), '5 h old');
    assert.equal(ageLabel('2026-12-05T12:00:00Z', now), '5 days old');
  });

  test('jenkinsNotPublished separates "no build" from "GitHub did not answer"', () => {
    assert.equal(jenkinsNotPublished({ state: 'not_configured' }), true);
    assert.equal(jenkinsNotPublished({ state: 'unavailable', detail: 'Build has not been published' }), true);
    assert.equal(jenkinsNotPublished({ state: 'unavailable', detail: 'timeout' }), false);
    assert.equal(jenkinsNotPublished({ state: 'unavailable' }), false);
    assert.equal(jenkinsNotPublished({ state: 'passed' }), false);
  });
});

describe('checkFor', () => {
  test('cards without a key have no check, and a missing status is unavailable', () => {
    assert.equal(checkFor(status(), undefined), null);
    assert.deepEqual(checkFor(null, 'ci'), { state: 'unavailable' });
  });

  test('each key reads its own evidence', () => {
    const s = status({ ci: { state: 'failed' }, deployment: { state: 'running' }, commit: { sha: A, shortSha: 'aaaaaaa', url: 'u', message: 'm', committedAt: 'x' } });
    assert.equal(checkFor(s, 'ci')?.state, 'failed');
    assert.equal(checkFor(s, 'deployment')?.state, 'running');
    assert.deepEqual(checkFor(s, 'commit'), { state: 'passed', detail: 'aaaaaaa', url: 'u' });
    assert.deepEqual(checkFor(status(), 'commit'), { state: 'unavailable' });
    assert.equal(checkFor(status(), 'report')?.state, 'not_configured');
  });

  test('Jenkins with no build is "Not published", while a real answer passes through', () => {
    const none = checkFor(status({ jenkins: { state: 'not_configured' } }), 'jenkins');
    assert.equal(none?.state, 'unavailable');
    assert.equal(none?.label, 'Not published');
    assert.deepEqual(checkFor(status({ jenkins: { state: 'failed' } }), 'jenkins'), { state: 'failed' });
  });
});

describe('describeScope and commitComparison', () => {
  const prov = (over: Partial<Provenance> = {}): Provenance => ({ reportBranch: 'master', masterHead: ref(A), branchHead: ref(B), deployed: ref(A), ...over });

  test('an unverifiable result says so, and production is unconfirmed without a deployment', () => {
    const s = describeScope({ sha: null, branch: null, onMaster: null }, null);
    assert.equal(s.scope, 'unknown');
    assert.equal(s.deployed, 'unknown');
    assert.equal(s.deployedLabel, 'Production commit not confirmed');
  });

  test('master results are current or previous, and compare with the deployed commit', () => {
    assert.equal(describeScope({ sha: A, branch: null, onMaster: true }, prov()).scope, 'master-head');
    const prev = describeScope({ sha: B, branch: null, onMaster: true }, prov({ masterHead: null }));
    assert.equal(prev.scope, 'previous-master');
    assert.match(prev.label, /master is now at unknown/);
    assert.equal(prev.deployed, 'differs');
    assert.match(prev.deployedLabel, /production runs aaaaaaa/);
  });

  test('branch results are named from the report, the provenance or a generic phrase', () => {
    assert.match(describeScope({ sha: A, branch: 'feat/z', onMaster: false }, prov({ branchHead: ref(A) })).label, /Feature-branch result \(feat\/z\)/);
    assert.match(describeScope({ sha: B, branch: null, onMaster: false }, prov({ reportBranch: 'feat/p', branchHead: ref(A) })).label, /Earlier feat\/p commit; the branch is now at aaaaaaa/);
    const generic = describeScope({ sha: B, branch: null, onMaster: false }, null);
    assert.equal(generic.scope, 'previous-branch');
    assert.match(generic.label, /a feature branch.*unknown/);
  });

  test('the comparison lists four rows and flags which commits match the tested one', () => {
    const c = commitComparison(jenkins({ sha: A, branch: null, onMaster: true }), prov({ reportBranch: 'feat/q' }), Date.parse('2026-12-01T10:30:00Z'));
    assert.equal(c.onMaster, true);
    assert.equal(c.branch, 'feat/q');
    assert.deepEqual(c.rows.map((r) => r.match), [true, false, null, true]);
    assert.equal(c.rows[1].label, 'Latest feat/q commit');
    assert.equal(c.age, '30 min old');
    assert.equal(c.rows[2].commit?.url, 'https://example.test/e');
  });

  test('without provenance, a sha or a branch the rows stay unknown', () => {
    const c = commitComparison(jenkins({ sha: null, branch: null, evidenceUrl: null, finishedAt: null }), null);
    assert.equal(c.branch, null);
    assert.equal(c.rows[1].label, 'Latest branch commit');
    assert.deepEqual(c.rows.map((r) => r.match), [null, null, null, null]);
    assert.equal(c.age, null);
    assert.equal(commitComparison(jenkins({ evidenceUrl: null }), null).rows[2].commit?.url, '');
  });
});

describe('testingStatus (GitHub Actions)', () => {
  test('no status, or no report, never claims a pass', () => {
    assert.equal(testingStatus(null).kind, 'unavailable');
    assert.equal(testingStatus(status({ actions: actions(workflow('running')) })).kind, 'running');
    assert.equal(testingStatus(status({ actions: actions(workflow('pending')) })).kind, 'running');
    assert.match(testingStatus(status({ actions: actions(workflow('passed')) })).detail, /engineering\/test-report/);
    assert.match(testingStatus(status({ actions: actions(workflow('passed'), { reportContext: 'custom/ctx' }) })).detail, /custom\/ctx/);
    assert.equal(testingStatus(status({ ci: { state: 'blocked' } })).kind, 'unavailable');
    assert.equal(testingStatus(status({ ci: { state: 'unavailable' }, actions: actions(workflow('unavailable')) })).kind, 'unavailable');
    assert.equal(testingStatus(status()).kind, 'awaiting');
  });

  test('a current, successful report passes and spells out the numbers', () => {
    const t = testingStatus(status({ report: report({ tests: { total: 12, passed: 10, failed: 0, skipped: 2 } }), commit: { sha: A, shortSha: 'a', url: '', message: '', committedAt: '' } }));
    assert.equal(t.kind, 'passed');
    assert.match(t.detail, /10\/12 tests · 2 skipped · 100% pass rate/);
    assert.equal(t.headSha, A);
  });

  test('failures outrank staleness, and a CI failure after green tests is called out', () => {
    const failed = testingStatus(status({ report: report({ tests: { total: 10, passed: 8, failed: 2, skipped: 0 }, sha: B }), actions: actions(null, { head: ref(A) }) }));
    assert.equal(failed.kind, 'failed');
    assert.match(failed.detail, /2 failed.*report is for bbbbbbb, master is at aaaaaaa/);
    const late = testingStatus(status({ report: report({ published: 'failure' }) }));
    assert.equal(late.kind, 'failed');
    assert.match(late.detail, /CI reported a failure after the tests/);
  });

  test('zero executed tests is unavailable, and an older report is stale', () => {
    const none = testingStatus(status({ report: report({ tests: { total: 3, passed: 0, failed: 0, skipped: 3 } }) }));
    assert.equal(none.kind, 'unavailable');
    assert.match(none.detail, /No tests were executed \(3 skipped\)/);
    const stale = testingStatus(status({ report: report({ sha: B }), commit: { sha: A, shortSha: 'a', url: '', message: '', committedAt: '' } }));
    assert.equal(stale.kind, 'stale');
  });

  test('selectTestReport defaults the published verdict and run link', () => {
    assert.equal(selectTestReport(null), null);
    const r = selectTestReport(status({ report: report() }));
    assert.equal(r?.published, 'other');
    assert.equal(r?.runUrl, null);
    assert.match(r?.evidenceUrl ?? '', /\/commit\/a{40}$/);
  });
});

describe('jenkinsTestingStatus', () => {
  const withJ = (j: Partial<JenkinsReport> | null, extra: Partial<EngineeringStatus> = {}) => status({ jenkinsReport: j ? jenkins(j) : null, ...extra });

  test('no status, running, missing tests and unconfigured pipelines each have their own words', () => {
    assert.equal(jenkinsTestingStatus(null).kind, 'unavailable');
    assert.equal(jenkinsTestingStatus(withJ({ state: 'running' })).kind, 'running');
    assert.match(jenkinsTestingStatus(withJ({ tests: null, state: 'failed' })).detail, /#7 failed but published no test results/);
    assert.match(jenkinsTestingStatus(withJ({ tests: null })).detail, /#7 finished but published/);
    assert.equal(jenkinsTestingStatus(withJ(null, { jenkins: { state: 'unavailable', detail: 'down' } })).detail, 'down');
    assert.equal(jenkinsTestingStatus(withJ(null, { jenkins: { state: 'unavailable' } })).detail, 'Jenkins results could not be retrieved');
    assert.equal(jenkinsTestingStatus(withJ(null)).kind, 'awaiting');
  });

  test('selectJenkinsReport defaults the branch and completeness', () => {
    assert.equal(selectJenkinsReport(null), null);
    const r = selectJenkinsReport(withJ({ branch: undefined }));
    assert.equal(r?.branch, null);
    assert.equal(r?.complete, true);
    assert.equal(selectJenkinsReport(withJ({ testsComplete: false }))?.complete, false);
  });

  test('failed builds and failing tests outrank everything else', () => {
    const t = jenkinsTestingStatus(withJ({ tests: { total: 5, passed: 3, failed: 2, skipped: 0 } }));
    assert.equal(t.kind, 'failed');
    const b = jenkinsTestingStatus(withJ({ state: 'unstable', coverage: null, branch: null }));
    assert.equal(b.kind, 'failed');
    assert.match(b.detail, /coverage unavailable · Jenkins #7 build failed after the tests/);
    assert.equal(b.coverageAvailable, false);
  });

  test('missing reports, an empty run or a cancelled build are incomplete', () => {
    assert.match(jenkinsTestingStatus(withJ({ testsComplete: false })).detail, /Some required reports are missing/);
    assert.equal(jenkinsTestingStatus(withJ({ tests: { total: 4, passed: 0, failed: 0, skipped: 4 } })).kind, 'incomplete');
    assert.equal(jenkinsTestingStatus(withJ({ state: 'cancelled' })).kind, 'incomplete');
  });

  test('an older commit is stale, and the branch head result passes', () => {
    const prov: Provenance = { reportBranch: 'feat/x', masterHead: null, branchHead: ref(B), deployed: null };
    const stale = jenkinsTestingStatus(withJ({}, { provenance: prov }));
    assert.equal(stale.kind, 'stale');
    assert.match(stale.detail, /report is for aaaaaaa, latest commit is bbbbbbb/);
    const ok = jenkinsTestingStatus(withJ({ sha: B, tests: { total: 9, passed: 8, failed: 0, skipped: 1 } }, { provenance: prov }));
    assert.equal(ok.kind, 'passed');
    assert.match(ok.detail, /8\/9 tests · 1 skipped · 91% lines · Jenkins #7 on feat\/x/);
  });
});

describe('publicStatus and diagnostics', () => {
  const saved = { env: process.env.NODE_ENV, next: process.env.NEXT_PUBLIC_ENGINEERING_DIAGNOSTICS, expo: process.env.EXPO_PUBLIC_ENGINEERING_DIAGNOSTICS };
  const set = (k: string, v: string | undefined) => { if (v === undefined) delete process.env[k]; else (process.env as Record<string, string>)[k] = v; };
  afterEach(() => { set('NODE_ENV', saved.env); set('NEXT_PUBLIC_ENGINEERING_DIAGNOSTICS', saved.next); set('EXPO_PUBLIC_ENGINEERING_DIAGNOSTICS', saved.expo); });

  test('diagnostics are on outside production and behind either flag inside it', () => {
    set('NODE_ENV', 'development');
    assert.equal(showActionsDiagnostics(), true);
    set('NODE_ENV', 'production'); set('NEXT_PUBLIC_ENGINEERING_DIAGNOSTICS', undefined); set('EXPO_PUBLIC_ENGINEERING_DIAGNOSTICS', undefined);
    assert.equal(showActionsDiagnostics(), false);
    set('NEXT_PUBLIC_ENGINEERING_DIAGNOSTICS', '1');
    assert.equal(showActionsDiagnostics(), true);
    set('NEXT_PUBLIC_ENGINEERING_DIAGNOSTICS', undefined); set('EXPO_PUBLIC_ENGINEERING_DIAGNOSTICS', '1');
    assert.equal(showActionsDiagnostics(), true);
  });

  test('public output replaces the text GitHub attached to a blocked run, and nothing else', () => {
    const blocked = { state: 'blocked', detail: 'billing account locked' } as const;
    const s = status({ ci: blocked, actions: actions({ ...workflow('blocked'), check: blocked }) });
    assert.equal(publicStatus(null, false), null);
    assert.equal(publicStatus(s, true), s);
    const out = publicStatus(s, false);
    assert.match(out?.ci.detail ?? '', /nothing was tested/);
    assert.match(out?.actions?.workflows.ci?.check.detail ?? '', /nothing was tested/);
    assert.equal(out?.actions?.workflows.security, null);
    const plain = publicStatus(status({ ci: { state: 'passed', detail: 'ok' }, actions: null }), false);
    assert.equal(plain?.ci.detail, 'ok');
    assert.equal(plain?.actions, null);
  });
});
