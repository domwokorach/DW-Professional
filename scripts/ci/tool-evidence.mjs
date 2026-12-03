#!/usr/bin/env node
// Reads a tool's real report file and prints (or publishes) the one-line summary the Live engineering status dashboard
// reads. A summary exists only when the report file does: a missing or unreadable report prints nothing and exits 1,
// so a number is never invented.
//
//   node scripts/ci/tool-evidence.mjs eslint                       ESLint JSON  (reports/eslint.json)
//   node scripts/ci/tool-evidence.mjs playwright                   Playwright JSON (reports/json/e2e.json), accessibility projects excluded
//   node scripts/ci/tool-evidence.mjs axe-ci                       axe summaries attached by tests/e2e/a11y.spec.ts
//   node scripts/ci/tool-evidence.mjs axe-production --target URL  the same, for the scheduled audit of the live site
//   node scripts/ci/tool-evidence.mjs lighthouse --form mobile|desktop --target URL
//   add --publish [--outcome success|failure] to post it as a commit status on GITHUB_SHA (needs GITHUB_TOKEN, statuses: write)
//
// Contexts: engineering/eslint, -playwright, -axe-ci, -axe-production, -lighthouse-mobile, -lighthouse-desktop.
// A commit status description holds at most 140 characters, so every summary is a short run of key=value pairs.
import { readFileSync } from 'node:fs';

const args = process.argv.slice(2);
const tool = args[0];
const value = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };
const fail = (m) => { console.error(`tool-evidence: ${m}`); process.exit(1); };
const readJson = (p) => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return null; } };

/** Every test of a Playwright JSON report, with the project it ran in. */
function* playwrightTests(suites, file = '') {
  for (const s of suites ?? []) {
    for (const spec of s.specs ?? []) for (const t of spec.tests ?? []) yield { ...t, file: s.file || file };
    yield* playwrightTests(s.suites, s.file || file);
  }
}
const isAxeProject = (name) => /^a11y/.test(name ?? '');

/** Host and path only: credentials and query strings never enter a summary. */
function targetOf(raw) {
  if (!raw) return null;
  try { const u = new URL(raw); return `${u.host}${u.pathname === '/' ? '' : u.pathname}`; } catch { return null; }
}

