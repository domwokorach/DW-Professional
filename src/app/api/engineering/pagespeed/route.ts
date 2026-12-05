import { getPageSpeed } from '@/lib/engineering/pagespeed.server';
import { clientIp, createRateLimit } from '@/lib/rate-limit.server';

export const maxDuration = 65;

const rateLimited = createRateLimit({ windowMs: 60_000, max: 6 });
const headers = { 'Cache-Control': 'no-store' };

export async function GET(request: Request) {
  if (rateLimited(clientIp(request))) {
    return Response.json({ error: 'Too many requests.' }, { status: 429, headers: { ...headers, 'Retry-After': '60' } });
  }
  if (new URL(request.url).search) {
    return Response.json({ error: 'Query parameters are not supported.' }, { status: 400, headers });
  }
  return Response.json(await getPageSpeed(), { headers });
}
