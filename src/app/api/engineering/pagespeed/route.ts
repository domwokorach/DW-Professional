import { getPageSpeedResult } from '@/lib/engineering/pagespeed.server';
import { clientIp, createRateLimit } from '@/lib/rate-limit.server';

/**
 * GET /api/engineering/pagespeed
 * Server-side PageSpeed Insights results for the production URL.
 * Cached 30 minutes server-side; ?refresh=1 bypasses the cache.
 * Rate-limited: 5 requests per minute per IP.
 */
const rateLimited = createRateLimit({ windowMs: 60 * 1000, max: 5 });

export async function GET(request: Request) {
  if (rateLimited(clientIp(request))) {
    return Response.json({ error: 'Too many requests.' }, { status: 429, headers: { 'Cache-Control': 'no-store', 'Retry-After': '60' } });
  }
  const forceRefresh = new URL(request.url).searchParams.get('refresh') === '1';
  const result = await getPageSpeedResult(forceRefresh);
  const cacheControl = forceRefresh || result.stale ? 'no-store' : 'public, s-maxage=1800, stale-while-revalidate=3600';
  return Response.json(result, { headers: { 'Cache-Control': cacheControl } });
}
