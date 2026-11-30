#!/usr/bin/env node
// Publishes sanitised Jenkins results to GitHub as commit statuses on the exact commit Jenkins tested, so the public
// site can show them without ever reaching Jenkins. Contexts: engineering/jenkins, -tests, -coverage, -stages.
//
//   node scripts/ci/publish-status.mjs --build 23 --from-home   publish a finished build, read from $JENKINS_HOME
//   node scripts/ci/publish-status.mjs                          inside the pipeline: uses BUILD_NUMBER, GIT_COMMIT, RESULT
//   add --dry-run to print the statuses without sending anything
//
// Needs GITHUB_STATUS_TOKEN (a fine-grained token with only "Commit statuses: write" on this repository), stored in
// Jenkins Credentials and bound with withCredentials. It is sent only to api.github.com and never printed.
// Everything published is derived from Jenkins' own files; a value that cannot be read is omitted, never invented.
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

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
const reportsDir = existsSync(join(dir, 'archive/reports/ci')) ? join(dir, 'archive/reports/ci') : 'reports/ci';
const summary = readJson(join(reportsDir, 'test-summary.json'));
const covText = readText(join(reportsDir, 'coverage-summary.txt'));
let tests = null;
if (summary && [summary.tests, summary.passed, summary.failed, summary.skipped].every(Number.isInteger) && summary.passed + summary.failed + summary.skipped <= summary.tests && summary.tests > 0) {
  tests = `tests=${summary.tests} passed=${summary.passed} failed=${summary.failed} skipped=${summary.skipped}`;
}
let coverage = null;
if (covText) {
  const p = (label) => Number(new RegExp(`${label} coverage:\\s*(\\d+(?:\\.\\d+)?)%`).exec(covText)?.[1]);
  const [l, b, f] = [p('Line'), p('Branch'), p('Function')];
  if ([l, b, f].every((n) => Number.isFinite(n) && n <= 100)) coverage = `lines=${l} branches=${b} functions=${f}`;
}

// Stage results: only stages named in the shared catalog are published (their ids keep the description under 140 characters).
let stages = null;
if (tree?.stages) {
  const out = [];
  const walk = (nodes) => nodes.forEach((n) => {
    const id = ids.get(n.name);
    if (id && !n.placeholder) out.push(`${id}${CODE[n.state] ?? 'q'}${Math.round((n.totalDurationMillis ?? 0) / 1000)}`);
    walk(n.children ?? []);
  });
  walk(tree.stages);
  if (out.length) stages = out.join(' ');
}

const ghState = { SUCCESS: 'success', FAILURE: 'failure', UNSTABLE: 'failure', ABORTED: 'error', RUNNING: 'pending' }[result];
const buildLine = `build=${build} result=${result}${durationSec === null ? '' : ` duration=${durationSec}`}${finishedSec === null ? '' : ` finished=${finishedSec}`}`;
const evidence = `https://github.com/${OWNER}/${REPO}/commit/${sha}`;
const statuses = [
  { context: 'engineering/jenkins', state: ghState, description: buildLine },
  tests && { context: 'engineering/jenkins-tests', state: summary.failed > 0 ? 'failure' : 'success', description: tests },
  coverage && { context: 'engineering/jenkins-coverage', state: 'success', description: coverage },
  stages && { context: 'engineering/jenkins-stages', state: ghState, description: stages },
].filter(Boolean);
for (const s of statuses) if (s.description.length > 140) fail(`${s.context} description is ${s.description.length} characters; GitHub allows 140`);

for (const s of statuses) console.log(`${dryRun ? '[dry run] ' : ''}${s.context} -> ${s.state}: ${s.description}`);
for (const [name, v] of [['tests', tests], ['coverage', coverage], ['stages', stages]]) if (!v) console.warn(`publish-status: no complete ${name} data for build #${build}; that status is not published.`);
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
    for (const [context, value] of [['engineering/jenkins-tests', tests], ['engineering/jenkins-coverage', coverage], ['engineering/jenkins-stages', stages]]) {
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
      if (res.status === 403 || res.status === 404) console.error('publish-status: the token is valid but lacks "Commit statuses: write" on domwokorach/DW-Professional.'); }
  } catch { failed++; console.error(`publish-status: ${s.context} could not be sent.`); }
}
if (failed) fail(`${failed} of ${statuses.length} statuses were not published`);
console.log(`Published ${statuses.length} statuses for build #${build} on ${sha.slice(0, 7)}.`);
