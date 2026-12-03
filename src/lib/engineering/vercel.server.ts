import { stateFromVercel } from './parse';
import type { ProductionDeploymentEvidence, ProductionDeploymentInfo } from './types';

const API = 'https://api.vercel.com';
const PRODUCTION_URL = 'https://www.dominicwokorach.me/en-gb';
const PRODUCTION_DOMAIN = new URL(PRODUCTION_URL).hostname;
const TIMEOUT_MS = 5000;

interface VercelDeployment {
  id?: string;
  url?: string | null;
  state?: string;
  target?: string | null;
  created?: number | string;
  ready?: number | string | null;
  readyAt?: number | string | null;
  inspectorUrl?: string | null;
  meta?: { githubCommitSha?: string; githubCommitRef?: string };
  gitSource?: { sha?: string; ref?: string };
}

interface VercelAlias { alias?: string; deploymentId?: string | null }

function timestamp(value: number | string | null | undefined): string | null {
  if (value == null || value === '') return null;
  const parsed = typeof value === 'number' || /^\d+$/.test(value) ? Number(value) : Date.parse(value);
  return Number.isFinite(parsed) && parsed > 0 ? new Date(parsed).toISOString() : null;
}

function secureUrl(value: string | null | undefined, hosts: string[]): string | null {
  if (!value) return null;
  try {
    const url = new URL(value.startsWith('https://') ? value : `https://${value}`);
    return url.protocol === 'https:' && hosts.some((host) => url.hostname === host || url.hostname.endsWith(`.${host}`)) ? url.toString() : null;
  } catch {
    return null;
  }
}

function deploymentInfo(record: VercelDeployment): ProductionDeploymentInfo | null {
  if (!record.id) return null;
  const createdAt = timestamp(record.created);
  const completedAt = timestamp(record.ready ?? record.readyAt);
  const createdMs = createdAt ? Date.parse(createdAt) : NaN;
  const completedMs = completedAt ? Date.parse(completedAt) : NaN;
  return {
    id: record.id,
    url: secureUrl(record.url, ['vercel.app']),
    inspectorUrl: secureUrl(record.inspectorUrl, ['vercel.com']),
    sha: /^[0-9a-f]{40}$/i.test(record.meta?.githubCommitSha ?? record.gitSource?.sha ?? '')
      ? record.meta?.githubCommitSha ?? record.gitSource?.sha ?? null
      : null,
    branch: record.meta?.githubCommitRef ?? record.gitSource?.ref ?? null,
    state: stateFromVercel(record.state).state,
    vercelState: record.state ?? null,
    createdAt,
    completedAt,
    durationMs: Number.isFinite(createdMs) && Number.isFinite(completedMs) && completedMs >= createdMs ? completedMs - createdMs : null,
  };
}

async function requestJson<T>(path: string, token: string, cacheSeconds: number, forceRefresh: boolean): Promise<T> {
  const response = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: 'application/json' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    ...(forceRefresh ? { cache: 'no-store' as const } : { next: { revalidate: cacheSeconds } }),
  });
  if (!response.ok) throw new Error(`Vercel API returned ${response.status}`);
  return (await response.json()) as T;
}

async function checkProductionDomain(cacheSeconds: number, forceRefresh: boolean): Promise<ProductionDeploymentEvidence['domain']> {
  const checkedAt = new Date().toISOString();
  try {
    const response = await fetch(PRODUCTION_URL, {
      method: 'HEAD',
      redirect: 'follow',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      ...(forceRefresh ? { cache: 'no-store' as const } : { next: { revalidate: cacheSeconds } }),
    });
    return {
      url: PRODUCTION_URL,
      available: response.ok && new URL(response.url || PRODUCTION_URL).hostname === PRODUCTION_DOMAIN,
      statusCode: response.status,
      checkedAt,
      deploymentId: null,
    };
  } catch {
    return { url: PRODUCTION_URL, available: false, statusCode: null, checkedAt, deploymentId: null };
  }
}

export async function getVercelProductionEvidence(
  cacheSeconds: number,
  forceRefresh = false,
): Promise<{ evidence: ProductionDeploymentEvidence; apiAvailable: boolean }> {
  const token = process.env.VERCEL_TOKEN;
  const projectId = process.env.VERCEL_PROJECT_ID;
  const teamId = process.env.VERCEL_TEAM_ID ?? process.env.VERCEL_ORG_ID;
  const domain = await checkProductionDomain(cacheSeconds, forceRefresh);
  const empty = (detail: string): { evidence: ProductionDeploymentEvidence; apiAvailable: boolean } => ({
    evidence: { active: null, latestAttempt: null, domain, verifiedAt: null, detail },
    apiAvailable: false,
  });

  if (!token || !projectId) return empty('Vercel API credentials are not configured.');

  const query = new URLSearchParams({ projectId, target: 'production', limit: '10' });
  if (teamId) query.set('teamId', teamId);

  let deployments: VercelDeployment[];
  try {
    const response = await requestJson<{ deployments?: VercelDeployment[] }>(`/v7/deployments?${query}`, token, cacheSeconds, forceRefresh);
    deployments = (response.deployments ?? [])
      .filter((item) => item.target === 'production' && Boolean(item.id))
      .sort((a, b) => Date.parse(timestamp(b.created) ?? '') - Date.parse(timestamp(a.created) ?? ''));
  } catch {
    return empty('Vercel deployment data is unavailable.');
  }

  const latestAttempt = deployments.length ? deploymentInfo(deployments[0]) : null;
  let active: ProductionDeploymentInfo | null = null;
  let aliasLookupFailed = false;

  for (const deployment of deployments) {
    if (deployment.state !== 'READY' || !deployment.id) continue;
    const aliasQuery = teamId ? `?teamId=${encodeURIComponent(teamId)}` : '';
    try {
      const response = await requestJson<VercelAlias[] | { aliases?: VercelAlias[] }>(
        `/v2/deployments/${encodeURIComponent(deployment.id)}/aliases${aliasQuery}`,
        token,
        cacheSeconds,
        forceRefresh,
      );
      const aliases = Array.isArray(response) ? response : response.aliases ?? [];
      if (aliases.some((alias) => alias.alias?.toLowerCase() === PRODUCTION_DOMAIN)) {
        active = deploymentInfo(deployment);
        if (active) domain.deploymentId = deployment.id;
        break;
      }
    } catch {
      aliasLookupFailed = true;
      break;
    }
  }

  const verifiedAt = new Date().toISOString();
  return {
    evidence: {
      active,
      latestAttempt,
      domain,
      verifiedAt,
      detail: active ? null : aliasLookupFailed ? 'The production domain alias could not be verified.' : 'No active deployment for the production domain was found.',
    },
    apiAvailable: true,
  };
}