const summaries = {
  eslint() {
    const report = readJson('reports/eslint.json');
    if (!Array.isArray(report)) fail('reports/eslint.json is missing or invalid');
    const errors = report.reduce((n, f) => n + f.errorCount + (f.fatalErrorCount ?? 0), 0);
    const warnings = report.reduce((n, f) => n + f.warningCount, 0);
    return { context: 'engineering/eslint', line: `errors=${errors} warnings=${warnings} files=${report.length}`, failed: errors > 0 };
  },

  playwright() {
    const report = readJson('reports/json/e2e.json');
    if (!report?.suites) fail('reports/json/e2e.json is missing or invalid');
    const c = { total: 0, passed: 0, failed: 0, skipped: 0, flaky: 0 };
    const projects = new Set();
    let ms = 0;
    for (const t of playwrightTests(report.suites)) {
      if (isAxeProject(t.projectName)) continue;
      projects.add(t.projectName);
      c.total++;
      if (t.status === 'expected') c.passed++;
      else if (t.status === 'unexpected') c.failed++;
      else if (t.status === 'flaky') c.flaky++;
      else if (t.status === 'skipped') c.skipped++;
      ms += (t.results ?? []).reduce((n, r) => n + (r.duration ?? 0), 0);
    }
    if (c.total === 0) fail('the Playwright report contains no tests');
    return { context: 'engineering/playwright', line: `total=${c.total} passed=${c.passed} failed=${c.failed} skipped=${c.skipped} flaky=${c.flaky} secs=${Math.round(ms / 1000)} projects=${[...projects].sort().join(',')}`, failed: c.failed > 0 };
  },

  axe(context) {
    const report = readJson('reports/json/e2e.json');
    if (!report?.suites) fail('reports/json/e2e.json is missing or invalid');
    const sum = { pages: 0, violations: 0, critical: 0, serious: 0, moderate: 0, minor: 0 };
    const projects = new Set();
    for (const t of playwrightTests(report.suites)) {
      if (!isAxeProject(t.projectName)) continue;
      const last = (t.results ?? []).at(-1);
      // Each axe test attaches its own counts; a test that did not run to the end attaches nothing and is not counted.
      const att = (last?.attachments ?? []).find((a) => a.name === 'axe-summary' && a.body);
      if (!att) continue;
      let s;
      try { s = JSON.parse(Buffer.from(att.body, 'base64').toString('utf8')); } catch { continue; }
      projects.add(t.projectName);
      sum.pages++;
      for (const k of ['critical', 'serious', 'moderate', 'minor']) { sum[k] += Number(s[k]) || 0; sum.violations += Number(s[k]) || 0; }
    }
    if (sum.pages === 0) fail('no axe summaries were attached to the Playwright report');
    const target = context === 'engineering/axe-production' ? targetOf(value('--target')) : null;
    return { context, line: `pages=${sum.pages} violations=${sum.violations} critical=${sum.critical} serious=${sum.serious} moderate=${sum.moderate} minor=${sum.minor}${target ? ` target=${target}` : ''}`, failed: sum.violations > 0 };
  },

  typescript() {
    let content;
    try { content = readFileSync('reports/typescript.txt', 'utf8'); } catch { fail('reports/typescript.txt is missing or unreadable'); }
    const lines = content.split('\n');
    const errorLines = lines.filter((l) => /: error TS\d+/.test(l));
    const errors = errorLines.length;
    const files = new Set(errorLines.map((l) => l.replace(/\([\d,]+\):.*/, '').trim())).size;
    return { context: 'engineering/typescript', line: `errors=${errors} files=${files}`, failed: errors > 0 };
  },

  lighthouse() {
    const form = value('--form');
    if (form !== 'mobile' && form !== 'desktop') fail('--form must be mobile or desktop');
    const lhr = readJson(`reports/lighthouse/${form}.report.json`);
    if (!lhr?.categories || !lhr?.audits) fail(`reports/lighthouse/${form}.report.json is missing or invalid`);
    const score = (id) => Math.round((lhr.categories[id]?.score ?? NaN) * 100);
    const ms = (id) => Math.round(lhr.audits[id]?.numericValue ?? NaN);
    const cls = Number(lhr.audits['cumulative-layout-shift']?.numericValue);
    const numbers = [score('performance'), score('accessibility'), score('best-practices'), score('seo'), ms('largest-contentful-paint'), ms('total-blocking-time'), ms('first-contentful-paint'), cls];
    if (numbers.some((n) => Number.isNaN(n))) fail('the Lighthouse report is missing a category or metric');
    const target = targetOf(value('--target'));
    return {
      context: `engineering/lighthouse-${form}`,
      line: `perf=${numbers[0]} a11y=${numbers[1]} bp=${numbers[2]} seo=${numbers[3]} lcp=${numbers[4]} tbt=${numbers[5]} fcp=${numbers[6]} cls=${cls.toFixed(3)}${target ? ` u=${target}` : ''}`,
      failed: false,
    };
  },
};

const key = tool === 'axe-ci' || tool === 'axe-production' ? 'axe' : tool;
if (!summaries[key]) fail(`unknown tool "${tool}"`);
const result = summaries[key](tool === 'axe-production' ? 'engineering/axe-production' : tool === 'axe-ci' ? 'engineering/axe-ci' : undefined);
if (result.line.length > 140) fail(`summary is ${result.line.length} characters; a commit status holds 140`);

if (!args.includes('--publish')) {
  console.log(result.line);
  process.exit(0);
}

const token = process.env.GITHUB_TOKEN;
const repo = process.env.GITHUB_REPOSITORY;
const sha = process.env.GITHUB_SHA;
if (!token || !repo || !sha) fail('--publish needs GITHUB_TOKEN, GITHUB_REPOSITORY and GITHUB_SHA');
const outcome = value('--outcome') ?? 'success';
// The job's own outcome and the report both have a say: a report with failures is a failure even if the step was allowed to continue.
const state = outcome === 'success' && !result.failed ? 'success' : 'failure';
const run = process.env.GITHUB_RUN_ID ? `${process.env.GITHUB_SERVER_URL}/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}` : undefined;
const res = await fetch(`https://api.github.com/repos/${repo}/statuses/${sha}`, {
  method: 'POST',
  headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}`, 'X-GitHub-Api-Version': '2022-11-28', 'Content-Type': 'application/json' },
  body: JSON.stringify({ state, context: result.context, description: result.line, ...(run ? { target_url: run } : {}) }),
  signal: AbortSignal.timeout(15_000),
});
if (!res.ok) fail(`GitHub answered ${res.status} when publishing ${result.context}`);
console.log(`published ${result.context} (${state}): ${result.line}`);
