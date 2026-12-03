import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';
import { stageEvidence, suiteRows } from '../src/lib/engineering/dashboard';
import { publicStatus } from '../src/lib/engineering/format';
import { encodeStages, parseCoverageDescription, parseStagesDescription, parseSuitesDescription, reportFromStatuses } from '../src/lib/engineering/jenkins';
import { coverageFromArtifacts, coverageThresholdState, hasCompleteCoverageMetrics, usesConfiguredCoverageThresholds } from '../src/lib/engineering/coverage';
import catalog from '../src/lib/engineering/jenkins-stages.json';
import type { EngineeringStatus, JenkinsStage } from '../src/lib/engineering/types';

const st = (context: string, description: string, state = 'success') => ({ context, state, description });
const find = (stages: JenkinsStage[] | null, id: string): JenkinsStage | undefined => {
  for (const s of stages ?? []) { if (s.id === id) return s; const hit = find(s.children ?? null, id); if (hit) return hit; }
};
const SHA = 'a'.repeat(40);
const url = `https://github.com/domwokorach/DW-Professional/commit/${SHA}`;

describe('suites status', () => {
  test('coverage artifacts reconcile c8 counts with LCOV and use configured thresholds', () => {
    const total = {
      statements: { pct: 80, covered: 8, total: 10 },
      lines: { pct: 80, covered: 8, total: 10 },
      branches: { pct: 50, covered: 1, total: 2 },
      functions: { pct: 100, covered: 2, total: 2 },
    };
    const lcov = 'SF:a.ts\nLH:8\nLF:10\nBRH:1\nBRF:2\nFNH:2\nFNF:2\nend_of_record\n';
    const summary = coverageFromArtifacts({ total }, lcov, { statements: 80, lines: 80, branches: 80, functions: 80 });
    assert.ok(hasCompleteCoverageMetrics(summary?.metrics));
    assert.equal(summary?.metrics?.lines.covered, 8);
    assert.equal(summary?.metrics?.branches.threshold, 80);
    assert.equal(coverageThresholdState(summary.metrics), 'failed');
    assert.equal(usesConfiguredCoverageThresholds(summary.metrics, { statements: 80, lines: 80, branches: 80, functions: 80 }), true);
    assert.equal(usesConfiguredCoverageThresholds(summary.metrics, { statements: 80, lines: 80, branches: 79, functions: 80 }), false);
    assert.equal(coverageFromArtifacts({ total: { ...total, lines: { ...total.lines, covered: 9 } } }, lcov, { statements: 80, lines: 80, branches: 80, functions: 80 }), null);
    assert.equal(coverageFromArtifacts({ total: { ...total, statements: { ...total.statements, pct: Number.NaN } } }, lcov, { statements: 80, lines: 80, branches: 80, functions: 80 }), null);
  });

  test('parses passed/failed/skipped per suite and ignores the build tag', () => {
    assert.deepEqual(parseSuitesDescription('build=24 un=267/0/0 in=4/0/7'), { unit: { passed: 267, failed: 0, skipped: 0 }, integration: { passed: 4, failed: 0, skipped: 7 } });
  });
  test('any malformed or unknown token rejects the whole description', () => {
    assert.equal(parseSuitesDescription('un=267/0'), null);
    assert.equal(parseSuitesDescription('zz=1/0/0'), null);
    assert.equal(parseSuitesDescription('un=1/0/0 junk'), null);
    assert.equal(parseSuitesDescription(null), null);
  });
  test('coverage reports statements when published and stays valid without them', () => {
    assert.deepEqual(parseCoverageDescription('build=24 statements=80.26 lines=80.26 branches=84.95 functions=84.01'), { statements: 80.26, lines: 80.26, branches: 84.95, functions: 84.01 });
    assert.deepEqual(parseCoverageDescription('lines=83.09 branches=82.98 functions=84.54'), { lines: 83.09, branches: 82.98, functions: 84.54 });
    assert.equal(parseCoverageDescription('statements=120 lines=1 branches=1 functions=1'), null);
  });
});

