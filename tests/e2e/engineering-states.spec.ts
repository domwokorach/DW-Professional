import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { TOOLS } from '../fixtures/engineering-tools';

/**
 * The dashboard's handling of results that the live API does not currently return: a failed build, an unstable
 * build, a stale result, a build with no reports, and an empty test suite. These fixtures exist only here; nothing
 * in this file is ever served to visitors, and the production page always renders real published results.
 */
const BASE = {
  fetchedAt: '2026-11-29T12:00:00.000Z',
  stale: false,
  commit: { sha: 'a'.repeat(40), shortSha: 'aaaaaaa', url: 'https://github.com/domwokorach/DW-Professional/commit/' + 'a'.repeat(40), message: 'Latest commit', committedAt: '2026-11-29T10:00:00.000Z' },
  ci: { state: 'blocked', detail: 'The job was not started because your account is locked due to a billing issue. Nothing was tested.', url: 'https://github.com/domwokorach/DW-Professional/actions/runs/1', updatedAt: '2026-11-28T16:24:08Z' },
  lastSuccessfulBuild: null,
  deployment: { state: 'passed', detail: 'success', updatedAt: '2026-11-28T16:24:00Z' },
  provenance: { reportBranch: 'feat/jenkins-ci-cd', masterHead: null, branchHead: null, deployed: null },
  report: null,
  actions: null,
  tools: TOOLS,
  sources: { githubActions: true, jenkins: true, vercel: true },
};

const build = (over: Record<string, unknown>) => ({
  build: 24,
  result: 'SUCCESS',
  state: 'passed',
  durationMs: 663_000,
  finishedAt: '2026-11-28T20:07:29.000Z',
  sha: 'b'.repeat(40),
  branch: 'feat/jenkins-ci-cd',
  tests: { total: 102, passed: 102, failed: 0, skipped: 0 },
  coverage: { statements: 80.26, lines: 83.09, branches: 82.98, functions: 84.54 },
  suites: {
    unit: { passed: 267, failed: 0, skipped: 0 }, component: { passed: 197, failed: 0, skipped: 0 },
    integration: { passed: 4, failed: 0, skipped: 7 }, e2e: { passed: 54, failed: 0, skipped: 0 },
  },
  testsComplete: true,
  stages: [
    { id: 'co', label: 'Checkout', state: 'passed', durationMs: 45_000 },
    { id: 'rm', label: 'Release manifest', state: 'skipped', durationMs: 0 },
  ],
  source: 'github-statuses',
  onMaster: false,
  evidenceUrl: 'https://github.com/domwokorach/DW-Professional/commit/' + 'b'.repeat(40),
  links: null,
  ...over,
});

async function serve(page: Page, jenkins: Record<string, unknown>, report: Record<string, unknown> | null) {
  await page.route('**/api/engineering/status', (route) =>
    route.fulfill({ json: { ...BASE, jenkins, jenkinsReport: report, jenkinsLastSuccessful: null } }));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en-gb');
  const live = page.locator('#engineering .eng-live');
  await live.scrollIntoViewIfNeeded();
  await expect(page.locator('#engineering .eng-live__note')).not.toHaveText(/Checking live status/);
  // Jenkins evidence sits in its own collapsible section; open it so the build views can be exercised.
  await page.locator('#engineering .eng-jenkins-details > summary').click();
  return live;
}

const jenkinsCard = (page: Page) => page.locator('#engineering .eng-jenkins__build');

test('a failed build is reported as failed, with the real failure counts', async ({ page }) => {
  const live = await serve(page, { state: 'failed', detail: 'Build #24' }, build({
    result: 'FAILURE', state: 'failed', tests: { total: 102, passed: 95, failed: 7, skipped: 0 },
    stages: [{ id: 'at', label: 'Automated tests', state: 'failed', durationMs: 193_000 }],
  }));
  await expect(jenkinsCard(page)).toContainText('Failed');
  await expect(live).not.toContainText('Passed —');
  await live.getByRole('tab', { name: 'Tests and coverage' }).click();
  await expect(live.locator('.eng-kpi--failed')).toContainText('7');
  // 95/102 = 93.1%, derived from the totals, never assumed.
  await expect(live.locator('.eng-donut svg')).toHaveAttribute('aria-label', /93\.1%/);
});

