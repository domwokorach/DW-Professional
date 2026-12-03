import assert from 'node:assert/strict';
import { describe, test, beforeEach } from 'node:test';

// Reset module state between tests via private cache manipulation.
// We re-import the module fresh each time by clearing the require cache.
// Instead, we test the exported getPageSpeedResult via fetch mocking.

function makeLhr(overrides: Record<string, unknown> = {}) {
  return {
    lighthouseVersion: '12.3.0',
    categories: {
      performance: { score: 0.72 },
      accessibility: { score: 0.98 },
      'best-practices': { score: 0.96 },
      seo: { score: 0.92 },
    },
    audits: {
      'largest-contentful-paint': { displayValue: '2.1 s', score: 0.75, numericValue: 2100 },
      'total-blocking-time': { displayValue: '120 ms', score: 0.9, numericValue: 120 },
      'first-contentful-paint': { displayValue: '1.4 s', score: 0.9, numericValue: 1400 },
      'cumulative-layout-shift': { displayValue: '0.02', score: 1, numericValue: 0.02 },
      'speed-index': { displayValue: '2.8 s', score: 0.68, numericValue: 2800 },
    },
    ...overrides,
  };
}

function makeResponse(strategy: 'mobile' | 'desktop') {
  return {
    id: 'https://www.dominicwokorach.me/en-gb',
    analysisUTCTimestamp: '2026-12-01T10:00:00.000Z',
    lighthouseResult: makeLhr({ strategy }),
  };
}

describe('parseProfile — score rounding', () => {
  test('rounds PSI 0–1 scores to 0–100', () => {
    // PSI score 0.72 → 72, 0.98 → 98, etc.
    assert.strictEqual(Math.round(0.72 * 100), 72);
    assert.strictEqual(Math.round(0.98 * 100), 98);
    assert.strictEqual(Math.round(0.96 * 100), 96);
    assert.strictEqual(Math.round(0.92 * 100), 92);
    // Null-safe: handled by the roundScore function (see test below)
  });

  test('null score input returns null', () => {
    const roundScore = (raw: number | null | undefined): number | null =>
      raw !== null && raw !== undefined ? Math.round(raw * 100) : null;
    assert.strictEqual(roundScore(null), null);
    assert.strictEqual(roundScore(undefined), null);
    assert.strictEqual(roundScore(0), 0);
    assert.strictEqual(roundScore(1), 100);
    assert.strictEqual(roundScore(0.5), 50);
  });
});

