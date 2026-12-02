#!/usr/bin/env node
// Publishes sanitised Jenkins results to GitHub as commit statuses on the exact commit Jenkins tested, so the public
// site can show them without ever reaching Jenkins. Contexts: engineering/jenkins, -tests, -coverage, -stages.
//
//   node scripts/ci/publish-status.mjs --build 23 --from-home   publish a finished build, read from $JENKINS_HOME
//   node scripts/ci/publish-status.mjs                          inside the pipeline: uses BUILD_NUMBER, GIT_COMMIT, RESULT
//   add --dry-run to print the statuses without sending anything
//
// Needs GITHUB_STATUS_TOKEN (a fine-grained token with only "Commit statuses: Read and write" on this repository; read is used to find earlier statuses on the commit), stored in
// Jenkins Credentials and bound with withCredentials. It is sent only to api.github.com and never printed.
// Everything published is derived from Jenkins' own files; a value that cannot be read is omitted, never invented.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { CASE } from './normalise-junit.mjs';

const OWNER = 'domwokorach';
const REPO = 'DW-Professional';
const JOB = process.env.JENKINS_JOB || 'DW-Professional-CI';
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const value = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const dryRun = flag('--dry-run');
const catalog = JSON.parse(readFileSync(new URL('../../src/lib/engineering/jenkins-stages.json', import.meta.url), 'utf8')).stages;

const fail = (m) => { console.error(`publish-status: ${m}`); process.exit(1); };
const flatten = (stages) => stages.flatMap((s) => [...(s.id ? [s] : []), ...flatten(s.parallel ?? []), ...flatten(s.children ?? [])]);
const ids = new Map(flatten(catalog).map((s) => [s.name, s.id]));
const CODE = { success: 'p', failure: 'f', unstable: 'u', skipped: 's', running: 'r', aborted: 'a', not_built: 'a', queued: 'q' };

function readJson(path) { try { return JSON.parse(readFileSync(path, 'utf8')); } catch { return null; } }
function readText(path) { try { return readFileSync(path, 'utf8'); } catch { return null; } }

// ---- gather real data -------------------------------------------------------------------------------------------
const home = process.env.JENKINS_HOME || join(homedir(), '.jenkins');
const build = Number(value('--build') || process.env.BUILD_NUMBER);
if (!Number.isInteger(build) || build < 1) fail('no build number (pass --build N or run inside Jenkins)');
const dir = join(home, 'jobs', JOB, 'builds', String(build));

let result = process.env.RESULT || '';
let sha = process.env.GIT_COMMIT || '';
let durationSec = null;
let finishedSec = null;
let tree = null;
if (existsSync(dir)) {
  const xml = readText(join(dir, 'build.xml')) ?? '';
  const pick = (re) => re.exec(xml)?.[1];
  // The first <result> in build.xml is the build's own; later ones belong to nested stage actions.
  result ||= pick(/<result>([A-Z_]+)<\/result>/) ?? '';
  const start = Number(pick(/<startTime>(\d+)<\/startTime>/));
  const duration = Number(pick(/<duration>(\d+)<\/duration>/));
  if (start && duration) { durationSec = Math.round(duration / 1000); finishedSec = Math.round((start + duration) / 1000); }
  sha ||= pick(/<lastBuiltRevision[\s\S]*?<sha1>([0-9a-f]{40})<\/sha1>/) ?? pick(/<sha1>([0-9a-f]{40})<\/sha1>/) ?? '';
  tree = readJson(join(dir, 'pipeline-graph-view-tree.v3.json'));
}
if (!/^[0-9a-f]{40}$/.test(sha)) fail('could not determine the tested commit SHA; refusing to publish against a guess');
if (!['SUCCESS', 'FAILURE', 'UNSTABLE', 'ABORTED', 'RUNNING'].includes(result)) fail(`build result "${result}" is not final or not recognised; refusing to publish`);