test('an unstable build is labelled Unstable, not passed', async ({ page }) => {
  await serve(page, { state: 'unstable', detail: 'Build #24' }, build({ result: 'UNSTABLE', state: 'unstable' }));
  await expect(jenkinsCard(page)).toContainText('Unstable');
});

test('a stale result is labelled Stale', async ({ page }) => {
  await serve(page, { state: 'stale', detail: 'Build #24' }, build({}));
  await expect(jenkinsCard(page)).toContainText('Stale');
});

test('missing reports say "Not published" and never show zeros', async ({ page }) => {
  const live = await serve(page, { state: 'passed', detail: 'Build #24' }, build({ tests: null, coverage: null, stages: null }));
  await live.getByRole('tab', { name: 'Tests and coverage' }).click();
  await expect(live.getByText('Test results were not published for this build.')).toBeVisible();
  // Every coverage metric is listed and says Not published instead of showing a zero.
  await expect(live.locator('.eng-jenkins-details .eng-bars')).toContainText('Not published');
  await expect(live.locator('.eng-jenkins-details .eng-bars')).not.toContainText('0%');
  await expect(live.locator('.eng-kpi')).toHaveCount(0);
  await live.getByRole('tab', { name: 'Pipeline stages' }).click();
  await expect(live.getByText('Stage results were not published for this build.')).toBeVisible();
});

test('an empty test suite does not show a 100% pass rate', async ({ page }) => {
  const live = await serve(page, { state: 'passed', detail: 'Build #24' }, build({ tests: { total: 0, passed: 0, failed: 0, skipped: 0 } }));
  await live.getByRole('tab', { name: 'Tests and coverage' }).click();
  await expect(live.locator('.eng-donut__value')).toHaveText('—');
  await expect(live.locator('.eng-kpi--rate')).toContainText('Unavailable');
  await expect(live.locator('.eng-donut__value')).not.toHaveText('100%');
});

test('the public page shows the three web quality cards, redacts the billing text of a blocked run and names all three sources', async ({ page }) => {
  const live = await serve(page, { state: 'passed', detail: 'Build #24' }, build({}));
  // GitHub's account/billing wording never reaches the public page.
  await expect(page.locator('#engineering')).not.toContainText(/billing|account is locked/i);
  await expect(page.locator('#engineering .eng-live__source')).toContainText('verified through GitHub Actions, Jenkins CI/CD and Vercel');
  for (const name of ['ESLint', 'TypeScript', 'CodeQL']) {
    await expect(live.getByRole('heading', { name, exact: true })).toBeVisible();
  }
  await expect(live.getByRole('heading', { name: 'Node.js test runner', exact: true })).toHaveCount(0);
  for (const name of ['Playwright', 'axe-core']) await expect(live.getByRole('heading', { name, exact: true })).toHaveCount(0);
  for (const gone of ['Latest evidence', 'GitHub Actions workflows', 'Deployment verification', 'Automated testing']) await expect(live.getByRole('heading', { name: gone })).toHaveCount(0);
});

test('missing Jenkins evidence says so and does not hide the GitHub Actions cards', async ({ page }) => {
  const live = await serve(page, { state: 'unavailable', detail: 'Jenkins results have not been published for this commit.' }, null);
  await expect(page.locator('#engineering .eng-jenkins-details')).toContainText('Jenkins results have not been published for this commit.');
  await expect(live.getByRole('heading', { name: 'CodeQL', exact: true })).toBeVisible();
});

test('per-suite percentages are passed ÷ executed, skipped tests are not counted as passed, and unavailable is not 100%', async ({ page }) => {
  const live = await serve(page, { state: 'passed', detail: 'Build #24' }, build({}));
  await live.getByRole('tab', { name: 'Tests and coverage' }).click();
  const unit = live.locator('.eng-suite').filter({ hasText: 'Unit testing' });
  await expect(unit).toContainText('100%');
  await expect(unit).toContainText('267 passed · 0 failed · 0 skipped');
  const integration = live.locator('.eng-suite').filter({ hasText: 'Integration testing' });
  await expect(integration).toContainText('4 passed · 0 failed · 7 skipped');
  await expect(integration).toContainText('7 skipped; not counted as passed');
  // Suites the build did not publish say so instead of showing a percentage.
  for (const name of ['Accessibility testing', 'Smoke testing']) {
    const row = live.locator('.eng-suite').filter({ hasText: name });
    await expect(row).toContainText('Unavailable');
    await expect(row).not.toContainText('100%');
  }
  await expect(live.locator('.eng-donut__value')).toHaveText('100%');
  await live.locator('.eng-suites .eng-tip').focus();
  await expect(live.getByRole('tooltip')).toBeVisible();
  await expect(live.getByRole('tooltip')).toContainText('never counted as passed');
  await expect(live.locator('.eng-jenkins-details').getByRole('list', { name: 'Coverage percentages and thresholds' })).toContainText('Statements');
});

