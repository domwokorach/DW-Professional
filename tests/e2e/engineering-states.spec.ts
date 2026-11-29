import { expect, test, type Page } from '@playwright/test';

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
  coverage: { lines: 83.09, branches: 82.98, functions: 84.54 },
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
  return live;
}

const jenkinsCard = (page: Page) => page.locator('#engineering .eng-stat').filter({ hasText: 'Jenkins CI/CD' });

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
  await expect(live.getByText('Coverage was not published for this build.')).toBeVisible();
  await expect(live.locator('.eng-kpi')).toHaveCount(0);
  await live.getByRole('tab', { name: 'Pipeline stages' }).click();
  await expect(live.getByText('Stage results were not published for this build.')).toBeVisible();
});

test('an empty test suite does not show a 100% pass rate', async ({ page }) => {
  const live = await serve(page, { state: 'passed', detail: 'Build #24' }, build({ tests: { total: 0, passed: 0, failed: 0, skipped: 0 } }));
  await live.getByRole('tab', { name: 'Tests and coverage' }).click();
  await expect(live.locator('.eng-donut__value')).toHaveText('—');
  await expect(live.locator('.eng-kpi--rate')).toContainText('No tests ran');
  await expect(live.locator('.eng-donut__value')).not.toHaveText('100%');
});

test('a blocked GitHub Actions run keeps its verdict and its full diagnostic', async ({ page }) => {
  const live = await serve(page, { state: 'passed', detail: 'Build #24' }, build({}));
  const ci = live.locator('.eng-stat').filter({ hasText: 'GitHub Actions CI' });
  await expect(ci).toContainText('Blocked — GitHub Actions billing restriction. Tests did not run.');
  // A passing Jenkins build never relabels the blocked Actions run.
  await expect(ci).not.toContainText('Passed');
  await ci.getByText('Full diagnostic').click();
  await expect(ci).toContainText('your account is locked due to a billing issue');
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
