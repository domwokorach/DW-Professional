// Rewrites a node:test JUnit report so Jenkins counts every test case.
//
// node:test writes top-level `test()` calls as <testcase classname="test"> directly under <testsuites>. The Jenkins JUnit
// parser only reads <testsuite> children, so those cases are dropped from the totals, and they all share the class name
// "test". This groups every case into one <testsuite> per test file, prefixes the class name with that file, and
// recomputes the counts from the cases themselves. Nothing is added, removed or re-labelled as passed.
//
//   node scripts/ci/normalise-junit.mjs reports/junit/unit.xml unit
import { readFileSync, writeFileSync } from 'node:fs';
import { relative } from 'node:path';

// Attribute values may contain a raw ">" (node:test escapes "<" but not ">"), so tags are matched quote-aware.
const ATTRS = String.raw`(?:"[^"]*"|[^>"\/]|\/(?!>))*`;
export const CASE = new RegExp(String.raw`<testcase\b${ATTRS}(?:\/>|>[\s\S]*?<\/testcase>)`, 'g');
export const openTag = (block) => block.match(new RegExp(String.raw`^<testcase\b(?:"[^"]*"|[^>"])*>`))[0];
export const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
const escape = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function normalise(xml, suiteName, root = process.cwd()) {
  const groups = new Map();
  for (const [block] of xml.matchAll(CASE)) {
    const open = openTag(block);
    const file = attr(open, 'file');
    const key = file ? relative(root, file) : 'unknown';
    const old = attr(open, 'classname');
    // `old` is already XML-escaped by node:test; only the file path still needs escaping.
    const classname = old && old !== 'test' ? `${escape(key)} › ${old}` : escape(key);
    const next = block.replace(open, open.replace(/\bclassname="[^"]*"/, `classname="${classname}"`));
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(next);
  }

  const stats = (cases) => {
    const failures = cases.filter((c) => /<failure\b/.test(c)).length;
    const errors = cases.filter((c) => /<error\b/.test(c)).length;
    const skipped = cases.filter((c) => /<skipped\b/.test(c)).length;
    const time = cases.reduce((t, c) => t + Number(attr(c, 'time') ?? 0), 0);
    return { tests: cases.length, failures, errors, skipped, time: time.toFixed(3) };
  };
  const line = (s) => `tests="${s.tests}" failures="${s.failures}" errors="${s.errors}" skipped="${s.skipped}" time="${s.time}"`;

  const all = [...groups.values()].flat();
  const stamp = new Date().toISOString();
  const suites = [...groups].map(([name, cases]) =>
    `  <testsuite name="${escape(name)}" ${line(stats(cases))} timestamp="${stamp}">\n    ${cases.join('\n    ')}\n  </testsuite>`);
  return `<?xml version="1.0" encoding="utf-8"?>\n<testsuites name="${escape(suiteName)}" ${line(stats(all))}>\n${suites.join('\n')}\n</testsuites>\n`;
}

export function normaliseFile(path, suiteName) {
  writeFileSync(path, normalise(readFileSync(path, 'utf8'), suiteName));
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const [path, name] = process.argv.slice(2);
  if (!path || !name) { console.error('usage: normalise-junit.mjs <report.xml> <suite name>'); process.exit(2); }
  normaliseFile(path, name);
}
