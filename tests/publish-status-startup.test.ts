import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { describe, test } from 'node:test';

const SHA = 'c'.repeat(40);
const SCRIPT = resolve('scripts/ci/publish-status.mjs');

// A fixed environment (typed as ProcessEnv, which requires NODE_ENV): no inherited GITHUB_STATUS_TOKEN can reach the script.
const envFor = (home: string, result: string): NodeJS.ProcessEnv => ({ NODE_ENV: 'test', PATH: process.env.PATH ?? '', JENKINS_HOME: home, BUILD_NUMBER: '7', GIT_COMMIT: SHA, RESULT: result });

// Runs the real publisher in --dry-run mode against an empty Jenkins home, so no report exists and nothing is sent. The working
// directory is the empty home too: the publisher falls back to ./coverage and ./reports, so the repository's own would leak in.
function run(result: string) {
  const home = mkdtempSync(join(tmpdir(), 'jenkins-home-'));
  const r = spawnSync(process.execPath, [SCRIPT, '--dry-run'], { cwd: home, env: envFor(home, result), encoding: 'utf8' });
  return { status: r.status, out: r.stdout, err: r.stderr };
}

describe('publish-status at build start and after completion', () => {
  test('a running build publishes only the pending status and calls missing reports expected', () => {
    const r = run('RUNNING');
    assert.equal(r.status, 0);
    assert.match(r.out, /engineering\/jenkins -> pending/);
    assert.doesNotMatch(r.out, /jenkins-(tests|suites|coverage|stages) ->/);
    for (const name of ['tests', 'suites', 'coverage', 'stages']) assert.match(r.err, new RegExp(`no ${name} data yet for build #7; expected while it is running`));
    assert.doesNotMatch(r.err, /no complete/);
  });

  test('a finished build with no reports still says so plainly, and never publishes them', () => {
    const r = run('FAILURE');
    assert.equal(r.status, 0);
    assert.match(r.out, /engineering\/jenkins -> failure/);
    assert.doesNotMatch(r.out, /jenkins-(tests|suites|coverage|stages) ->/);
    for (const name of ['tests', 'suites', 'coverage', 'stages']) assert.match(r.err, new RegExp(`no complete ${name} data for build #7; that status is not published`));
    assert.doesNotMatch(r.err, /expected while it is running/);
  });

  test('without a token nothing is sent and the build is told so (never a silent success)', () => {
    const home = mkdtempSync(join(tmpdir(), 'jenkins-home-'));
    const r = spawnSync(process.execPath, [SCRIPT], { cwd: home, env: envFor(home, 'RUNNING'), encoding: 'utf8' });
    assert.equal(r.status, 1);
    assert.match(r.stderr, /GITHUB_STATUS_TOKEN is not set; nothing was published/);
  });
});