test('an incomplete report is never shown as passed', async ({ page }) => {
  const live = await serve(page, { state: 'failed', detail: 'Build #24' }, build({ result: 'FAILURE', state: 'failed', testsComplete: false }));
  await live.getByRole('tab', { name: 'Tests and coverage' }).click();
  await expect(live.getByText('Incomplete report.')).toBeVisible();
  await expect(live.locator('.eng-donut__value')).toHaveText('—');
  await expect(live.locator('.eng-kpi--rate')).toContainText('Unavailable');
});

test('stage evidence shows a tick only when the tests behind it really ran', async ({ page }) => {
  const live = await serve(page, { state: 'passed', detail: 'Build #24' }, build({
    stages: [
      { id: 'un', label: 'Unit testing', state: 'passed', durationMs: 20_000 },
      { id: 'it', label: 'Integration testing', state: 'passed', durationMs: 9_000 },
    ],
  }));
  await live.getByRole('tab', { name: 'Pipeline stages' }).click();
  const unit = live.locator('.eng-node').filter({ hasText: 'Unit testing' });
  await expect(unit.getByRole('img', { name: 'Verified passed' })).toBeVisible();
  await unit.locator('summary').click();
  await expect(unit).toContainText('267 passed, 0 failed, 0 skipped');
  const integration = live.locator('.eng-node').filter({ hasText: 'Integration testing' });
  await expect(integration.getByRole('img', { name: 'Passed with skipped or missing tests' })).toBeVisible();
  await expect(integration.getByRole('img', { name: 'Verified passed' })).toHaveCount(0);
});

test('skipped stages stay skipped in the graph and the duration chart', async ({ page }) => {
  const live = await serve(page, { state: 'passed', detail: 'Build #24' }, build({}));
  await live.getByRole('tab', { name: 'Pipeline stages' }).click();
  const released = live.locator('.eng-node').filter({ hasText: 'Release manifest' });
  await expect(released).toContainText('Skipped');
  await expect(released).not.toContainText('Passed');
  await live.getByRole('button', { name: 'Skipped' }).click();
  await expect(live.locator('.eng-dur__row')).toHaveCount(1);
  await expect(live.locator('.eng-dur__row')).toContainText('Release manifest');
});