// Tests and coverage come from the files the pipeline archived, and only when they are complete and consistent.
// Preferred source: the JUnit XML itself (recounted here, so the numbers do not depend on any summary written earlier), checked
// against reports/junit-summary.json, plus c8's coverage-summary.json cross-checked against lcov.info. Builds that predate this
// (and have only reports/ci/*) still publish through the legacy path below.
const archive = existsSync(join(dir, 'archive/reports')) ? join(dir, 'archive/reports') : 'reports';
const junitDir = join(archive, 'junit');
const tag = `build=${build}`;

// Suites shown separately on the site. A suite exists only when at least one of its reports exists.
const SUITE_SOURCES = { un: ['unit'], co: ['component'], in: ['integration'], e2: ['e2e-chromium', 'e2e-firefox', 'e2e-webkit', 'e2e-branded'], mo: ['mobile'], ax: ['e2e-a11y'], sm: ['e2e-smoke'], nt: ['maestro-ios', 'maestro-android'] };
// Lighthouse writes one case per performance budget; it is reported as performance, not as a test suite.
const NOT_TEST_SUITES = new Set(['lighthouse']);

function countCases(path) {
  const xml = readText(path);
  if (!xml) return null;
  const c = { passed: 0, failed: 0, skipped: 0 };
  for (const [block] of xml.matchAll(CASE)) {
    if (/<(failure|error)\b/.test(block)) c.failed++;
    else if (/<skipped\b/.test(block)) c.skipped++;
    else c.passed++;
  }
  return c;
}

let tests = null;
let suites = null;
let testsFailing = false;
const junitFiles = existsSync(junitDir) ? readdirSync(junitDir).filter((f) => f.endsWith('.xml')).map((f) => f.slice(0, -4)) : [];
if (junitFiles.length) {
  const counts = new Map(junitFiles.filter((n) => !NOT_TEST_SUITES.has(n)).map((n) => [n, countCases(join(junitDir, `${n}.xml`))]));
  const junitSummary = readJson(join(archive, 'junit-summary.json'));
  // The validator's own recount must agree with this one, otherwise something changed between validation and publishing.
  const disagree = (junitSummary?.rows ?? []).filter((r) => counts.has(r.name) && (counts.get(r.name).passed !== r.passed || counts.get(r.name).failed !== r.failed || counts.get(r.name).skipped !== r.skipped));
  if (!junitSummary) console.warn(`publish-status: ${join(archive, 'junit-summary.json')} is missing, so report completeness cannot be confirmed; tests are not published.`);
  else if (disagree.length) console.warn(`publish-status: recount disagrees with junit-summary.json for ${disagree.map((r) => r.name).join(', ')}; tests are not published.`);
  else {
    const sum = (list) => list.reduce((t, c) => ({ passed: t.passed + c.passed, failed: t.failed + c.failed, skipped: t.skipped + c.skipped }), { passed: 0, failed: 0, skipped: 0 });
    const all = sum([...counts.values()].filter(Boolean));
    const total = all.passed + all.failed + all.skipped;
    const incomplete = (junitSummary.missing?.length ?? 0) > 0 || (junitSummary.errors?.length ?? 0) > 0;
    if (total > 0) {
      tests = `${tag} tests=${total} passed=${all.passed} failed=${all.failed} skipped=${all.skipped}`;
      testsFailing = all.failed > 0 || incomplete;
      const parts = Object.entries(SUITE_SOURCES).flatMap(([code, names]) => {
        const present = names.filter((n) => counts.get(n));
        if (!present.length) return [];
        const c = sum(present.map((n) => counts.get(n)));
        return [`${code}=${c.passed}/${c.failed}/${c.skipped}`];
      });
      if (parts.length) suites = `${tag} ${parts.join(' ')}`;
      if (incomplete) console.warn(`publish-status: the report set is incomplete (missing: ${(junitSummary.missing ?? []).join(', ') || 'none'}); the tests status is published as failing.`);
    }
  }
} else {
  const legacy = readJson(join(existsSync(join(dir, 'archive/reports/ci')) ? join(dir, 'archive/reports/ci') : 'reports/ci', 'test-summary.json'));
  if (legacy && [legacy.tests, legacy.passed, legacy.failed, legacy.skipped].every(Number.isInteger) && legacy.passed + legacy.failed + legacy.skipped <= legacy.tests && legacy.tests > 0) {
    tests = `${tag} tests=${legacy.tests} passed=${legacy.passed} failed=${legacy.failed} skipped=${legacy.skipped}`;
    testsFailing = legacy.failed > 0;
  }
}

