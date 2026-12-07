#!/usr/bin/env node
// Lighthouse performance/accessibility/SEO/best-practices audit of a running site.
//   LIGHTHOUSE_URL   page to audit (default http://127.0.0.1:3100/en-gb)
//   CHROME_PATH      Chrome/Chromium binary (default: Playwright's Chromium)
// Writes reports/lighthouse/*.{json,html} and reports/junit/lighthouse.xml (one test case per budget, so Jenkins shows them).
// Exits non-zero when any budget fails. The budgets live in lighthouse-budgets.mjs (tolerant of a loaded CI host; tighten them via env).
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { evaluateLighthouse } from './lighthouse-budgets.mjs';

const url = process.env.LIGHTHOUSE_URL ?? 'http://127.0.0.1:3100/en-gb';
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
  // Lighthouse occasionally fails to record a trace (a runtimeError such as NO_NAVSTART); that says nothing about the page, so the
  // audit is repeated once. A budget that fails on a complete report is never retried.
  let run;
  let lhr;
  for (let attempt = 1; attempt <= 2 && !(lhr && !lhr.runtimeError); attempt++) {
    run = spawnSync('npx', args, { env: { ...process.env, CHROME_PATH: chrome }, encoding: 'utf8' });
    try { lhr = JSON.parse(readFileSync(`${base}.report.json`, 'utf8')); } catch { lhr = undefined; /* handled below */ }
  }
  if (!lhr || lhr.runtimeError) {
    cases.push({ name: `${form}: lighthouse run`, failure: lhr?.runtimeError ? `Lighthouse could not complete the audit: ${lhr.runtimeError.message}` : `Lighthouse produced no report (exit ${run.status}): ${(run.stderr || '').slice(-300)}` });
    continue;
  }
  for (const r of evaluateLighthouse(lhr)) {
    if (r.kind === 'budget') cases.push({ name: `${form}: ${r.id} <= ${r.max}${r.unit}`, detail: `${r.value.toFixed(r.id === 'cumulative-layout-shift' ? 3 : 0)}${r.unit}`, failure: r.failure });
    else cases.push({ name: `${form}: ${r.id} score >= ${r.min}`, detail: String(r.value), failure: r.failure });
  }
}

const failures = cases.filter((c) => c.failure);
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<testsuite name="lighthouse" tests="${cases.length}" failures="${failures.length}">\n` +
  cases.map((c) => `  <testcase classname="lighthouse" name="${esc(c.name)}">${c.failure ? `<failure message="${esc(c.failure)}"/>` : ''}<system-out>${esc(c.detail ?? '')}</system-out></testcase>`).join('\n') + '\n</testsuite>\n';
writeFileSync('reports/junit/lighthouse.xml', xml);
for (const c of cases) console.log(`${c.failure ? 'FAIL' : 'ok  '} ${c.name} ${c.detail ?? ''}`);
process.exit(failures.length ? 1 : 0);