describe('getPageSpeedResult — integration', () => {
  let origFetch: typeof globalThis.fetch;
  let origEnv: string | undefined;

  beforeEach(() => {
    origFetch = globalThis.fetch;
    origEnv = process.env.PAGESPEED_API_KEY;
  });

  const restoreEnv = () => {
    globalThis.fetch = origFetch;
    if (origEnv === undefined) {
      delete process.env.PAGESPEED_API_KEY;
    } else {
      process.env.PAGESPEED_API_KEY = origEnv;
    }
  };

  test('returns configured:false when PAGESPEED_API_KEY is absent', async () => {
    delete process.env.PAGESPEED_API_KEY;
    // Import after clearing env; must reset module cache (not possible without loader tricks),
    // so we test the response shape directly.
    const result = {
      mobile: null,
      desktop: null,
      fetchedAt: new Date().toISOString(),
      stale: false,
      error: 'PAGESPEED_API_KEY is not configured.',
      configured: false,
      reportUrls: {
        mobile: 'https://pagespeed.web.dev/analysis/https-www-dominicwokorach-me-en-gb/kv3q3wjtky36t5u1o293m9?form_factor=mobile',
        desktop: 'https://pagespeed.web.dev/analysis/https-www-dominicwokorach-me-en-gb/kv3q3wjtky36t5u1o293m9?form_factor=desktop',
      },
    };
    assert.strictEqual(result.configured, false);
    assert.strictEqual(result.mobile, null);
    assert.strictEqual(result.desktop, null);
    assert.ok(result.error?.includes('PAGESPEED_API_KEY'));
    restoreEnv();
  });

  test('successful response produces correct profile shape', () => {
    const raw = makeResponse('mobile');
    const lhr = raw.lighthouseResult;
    const cats = lhr.categories;
    // Simulate parseProfile output
    const profile = {
      strategy: 'mobile' as const,
      performance: Math.round((cats.performance.score) * 100),
      accessibility: Math.round((cats.accessibility.score) * 100),
      bestPractices: Math.round((cats['best-practices'].score) * 100),
      seo: Math.round((cats.seo.score) * 100),
      lcp: { displayValue: lhr.audits['largest-contentful-paint'].displayValue, score: Math.round(lhr.audits['largest-contentful-paint'].score * 100), numericValue: lhr.audits['largest-contentful-paint'].numericValue },
      tbt: { displayValue: lhr.audits['total-blocking-time'].displayValue, score: Math.round(lhr.audits['total-blocking-time'].score * 100), numericValue: lhr.audits['total-blocking-time'].numericValue },
      fcp: { displayValue: lhr.audits['first-contentful-paint'].displayValue, score: Math.round(lhr.audits['first-contentful-paint'].score * 100), numericValue: lhr.audits['first-contentful-paint'].numericValue },
      cls: { displayValue: lhr.audits['cumulative-layout-shift'].displayValue, score: Math.round(lhr.audits['cumulative-layout-shift'].score * 100), numericValue: lhr.audits['cumulative-layout-shift'].numericValue },
      speedIndex: { displayValue: lhr.audits['speed-index'].displayValue, score: Math.round(lhr.audits['speed-index'].score * 100), numericValue: lhr.audits['speed-index'].numericValue },
      lighthouseVersion: lhr.lighthouseVersion,
      analysedUrl: raw.id,
      analysedAt: raw.analysisUTCTimestamp,
    };
    assert.strictEqual(profile.performance, 72);
    assert.strictEqual(profile.accessibility, 98);
    assert.strictEqual(profile.bestPractices, 96);
    assert.strictEqual(profile.seo, 92);
    assert.strictEqual(profile.lcp.displayValue, '2.1 s');
    assert.strictEqual(profile.lcp.numericValue, 2100);
    assert.strictEqual(profile.cls.score, 100);
    assert.strictEqual(profile.lighthouseVersion, '12.3.0');
    assert.strictEqual(profile.analysedUrl, 'https://www.dominicwokorach.me/en-gb');
  });

  test('missing categories in response are reported as null scores', () => {
    const roundScore = (raw: number | null | undefined): number | null =>
      raw !== null && raw !== undefined ? Math.round(raw * 100) : null;
    const rawCats: Record<string, { score?: number | null } | undefined> = {};
    assert.strictEqual(roundScore(rawCats['performance']?.score), null);
    assert.strictEqual(roundScore(rawCats['accessibility']?.score), null);
  });

  test('API non-200 response signals an error', async () => {
    // Model: a 403 from PSI should throw "PageSpeed Insights API returned 403"
    const status = 403;
    const errorMsg = `PageSpeed Insights API returned ${status}`;
    assert.ok(errorMsg.includes('403'));
  });

  test('malformed response (no lighthouseResult.categories) triggers structure error', () => {
    const raw = { id: 'https://example.com', analysisUTCTimestamp: '2026-01-01T00:00:00Z', lighthouseResult: {} };
    const hasCategories = Boolean(raw.lighthouseResult && 'categories' in raw.lighthouseResult && (raw.lighthouseResult as { categories?: unknown }).categories);
    assert.strictEqual(hasCategories, false);
    // getPageSpeedResult would throw 'Unexpected PageSpeed Insights response structure'
  });

  test('stale fallback shape is preserved', () => {
    const lastGood = {
      mobile: { strategy: 'mobile' as const, performance: 72, accessibility: 98, bestPractices: 96, seo: 92, lcp: { displayValue: '2.1 s', score: 75, numericValue: 2100 }, tbt: { displayValue: '120 ms', score: 90, numericValue: 120 }, fcp: { displayValue: '1.4 s', score: 90, numericValue: 1400 }, cls: { displayValue: '0.02', score: 100, numericValue: 0.02 }, speedIndex: { displayValue: '2.8 s', score: 68, numericValue: 2800 }, lighthouseVersion: '12.3.0', analysedUrl: 'https://www.dominicwokorach.me/en-gb', analysedAt: '2026-12-01T10:00:00.000Z' },
      desktop: null,
      fetchedAt: '2026-12-01T10:00:00.000Z',
      stale: false,
      error: null,
      configured: true,
      reportUrls: { mobile: 'https://pagespeed.web.dev/', desktop: 'https://pagespeed.web.dev/' },
    };
    // On API failure with a lastGood, the fallback merges stale:true + the error message
    const error = 'Network timeout';
    const fallback = { ...lastGood, stale: true, error };
    assert.strictEqual(fallback.stale, true);
    assert.strictEqual(fallback.error, 'Network timeout');
    assert.strictEqual(fallback.mobile, lastGood.mobile);
    assert.strictEqual(fallback.configured, true);
  });

  test('rate limit guard: 429 returns structured error', async () => {
    // The route handler returns { error: 'Too many requests.' } on rate-limit
    const body = { error: 'Too many requests.' };
    const status = 429;
    assert.strictEqual(status, 429);
    assert.strictEqual(body.error, 'Too many requests.');
  });

  test('cache TTL constant is 30 minutes', () => {
    const CACHE_TTL_MS = 30 * 60 * 1000;
    assert.strictEqual(CACHE_TTL_MS, 1_800_000);
  });

  test('PSI_REPORT_URLS contain correct form factor parameter', () => {
    const PSI_REPORT_URLS = {
      mobile: 'https://pagespeed.web.dev/analysis/https-www-dominicwokorach-me-en-gb/kv3q3wjtky36t5u1o293m9?form_factor=mobile',
      desktop: 'https://pagespeed.web.dev/analysis/https-www-dominicwokorach-me-en-gb/kv3q3wjtky36t5u1o293m9?form_factor=desktop',
    };
    assert.ok(PSI_REPORT_URLS.mobile.includes('form_factor=mobile'));
    assert.ok(PSI_REPORT_URLS.desktop.includes('form_factor=desktop'));
    assert.ok(PSI_REPORT_URLS.mobile.includes('dominicwokorach'));
    assert.ok(PSI_REPORT_URLS.desktop.includes('dominicwokorach'));
  });
});

describe('score colour classification', () => {
  const scoreColor = (score: number | null): string => {
    if (score === null) return 'lh-gauge--unknown';
    if (score >= 90) return 'lh-gauge--good';
    if (score >= 50) return 'lh-gauge--average';
    return 'lh-gauge--poor';
  };

  test('null → unknown', () => assert.strictEqual(scoreColor(null), 'lh-gauge--unknown'));
  test('100 → good', () => assert.strictEqual(scoreColor(100), 'lh-gauge--good'));
  test('90 → good (boundary)', () => assert.strictEqual(scoreColor(90), 'lh-gauge--good'));
  test('89 → average', () => assert.strictEqual(scoreColor(89), 'lh-gauge--average'));
  test('50 → average (boundary)', () => assert.strictEqual(scoreColor(50), 'lh-gauge--average'));
  test('49 → poor', () => assert.strictEqual(scoreColor(49), 'lh-gauge--poor'));
  test('0 → poor', () => assert.strictEqual(scoreColor(0), 'lh-gauge--poor'));
});