// Coverage: c8's json-summary, accepted only when lcov.info (written by the same run) agrees on lines, branches and functions.
// Statements are not in lcov, so they come from the c8 summary alone.
let coverage = null;
let coverageFailing = false;
const covDir = join(archive, 'coverage');
const covJson = readJson(join(covDir, 'coverage-summary.json'))?.total;
const lcov = readText(join(covDir, 'lcov.info'));
if (covJson && lcov) {
  const sumOf = (key) => [...lcov.matchAll(new RegExp(`^${key}:(\\d+)$`, 'gm'))].reduce((t, m) => t + Number(m[1]), 0);
  const pct = (hit, found) => (found ? (hit / found) * 100 : NaN);
  const fromLcov = { lines: pct(sumOf('LH'), sumOf('LF')), branches: pct(sumOf('BRH'), sumOf('BRF')), functions: pct(sumOf('FNH'), sumOf('FNF')) };
  const stated = { statements: covJson.statements?.pct, lines: covJson.lines?.pct, branches: covJson.branches?.pct, functions: covJson.functions?.pct };
  const agrees = Object.keys(fromLcov).every((k) => Math.abs(fromLcov[k] - stated[k]) <= 0.1);
  if (!agrees) console.warn(`publish-status: coverage-summary.json (${JSON.stringify(stated)}) disagrees with lcov.info (${JSON.stringify(fromLcov)}); coverage is not published.`);
  else if (Object.values(stated).every((n) => Number.isFinite(n) && n >= 0 && n <= 100)) {
    coverage = `${tag} statements=${stated.statements} lines=${stated.lines} branches=${stated.branches} functions=${stated.functions}`;
    const rc = readJson('.c8rc.json') ?? {};
    coverageFailing = ['statements', 'lines', 'branches', 'functions'].some((k) => stated[k] < (rc[k] ?? 0));
  }
}
if (!coverage) {
  const covText = readText(join(existsSync(join(dir, 'archive/reports/ci')) ? join(dir, 'archive/reports/ci') : 'reports/ci', 'coverage-summary.txt'));
  if (covText) {
    const p = (label) => Number(new RegExp(`${label} coverage:\\s*(\\d+(?:\\.\\d+)?)%`).exec(covText)?.[1]);
    const [l, b, f] = [p('Line'), p('Branch'), p('Function')];
    if ([l, b, f].every((n) => Number.isFinite(n) && n <= 100)) coverage = `${tag} lines=${l} branches=${b} functions=${f}`;
  }
}

// Stage results: only stages named in the shared catalog are published (their ids keep the description under 140 characters).
let stages = null;
if (tree?.stages) {
  const out = [];
  let named = 0;
  const walk = (nodes) => nodes.forEach((n) => {
    const id = ids.get(n.name);
    if (!n.placeholder && n.name) named++;
    if (id && !n.placeholder) out.push(`${id}${CODE[n.state] ?? 'q'}${Math.round((n.totalDurationMillis ?? 0) / 1000)}`);
    walk(n.children ?? []);
  });
  walk(tree.stages);
  // A build from an older pipeline matches few of today's stage names. Publishing that fragment would show a mostly
  // "unavailable" pipeline (and replace a fuller one), so it is withheld unless at least half the build's stages map.
  if (out.length && out.length * 2 >= named) stages = `v2${out.join('')}`;
  else if (out.length) console.warn(`publish-status: only ${out.length} of ${named} stages of build #${build} match the current stage catalogue; the stages status is not published.`);
}

