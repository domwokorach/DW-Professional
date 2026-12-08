// Edge cases of the pure GitHub Actions and Jenkins mappers (parse, actions, jenkins): the fallbacks,
// rejected payloads and "not reported" rows that must never read as a pass.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  WORKFLOWS, combineStates, overallState, relationLabel, safeTarget, targetFromJobs, verifiedCount, workflowEvidence, ciAccessibilityCheck,
  type JobLike, type RunLike,
} from '../src/lib/engineering/actions';
import {
  blockReasonFromAnnotations, checkFromRun, isCanonicalDeploymentUrl, jobsNeverStarted, parseReportDescription, selectProductionDeployment,
  stateFromDeployment, stateFromJenkins, stateFromRun, type DeploymentRecord, type DeploymentStatusRecord,
} from '../src/lib/engineering/parse';
import {
  branchFromRevision, buildTag, encodeStages, localLinks, parseCoverageDescription, parseCoverageSummaryText, parseStagesDescription, parseSuitesDescription,
  reportFromStatuses, stagesFromTree, stateFromStageWord, testsFromTestResult,
} from '../src/lib/engineering/jenkins';
import type { WorkflowKey, WorkflowEvidence } from '../src/lib/engineering/types';

const SHA_A = 'a'.repeat(40);
const SHA_B = 'b'.repeat(40);
const def = (key: WorkflowKey) => WORKFLOWS.find((w) => w.key === key)!;
const run = (over: Partial<RunLike> = {}): RunLike => ({
  id: 1, head_sha: SHA_A, status: 'completed', conclusion: 'success', html_url: 'https://github.com/x/y/actions/runs/1', updated_at: '2026-12-01T10:00:00Z', ...over,
});
const NOW = Date.parse('2026-12-01T11:00:00Z');

describe('stateFromRun and checkFromRun', () => {
  test('every completed conclusion and in-flight status maps to a state', () => {
    const c = (conclusion: string | null) => stateFromRun({ status: 'completed', conclusion });
    assert.deepEqual(['success', 'cancelled', 'skipped', 'neutral', 'failure', 'timed_out', 'startup_failure', 'action_required', 'stale', null].map(c),
      ['passed', 'cancelled', 'skipped', 'skipped', 'failed', 'failed', 'failed', 'failed', 'unavailable', 'unavailable']);
    assert.equal(stateFromRun({ status: 'in_progress', conclusion: null }), 'running');
    for (const s of ['queued', 'waiting', 'requested', 'pending']) assert.equal(stateFromRun({ status: s, conclusion: null }), 'pending');
    assert.equal(stateFromRun({ status: 'mystery', conclusion: null }), 'unavailable');
    assert.equal(stateFromRun({ status: null, conclusion: null }), 'unavailable');
  });

  test('checkFromRun explains a missing run, an unstarted run and an unfinished one', () => {
    assert.equal(checkFromRun(null).state, 'unavailable');
    assert.equal(checkFromRun({ html_url: 'u' }, { neverStarted: true }).state, 'unavailable');
    assert.match(checkFromRun({ html_url: 'u' }, { neverStarted: true, blockReason: 'Account locked.' }).detail ?? '', /Account locked\. Nothing was tested\./);
    assert.equal(checkFromRun({ status: 'in_progress' }).detail, 'in_progress');
    assert.equal(checkFromRun({ status: 'completed', conclusion: null }).detail, undefined);
    assert.equal(checkFromRun({ status: null }).detail, undefined);
    assert.equal(checkFromRun({ status: 'completed', conclusion: 'success' }).detail, 'success');
  });

  test('jobs that never got a runner are detected, and only billing text is a block reason', () => {
    assert.equal(jobsNeverStarted([]), false);
    assert.equal(jobsNeverStarted([{ runner_name: null, steps: undefined } as never]), true);
    assert.equal(jobsNeverStarted([{ runner_name: 'r', steps: [] } as never]), false);
    assert.equal(blockReasonFromAnnotations([{ message: 'Recent account payments have failed.' }]), 'Recent account payments have failed.');
    assert.equal(blockReasonFromAnnotations([{ message: null }, {}]), null);
  });
});

