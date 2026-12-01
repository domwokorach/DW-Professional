#!/usr/bin/env node
// Lighthouse performance/accessibility/SEO/best-practices audit of a running site.
//   LIGHTHOUSE_URL   page to audit (default http://127.0.0.1:3100/en-gb)
//   CHROME_PATH      Chrome/Chromium binary (default: Playwright's Chromium)
// Writes reports/lighthouse/*.{json,html} and reports/junit/lighthouse.xml (one test case per budget, so Jenkins shows them).
// Exits non-zero when any budget fails. Budgets are deliberately tolerant of a loaded CI host; tighten them via env.
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const url = process.env.LIGHTHOUSE_URL ?? 'http://127.0.0.1:3100/en-gb';
const num = (k, d) => Number(process.env[k] ?? d);
const budgets = {
  'largest-contentful-paint': { max: num('LH_LCP_MS', 4000), unit: 'ms' },
  'cumulative-layout-shift': { max: num('LH_CLS', 0.1), unit: '' },
  'total-blocking-time': { max: num('LH_TBT_MS', 600), unit: 'ms' },
  'first-contentful-paint': { max: num('LH_FCP_MS', 3000), unit: 'ms' },
};
const minScores = { performance: num('LH_MIN_PERF', 0.6), accessibility: num('LH_MIN_A11Y', 0.95), seo: num('LH_MIN_SEO', 0.9), 'best-practices': num('LH_MIN_BP', 0.9) };

const outDir = 'reports/lighthouse';
mkdirSync(outDir, { recursive: true });
mkdirSync('reports/junit', { recursive: true });
const chrome = process.env.CHROME_PATH ?? chromium.executablePath();
const esc = (s) => String(s).replace(/[<>&"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c]);

const cases = [];
for (const form of ['mobile', 'desktop']) {
  const base = `${outDir}/${form}`;
  const args = ['--yes', 'lighthouse@12.8.2', url, '--quiet', '--output=json', '--output=html', `--output-path=${base}`,
    '--chrome-flags=--headless=new --no-sandbox', ...(form === 'desktop' ? ['--preset=desktop'] : [])];
  const run = spawnSync('npx', args, { env: { ...process.env, CHROME_PATH: chrome }, encoding: 'utf8' });
  let lhr;
  try { lhr = JSON.parse(readFileSync(`${base}.report.json`, 'utf8')); } catch { /* handled below */ }
  if (!lhr) {
    cases.push({ name: `${form}: lighthouse run`, failure: `Lighthouse produced no report (exit ${run.status}): ${(run.stderr || '').slice(-300)}` });
    continue;
  }
  for (const [id, b] of Object.entries(budgets)) {
    const v = lhr.audits[id].numericValue;
    cases.push({ name: `${form}: ${id} <= ${b.max}${b.unit}`, detail: `${v.toFixed(id === 'cumulative-layout-shift' ? 3 : 0)}${b.unit}`, failure: v > b.max ? `${id} ${v} exceeds ${b.max}` : null });
  }
  for (const [id, min] of Object.entries(minScores)) {
    const s = lhr.categories[id].score;
    cases.push({ name: `${form}: ${id} score >= ${min}`, detail: String(s), failure: s < min ? `${id} score ${s} below ${min}` : null });
  }
}

const failures = cases.filter((c) => c.failure);
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<testsuite name="lighthouse" tests="${cases.length}" failures="${failures.length}">\n` +
  cases.map((c) => `  <testcase classname="lighthouse" name="${esc(c.name)}">${c.failure ? `<failure message="${esc(c.failure)}"/>` : ''}<system-out>${esc(c.detail ?? '')}</system-out></testcase>`).join('\n') + '\n</testsuite>\n';
writeFileSync('reports/junit/lighthouse.xml', xml);
for (const c of cases) console.log(`${c.failure ? 'FAIL' : 'ok  '} ${c.name} ${c.detail ?? ''}`);
process.exit(failures.length ? 1 : 0);
