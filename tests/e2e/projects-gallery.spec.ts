import { expect, test, type Page } from '@playwright/test';

const TITLES = [
  'Telecom Customer Portal',
  'Detection Monitor Platform',
  'Human Resource Platform',
  'UI Digital Transformation',
  'Enterprise React Design System',
  'PayFlow Acceptance Solution',
  'Azure DevOps Dashboard',
  'British Streaming — Web App, iOS & Android',
  'Catalogue Services',
  'Media Streaming Data Platform',
];
/** Projects that have a screenshot: one image each in the reduced-motion gallery. */
const SCREENSHOTS = 7;
const carousel = (page: Page) => page.getByRole('region', { name: 'Projects', exact: true });
const dot = (page: Page, n: number) => carousel(page).getByRole('button', { name: new RegExp(`^Show project ${n} of ${TITLES.length}`) });
const status = (page: Page) => carousel(page).locator('[aria-live]');
const heading = (page: Page) => page.locator('.pcr__title');
/** Clicks the pagination dot until that project is selected: a click before hydration is lost, like the details button's. */
const select = (page: Page, n: number) => expect(async () => {
  await dot(page, n).click();
  await expect(dot(page, n)).toHaveAttribute('aria-current', 'true', { timeout: 1500 });
}).toPass({ timeout: 15_000 });
/** Clicks until the dialog appears: the server-rendered button can be clicked before React has hydrated its handler. */
const openDetails = (page: Page) => expect(async () => {
  await page.locator('[data-pcr-open]').click();
  await expect(page.getByRole('dialog')).toBeVisible({ timeout: 1500 });
}).toPass({ timeout: 15_000 });

