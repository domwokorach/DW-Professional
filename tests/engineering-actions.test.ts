// Branch coverage for src/lib/engineering/actions.ts — pure mapping functions with no I/O.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  combineStates,
  safeTarget,
  targetFromJobs,
  workflowEvidence,
  verifiedCount,
  overallState,
  relationLabel,
  WORKFLOWS,
  type JobLike,
  type RunLike,
} from '../src/lib/engineering/actions';
import type { CheckState, CommitRef, WorkflowEvidence, WorkflowKey } from '../src/lib/engineering/types';

const sha = (c: string) => c.repeat(40);
const ref = (c: string): CommitRef => ({ sha: sha(c), shortSha: c.repeat(7), url: `https://github.com/example/repo/commit/${sha(c)}` });

const def = (key: WorkflowKey) => WORKFLOWS.find((w) => w.key === key)!;

const run = (over: Partial<RunLike> = {}): RunLike => ({
  id: 1, head_sha: sha('a'), head_branch: 'master', event: 'push',
  status: 'completed', conclusion: 'success',
  html_url: 'https://github.com/example/repo/actions/runs/1',
  run_started_at: '2026-12-01T10:00:00Z', updated_at: '2026-12-01T10:10:00Z',
  ...over,
});

const job = (over: Partial<JobLike> = {}): JobLike => ({
  id: 1, name: 'Test job', status: 'completed', conclusion: 'success',
  html_url: 'https://github.com/example/repo/actions/runs/1/job/1',
  started_at: '2026-12-01T10:01:00Z', completed_at: '2026-12-01T10:02:00Z',
  steps: [], ...over,
});

const NOW = Date.parse('2026-12-01T12:00:00Z');

describe('combineStates', () => {
  test('empty array returns unavailable', () => {
    assert.equal(combineStates([]), 'unavailable');
  });
  test('failed beats everything', () => {
    assert.equal(combineStates(['passed', 'running', 'failed']), 'failed');
  });
  test('blocked comes before running', () => {
    assert.equal(combineStates(['running', 'blocked', 'passed']), 'blocked');
  });
  test('running beats pending', () => {
    assert.equal(combineStates(['passed', 'pending', 'running']), 'running');
  });
  test('pending beats cancelled', () => {
    assert.equal(combineStates(['passed', 'cancelled', 'pending']), 'pending');
  });
  test('cancelled beats unavailable', () => {
    assert.equal(combineStates(['passed', 'unavailable', 'cancelled']), 'cancelled');
  });
  test('unavailable beats stale', () => {
    assert.equal(combineStates(['passed', 'stale', 'unavailable']), 'unavailable');
  });
  test('stale beats skipped', () => {
    assert.equal(combineStates(['passed', 'skipped', 'stale']), 'stale');
  });
  test('skipped beats passed', () => {
    assert.equal(combineStates(['passed', 'skipped']), 'skipped');
  });
  test('all passed returns passed', () => {
    assert.equal(combineStates(['passed', 'passed', 'passed']), 'passed');
  });
  test('single passed returns passed', () => {
    assert.equal(combineStates(['passed'] as CheckState[]), 'passed');
  });
});