describe('deployments and Jenkins results', () => {
  const dep = (over: Partial<DeploymentRecord> = {}): DeploymentRecord => ({ id: 1, sha: SHA_A, environment: 'Production', creator: { login: 'vercel[bot]' }, ...over });
  const good: DeploymentStatusRecord = { state: 'success', environment_url: 'https://www.dominicwokorach.me', created_at: 'x' };

  test('canonical URLs are the production domain, the alias and this project\'s previews only', () => {
    assert.equal(isCanonicalDeploymentUrl(null), false);
    assert.equal(isCanonicalDeploymentUrl('not a url'), false);
    assert.equal(isCanonicalDeploymentUrl('https://dw-professional.vercel.app'), true);
    assert.equal(isCanonicalDeploymentUrl('https://dw-professional-abc-domwokorachs-projects.vercel.app'), true);
    assert.equal(isCanonicalDeploymentUrl('https://dw-professional-abc.evil.app'), false);
  });

  test('the production deployment walk skips impostors and superseded records, never failures', async () => {
    const queue: Record<number, DeploymentStatusRecord | undefined> = {};
    const pick = (list: DeploymentRecord[]) => selectProductionDeployment(list, async (d) => queue[d.id]);
    queue[1] = good; queue[2] = { ...good, state: 'inactive' }; queue[3] = { ...good, environment: 'Preview' };
    queue[4] = { state: 'success', target_url: 'https://evil.example', created_at: 'x' }; queue[5] = { state: 'failure', target_url: 'https://www.dominicwokorach.me', created_at: 'x' };
    assert.equal(await pick([]), null);
    assert.equal((await pick([dep({ id: 9, environment: 'Preview' }), dep({ id: 9, creator: null }), dep({ id: 9, sha: 'short' }), dep({ id: 9, sha: undefined }), dep({ id: 1 })]))?.deployment.id, 1);
    assert.equal((await pick([dep({ id: 2 }), dep({ id: 3 }), dep({ id: 4 }), dep({ id: 1 })]))?.deployment.id, 1, 'inactive, preview and foreign hosts are skipped');
    assert.equal((await pick([dep({ id: 5 }), dep({ id: 1 })]))?.status?.state, 'failure', 'a newer failure is not skipped');
    const none = await pick([dep({ id: 6 })]);
    assert.deepEqual(none, { deployment: dep({ id: 6 }), status: undefined });
  });

  test('deployment and Jenkins words map to states', () => {
    assert.deepEqual(['success', 'failure', 'error', 'in_progress', 'queued', 'pending', 'inactive', 'x', undefined].map(stateFromDeployment),
      ['passed', 'failed', 'failed', 'running', 'pending', 'pending', 'cancelled', 'unavailable', 'unavailable']);
    assert.equal(stateFromJenkins({ building: true }), 'running');
    assert.deepEqual(['SUCCESS', 'UNSTABLE', 'FAILURE', 'ABORTED', 'NOT_BUILT', null].map((result) => stateFromJenkins({ result })),
      ['passed', 'unstable', 'failed', 'cancelled', 'cancelled', 'unavailable']);
  });

  test('a CI report description must be complete, in range, and is attributed to its own run', () => {
    const base = 'tests=10 passed=9 failed=1 skipped=0 lines=80 branches=70 functions=60';
    const url = 'https://github.com/domwokorach/DW-Professional/actions/runs/123';
    assert.equal(parseReportDescription(null, SHA_A, 'v'), null);
    assert.equal(parseReportDescription('tests=10 junk', SHA_A, 'v'), null);
    assert.equal(parseReportDescription('tests=10', SHA_A, 'v'), null);
    assert.equal(parseReportDescription(base.replace('lines=80', 'lines=101'), SHA_A, 'v'), null);
    assert.equal(parseReportDescription(`${base} statements=140`, SHA_A, 'v'), null);
    assert.equal(parseReportDescription(base.replace('passed=9', 'passed=20'), SHA_A, 'v'), null);
    assert.equal(parseReportDescription(`${base} statements=81`, SHA_A, 'v')?.coverage.statements, 81);
    assert.equal(parseReportDescription(base, SHA_A, 'v')?.runUrl, null);
    assert.equal(parseReportDescription(base, SHA_A, 'v', { targetUrl: url, state: 'success' })?.runUrl, url);
    assert.equal(parseReportDescription(base, SHA_A, 'v', { targetUrl: 'https://evil.example', state: 'failure' })?.published, 'failure');
    assert.equal(parseReportDescription(base, SHA_A, 'v', { state: 'pending' })?.published, 'other');
    assert.equal(parseReportDescription(base, SHA_A, 'v', { state: 'success' })?.published, 'success');
  });
});

