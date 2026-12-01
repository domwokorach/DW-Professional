#!/usr/bin/env node
// Validates the JUnit reports in reports/junit before Jenkins publishes them, and writes a consolidated summary.
// It never edits a report and never hides a test failure: failing tests are counted and listed, and the exit code is
// non-zero only for REPORTING problems (a mandatory report missing, stale, malformed, empty or unexpected).
//
//   node scripts/ci/validate-junit.mjs --require unit,component,e2e-chromium [--optional mobile] [--since <epoch seconds>] [--strict]
//
// --require  reports that must exist when --strict is set (a green build). Without --strict a missing one is only listed,
//            because an earlier failing stage legitimately stops later suites from running.
// --since    reports older than this (a stale file from a previous run) are rejected.
// Any *.xml in reports/junit that is neither required nor optional is rejected as an unexpected or duplicated report.
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { CASE, attr, openTag } from './normalise-junit.mjs';

const DIR = 'reports/junit';
const args = process.argv.slice(2);
const list = (n) => (args.includes(n) ? args[args.indexOf(n) + 1].split(',').filter(Boolean) : []);
const required = list('--require');
const optional = list('--optional');
const strict = args.includes('--strict');
const since = args.includes('--since') ? Number(args[args.indexOf('--since') + 1]) * 1000 : 0;

const errors = [];
const warnings = [];
const rows = [];
const failed = [];


function inspect(name) {
  const path = join(DIR, `${name}.xml`);
  const xml = readFileSync(path, 'utf8');
  const open = (xml.match(/<testsuite\b[^>]*?(?<!\/)>/g) ?? []).length;
  const close = (xml.match(/<\/testsuite>/g) ?? []).length;
  if (!/^\s*(<\?xml[^>]*\?>\s*)?<testsuites?\b/.test(xml) || !/<\/testsuites?>\s*$/.test(xml) || open !== close) {
    errors.push(`${name}.xml is malformed (unbalanced or truncated XML).`);
    return;
  }
  if (since && statSync(path).mtimeMs < since - 1000) errors.push(`${name}.xml is stale: it was written before this build started.`);

  const cases = [...xml.matchAll(CASE)].map(([c]) => c);
  const seen = new Set();
  let dupes = 0, fail = 0, skip = 0, time = 0;
  for (const c of cases) {
    const head = openTag(c);
    const id = `${(attr(head, 'classname') ?? '')}\u0000${(attr(head, 'name') ?? '')}`;
    if (seen.has(id)) dupes++; else seen.add(id);
    time += Number(attr(head, 'time') ?? 0) || 0;
    if (/<(failure|error)\b/.test(c)) { fail++; failed.push(`${name}: ${(attr(head, 'classname') ?? '')} › ${(attr(head, 'name') ?? '')}`); }
    else if (/<skipped\b/.test(c)) skip++;
  }
  const pass = cases.length - fail - skip;
  rows.push({ name, tests: cases.length, passed: pass, failed: fail, skipped: skip, seconds: Number(time.toFixed(1)) });
  if (!cases.length) errors.push(`${name}.xml contains no test cases.`);
  else if (!pass && !fail) errors.push(`${name}.xml ran nothing: all ${skip} tests were skipped.`);
  else if (skip / cases.length > 0.25) warnings.push(`${name}.xml skipped ${skip} of ${cases.length} tests.`);
  if (dupes) warnings.push(`${name}.xml has ${dupes} test cases with a repeated class and name.`);
}

const present = existsSync(DIR) ? readdirSync(DIR).filter((f) => f.endsWith('.xml')).map((f) => f.slice(0, -4)).sort() : [];
const known = new Set([...required, ...optional]);
for (const name of present) {
  if (!known.has(name)) errors.push(`${name}.xml is not an expected report (stale or duplicated output); it would be double counted.`);
  else inspect(name);
}
const missing = required.filter((n) => !present.includes(n));
if (missing.length) {
  const msg = `Mandatory report(s) missing: ${missing.join(', ')}.`;
  if (strict) errors.push(msg); else warnings.push(`${msg} Not enforced: the build already failed before those suites ran.`);
}

const sum = (k) => rows.reduce((t, r) => t + r[k], 0);
const total = { reports: rows.length, tests: sum('tests'), passed: sum('passed'), failed: sum('failed'), skipped: sum('skipped'), seconds: Number(sum('seconds').toFixed(1)) };
const pad = (v, n) => String(v).padEnd(n);
const table = [`${pad('report', 24)}${pad('tests', 8)}${pad('passed', 8)}${pad('failed', 8)}${pad('skipped', 9)}seconds`,
  ...rows.map((r) => `${pad(r.name, 24)}${pad(r.tests, 8)}${pad(r.passed, 8)}${pad(r.failed, 8)}${pad(r.skipped, 9)}${r.seconds}`),
  `${pad('TOTAL', 24)}${pad(total.tests, 8)}${pad(total.passed, 8)}${pad(total.failed, 8)}${pad(total.skipped, 9)}${total.seconds}`].join('\n');

console.log(table);
if (failed.length) console.log(`\nFailing tests (${failed.length}, first 30):\n${failed.slice(0, 30).map((f) => `  - ${f}`).join('\n')}`);
warnings.forEach((w) => console.log(`WARNING: ${w}`));
errors.forEach((e) => console.error(`ERROR: ${e}`));

mkdirSync('reports', { recursive: true });
writeFileSync('reports/junit-total.txt', `${total.tests} tests: ${total.passed} passed, ${total.failed} failed, ${total.skipped} skipped in ${total.seconds}s\n`);
writeFileSync('reports/junit-summary.json', JSON.stringify({ total, rows, missing, warnings, errors, failed }, null, 2));
writeFileSync('reports/junit-summary.txt', `${table}\n${warnings.map((w) => `WARNING: ${w}`).join('\n')}\n${errors.map((e) => `ERROR: ${e}`).join('\n')}\n`);
process.exit(errors.length ? 1 : 0);
