import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { ciHeadline, formatDuration, leafStages, longestIds, stagesForView, testBreakdown } from '../src/lib/engineering/dashboard';
import { parseStagesDescription } from '../src/lib/engineering/jenkins';

// The stage description Jenkins build #23 published to GitHub (engineering/jenkins-stages).
const BUILD_23_STAGES = 'tip0 cop45 vep17 inp225 wtp180 nbp115 mtp13 exp8 sap26 pgp39 dmp32 atp193 arp5 rms0 pap3';

describe('engineering dashboard view model', () => {
  test('formats durations without inventing values', () => {
    assert.equal(formatDuration(663_000), '11m 03s');
    assert.equal(formatDuration(8_000), '8s');
    assert.equal(formatDuration(0), '0s');
    assert.equal(formatDuration(3_720_000), '1h 02m');
    assert.equal(formatDuration(null), null);
    assert.equal(formatDuration(-1), null);
  });

  test('test breakdown derives the pass rate from reported totals', () => {
    const b = testBreakdown({ total: 102, passed: 102, failed: 0, skipped: 0 });
    assert.equal(b?.rate, 100);
    assert.deepEqual(b?.segments.map((s) => s.value), [102, 0, 0]);
    // 7 passed of 9 executed; the skipped test did not run, so it is in neither side of the ratio.
    assert.equal(testBreakdown({ total: 10, passed: 7, failed: 2, skipped: 1 })?.rate, 77.8);
  });

  test('an empty suite has no pass rate, and missing or impossible totals are not published', () => {
    assert.equal(testBreakdown({ total: 0, passed: 0, failed: 0, skipped: 0 })?.rate, null);
    assert.equal(testBreakdown({ total: 7, passed: 0, failed: 0, skipped: 7 })?.rate, null, 'every test skipped is not 100%');
    assert.equal(testBreakdown(null), null);
    assert.equal(testBreakdown({ total: 5, passed: 5, failed: 1, skipped: 0 }), null);
  });

  test('leaf stages exclude parent groups, so groups are never double-counted', () => {
    const leaves = leafStages(parseStagesDescription(BUILD_23_STAGES));
    assert.equal(leaves.length, 13);
    assert.ok(!leaves.some((s) => ['Quality gates', 'Web and mobile', 'Data and security'].includes(s.label)));
    assert.equal(leaves.find((s) => s.id === 'at')?.group, 'Data and security');
    assert.equal(leaves.find((s) => s.id === 'rm')?.state, 'skipped');
  });

  test('duration views filter and sort real stages; skipped is never shown as passed', () => {
    const leaves = leafStages(parseStagesDescription(BUILD_23_STAGES));
    assert.deepEqual(stagesForView(leaves, 'longest').slice(0, 3).map((s) => s.id), ['in', 'at', 'wt']);
    assert.deepEqual(stagesForView(leaves, 'skipped').map((s) => s.id), ['rm']);
    assert.ok(!stagesForView(leaves, 'passed').some((s) => s.id === 'rm'));
    assert.equal(stagesForView(leaves, 'failed').length, 0);
    assert.deepEqual([...longestIds(leaves)], ['in', 'at', 'wt']);
  });

  test('a GitHub Actions billing block gets the concise wording and keeps the full diagnostic', () => {
    const detail = 'The job was not started because your account is locked due to a billing issue. Nothing was tested.';
    const r = ciHeadline({ state: 'blocked', detail });
    assert.equal(r.headline, 'Blocked — GitHub Actions billing restriction. Tests did not run.');
    assert.equal(r.detail, detail);
    assert.deepEqual(ciHeadline({ state: 'failed', detail: 'failure' }), { headline: 'failure', detail: null });
  });
});

// Status colours live in src/styles/engineering.css, not in the shared token file, so they are checked here.
// Each is used for small text and icons, so the 4.5:1 body-text threshold applies, not the 3:1 UI threshold.
const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (hi + 0.05) / (lo + 0.05);
};

describe('engineering status colours meet WCAG 2.2 AA', () => {
  const THEMES = [
    { name: 'light', surfaces: ['#fffdf7', '#f8f5e9'], colours: { pass: '#2a7048', fail: '#a3262a', warn: '#8a5a00', running: '#1f5fbf', neutral: '#5f5c56' } },
    { name: 'dark', surfaces: ['#1d1c38', '#1a1933'], colours: { pass: '#5fd08f', fail: '#ff9a9a', warn: '#f2c46b', running: '#8ab4ff', neutral: '#b3b0c4' } },
  ];
  for (const { name, surfaces, colours } of THEMES) {
    test(`${name} theme`, () => {
      const failures: string[] = [];
      for (const [role, colour] of Object.entries(colours)) {
        for (const surface of surfaces) {
          const r = ratio(colour, surface);
          if (r < 4.5) failures.push(`${role} (${colour}) on ${surface}: ${r.toFixed(2)} < 4.5`);
        }
      }
      assert.deepEqual(failures, []);
    });
  }
});