describe('stale results are not attached to a newer build', () => {
  const base = [st('engineering/jenkins', 'build=25 result=SUCCESS duration=600 finished=1795896448')];
  test('tests, coverage and suites tagged with another build are dropped', () => {
    const r = reportFromStatuses([...base,
      st('engineering/jenkins-tests', 'build=24 tests=10 passed=10 failed=0 skipped=0'),
      st('engineering/jenkins-coverage', 'build=24 lines=90 branches=90 functions=90'),
      st('engineering/jenkins-suites', 'build=24 un=10/0/0')], SHA, url);
    assert.equal(r?.build, 25);
    assert.equal(r?.tests, null);
    assert.equal(r?.coverage, null);
    assert.equal(r?.suites, null);
  });
  test('results tagged with this build are kept', () => {
    const r = reportFromStatuses([...base,
      st('engineering/jenkins-tests', 'build=25 tests=10 passed=10 failed=0 skipped=0'),
      st('engineering/jenkins-suites', 'build=25 un=10/0/0')], SHA, url);
    assert.equal(r?.tests?.passed, 10);
    assert.equal(r?.suites?.unit?.passed, 10);
    assert.equal(r?.testsComplete, true);
  });
  test('a failed tests status with no failing test means the report is incomplete, not passed', () => {
    const r = reportFromStatuses([...base, st('engineering/jenkins-tests', 'build=25 tests=10 passed=10 failed=0 skipped=0', 'failure')], SHA, url);
    assert.equal(r?.testsComplete, false);
  });
});

describe('v2 stage format', () => {
  test('round-trips and keeps skipped as skipped', () => {
    const text = encodeStages([{ id: 'co', state: 'passed', durationMs: 3000 }, { id: 'it', state: 'passed', durationMs: 9000 }, { id: 'sm', state: 'skipped', durationMs: 0 }]);
    assert.equal(text, 'v2cop3itp9sms0');
    const stages = parseStagesDescription(text);
    assert.equal(find(stages, 'sm')?.state, 'skipped');
    assert.equal(find(stages, 'it')?.durationMs, 9000);
    assert.equal(find(stages, 'un')?.state, 'unavailable', 'a stage that was not published is unavailable, never passed');
  });
  test('a malformed v2 description is rejected, and spaced legacy tokens still parse', () => {
    assert.equal(parseStagesDescription('v2cop3 junk'), null);
    assert.equal(find(parseStagesDescription('tip0 cop45'), 'co')?.state, 'passed');
  });
  test('every applicable stage fits GitHub\'s 140 characters', () => {
    const ids = ['co', 've', 'in', 'pc', 'el', 'tw', 'te', 'da', 'un', 'cm', 'it', 'cv', 'pb', 'ex', 'ch', 'ff', 'wk', 'ew', 'ax', 'sm'];
    assert.ok(encodeStages(ids.map((id) => ({ id, state: 'passed' as const, durationMs: 999_000 }))).length <= 140);
  });
});

describe('suite percentages', () => {
  test('pass rate is passed ÷ executed and skipped tests never count as passed', () => {
    const rows = suiteRows({ unit: { passed: 267, failed: 0, skipped: 0 }, integration: { passed: 4, failed: 0, skipped: 7 }, component: { passed: 9, failed: 1, skipped: 0 } });
    const by = Object.fromEntries(rows.map((r) => [r.key, r]));
    assert.equal(by.unit.rate, 100);
    assert.equal(by.component.rate, 90);
    assert.equal(by.integration.rate, 100);
    assert.match(by.integration.note ?? '', /7 skipped; not counted as passed/);
    assert.equal(by.integration.total, 11);
  });
  test('nothing executed is unavailable, never 100%', () => {
    const rows = suiteRows({ integration: { passed: 0, failed: 0, skipped: 7 }, unit: { passed: 0, failed: 0, skipped: 0 } });
    assert.equal(rows.find((r) => r.key === 'integration')?.rate, null);
    assert.match(rows.find((r) => r.key === 'integration')?.note ?? '', /nothing was verified/);
    assert.equal(rows.find((r) => r.key === 'unit')?.rate, null);
  });
  test('suites that were not published, and smoke without a deployed URL, say so', () => {
    const rows = suiteRows(null);
    assert.equal(rows.length, 8);
    assert.ok(rows.every((r) => r.rate === null));
    assert.match(rows.find((r) => r.key === 'smoke')?.note ?? '', /deployed URL/);
    assert.match(rows.find((r) => r.key === 'native')?.note ?? '', /Not executed/);
  });
  test('stage evidence comes from the suite counts and coverage, and skips are stated', () => {
    const report = { suites: { integration: { passed: 4, failed: 0, skipped: 7 }, e2e: { passed: 54, failed: 0, skipped: 0 } }, coverage: { statements: 80.26, lines: 80.26, branches: 84.95, functions: 84.01 } };
    assert.match(stageEvidence('it', report)?.text ?? '', /4 passed, 0 failed, 7 skipped\. 7 skipped; not counted as passed/);
    assert.equal(stageEvidence('it', report)?.caution, true, 'skipped tests are a caution, not a clean pass');
    assert.match(stageEvidence('ff', report)?.text ?? '', /all browsers combined/);
    assert.equal(stageEvidence('ff', report)?.caution, false);
    assert.match(stageEvidence('cv', report)?.text ?? '', /statements 80.26%, lines 80.26%/);
    assert.equal(stageEvidence('co', report), null);
  });
});

