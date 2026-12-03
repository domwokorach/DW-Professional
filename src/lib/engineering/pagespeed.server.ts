// Server-only. PAGESPEED_API_KEY is read here and must never reach a client, log, or response body.
const PSI_ENDPOINT = 'https://pagespeedonline.googleapis.com/pagespeedonline/v5/runPagespeed';
const PRODUCTION_URL = 'https://www.dominicwokorach.me/en-gb';
const CACHE_TTL_MS = 30 * 60 * 1000;
const TIMEOUT_MS = 30_000;

export const PSI_REPORT_URLS = {
  mobile: 'https://pagespeed.web.dev/analysis/https-www-dominicwokorach-me-en-gb/kv3q3wjtky36t5u1o293m9?form_factor=mobile',
  desktop: 'https://pagespeed.web.dev/analysis/https-www-dominicwokorach-me-en-gb/kv3q3wjtky36t5u1o293m9?form_factor=desktop',
} as const;

export interface PageSpeedAudit {
  displayValue: string | null;
  /** 0–100 (PSI 0–1 multiplied and rounded). */
  score: number | null;
  numericValue: number | null;
}

export interface PageSpeedProfile {
  strategy: 'mobile' | 'desktop';
  performance: number | null;
  accessibility: number | null;
  bestPractices: number | null;
  seo: number | null;
  lcp: PageSpeedAudit;
  tbt: PageSpeedAudit;
  fcp: PageSpeedAudit;
  cls: PageSpeedAudit;
  speedIndex: PageSpeedAudit;
  lighthouseVersion: string | null;
  analysedUrl: string | null;
  analysedAt: string | null;
}

export interface PageSpeedResult {
  mobile: PageSpeedProfile | null;
  desktop: PageSpeedProfile | null;
  fetchedAt: string;
  stale: boolean;
  error: string | null;
  configured: boolean;
  reportUrls: { mobile: string; desktop: string };
}

interface RawPsiAudit {
  displayValue?: string | null;
  score?: number | null;
  numericValue?: number | null;
}

interface RawPsiResponse {
  id?: string;
  analysisUTCTimestamp?: string;
  lighthouseResult?: {
    lighthouseVersion?: string;
    categories?: {
      performance?: { score?: number | null };
      accessibility?: { score?: number | null };
      'best-practices'?: { score?: number | null };
      seo?: { score?: number | null };
    };
    audits?: Record<string, RawPsiAudit>;
  };
}

const roundScore = (raw: number | null | undefined): number | null =>
  raw !== null && raw !== undefined ? Math.round(raw * 100) : null;

const auditFrom = (raw: RawPsiResponse['lighthouseResult'], key: string): PageSpeedAudit => {
  const a = raw?.audits?.[key];
  return {
    displayValue: a?.displayValue ?? null,
    score: roundScore(a?.score),
    numericValue: a?.numericValue ?? null,
  };
};

function parseProfile(raw: RawPsiResponse, strategy: 'mobile' | 'desktop'): PageSpeedProfile {
  const lhr = raw.lighthouseResult;
  const cats = lhr?.categories;
  return {
    strategy,
    performance: roundScore(cats?.performance?.score),
    accessibility: roundScore(cats?.accessibility?.score),
    bestPractices: roundScore(cats?.['best-practices']?.score),
    seo: roundScore(cats?.seo?.score),
    lcp: auditFrom(lhr, 'largest-contentful-paint'),
    tbt: auditFrom(lhr, 'total-blocking-time'),
    fcp: auditFrom(lhr, 'first-contentful-paint'),
    cls: auditFrom(lhr, 'cumulative-layout-shift'),
    speedIndex: auditFrom(lhr, 'speed-index'),
    lighthouseVersion: lhr?.lighthouseVersion ?? null,
    analysedUrl: raw.id ?? null,
    analysedAt: raw.analysisUTCTimestamp ?? null,
  };
}

interface CacheEntry { profile: PageSpeedProfile; at: number }

const profileCache = new Map<'mobile' | 'desktop', CacheEntry>();
let lastGood: PageSpeedResult | null = null;
let inflightPromise: Promise<PageSpeedResult> | null = null;

async function runProfile(strategy: 'mobile' | 'desktop', apiKey: string): Promise<PageSpeedProfile> {
  const params = new URLSearchParams({ url: PRODUCTION_URL, strategy, key: apiKey });
  for (const c of ['performance', 'accessibility', 'best-practices', 'seo']) params.append('category', c);
  const res = await fetch(`${PSI_ENDPOINT}?${params}`, { signal: AbortSignal.timeout(TIMEOUT_MS), cache: 'no-store' });
  if (!res.ok) throw new Error(`PageSpeed Insights API returned ${res.status}`);
  const raw = (await res.json()) as RawPsiResponse;
  if (!raw.lighthouseResult?.categories) throw new Error('Unexpected PageSpeed Insights response structure');
  return parseProfile(raw, strategy);
}

async function fetchFresh(forceRefresh: boolean): Promise<PageSpeedResult> {
  const apiKey = process.env.PAGESPEED_API_KEY;
  if (!apiKey) {
    return { mobile: null, desktop: null, fetchedAt: new Date().toISOString(), stale: false, error: 'PAGESPEED_API_KEY is not configured.', configured: false, reportUrls: PSI_REPORT_URLS };
  }
  if (forceRefresh) { profileCache.clear(); }
  const now = Date.now();
  const isFresh = (e: CacheEntry | undefined): boolean => Boolean(e && now - e.at < CACHE_TTL_MS);
  const toFetch = (['mobile', 'desktop'] as const).filter((s) => !isFresh(profileCache.get(s)));
  if (toFetch.length) {
    const settled = await Promise.allSettled(toFetch.map((s) => runProfile(s, apiKey)));
    for (let i = 0; i < toFetch.length; i++) {
      const r = settled[i];
      const s = toFetch[i];
      if (r.status === 'fulfilled') profileCache.set(s, { profile: r.value, at: Date.now() });
    }
  }
  const mobile = profileCache.get('mobile')?.profile ?? null;
  const desktop = profileCache.get('desktop')?.profile ?? null;
  return {
    mobile,
    desktop,
    fetchedAt: new Date().toISOString(),
    stale: false,
    error: !mobile && !desktop ? 'PageSpeed Insights did not return results for either strategy.' : null,
    configured: true,
    reportUrls: PSI_REPORT_URLS,
  };
}

/** Returns fresh PSI data, cached for 30 minutes, or the last good answer flagged stale when the API fails. */
export async function getPageSpeedResult(forceRefresh = false): Promise<PageSpeedResult> {
  if (inflightPromise) return inflightPromise;
  inflightPromise = fetchFresh(forceRefresh)
    .then((r) => { lastGood = r; return r; })
    .catch((err: unknown) => {
      const error = err instanceof Error ? err.message : 'PageSpeed Insights API error.';
      const fallback: PageSpeedResult = lastGood
        ? { ...lastGood, stale: true, error }
        : { mobile: null, desktop: null, fetchedAt: new Date().toISOString(), stale: true, error, configured: Boolean(process.env.PAGESPEED_API_KEY), reportUrls: PSI_REPORT_URLS };
      lastGood ??= fallback;
      return fallback;
    })
    .finally(() => { inflightPromise = null; });
  return inflightPromise;
}
