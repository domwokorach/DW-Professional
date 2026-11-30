import assert from 'node:assert/strict';
import test from 'node:test';
// @ts-expect-error plain ESM script without type declarations
import { normalise } from '../scripts/ci/normalise-junit.mjs';

const root = '/repo';
const raw = `<?xml version="1.0" encoding="utf-8"?>
<testsuites>
\t<testcase name="top level" time="0.1" classname="test" file="/repo/tests/a.test.ts"/>
\t<testsuite name="group" tests="2">
\t\t<testcase name="only the &lt;head> is used" time="0.2" classname="group" file="/repo/tests/a.test.ts"/>
\t\t<testcase name="breaks" time="0.3" classname="group" file="/repo/tests/b.test.ts"><failure message="boom"/></testcase>
\t\t<testcase name="later" time="0" classname="group" file="/repo/tests/b.test.ts"><skipped/></testcase>
\t</testsuite>
</testsuites>`;

test('every case is kept, including top-level ones and names containing a raw ">"', () => {
  const xml = normalise(raw, 'unit', root);
  assert.equal((xml.match(/<testcase\b/g) ?? []).length, 4);
  assert.ok(xml.includes('only the &lt;head> is used'));
});

test('cases are grouped into one testsuite per file with counts recomputed from the cases', () => {
  const xml = normalise(raw, 'unit', root);
  assert.match(xml, /<testsuites name="unit" tests="4" failures="1" errors="0" skipped="1"/);
  assert.match(xml, /<testsuite name="tests\/a.test.ts" tests="2" failures="0"/);
  assert.match(xml, /<testsuite name="tests\/b.test.ts" tests="2" failures="1" errors="0" skipped="1"/);
});

test('the shared class name "test" is replaced by the file, and describe names are kept after it', () => {
  const xml = normalise(raw, 'unit', root);
  assert.equal((xml.match(/classname="test"/g) ?? []).length, 0);
  assert.ok(xml.includes('classname="tests/a.test.ts"'));
  assert.ok(xml.includes('classname="tests/b.test.ts › group"'));
});