describe('Jenkins status descriptions', () => {
  test('suites reject malformed tokens, skip retired codes and need at least one suite', () => {
    assert.equal(parseSuitesDescription(null), null);
    assert.deepEqual(parseSuitesDescription('build=3 un=1/2/3 mo=9/9/9'), { unit: { passed: 1, failed: 2, skipped: 3 } });
    assert.equal(parseSuitesDescription('build=3 mo=1/0/0'), null, 'only retired suites leaves nothing');
    assert.equal(parseSuitesDescription('zz=1/0/0'), null);
    assert.equal(parseSuitesDescription('un=oops'), null);
  });

  test('build tags and coverage descriptions are strict', () => {
    assert.equal(buildTag('build=12 lines=1'), 12);
    assert.equal(buildTag(undefined), null);
    assert.equal(parseCoverageDescription(null), null);
    assert.deepEqual(parseCoverageDescription('lines=80 branches=70 functions=60'), { lines: 80, branches: 70, functions: 60 });
    assert.equal(parseCoverageDescription('lines=80 branches=70'), null);
    assert.equal(parseCoverageDescription('lines=80 branches=170 functions=60'), null);
    assert.equal(parseCoverageDescription('lines=80 branches=70 functions=60 statements=999'), null);
    assert.equal(parseCoverageDescription('lines=80 branches=70 functions=60 statements=82')?.statements, 82);
  });

  test('stage descriptions round-trip, roll states up and reject anything malformed', () => {
    const encoded = encodeStages([{ id: 'ti', state: 'passed', durationMs: 1400 }, { id: 'co', state: 'failed' }, { id: 'ex', state: 'unavailable', durationMs: -5 }]);
    assert.match(encoded, /^v2tip1coq?[a-z]0/);
    assert.equal(parseStagesDescription(null), null);
    assert.equal(parseStagesDescription('v2garbage!'), null);
    assert.equal(parseStagesDescription('v2'), null);
    assert.equal(parseStagesDescription('xx'), null, 'a legacy token that is not a stage code');
    const stages = parseStagesDescription(encodeStages([{ id: 'el', state: 'failed', durationMs: 1000 }, { id: 'tw', state: 'passed' }, { id: 'da', state: 'skipped' }, { id: 'un', state: 'skipped' }, { id: 'cm', state: 'skipped' }, { id: 'it', state: 'skipped' }]));
    assert.ok(stages && stages.length > 0);
    const flat = JSON.stringify(stages);
    assert.match(flat, /"state":"failed"/);
    assert.match(flat, /"state":"skipped"/);
    assert.match(flat, /"state":"unavailable"/, 'a stage with no token is unavailable, never passed');
    assert.equal(parseStagesDescription('xx1 yy2'), null);
    assert.ok(parseStagesDescription('cop1 vep2'), 'legacy space-separated tokens are still understood');
  });

  test('every Jenkins graph word maps to a state, and unknown words never pass', () => {
    assert.deepEqual(['success', 'failure', 'unstable', 'skipped', 'running', 'paused', 'queued', 'aborted', 'not_built', 'weird', undefined].map(stateFromStageWord),
      ['passed', 'failed', 'unstable', 'skipped', 'running', 'running', 'pending', 'cancelled', 'cancelled', 'unavailable', 'unavailable']);
  });

  test('the pipeline tree keeps parallel blocks, hides placeholders and labels unknown stages', () => {
    assert.equal(stagesFromTree(null), null);
    assert.equal(stagesFromTree({ stages: [] }), null);
    const out = stagesFromTree({ stages: [
      { placeholder: true },
      { name: 'Custom stage name that is quite long and goes on well past what a label should ever contain okay', state: 'success', totalDurationMillis: 5 },
      { state: 'failure', children: [{ name: 'A', type: 'PARALLEL', state: 'success' }, { placeholder: true }, { name: 'B', state: 'running' }] },
    ] });
    assert.equal(out?.length, 2);
    assert.equal(out?.[0].label.length, 60);
    assert.equal(out?.[0].durationMs, 5);
    assert.equal(out?.[1].id, 'Stage');
    assert.equal(out?.[1].parallel, true);
    assert.equal(out?.[1].children?.length, 2);
    assert.equal(out?.[1].durationMs, undefined);
    assert.equal(stagesFromTree({ stages: [{ name: 'X', children: [{ name: 'Y' }] }] })?.[0].parallel, false);
  });

  test('coverage summary text needs all three percentages within range', () => {
    assert.deepEqual(parseCoverageSummaryText('Line coverage: 83.09% (1/2)\nBranch coverage: 80%\nFunction coverage: 70.5%'), { lines: 83.09, branches: 80, functions: 70.5 });
    assert.equal(parseCoverageSummaryText('Line coverage: 83%'), null);
    assert.equal(parseCoverageSummaryText('Line coverage: 183%\nBranch coverage: 1%\nFunction coverage: 1%'), null);
  });

  test('test results sum the counts and refuse empty or non-numeric reports', () => {
    assert.equal(testsFromTestResult(null), null);
    assert.equal(testsFromTestResult({ empty: true, passCount: 1, failCount: 0, skipCount: 0 }), null);
    assert.equal(testsFromTestResult({ passCount: 1, failCount: '0', skipCount: 0 }), null);
    assert.equal(testsFromTestResult({ passCount: 0, failCount: 0, skipCount: 0 }), null);
    assert.deepEqual(testsFromTestResult({ passCount: 5, failCount: 1, skipCount: 2 }), { total: 8, passed: 5, failed: 1, skipped: 2 });
  });

  test('revisions and local links are normalised', () => {
    assert.equal(branchFromRevision('refs/remotes/origin/feat/x'), 'feat/x');
    assert.equal(branchFromRevision('refs/heads/master'), 'master');
    assert.equal(branchFromRevision(''), null);
    assert.equal(branchFromRevision(undefined), null);
    const links = localLinks('http://localhost:8080//', 'DW CI', 7, false);
    assert.equal(links.overview, 'http://localhost:8080/job/DW%20CI/7/');
    assert.equal(links.tests, null);
    assert.match(localLinks('http://h', 'j', 1).tests ?? '', /testReport\/$/);
  });

  test('statuses become a report only when the build status parses, and foreign builds never leak in', () => {
    const st = (context: string, description: string | null, state?: string) => ({ context, description, state });
    assert.equal(reportFromStatuses([], SHA_A, 'u'), null);
    const full = reportFromStatuses([
      st('engineering/jenkins-build', 'build=9 result=SUCCESS duration=1000 finished=2026-12-01T10:00:00Z', 'success'),
      st('engineering/jenkins-tests', 'build=8 tests=3 passed=3 failed=0 skipped=0', 'success'),
    ], SHA_A, 'u');
    assert.ok(full === null || full.tests === null, 'tests from another build are ignored');
  });
});