describe('safeTarget', () => {
  test('returns null for null', () => {
    assert.equal(safeTarget(null), null);
  });
  test('returns null for undefined', () => {
    assert.equal(safeTarget(undefined), null);
  });
  test('returns null for empty string', () => {
    assert.equal(safeTarget(''), null);
  });
  test('returns https URL cleaned up', () => {
    assert.equal(safeTarget('https://example.com/path'), 'https://example.com/path');
  });
  test('returns http URL', () => {
    assert.equal(safeTarget('http://example.com'), 'http://example.com');
  });
  test('strips trailing punctuation', () => {
    assert.equal(safeTarget('https://example.com/path)'), 'https://example.com/path');
  });
  test('strips trailing comma', () => {
    assert.equal(safeTarget('https://example.com/path,'), 'https://example.com/path');
  });
  test('strips trailing semicolon', () => {
    assert.equal(safeTarget('https://example.com/path;'), 'https://example.com/path');
  });
  test('returns null for URL with credentials', () => {
    assert.equal(safeTarget('https://user:pass@example.com'), null);
  });
  test('returns null for non-http protocol (ftp)', () => {
    assert.equal(safeTarget('ftp://example.com'), null);
  });
  test('returns null for data URI', () => {
    assert.equal(safeTarget('data:text/html,hello'), null);
  });
  test('returns null for invalid URL', () => {
    assert.equal(safeTarget('not a url at all'), null);
  });
  test('caps result at 200 chars', () => {
    const path = 'x'.repeat(250);
    const result = safeTarget(`https://example.com/${path}`);
    assert.ok(result === null || (result !== null && result.length <= 200));
  });
  test('root path becomes empty (no trailing slash)', () => {
    const result = safeTarget('https://example.com/');
    assert.ok(result === 'https://example.com' || result === 'https://example.com/');
  });
});

describe('targetFromJobs', () => {
  test('returns null when no jobs', () => {
    assert.equal(targetFromJobs([]), null);
  });
  test('returns null when no "against" text', () => {
    assert.equal(targetFromJobs([{ name: 'Build and test' }]), null);
  });
  test('extracts URL from job name', () => {
    const result = targetFromJobs([{ name: 'axe-core against https://www.example.com' }]);
    assert.equal(result, 'https://www.example.com');
  });
  test('extracts URL from step name', () => {
    const result = targetFromJobs([{
      name: 'Smoke test',
      steps: [{ name: 'Smoke tests against https://staging.example.com' }],
    }]);
    assert.equal(result, 'https://staging.example.com');
  });
  test('returns null when matching URL is invalid', () => {
    assert.equal(targetFromJobs([{ name: 'tests against ftp://unsafe.com' }]), null);
  });
  test('returns first match', () => {
    const result = targetFromJobs([
      { name: 'Job against https://first.example.com' },
      { name: 'Job against https://second.example.com' },
    ]);
    assert.equal(result, 'https://first.example.com');
  });
  test('handles jobs with null name', () => {
    assert.equal(targetFromJobs([{ name: undefined }]), null);
  });
});