describe('public view shows verified GitHub Actions evidence', () => {
  const run = { id: 1, head_sha: SHA, status: 'completed', conclusion: 'success', html_url: 'https://github.com/x/actions/runs/1', updated_at: '2026-11-30T00:00:00Z' };
  const status = {
    fetchedAt: new Date().toISOString(), stale: false, commit: null,
    ci: { state: 'passed', detail: 'success', url: 'https://github.com/x/actions/runs/1', updatedAt: '2026-11-30T00:00:00Z' },
    lastSuccessfulBuild: { at: '2026-11-01T00:00:00Z', url: 'https://github.com/x/actions/runs/0', sha: SHA },
    deployment: { state: 'passed' }, jenkins: { state: 'unavailable' },
    report: { tests: { total: 1, passed: 1, failed: 0, skipped: 0 }, coverage: { lines: 1, branches: 1, functions: 1 }, sha: SHA, verifiedAt: '2026-11-01T00:00:00Z' },
  } as EngineeringStatus;
  test('production keeps the CI check, run link, last success and test report', () => {
    const p = publicStatus(status, false);
    assert.equal(p?.ci.state, 'passed');
    assert.equal(p?.ci.url, 'https://github.com/x/actions/runs/1');
    assert.equal(p?.lastSuccessfulBuild?.sha, SHA);
    assert.equal(p?.report?.tests.total, 1);
  });
  test('only the restricted account/billing text of a blocked run is removed; the blocked verdict stays visible', () => {
    const blocked = { ...status, ci: { state: 'blocked', detail: 'account is locked due to a billing issue', url: 'https://github.com/x/actions/runs/1' } } as EngineeringStatus;
    const p = publicStatus(blocked, false);
    assert.equal(p?.ci.state, 'blocked');
    assert.doesNotMatch(p?.ci.detail ?? '', /billing|locked/i);
    assert.equal(p?.ci.url, 'https://github.com/x/actions/runs/1');
    assert.equal(publicStatus(blocked, true)?.ci.detail, 'account is locked due to a billing issue', 'developer diagnostics keep the raw text');
    assert.equal(publicStatus(null, false), null);
  });
  test('workflow cards are redacted the same way and failed workflows remain visible', () => {
    const wf = (state: 'failed' | 'blocked', detail: string) => ({ key: 'ci', name: 'CI', workflowUrl: 'u', check: { state, detail }, sha: SHA, shortSha: 'aaaaaaa', branch: 'master', event: 'push', runUrl: run.html_url, startedAt: null, updatedAt: run.updated_at, checks: [], target: null, relation: { to: 'master', reference: null, matches: null } });
    const s = { ...status, actions: { head: null, unavailable: [], thresholds: { lines: 80, branches: 80, functions: 80, statements: 80 }, reportContext: 'engineering/test-report', workflows: { ci: wf('blocked', 'billing issue'), security: wf('failed', 'failure'), accessibility: null, codeql: null, deployment: null } } } as unknown as EngineeringStatus;
    const p = publicStatus(s, false);
    assert.equal(p?.actions?.workflows.ci?.check.state, 'blocked');
    assert.doesNotMatch(p?.actions?.workflows.ci?.check.detail ?? '', /billing/);
    assert.equal(p?.actions?.workflows.security?.check.state, 'failed');
    assert.equal(p?.actions?.workflows.security?.check.detail, 'failure');
  });
});

describe('stage catalogue matches the Jenkinsfile', () => {
  const jenkinsfile = readFileSync('Jenkinsfile', 'utf8');
  type Node = { id?: string; name: string; parallel?: Node[]; children?: Node[] };
  const flat = (nodes: Node[]): Node[] => nodes.flatMap((n) => [n, ...flat(n.parallel ?? []), ...flat(n.children ?? [])]);
  const nodes = flat(catalog.stages as Node[]);

  test('every catalogue stage name is a real stage in the Jenkinsfile', () => {
    for (const n of nodes) assert.ok(jenkinsfile.includes(`stage('${n.name}')`), `"${n.name}" is not a stage in the Jenkinsfile`);
  });
  test('ids are unique two-letter codes', () => {
    const ids = nodes.map((n) => n.id).filter((id): id is string => Boolean(id));
    assert.equal(new Set(ids).size, ids.length);
    assert.ok(ids.every((id) => /^[a-z]{2}$/.test(id)));
  });
});