test.describe('project carousel', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/en-gb');
    const reject = page.getByRole('button', { name: /reject all/i });
    if (await reject.isVisible().catch(() => false)) await reject.click();
    await carousel(page).scrollIntoViewIfNeeded();
  });

  test('opens on a project with a screenshot and exposes every project via pagination', async ({ page }) => {
    await expect(heading(page)).toHaveText(TITLES[3]);
    await expect(carousel(page).getByRole('button', { name: /^Show project/ })).toHaveCount(TITLES.length);
    for (let i = 0; i < TITLES.length; i++) {
      await dot(page, i + 1).click();
      await expect(heading(page)).toHaveText(TITLES[i]);
      await expect(status(page)).toHaveText(`Project ${i + 1} of ${TITLES.length}: ${TITLES[i]}`);
      await expect(dot(page, i + 1)).toHaveAttribute('aria-current', 'true');
    }
  });

  test('marquee is decorative for assistive tech and the selected project is highlighted', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.locator('.mq__anim')).toHaveAttribute('aria-hidden', 'true');
    await expect(page.locator('.mq__anim img[alt]:not([alt=""])')).toHaveCount(0);
    await expect(page.locator('.mq__tile[data-active="true"]').first()).toBeAttached();
    await dot(page, 1).click();
    await expect(page.locator('.mq')).not.toHaveAttribute('data-has-active', 'true');
  });

  test('arrows and keyboard wrap around circularly', async ({ page }) => {
    await select(page, TITLES.length);
    await carousel(page).getByRole('button', { name: 'Next project' }).click();
    await expect(heading(page)).toHaveText(TITLES[0]);
    await carousel(page).getByRole('button', { name: 'Previous project' }).click();
    await expect(heading(page)).toHaveText(TITLES[TITLES.length - 1]);
    await carousel(page).focus();
    await page.keyboard.press('ArrowRight');
    await expect(heading(page)).toHaveText(TITLES[0]);
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await expect(heading(page)).toHaveText(TITLES[TITLES.length - 2]);
  });

  test('pause and resume toggle the animation without changing the selection', async ({ page }) => {
    const pause = carousel(page).getByRole('button', { name: /screenshot animation/ });
    await expect(pause).toHaveAttribute('aria-pressed', 'false');
    await pause.click();
    await expect(page.locator('.mq')).toHaveAttribute('data-paused', 'true');
    await expect(pause).toHaveAccessibleName('Resume screenshot animation');
    await pause.click();
    // The marquee also pauses by design while it is off screen (useRunning), so bring it into view before asserting it runs.
    await page.locator('.mq').scrollIntoViewIfNeeded();
    await expect(page.locator('.mq')).toHaveAttribute('data-paused', 'false');
    await expect(heading(page)).toHaveText(TITLES[3]);
  });

  test('View details opens the dialog without moving the carousel; Escape restores focus', async ({ page }) => {
    await select(page, TITLES.length);
    await openDetails(page);
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('button', { name: /^Close/ })).toBeFocused();
    await expect(dialog.getByRole('heading', { name: TITLES[TITLES.length - 1] })).toBeVisible();
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).toBe('hidden');
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => !!document.activeElement?.closest('[role=dialog]'))).toBe(true);
    }
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(page.locator('[data-pcr-open]')).toBeFocused();
    await expect(heading(page)).toHaveText(TITLES[TITLES.length - 1]);
    expect(await page.evaluate(() => getComputedStyle(document.body).overflow)).not.toBe('hidden');
  });

  test('close button and click-outside both dismiss', async ({ page, isMobile }) => {
    await openDetails(page);
    await page.getByRole('dialog').getByRole('button', { name: /^Close/ }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    // On phones the dialog is a full-screen sheet, so there is no outside area to click; the close button is the way out.
    if (isMobile) return;
    await openDetails(page);
    await page.mouse.click(4, 4);
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('View Project is a real new-tab link and does not close the dialog', async ({ page }) => {
    await select(page, TITLES.indexOf('Azure DevOps Dashboard') + 1);
    await openDetails(page);
    const link = page.getByRole('dialog').getByRole('link');
    await expect(link).toHaveAttribute('href', 'https://azure-devops-dashboard-chi.vercel.app/');
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
    await link.evaluate((a) => a.addEventListener('click', (e) => e.preventDefault(), { once: true }));
    await link.click();
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('Media Streaming Data Platform: case study, technology icons, and Live demo and Source code links', async ({ page }) => {
    await select(page, TITLES.indexOf('Media Streaming Data Platform') + 1);
    await openDetails(page);
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('heading', { level: 4, name: 'Case study' })).toBeVisible();
    for (const name of ['Objectives', 'Architecture', 'Implementation', 'Technical challenges']) {
      await expect(dialog.getByRole('heading', { level: 5, name })).toBeAttached();
    }
    await expect(dialog.locator('.pc-tag__icon')).toHaveCount(9);
    const live = dialog.getByRole('link', { name: /^Live demo/ });
    await expect(live).toHaveAttribute('href', 'https://media-streaming-data-platform.vercel.app/');
    const source = dialog.getByRole('link', { name: /^Source code/ });
    await expect(source).toHaveAttribute('href', 'https://github.com/domwokorach/media-streaming-data-platform');
    for (const link of [live, source]) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', /noopener/);
      // The dialog opens with a scale animation, so wait for it to settle before measuring.
      await expect.poll(async () => (await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
    // No horizontal overflow inside the dialog at this viewport.
    expect(await dialog.locator('.xp-scroll').evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  });

  test('every screenshot loads (including British Streaming) in the reduced-motion gallery', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const imgs = page.locator('.mq__static img');
    await expect(imgs).toHaveCount(SCREENSHOTS);
    await imgs.evaluateAll((els) => els.forEach((e) => ((e as HTMLImageElement).loading = 'eager')));
    await expect.poll(() => imgs.evaluateAll((els) => els.map((i) => (i as HTMLImageElement).complete && (i as HTMLImageElement).naturalWidth > 0))).toEqual(Array(SCREENSHOTS).fill(true));
  });

  test('reduced motion still navigates and opens details', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await carousel(page).getByRole('button', { name: 'Next project' }).click();
    await expect(heading(page)).toHaveText(TITLES[4]);
    await openDetails(page);
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  for (const width of [1920, 1440, 1024, 834, 768, 390, 320]) {
    test(`carousel and dialog stay inside the viewport at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await expect(carousel(page)).toBeVisible();
      // Page-level overflow from other sections (hero, logo loop) is out of scope: measure this section's own content. The marquee's tilted grid is clipped by its frame by design.
      const overflowing = () => page.evaluate(() => [...document.querySelectorAll('.pcr *, .xp-layer *')].filter((e) => { const r = e.getBoundingClientRect(); return (r.right > innerWidth + 1 || r.left < -1) && !e.closest('.mq__anim') && getComputedStyle(e).position !== 'fixed'; }).length);
      expect(await overflowing()).toBe(0);
      await openDetails(page);
      expect(await overflowing()).toBe(0);
    });
  }
});
