import assert from 'node:assert/strict';
import { afterEach, describe, test } from 'node:test';
import { getVercelProductionEvidence } from '../src/lib/engineering/vercel.server';

const realFetch = globalThis.fetch;
const originalToken = process.env.VERCEL_TOKEN;
const originalProject = process.env.VERCEL_PROJECT_ID;
const originalTeam = process.env.VERCEL_TEAM_ID;
const json = (body: unknown) => Response.json(body);

afterEach(() => {
  globalThis.fetch = realFetch;
  for (const [key, value] of Object.entries({
    VERCEL_TOKEN: originalToken,
    VERCEL_PROJECT_ID: originalProject,
    VERCEL_TEAM_ID: originalTeam,
  })) {
    if (value === undefined) delete process.env[key];
    else Reflect.set(process.env, key, value);
  }
});

describe('Vercel production evidence', () => {
  test('keeps the active deployment separate from the latest failed attempt and verifies the public domain', async () => {
    process.env.VERCEL_TOKEN = 'vercel_test_token';
    process.env.VERCEL_PROJECT_ID = 'prj_test';
    process.env.VERCEL_TEAM_ID = 'team_test';
    const calls: Array<{ url: string; init?: RequestInit }> = [];
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      calls.push({ url, init });
      if (url === 'https://www.dominicwokorach.me/en-gb') return new Response('ok', { status: 200 });
      if (url.startsWith('https://api.vercel.com/v7/deployments?')) return json({ deployments: [
        {
          id: 'dpl_failed', target: 'production', state: 'ERROR', created: 1767312000000, ready: 1767312120000,
          url: 'dw-professional-failed.vercel.app', inspectorUrl: 'https://vercel.com/team/project/dpl_failed',
          meta: { githubCommitSha: 'b'.repeat(40), githubCommitRef: 'master' },
        },
        {
          id: 'dpl_active', target: 'production', state: 'READY', created: 1767225600000, ready: 1767225660000,
          url: 'dw-professional-active.vercel.app', inspectorUrl: 'https://vercel.com/team/project/dpl_active',
          meta: { githubCommitSha: 'a'.repeat(40), githubCommitRef: 'master' },
        },
      ] });
      if (url.includes('/v2/deployments/dpl_active/aliases')) return json({ aliases: [{ alias: 'www.dominicwokorach.me' }] });
      return new Response('{}', { status: 404 });
    }) as typeof fetch;

    const result = await getVercelProductionEvidence(300, true);

    assert.equal(result.apiAvailable, true);
    assert.equal(result.evidence.latestAttempt?.id, 'dpl_failed');
    assert.equal(result.evidence.latestAttempt?.state, 'failed');
    assert.equal(result.evidence.latestAttempt?.sha, 'b'.repeat(40));
    assert.equal(result.evidence.latestAttempt?.durationMs, 120_000);
    assert.equal(result.evidence.active?.id, 'dpl_active');
    assert.equal(result.evidence.active?.state, 'passed');
    assert.equal(result.evidence.active?.sha, 'a'.repeat(40));
    assert.equal(result.evidence.domain.available, true);
    assert.equal(result.evidence.domain.deploymentId, 'dpl_active');
    assert.ok(result.evidence.verifiedAt);
    assert.ok(calls.every(({ init }) => init?.cache === 'no-store'), 'forced refresh bypasses both upstream caches');
    assert.ok(!JSON.stringify(result).includes('vercel_test_token'), 'API token is never returned');
  });

  test('reports Vercel unavailable when credentials are missing but still checks domain availability', async () => {
    delete process.env.VERCEL_TOKEN;
    delete process.env.VERCEL_PROJECT_ID;
    let apiRequested = false;
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.startsWith('https://api.vercel.com/')) apiRequested = true;
      return new Response('ok', { status: 200 });
    }) as typeof fetch;

    const result = await getVercelProductionEvidence(300);

    assert.equal(result.apiAvailable, false);
    assert.equal(result.evidence.latestAttempt, null);
    assert.equal(result.evidence.active, null);
    assert.equal(result.evidence.domain.available, true);
    assert.match(result.evidence.detail ?? '', /credentials are not configured/);
    assert.equal(apiRequested, false);
  });
});
