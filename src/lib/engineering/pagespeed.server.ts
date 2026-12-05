import {
  PAGE_SPEED_AUDITS, PAGE_SPEED_CATEGORIES, PAGE_SPEED_URL,
  type PageSpeedDevice, type PageSpeedReport, type PageSpeedResult, type PageSpeedRun,
} from './pagespeed';

const CACHE_MS = 60 * 60 * 1000;
const RETRY_MS = 5 * 60 * 1000;

function record(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === 'object' ? value as Record<string, unknown> : {};
}

export function parsePageSpeed(payload: unknown): PageSpeedRun {
  const { analysisUTCTimestamp, lighthouseResult } = record(payload);
  const { audits, categories, fetchTime, requestedUrl, runtimeError } = record(lighthouseResult);
  const timestamp = analysisUTCTimestamp ?? fetchTime;
  if (requestedUrl !== PAGE_SPEED_URL || runtimeError || typeof timestamp !== 'string' || !Number.isFinite(Date.parse(timestamp))) {
    throw new Error('Invalid PageSpeed analysis.');
  }

  const scores = Object.fromEntries(Object.keys(PAGE_SPEED_CATEGORIES).flatMap((id) => {
    const { score } = record(record(categories)[id]);
    return typeof score === 'number' && score >= 0 && score <= 1 ? [[id, Math.round(score * 100)]] : [];
  }));
  const metrics = Object.fromEntries(Object.keys(PAGE_SPEED_AUDITS).flatMap((id) => {
    const { displayValue, scoreDisplayMode } = record(record(audits)[id]);
    return scoreDisplayMode === 'numeric' && typeof displayValue === 'string' && displayValue.trim()
      ? [[id, displayValue]] : [];
  }));
  if (!Object.keys(scores).length && !Object.keys(metrics).length) {
    throw new Error('Empty PageSpeed analysis.');
  }
  return { analysedAt: new Date(timestamp).toISOString(), scores, audits: metrics };
}

async function fetchRun(device: PageSpeedDevice, apiKey: string): Promise<PageSpeedRun> {
  const url = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
  url.search = new URLSearchParams({ url: PAGE_SPEED_URL, strategy: device, locale: 'en-GB' }).toString();
  for (const category of Object.keys(PAGE_SPEED_CATEGORIES)) url.searchParams.append('category', category);
  const response = await fetch(url, {
    headers: { 'x-goog-api-key': apiKey },
    cache: 'no-store',
    redirect: 'error',
    signal: AbortSignal.timeout(55_000),
  });
  if (!response.ok) throw new Error('PageSpeed request failed.');
  return parsePageSpeed(await response.json());
}

type CacheEntry = {
  run?: PageSpeedRun;
  freshUntil: number;
  retryAt: number;
  pending?: Promise<PageSpeedResult>;
};

export function createPageSpeedReader() {
  // Fixed keys and one in-flight request per device on each server instance.
  const cache: Record<PageSpeedDevice, CacheEntry> = {
    mobile: { freshUntil: 0, retryAt: 0 },
    desktop: { freshUntil: 0, retryAt: 0 },
  };

  async function read(device: PageSpeedDevice, key: string): Promise<PageSpeedResult> {
    const entry = cache[device];
    const now = Date.now();
    if (entry.run && now < entry.freshUntil) return { state: 'cached', run: entry.run };
    const fallback = (): PageSpeedResult => entry.run
      ? { state: 'stale', run: entry.run }
      : { state: 'unavailable', run: null };
    if (now < entry.retryAt) return fallback();
    if (entry.pending) return entry.pending;

    entry.pending = (async (): Promise<PageSpeedResult> => {
      try {
        const run = await fetchRun(device, key);
        entry.run = run;
        entry.freshUntil = Date.now() + CACHE_MS;
        return { state: 'fresh', run };
      } catch {
        entry.retryAt = Date.now() + RETRY_MS;
        return fallback();
      } finally {
        entry.pending = undefined;
      }
    })();
    return entry.pending;
  }

  return async function getPageSpeed(): Promise<PageSpeedReport> {
    const key = process.env.PAGESPEED_API_KEY?.trim();
    if (!key) {
      const missing = { state: 'not_configured', run: null } as const;
      return { mobile: missing, desktop: missing };
    }
    const [mobile, desktop] = await Promise.all([read('mobile', key), read('desktop', key)]);
    return { mobile, desktop };
  };
}

export const getPageSpeed = createPageSpeedReader();