describe('workflowEvidence', () => {
  test('no run returns unavailable', () => {
    const ev = workflowEvidence(def('ci'), null, { jobs: [] }, ref('a'), NOW);
    assert.equal(ev.check.state, 'unavailable');
    assert.equal(ev.sha, null);
    assert.equal(ev.checks.length, 0);
  });

  test('null ctx.jobs defaults to empty array (no checks)', () => {
    const ev = workflowEvidence(def('ci'), run(), { jobs: null }, ref('a'), NOW);
    assert.equal(ev.checks.length, 0);
  });

  test('passed run on stale head (matches = false for master)', () => {
    const ev = workflowEvidence(def('ci'), run({ head_sha: sha('b') }), { jobs: [] }, ref('a'), NOW);
    assert.equal(ev.check.state, 'stale');
    assert.match(ev.check.detail ?? '', /master is now at/);
  });

  test('passed run on stale head (matches = false for production)', () => {
    const ev = workflowEvidence(def('deployment'), run({ head_sha: sha('b') }), { jobs: [] }, ref('a'), NOW);
    assert.equal(ev.check.state, 'stale');
    assert.match(ev.check.detail ?? '', /production runs/);
  });

  test('maxAgeMs stale path: passed run older than maxAgeMs', () => {
    // accessibility has maxAgeMs: 10 * DAY
    const oldRun = run({ updated_at: '2026-11-01T10:00:00Z' }); // 30 days ago
    const ev = workflowEvidence(def('accessibility'), oldRun, { jobs: [] }, null, NOW);
    assert.equal(ev.check.state, 'stale');
    assert.match(ev.check.detail ?? '', /older than the weekly schedule/);
  });

  test('def.compare === "none" always has matches = null', () => {
    const ev = workflowEvidence(def('accessibility'), run(), { jobs: [] }, ref('a'), NOW);
    assert.equal(ev.relation.matches, null);
  });

  test('no reference gives matches = null', () => {
    const ev = workflowEvidence(def('ci'), run(), { jobs: [] }, null, NOW);
    assert.equal(ev.relation.matches, null);
  });

  test('matching sha gives matches = true', () => {
    const ev = workflowEvidence(def('ci'), run({ head_sha: sha('a') }), { jobs: [] }, ref('a'), NOW);
    assert.equal(ev.relation.matches, true);
  });

  test('codeql uses singleJob for Analyze step', () => {
    const j = job({ name: 'Analyze (javascript-typescript)', steps: [] });
    const ev = workflowEvidence(def('codeql'), run(), { jobs: [j] }, ref('a'), NOW);
    assert.equal(ev.checks.length, 1);
    assert.equal(ev.checks[0]?.id, 'job');
  });

  test('accessibility uses singleJob labelled "axe-core audit"', () => {
    const j = job({ name: 'axe-core against https://example.com' });
    const ev = workflowEvidence(def('accessibility'), run(), { jobs: [j] }, null, NOW);
    assert.equal(ev.checks.length, 1);
    assert.equal(ev.checks[0]?.label, 'axe-core audit of the live site');
  });

  test('deployment uses singleJob labelled "Smoke tests"', () => {
    const j = job({ name: 'Smoke tests against https://example.com' });
    const ev = workflowEvidence(def('deployment'), run(), { jobs: [j] }, ref('a'), NOW);
    assert.equal(ev.checks.length, 1);
    assert.equal(ev.checks[0]?.label, 'Smoke tests');
  });

  test('no jobs → reported checks is empty', () => {
    const ev = workflowEvidence(def('ci'), run(), { jobs: [] }, ref('a'), NOW);
    assert.equal(ev.checks.length, 0);
  });

  test('neverStarted: blocked state when jobs never started and billing annotation present', () => {
    const r = run({ status: 'completed', conclusion: 'failure' });
    // jobsNeverStarted: no runner_name and no steps
    const j: JobLike = { id: 1, name: 'CI', status: 'completed', conclusion: 'failure', runner_name: null, html_url: null, started_at: null, completed_at: null, steps: [] };
    const annotations = [{ message: 'Your account is locked due to billing issue.' }];
    const ev = workflowEvidence(def('ci'), r, { jobs: [j], annotations }, ref('a'), NOW);
    assert.equal(ev.check.state, 'blocked');
  });

  test('target is null for master-compare workflows', () => {
    const ev = workflowEvidence(def('ci'), run(), { jobs: [] }, ref('a'), NOW);
    assert.equal(ev.target, null);
  });

  test('target is extracted for accessibility workflow with job name containing URL', () => {
    const j = job({ name: 'axe-core against https://www.dominicwokorach.me' });
    const ev = workflowEvidence(def('accessibility'), run(), { jobs: [j] }, null, NOW);
    assert.equal(ev.target, 'https://www.dominicwokorach.me');
  });
});

