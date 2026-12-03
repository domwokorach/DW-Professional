import { revalidateTag } from 'next/cache';
import { getEngineeringStatus, GITHUB_CACHE_TAG, REVALIDATE_SECONDS, unavailableStatus } from '@/lib/engineering/status.server';
import { clientIp, createRateLimit } from '@/lib/rate-limit.server';

/**
 * GET /api/engineering/status
 * Live engineering status for the portfolio. GitHub Actions is the reporting source for automated checks; production
 * deployment evidence is separate. Read server-side; no credential reaches a client and upstream errors stay generic.
 * Used by the website and the Expo app. Read-only.
 */
const rateLimited = createRateLimit({ windowMs: 60 * 1000, max: 30 });

export async function GET(request: Request) {
  if (rateLimited(clientIp(request))) {
    return Response.json({ error: 'Too many requests.' }, { status: 429, headers: { 'Cache-Control': 'no-store', 'Retry-After': '60' } });
  }
  try {
    const forceRefresh = new URL(request.url).searchParams.get('refresh') === '1';
    if (forceRefresh && process.env.GITHUB_TOKEN) revalidateTag(GITHUB_CACHE_TAG, { expire: 0 });
    const status = await getEngineeringStatus({ forceDeploymentRefresh: forceRefresh });
    const cacheControl = forceRefresh
      ? 'no-store'
      : status.stale ? 'public, s-maxage=60' : `public, s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate=600`;
    return Response.json(status, { headers: { 'Cache-Control': cacheControl } });
  } catch {
    // GitHub has never answered on this instance: report "unavailable" honestly (HTTP 200 so clients render it).
    return Response.json(unavailableStatus(), { headers: { 'Cache-Control': 'public, s-maxage=30' } });
  }
}
