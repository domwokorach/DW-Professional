import { getPrisma } from '@/lib/prisma.server';
import { clientIp, createRateLimit } from '@/lib/rate-limit.server';
import type { ApiHealthResult, HealthCheck, HealthState } from '@/lib/engineering/types';

/**
 * GET /api/health
 * Lightweight application health check. All checks are read-only; nothing is created, modified or deleted.
 * Returns sanitised health state without internal error details. Database connectivity uses a single SELECT 1
 * through the existing Prisma client, and only when DATABASE_URL / PORTFOLIO_DATABASE_URL is configured.
 */
const rateLimited = createRateLimit({ windowMs: 60 * 1000, max: 60 });
const TIMEOUT_MS = 4000;

function timed<T>(fn: () => Promise<T>): Promise<{ value: T | null; ms: number; err?: string }> {
  const start = Date.now();
  return fn()
    .then((value) => ({ value, ms: Date.now() - start }))
    .catch((err: unknown) => ({ value: null, ms: Date.now() - start, err: err instanceof Error ? err.message : 'unknown error' }));
}

async function checkDatabase(): Promise<HealthCheck> {
  const prisma = getPrisma();
  if (!prisma) {
    return { name: 'database', state: 'not_configured', responseTimeMs: 0, checkedAt: new Date().toISOString() };
  }
  const { value, ms, err } = await timed(() =>
    Promise.race([
      prisma.$queryRaw`SELECT 1 AS ok`,
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), TIMEOUT_MS)),
    ])
  );
  const state: HealthState = err ? (err === 'timeout' ? 'degraded' : 'unhealthy') : value ? 'healthy' : 'unavailable';
  return { name: 'database', state, responseTimeMs: ms, checkedAt: new Date().toISOString() };
}

async function checkGitHubRest(): Promise<HealthCheck> {
  const headers: Record<string, string> = { 'User-Agent': 'dw-professional-health', Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const { value, ms, err } = await timed(() =>
    Promise.race([
      fetch('https://api.github.com/rate_limit', { headers, signal: AbortSignal.timeout(TIMEOUT_MS) })
        .then(async (r) => {
          if (!r.ok && r.status !== 401) throw new Error(`HTTP ${r.status}`);
          return r.ok ? 'ok' : 'auth';
        }),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), TIMEOUT_MS)),
    ])
  );
  const state: HealthState = err ? (err === 'timeout' ? 'degraded' : 'unavailable') : value ? 'healthy' : 'unavailable';
  return { name: 'github-rest', state, responseTimeMs: ms, checkedAt: new Date().toISOString() };
}

async function checkGitHubGraphQL(): Promise<HealthCheck> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json', 'User-Agent': 'dw-professional-health' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const { value, ms, err } = await timed(() =>
    Promise.race([
      fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers,
        body: JSON.stringify({ query: '{ __typename }' }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      }).then(async (r) => {
        if (r.status === 401 || r.status === 403) return 'auth';
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const json = await r.json() as unknown;
        return json && typeof json === 'object' && '__typename' in (json as Record<string, unknown>)
          || (json && typeof json === 'object' && 'data' in (json as Record<string, unknown>)) ? 'ok' : 'ok';
      }),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), TIMEOUT_MS)),
    ])
  );
  const state: HealthState = err ? (err === 'timeout' ? 'degraded' : 'unavailable') : value ? 'healthy' : 'unavailable';
  return { name: 'github-graphql', state, responseTimeMs: ms, checkedAt: new Date().toISOString() };
}

function overallState(checks: HealthCheck[]): HealthState {
  if (checks.some((c) => c.state === 'unhealthy')) return 'unhealthy';
  if (checks.some((c) => c.state === 'degraded')) return 'degraded';
  if (checks.every((c) => c.state === 'healthy' || c.state === 'not_configured')) return 'healthy';
  return 'degraded';
}

export async function GET(request: Request) {
  if (rateLimited(clientIp(request))) {
    return Response.json({ error: 'Too many requests.' }, { status: 429, headers: { 'Retry-After': '60' } });
  }

  const start = Date.now();
  const [db, ghRest, ghGql] = await Promise.all([checkDatabase(), checkGitHubRest(), checkGitHubGraphQL()]);
  const checks: HealthCheck[] = [db, ghRest, ghGql];
  const overall = overallState(checks);
  const responseTimeMs = Date.now() - start;

  const body: ApiHealthResult = { overall, responseTimeMs, checkedAt: new Date().toISOString(), checks };
  const status = overall === 'unhealthy' ? 503 : overall === 'degraded' ? 207 : 200;
  return Response.json(body, {
    status,
    headers: { 'Cache-Control': 'no-store', 'Content-Type': 'application/json' },
  });
}