test('tabs are operable with the keyboard', async ({ page }) => {
  const live = await serve(page, { state: 'passed', detail: 'Build #24' }, build({}));
  const overview = live.getByRole('tab', { name: 'Overview' });
  await overview.focus();
  await page.keyboard.press('ArrowRight');
  await expect(live.getByRole('tab', { name: 'Tests and coverage' })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End');
  await expect(live.getByRole('tab', { name: 'Commit verification' })).toHaveAttribute('aria-selected', 'true');
  await expect(live.getByRole('tabpanel')).toContainText('Jenkins-tested commit');
});

for (const theme of ['light', 'dark'] as const) {
  test(`the suite, coverage and stage-evidence views have no axe violations (${theme})`, async ({ page }) => {
    await page.addInitScript((t) => window.localStorage.setItem('portfolio-theme', t), theme);
    const live = await serve(page, { state: 'passed', detail: 'Build #24' }, build({
      stages: [{ id: 'un', label: 'Unit testing', state: 'passed', durationMs: 20_000 }, { id: 'it', label: 'Integration testing', state: 'passed', durationMs: 9_000 }],
    }));
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    for (const tab of ['Tests and coverage', 'Pipeline stages']) {
      await live.getByRole('tab', { name: tab }).click();
      if (tab === 'Pipeline stages') await live.locator('.eng-node summary').first().click();
      const results = await new AxeBuilder({ page }).include('#engineering .eng-live').withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`), `${theme} / ${tab}`).toEqual([]);
    }
  });
}

/** GitHub Actions evidence shaped like the live API response, used to check layout and states. */
const SHA = 'a'.repeat(40);
const wf = (key: string, name: string, over: Record<string, unknown> = {}) => ({
  key, name, workflowUrl: `https://github.com/domwokorach/DW-Professional/actions/workflows/${key}.yml`, check: { state: 'passed', detail: 'success' }, sha: SHA, shortSha: 'aaaaaaa', branch: 'master', event: 'push',
  runUrl: `https://github.com/domwokorach/DW-Professional/actions/runs/${key.length}`, startedAt: '2026-11-29T11:00:00Z', updatedAt: '2026-11-29T11:10:00Z',
  checks: [{ id: 'a', label: 'A very long job or step name that must wrap instead of overflowing the card on a narrow screen', state: 'passed' }],
  target: 'https://www.dominicwokorach.me', relation: { to: 'master', reference: { sha: SHA, shortSha: 'aaaaaaa', url: 'u' }, matches: true }, ...over,
});
const ACTIONS = {
  head: { sha: SHA, shortSha: 'aaaaaaa', url: 'u' }, unavailable: [], thresholds: { lines: 80, branches: 80, functions: 80, statements: 80 }, reportContext: 'engineering/test-report',
  workflows: { ci: wf('ci', 'CI'), accessibility: wf('accessibility', 'Accessibility'), security: wf('security', 'Security', { check: { state: 'failed', detail: 'failure' } }), codeql: wf('codeql', 'CodeQL'), deployment: wf('deployment', 'Deployment verification') },
};
const REPORT = { tests: { total: 577, passed: 577, failed: 0, skipped: 0 }, coverage: { lines: 80.55, branches: 84.89, functions: 84.29 }, sha: SHA, verifiedAt: '2026-11-29T11:00:00Z', runUrl: 'https://github.com/domwokorach/DW-Professional/actions/runs/1', published: 'success' };

for (const width of [320, 375, 768, 1024, 1440]) {
  test(`the live status has no horizontal overflow at ${width}px, with workflows expanded`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.route('**/api/engineering/status', (route) => route.fulfill({ json: { ...BASE, tools: TOOLS.map((t) => (t.id === 'eslint' ? { ...t, state: 'failed' as const } : t)), ci: { state: 'passed', detail: 'success' }, jenkins: { state: 'unavailable', detail: 'Jenkins results have not been published for this commit.' }, jenkinsReport: null, jenkinsLastSuccessful: null, report: REPORT, actions: ACTIONS } }));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/en-gb');
    const live = page.locator('#engineering .eng-live');
    await live.scrollIntoViewIfNeeded();
    await expect(page.locator('#engineering .eng-live__note')).not.toHaveText(/Checking live status/);
    for (const toggle of await live.locator('button.eng-testing__toggle').all()) await toggle.click();
    const box = await live.evaluate((el) => ({ scroll: el.scrollWidth, client: el.clientWidth, doc: document.documentElement.scrollWidth, view: document.documentElement.clientWidth }));
    expect(box.scroll).toBeLessThanOrEqual(box.client);
    expect(box.doc).toBeLessThanOrEqual(box.view);
    // A failed tool stays visible and the verified count does not include it.
    await expect(live.locator('[data-tool="eslint"]')).toContainText('Failed');
    await expect(live.locator('.eng-summary')).toContainText('out of 3');
  });
}

test('the Refresh button re-reads the status once and keeps the page usable', async ({ page }) => {
  let calls = 0;
  await page.route('**/api/engineering/status', (route) => { calls += 1; return route.fulfill({ json: { ...BASE, jenkins: { state: 'unavailable', detail: 'Jenkins results have not been published for this commit.' }, jenkinsReport: null, jenkinsLastSuccessful: null, report: REPORT, actions: ACTIONS } }); });
  await page.goto('/en-gb');
  const live = page.locator('#engineering .eng-live');
  await live.scrollIntoViewIfNeeded();
  await expect(page.locator('#engineering .eng-live__note')).toContainText('Last verified');
  const before = calls;
  await live.getByRole('button', { name: 'Refresh' }).click();
  await expect.poll(() => calls).toBe(before + 1);
  await expect(live.getByRole('button', { name: /Refresh/ })).toBeDisabled();
});