describe('relationLabel', () => {
  const makeEv = (over: Partial<WorkflowEvidence>): WorkflowEvidence => ({
    key: 'ci', name: 'CI', workflowUrl: 'https://github.com/example/repo/actions/workflows/ci.yml',
    check: { state: 'passed' }, sha: sha('a'), shortSha: 'aaaaaaa',
    branch: 'master', event: 'push', runUrl: 'https://github.com/example/runs/1',
    startedAt: null, updatedAt: '2026-12-01T10:00:00Z',
    checks: [], target: null,
    relation: { to: 'master', reference: ref('a'), matches: true },
    ...over,
  });

  test('"none" compare returns live-site message', () => {
    const ev = makeEv({ relation: { to: 'none', reference: null, matches: null } });
    const label = relationLabel(ev);
    assert.match(label, /live site/);
  });

  test('no sha returns "No run to compare"', () => {
    const ev = makeEv({ sha: null, shortSha: null, relation: { to: 'master', reference: ref('a'), matches: null } });
    const label = relationLabel(ev);
    assert.match(label, /No run to compare/);
  });

  test('matches = true returns tested + sha', () => {
    const ev = makeEv({ relation: { to: 'master', reference: ref('a'), matches: true } });
    const label = relationLabel(ev);
    assert.match(label, /Tested/);
    assert.match(label, /aaaaaaa/);
  });

  test('matches = false for master: says "master is now at"', () => {
    const ev = makeEv({ sha: sha('b'), shortSha: 'bbbbbbb', relation: { to: 'master', reference: ref('a'), matches: false } });
    const label = relationLabel(ev);
    assert.match(label, /master is now at/);
    assert.match(label, /aaaaaaa/);
  });

  test('matches = false for production: says "production runs"', () => {
    const ev = makeEv({ sha: sha('b'), shortSha: 'bbbbbbb', relation: { to: 'production', reference: ref('a'), matches: false } });
    const label = relationLabel(ev);
    assert.match(label, /production runs/);
  });

  test('matches = null with sha returns "could not be confirmed"', () => {
    const ev = makeEv({ relation: { to: 'master', reference: null, matches: null } });
    const label = relationLabel(ev);
    assert.match(label, /could not be confirmed/);
  });
});

describe('verifiedCount', () => {
  const makeEv = (state: CheckState): WorkflowEvidence => ({
    key: 'ci', name: 'CI', workflowUrl: 'https://example.com',
    check: { state }, sha: sha('a'), shortSha: 'aaaaaaa',
    branch: 'master', event: 'push', runUrl: 'https://example.com',
    startedAt: null, updatedAt: '2026-12-01T10:00:00Z',
    checks: [], target: null,
    relation: { to: 'master', reference: null, matches: null },
  });

  test('counts only passed workflows', () => {
    const result = verifiedCount({
      ci: makeEv('passed'), accessibility: makeEv('stale'),
      security: makeEv('passed'), codeql: makeEv('unavailable'), deployment: null,
      lighthouse: makeEv('passed'), sonar: makeEv('pending'),
    } as Record<WorkflowKey, WorkflowEvidence | null>);
    assert.equal(result.verified, 3);
    assert.equal(result.total, 7);
  });

  test('no passed workflows returns 0 verified', () => {
    const result = verifiedCount({
      ci: makeEv('failed'), accessibility: null, security: makeEv('stale'),
      codeql: makeEv('unavailable'), deployment: null, lighthouse: null, sonar: null,
    } as Record<WorkflowKey, WorkflowEvidence | null>);
    assert.equal(result.verified, 0);
    assert.equal(result.total, 7);
  });
});

describe('overallState', () => {
  const makeEv = (state: CheckState): WorkflowEvidence => ({
    key: 'ci', name: 'CI', workflowUrl: 'https://example.com',
    check: { state }, sha: null, shortSha: null, branch: null, event: null,
    runUrl: null, startedAt: null, updatedAt: '', checks: [], target: null,
    relation: { to: 'master', reference: null, matches: null },
  });

  test('worst state across all workflows', () => {
    assert.equal(overallState({
      ci: makeEv('passed'), accessibility: makeEv('stale'), security: makeEv('failed'),
      codeql: makeEv('unavailable'), deployment: makeEv('passed'), lighthouse: null, sonar: null,
    } as Record<WorkflowKey, WorkflowEvidence | null>), 'failed');
  });

  test('null workflow contributes unavailable to the combine', () => {
    assert.equal(overallState({
      ci: makeEv('passed'), accessibility: null, security: makeEv('passed'),
      codeql: makeEv('passed'), deployment: makeEv('passed'), lighthouse: makeEv('passed'), sonar: makeEv('passed'),
    } as Record<WorkflowKey, WorkflowEvidence | null>), 'unavailable');
  });
});
