import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { ENGINEERING_STATUS, SHA } from '../fixtures/engineering-tools';
import type { ActionsEvidence, EngineeringStatus, WorkflowEvidence, WorkflowHistoryItem, WorkflowKey } from '../../src/lib/engineering/types';

const REPO = 'https://github.com/domwokorach/DW-Professional';
const runUrl = `${REPO}/actions/runs/1`;
const head = ENGINEERING_STATUS.actions?.head ?? null;

function workflow(key: WorkflowKey, state: WorkflowEvidence['check']['state'] = 'passed'): WorkflowEvidence {
  return {
    key,
    name: key,
    workflowUrl: `${REPO}/actions/workflows/${key}.yml`,
    check: { state },
    sha: SHA,
    shortSha: 'aaaaaaa',
    branch: 'master',
    event: 'push',
    runUrl,
    startedAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-01T10:02:00.000Z',
    durationMs: 120_000,
    checks: [],
    target: null,
    relation: { to: 'master', reference: head, matches: true },
  };
}

const history: WorkflowHistoryItem[] = [
  { key: 'ci', name: 'CI', state: 'failed', sha: 'b'.repeat(40), branch: 'master', runUrl: `${REPO}/actions/runs/2`, startedAt: '2026-11-30T10:00:00.000Z', updatedAt: '2026-11-30T10:02:00.000Z', durationMs: 120_000 },
  { key: 'ci', name: 'CI', state: 'passed', sha: SHA, branch: 'master', runUrl, startedAt: '2026-12-01T10:00:00.000Z', updatedAt: '2026-12-01T10:02:00.000Z', durationMs: 120_000 },
];

const actions: ActionsEvidence = {
  head,
  workflows: {
    ci: workflow('ci'),
    accessibility: workflow('accessibility', 'running'),
    security: workflow('security'),
    codeql: workflow('codeql'),
    deployment: workflow('deployment'),
    lighthouse: workflow('lighthouse'),
    sonar: workflow('sonar'),
  },
  history,
  unavailable: [],
  thresholds: { lines: 80, branches: 80, functions: 80, statements: 80 },
  reportContext: 'engineering/test-report',
};

const STATUS: EngineeringStatus = {
  ...ENGINEERING_STATUS,
  deployment: { state: 'passed', detail: 'success', url: 'https://dw-professional.vercel.app/', updatedAt: '2026-12-01T10:00:00Z' },
  provenance: { reportBranch: 'master', masterHead: head, branchHead: null, deployed: { sha: SHA, shortSha: 'aaaaaaa', url: `${REPO}/commit/${SHA}` } },
  actions,
};

async function open(page: Page, width = 1440) {
  await page.setViewportSize({ width, height: 900 });
  await page.route('**/api/engineering/status', (route) => route.fulfill({ json: STATUS }));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en-gb');
  const live = page.locator('#engineering .eng-actions-table-section');
  await live.scrollIntoViewIfNeeded();
  await expect(live.locator('.eng-actions-table__source')).toContainText('Last verified');
  await expect(live.locator('.eng-actions-table tbody tr')).toHaveCount(8);
  return live;
}

for (const width of [1440, 1024, 768, 375]) {
  test(`the live results table stays within the page at ${width}px`, async ({ page }) => {
    const live = await open(page, width);
    await expect(live.getByRole('table', { name: /latest master-branch evidence/ })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
  });
}

test('tool results show text statuses, commit attribution, and preserve failed workflow history', async ({ page }) => {
  const live = await open(page);
  await expect(live.locator('[data-tool="eslint"] .eng-pill')).toHaveText('Passed');
  await expect(live.locator('[data-tool="codeql"] .eng-pill')).toContainText('Stale');
  await expect(live.locator('[data-tool="unit"]')).toContainText('120');
  await expect(live.locator('[data-tool="unit"]')).toContainText('aaaaaaa');

  const details = live.locator('.cicd-history');
  await details.locator('summary').click();
  await expect(details.locator('tbody tr')).toHaveCount(2);
  await expect(details.locator('tbody')).toContainText('Failed');
});

test('evidence links are safe external links and the display excludes Jenkins', async ({ page }) => {
  const live = await open(page);
  const links = await live.locator('a').evaluateAll((as) => as.map((a) => ({ href: (a as HTMLAnchorElement).href, target: (a as HTMLAnchorElement).target, rel: (a as HTMLAnchorElement).rel })));
  expect(links.length).toBeGreaterThan(5);
  for (const link of links) {
    expect(link.href).toMatch(/^https:\/\/github\.com\/domwokorach\/DW-Professional\//);
    expect(link.target).toBe('_blank');
    expect(link.rel).toContain('noopener');
  }
  await expect(page.locator('#engineering')).not.toContainText('Jenkins');
});

for (const theme of ['light', 'dark'] as const) {
  test(`the reporting table has no axe violations in ${theme} theme`, async ({ page }) => {
    await page.addInitScript((value) => window.localStorage.setItem('portfolio-theme', value), theme);
    const live = await open(page);
    const { violations } = await new AxeBuilder({ page }).include('#engineering .eng-actions-table-section').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(violations.map((violation) => `${violation.id}: ${violation.nodes[0]?.target.join(' ')}`)).toEqual([]);
    await expect(live.getByRole('button', { name: /Refresh GitHub Actions evidence/ })).toBeEnabled();
  });
}

test('manual Refresh requests uncached evidence and retains the last-verified timestamp', async ({ page }) => {
  const requests: string[] = [];
  await page.route('**/api/engineering/status', (route) => {
    requests.push(route.request().url());
    return route.fulfill({ json: STATUS });
  });
  await page.goto('/en-gb');
  const live = page.locator('#engineering .eng-actions-table-section');
  await expect(live.locator('.eng-actions-table__source')).toContainText('Last verified');
  await live.getByRole('button', { name: /Refresh GitHub Actions evidence/ }).click();
  await expect.poll(() => requests.filter((url) => new URL(url).searchParams.get('refresh') === '1').length).toBe(1);
  await expect(live.locator('.eng-actions-table__source')).toContainText('Last verified');
});
