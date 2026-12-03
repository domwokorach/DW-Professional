import assert from 'node:assert/strict';
import { test } from 'node:test';
import { PAGE_SPEED_URL } from '../src/lib/engineering/pagespeed';
import { parsePageSpeed } from '../src/lib/engineering/pagespeed.server';

test('parses the Google timestamp, score scale, genuine zeros and supported audits', () => {
  const result = parsePageSpeed({
    analysisUTCTimestamp: '2026-12-03T15:00:00Z',
    lighthouseResult: {
      requestedUrl: PAGE_SPEED_URL,
      categories: { performance: { score: 0.914 }, seo: { score: 0 }, accessibility: { score: null }, 'best-practices': { score: 2 } },
      audits: {
        'cumulative-layout-shift': { scoreDisplayMode: 'numeric', displayValue: '0' },
        'speed-index': { scoreDisplayMode: 'numeric', displayValue: '2.3 s' },
        'total-blocking-time': { scoreDisplayMode: 'error', displayValue: '0 ms' },
        'first-contentful-paint': { scoreDisplayMode: 'numeric', displayValue: ' ' },
      },
    },
  });
  assert.deepEqual(result, {
    analysedAt: '2026-12-03T15:00:00.000Z',
    scores: { performance: 91, seo: 0 },
    audits: { 'cumulative-layout-shift': '0', 'speed-index': '2.3 s' },
  });
});

test('rejects invalid time, wrong target, runtime errors and empty reports', () => {
  const valid = { requestedUrl: PAGE_SPEED_URL, fetchTime: '2026-12-03T15:00:00Z', categories: { seo: { score: 1 } } };
  assert.equal(parsePageSpeed({ lighthouseResult: valid }).scores.seo, 100);
  for (const invalid of [
    null, {}, { fetchTime: 'bad' }, { requestedUrl: 'https://example.com' },
    { runtimeError: { code: 'FAILED' } }, { categories: null, audits: null },
  ]) {
    assert.throws(() => parsePageSpeed({ lighthouseResult: invalid && Object.keys(invalid).length ? { ...valid, ...invalid } : invalid }));
  }
});
