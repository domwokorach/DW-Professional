// scripts/ci/tool-evidence.mjs turns real report files into the one-line summaries the dashboard reads. It runs in a temporary
// working directory with fixture reports; a missing or empty report must print nothing and fail rather than invent a number.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { after, describe, test } from 'node:test';
import { parsePairs } from '../src/lib/engineering/tools';

const SCRIPT = resolve('scripts/ci/tool-evidence.mjs');
const dirs: string[] = [];
const workspace = (files: Record<string, unknown>) => {
  const dir = mkdtempSync(join(tmpdir(), 'tool-evidence-'));
  dirs.push(dir);
  for (const [path, body] of Object.entries(files)) {
    mkdirSync(join(dir, path, '..'), { recursive: true });
    writeFileSync(join(dir, path), JSON.stringify(body));
  }
  return dir;
};
const run = (cwd: string, ...args: string[]) => spawnSync(process.execPath, [SCRIPT, ...args], { cwd, encoding: 'utf8', env: { ...process.env, GITHUB_TOKEN: '', GITHUB_REPOSITORY: '', GITHUB_SHA: '' } });
after(() => { for (const d of dirs) rmSync(d, { recursive: true, force: true }); });

const t = (projectName: string, status: string, duration = 1000, attachments: unknown[] = []) => ({ projectName, status, results: [{ duration, attachments }] });
const axe = (counts: Record<string, number>) => ({ name: 'axe-summary', contentType: 'application/json', body: Buffer.from(JSON.stringify({ path: '/en-gb', theme: 'light', critical: 0, serious: 0, moderate: 0, minor: 0, ...counts })).toString('base64') });
const e2e = { suites: [{ file: 'a.spec.ts', specs: [{ tests: [t('chromium', 'expected', 2000), t('chromium', 'unexpected', 3000), t('mobile', 'flaky', 1000), t('mobile', 'skipped', 0), t('a11y', 'expected', 500, [axe({ serious: 2, minor: 1 })]), t('a11y-mobile', 'expected', 500, [axe({})])] }], suites: [{ specs: [{ tests: [t('chromium', 'expected', 1000)] }] }] }] };

describe('tool-evidence summaries', () => {
  test('eslint counts errors, warnings and files from the JSON report', () => {
    const dir = workspace({ 'reports/eslint.json': [{ errorCount: 2, fatalErrorCount: 1, warningCount: 5 }, { errorCount: 0, warningCount: 1 }] });
    const r = run(dir, 'eslint');
    assert.equal(r.status, 0);
    assert.deepEqual(parsePairs(r.stdout), { errors: '3', warnings: '6', files: '2' });
  });
  test('playwright counts tests outside the accessibility projects and lists the projects that ran', () => {
    const r = run(workspace({ 'reports/json/e2e.json': e2e }), 'playwright');
    assert.equal(r.status, 0, r.stderr);
    assert.deepEqual(parsePairs(r.stdout), { total: '5', passed: '2', failed: '1', skipped: '1', flaky: '1', secs: '7', projects: 'chromium,mobile' });
  });
  test('axe-ci sums the attached counts per impact and counts audited pages', () => {
    const r = run(workspace({ 'reports/json/e2e.json': e2e }), 'axe-ci');
    assert.equal(r.status, 0, r.stderr);
    assert.deepEqual(parsePairs(r.stdout), { pages: '2', violations: '3', critical: '0', serious: '2', moderate: '0', minor: '1' });
  });
  test('axe-production carries only the host and path of the target, never credentials or a query', () => {
    const r = run(workspace({ 'reports/json/e2e.json': e2e }), 'axe-production', '--target', 'https://user:secret@www.dominicwokorach.me/en-gb?token=abc');
    assert.equal(r.status, 0, r.stderr);
    assert.equal(parsePairs(r.stdout).target, 'www.dominicwokorach.me/en-gb');
    assert.doesNotMatch(r.stdout, /secret|token/);
  });
  test('lighthouse reads scores, vitals and the profile from the report', () => {
    const lhr = { categories: { performance: { score: 0.91 }, accessibility: { score: 1 }, 'best-practices': { score: 0.96 }, seo: { score: 1 } }, audits: { 'largest-contentful-paint': { numericValue: 2100.4 }, 'total-blocking-time': { numericValue: 120 }, 'first-contentful-paint': { numericValue: 1300 }, 'cumulative-layout-shift': { numericValue: 0.0123 } } };
    const r = run(workspace({ 'reports/lighthouse/mobile.report.json': lhr }), 'lighthouse', '--form', 'mobile');
    assert.equal(r.status, 0, r.stderr);
    assert.deepEqual(parsePairs(r.stdout), { perf: '91', a11y: '100', bp: '96', seo: '100', lcp: '2100', tbt: '120', fcp: '1300', cls: '0.012' });
  });
  test('a missing or unusable report prints nothing and fails, so no number is invented', () => {
    for (const args of [['eslint'], ['playwright'], ['axe-ci'], ['lighthouse', '--form', 'mobile']]) {
      const r = run(workspace({}), ...args);
      assert.equal(r.status, 1, args.join(' '));
      assert.equal(r.stdout, '');
      assert.match(r.stderr, /tool-evidence:/);
    }
    assert.equal(run(workspace({ 'reports/json/e2e.json': { suites: [{ specs: [{ tests: [t('a11y', 'expected')] }] }] } }), 'axe-ci').status, 1, 'no attached summaries');
    assert.equal(run(workspace({}), 'nonsense').status, 1);
  });
  test('publishing without a token, repository and commit refuses instead of guessing', () => {
    const r = run(workspace({ 'reports/eslint.json': [{ errorCount: 0, warningCount: 0 }] }), 'eslint', '--publish');
    assert.equal(r.status, 1);
    assert.match(r.stderr, /GITHUB_TOKEN/);
  });
});