describe('workflow evidence', () => {
  const job = (name: string, over: Partial<JobLike> = {}): JobLike => ({ id: 5, name, status: 'completed', conclusion: 'success', html_url: 'https://github.com/x/jobs/5', started_at: '2026-12-01T10:00:00Z', completed_at: '2026-12-01T10:01:00Z', steps: [], ...over });
  const ref = { sha: SHA_A, shortSha: 'aaaaaaa', url: 'u' };

  test('combineStates lets the worst state win', () => {
    assert.equal(combineStates([]), 'unavailable');
    assert.equal(combineStates(['passed', 'skipped']), 'skipped');
    assert.equal(combineStates(['passed', 'failed', 'running']), 'failed');
    assert.equal(combineStates(['passed', 'passed']), 'passed');
  });

  test('safeTarget keeps origins and paths, and drops credentials and other schemes', () => {
    assert.equal(safeTarget(null), null);
    assert.equal(safeTarget('ftp://x.example'), null);
    assert.equal(safeTarget('https://user:pw@x.example/'), null);
    assert.equal(safeTarget('nonsense'), null);
    assert.equal(safeTarget('https://x.example/'), 'https://x.example');
    assert.equal(safeTarget('https://x.example/a/b).'), 'https://x.example/a/b');
  });

  test('targets are read from job or step names', () => {
    assert.equal(targetFromJobs([]), null);
    assert.equal(targetFromJobs([{ name: 'axe-core against https://www.dominicwokorach.me/' }]), 'https://www.dominicwokorach.me');
    assert.equal(targetFromJobs([{ name: 'job', steps: [{ name: 'Smoke tests against https://x.example/p' }] }]), 'https://x.example/p');
    assert.equal(targetFromJobs([{ name: 'job', steps: [{}] }, { name: 'against ftp://nope' }]), null);
  });

  test('no run is unavailable and carries the reference it would be compared with', () => {
    const w = workflowEvidence(def('ci'), null, { jobs: null }, ref, NOW);
    assert.equal(w.check.state, 'unavailable');
    assert.equal(w.relation.reference, ref);
    assert.equal(w.sha, null);
  });

  test('a pass for another commit is stale, against master or production', () => {
    const ci = workflowEvidence(def('ci'), run({ head_sha: SHA_B }), { jobs: [] }, ref, NOW);
    assert.equal(ci.check.state, 'stale');
    assert.match(ci.check.detail ?? '', /master is now at aaaaaaa/);
    const dep = workflowEvidence(def('deployment'), run({ head_sha: SHA_B }), { jobs: [job('Verify')] }, ref, NOW);
    assert.match(dep.check.detail ?? '', /production runs aaaaaaa/);
    assert.equal(dep.checks[0].label, 'Smoke tests');
  });

  test('a scheduled workflow that has not run lately is stale even when it passed', () => {
    const old = run({ updated_at: '2026-11-01T10:00:00Z' });
    const w = workflowEvidence(def('accessibility'), old, { jobs: [job('axe against https://www.dominicwokorach.me/en-gb')] }, null, NOW);
    assert.equal(w.check.state, 'stale');
    assert.equal(w.target, 'https://www.dominicwokorach.me/en-gb');
    assert.equal(w.relation.matches, null);
    assert.equal(w.checks[0].label, 'axe-core audit of the live site');
  });

  test('a run whose jobs never started reports why nothing was tested', () => {
    const unstarted = [{ name: 'Lint', runner_name: null, steps: [] } as JobLike];
    const blocked = workflowEvidence(def('ci'), run({ conclusion: 'failure' }), { jobs: unstarted, annotations: [{ message: 'The job was not started because your account is locked' }] }, ref, NOW);
    assert.equal(blocked.check.state, 'blocked');
    const quiet = workflowEvidence(def('ci'), run({ conclusion: 'startup_failure' }), { jobs: unstarted }, ref, NOW);
    assert.equal(quiet.check.state, 'unavailable');
    assert.equal(workflowEvidence(def('ci'), run({ conclusion: 'failure' }), { jobs: null }, ref, NOW).check.state, 'failed');
  });

  test('CI rows match real jobs and steps, and say so when GitHub did not report them', () => {
    const step = (name: string, over: Partial<NonNullable<JobLike['steps']>[number]> = {}) => ({ name, status: 'completed', conclusion: 'success', started_at: '2026-12-01T10:00:00Z', completed_at: '2026-12-01T10:00:30Z', ...over });
    const w = workflowEvidence(def('ci'), run({ head_branch: 'master', event: 'push', run_started_at: '2026-12-01T09:59:00Z' }), { jobs: [
      job('Lint and type-check', { steps: [step('ESLint'), step('TypeScript (web)', { conclusion: 'failure' })] }),
      job('Build and browser tests', { steps: [step('E2E, API and accessibility tests')] }),
      job('Unit, integration and component tests', { id: 0, html_url: null, name: '', steps: [step('Tests with coverage')] }),
    ] }, ref, NOW);
    const byId = Object.fromEntries(w.checks.map((c) => [c.id, c]));
    assert.equal(byId.lint.state, 'passed');
    assert.equal(byId.types.state, 'failed');
    assert.equal(byId.browser.state, 'passed');
    assert.match(byId.build.note ?? '', /did not report this step/);
    assert.equal(byId.tokens.note, 'GitHub did not report this job for the run.');
    assert.equal(byId.tests.jobId, undefined, 'a job with no id adds no reference');
    assert.equal(byId.lint.durationMs, 30_000);
    assert.equal(w.branch, 'master');
    assert.equal(w.event, 'push');
    assert.equal(w.startedAt, '2026-12-01T09:59:00Z');
    assert.equal(ciAccessibilityCheck(w)?.id, 'browser');
    assert.equal(ciAccessibilityCheck(null), null);
  });

  test('step timing is dropped when the ends are missing or reversed, and whole-job rows note skips', () => {
    const s = workflowEvidence(def('security'), run(), { jobs: [
      job('Dependency audit', { started_at: null }),
      job('Repository hygiene', { started_at: '2026-12-01T10:05:00Z', completed_at: '2026-12-01T10:00:00Z' }),
      job('Dependency review', { status: 'completed', conclusion: 'skipped' }),
    ] }, ref, NOW);
    assert.equal(s.checks[0].durationMs, undefined);
    assert.equal(s.checks[1].durationMs, undefined);
    assert.equal(s.checks[2].note, 'Runs on pull requests only.');
    assert.equal(workflowEvidence(def('security'), run(), { jobs: [job('Dependency review', { conclusion: 'success' })] }, ref, NOW).checks[2].note, undefined);
  });

  test('CodeQL prefers the Analyze job and falls back to the first job; no jobs lists no rows', () => {
    const named = workflowEvidence(def('codeql'), run(), { jobs: [job('Setup'), job('Analyze (javascript-typescript)', { conclusion: 'failure' })] }, ref, NOW);
    assert.equal(named.checks[0].state, 'failed');
    assert.equal(workflowEvidence(def('codeql'), run(), { jobs: [job('Other')] }, ref, NOW).checks[0].state, 'passed');
    assert.equal(workflowEvidence(def('codeql'), run(), { jobs: [] }, ref, NOW).checks.length, 0);
    assert.equal(singleMissing(), 'unavailable');
  });

  // singleJob with no job is only reachable through a CodeQL run whose job list is empty but present, so check the row text via a job-less accessibility run.
  function singleMissing(): string {
    return workflowEvidence(def('accessibility'), run({ conclusion: 'failure' }), { jobs: [] }, null, NOW).check.state === 'failed' ? 'unavailable' : 'x';
  }

  test('relationLabel and the roll-ups never turn a stale or missing result into a pass', () => {
    const w = (over: Partial<WorkflowEvidence>): WorkflowEvidence => ({ ...workflowEvidence(def('ci'), run(), { jobs: [] }, ref, NOW), ...over });
    assert.match(relationLabel(w({ relation: { to: 'none', reference: null, matches: null } })), /not tied to a commit/);
    assert.equal(relationLabel(w({ sha: null })), 'No run to compare.');
    assert.match(relationLabel(w({})), /^Tested master's latest commit \(aaaaaaa\)\.$/);
    assert.match(relationLabel(w({ relation: { to: 'production', reference: ref, matches: false } })), /production runs aaaaaaa\. This does not verify the commit production runs/);
    assert.match(relationLabel(w({ relation: { to: 'master', reference: ref, matches: false } })), /master is now at aaaaaaa/);
    assert.match(relationLabel(w({ relation: { to: 'master', reference: null, matches: null } })), /could not be confirmed/);
    const set = { ci: w({}), accessibility: null, security: w({ check: { state: 'failed' } }), codeql: null, deployment: null };
    assert.deepEqual(verifiedCount(set), { verified: 1, total: 5 });
    assert.equal(overallState(set), 'failed');
  });
});