const ghState = { SUCCESS: 'success', FAILURE: 'failure', UNSTABLE: 'failure', ABORTED: 'error', RUNNING: 'pending' }[result];
const buildLine = `build=${build} result=${result}${durationSec === null ? '' : ` duration=${durationSec}`}${finishedSec === null ? '' : ` finished=${finishedSec}`}`;
const evidence = `https://github.com/${OWNER}/${REPO}/commit/${sha}`;
const statuses = [
  { context: 'engineering/jenkins', state: ghState, description: buildLine },
  tests && { context: 'engineering/jenkins-tests', state: testsFailing ? 'failure' : 'success', description: tests },
  suites && { context: 'engineering/jenkins-suites', state: testsFailing ? 'failure' : 'success', description: suites },
  coverage && { context: 'engineering/jenkins-coverage', state: coverageFailing ? 'failure' : 'success', description: coverage },
  stages && { context: 'engineering/jenkins-stages', state: ghState, description: stages },
].filter(Boolean);
for (const s of statuses) if (s.description.length > 140) fail(`${s.context} description is ${s.description.length} characters; GitHub allows 140`);

for (const s of statuses) console.log(`${dryRun ? '[dry run] ' : ''}${s.context} -> ${s.state}: ${s.description}`);
// While the build is still running, no report exists yet: that is expected, not a failure. After it finishes, a missing
// mandatory report is reported as the problem it is.
const running = result === 'RUNNING';
for (const [name, v] of [['tests', tests], ['suites', suites], ['coverage', coverage], ['stages', stages]]) {
  if (v) continue;
  console.warn(running
    ? `publish-status: no ${name} data yet for build #${build}; expected while it is running. It is published when the build finishes.`
    : `publish-status: no complete ${name} data for build #${build}; that status is not published.`);
}
if (dryRun) process.exit(0);

// ---- publish ------------------------------------------------------------------------------------------------------
// Trim: a trailing newline pasted into the Jenkins credential makes GitHub answer 401.
const token = process.env.GITHUB_STATUS_TOKEN?.trim();
if (!token) fail('GITHUB_STATUS_TOKEN is not set; nothing was published');
const headers = { Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', Authorization: `Bearer ${token}`, 'Content-Type': 'application/json', 'User-Agent': 'dw-professional-jenkins' };

// A rebuild of the same commit must not leave an earlier build's tests, coverage or stages beside this build's result:
// where this build has no complete data but GitHub already holds a value for that context, overwrite it with an explicit
// "unavailable" in the build's own state (so a green build is never turned red by it).
try {
  const res = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/commits/${sha}/statuses?per_page=100`, { headers, signal: AbortSignal.timeout(10_000) });
  if (res.ok) {
    const existing = new Set((await res.json()).map((x) => x.context));
    for (const [context, value] of [['engineering/jenkins-tests', tests], ['engineering/jenkins-suites', suites], ['engineering/jenkins-coverage', coverage], ['engineering/jenkins-stages', stages]]) {
      if (!value && existing.has(context)) statuses.push({ context, state: ghState, description: `unavailable for build ${build}` });
    }
  }
} catch { console.warn('publish-status: could not check for earlier statuses on this commit.'); }

let failed = 0;
for (const s of statuses) {
  try {
    const res = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/statuses/${sha}`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ ...s, target_url: evidence }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) { failed++; console.error(`publish-status: ${s.context} was rejected by GitHub (HTTP ${res.status}).`);
      if (res.status === 401) console.error('publish-status: 401 means GitHub does not accept the token (expired, revoked or mistyped). Regenerate it and update the Jenkins credential "github-status-token".');
      if (res.status === 403 || res.status === 404) console.error('publish-status: the token is valid but lacks "Commit statuses: Read and write" on domwokorach/DW-Professional.'); }
  } catch { failed++; console.error(`publish-status: ${s.context} could not be sent.`); }
}
if (failed) fail(`${failed} of ${statuses.length} statuses were not published`);
console.log(`Published ${statuses.length} statuses for build #${build} on ${sha.slice(0, 7)}.`);
