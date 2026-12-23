import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

// Automated axe-core checks against WCAG 2.0/2.1/2.2 A and AA rules, in both themes.
// Automated checks find only a subset of issues; manual VoiceOver/TalkBack review is in ACCESSIBILITY.md.
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const PAGES = ['/en-gb', '/privacy', '/terms', '/cookies', '/accessibility'];
const THEMES = ['light', 'dark'] as const;

async function setTheme(page: Page, theme: (typeof THEMES)[number]) {
  await page.addInitScript((t) => window.localStorage.setItem('portfolio-theme', t), theme);
}

for (const theme of THEMES) {
  for (const path of PAGES) {
    test(`axe: ${path} (${theme})`, async ({ page }, testInfo) => {
      await setTheme(page, theme);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(path);
      await page.waitForLoadState('load');
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      // Let entrance transitions (e.g. the cookie banner fade) finish: axe blends colours mid-fade and reports a false contrast failure.
      await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined))));
      const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      // Violation counts by impact, attached to the JSON report so scripts/ci/tool-evidence.mjs can publish them.
      const count = (impact: string) => violations.filter((v) => v.impact === impact).length;
      await testInfo.attach('axe-summary', { body: JSON.stringify({ path, theme, critical: count('critical'), serious: count('serious'), moderate: count('moderate'), minor: count('minor') }), contentType: 'application/json' });
      const summary = violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.length} node(s) — ${v.nodes[0]?.target.join(' ')}`);
      expect(summary, `axe violations on ${path} in ${theme} theme`).toEqual([]);
    });
  }
}

// The expanded project dialog with the case study, technology icons and the Live Demo and Source Code links.
for (const theme of THEMES) {
  test(`axe: Media Streaming Data Platform project dialog (${theme})`, async ({ page }) => {
    await setTheme(page, theme);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/en-gb');
    await page.getByRole('region', { name: 'Projects', exact: true }).scrollIntoViewIfNeeded();
    await page.getByRole('button', { name: /^Show project \d+ of \d+: Media Streaming Data Platform/ }).click();
    // A press before hydration does nothing, so retry until the dialog opens.
    await expect(async () => {
      await page.locator('[data-pcr-open]').click();
      await expect(page.getByRole('dialog')).toBeVisible({ timeout: 1500 });
    }).toPass({ timeout: 15_000 });
    await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined))));
    const { violations } = await new AxeBuilder({ page }).include('[role="dialog"]').withTags(TAGS).analyze();
    expect(violations.map((v) => `${v.id} (${v.impact}): ${v.nodes[0]?.target.join(' ')}`), `axe violations in the project dialog (${theme})`).toEqual([]);
  });
}

test('keyboard: first Tab stop is visible and focus is indicated', async ({ page, isMobile }) => {
  test.skip(isMobile, 'keyboard focus order is covered on desktop');
  await page.goto('/en-gb');
  await page.keyboard.press('Tab');
  const focused = page.locator(':focus');
  await expect(focused).toBeVisible();
  const outline = await focused.evaluate((el) => {
    const s = getComputedStyle(el);
    return { style: s.outlineStyle, width: parseFloat(s.outlineWidth), shadow: s.boxShadow };
  });
  expect(outline.style !== 'none' && outline.width > 0 || outline.shadow !== 'none').toBe(true);
});

test('external links open safely in a new tab', async ({ page }) => {
  await page.goto('/en-gb');
  const links = await page.locator('a[target="_blank"]').evaluateAll((as) => as.map((a) => ({ href: (a as HTMLAnchorElement).href, rel: (a as HTMLAnchorElement).rel })));
  const unsafe = links.filter((l) => !/noopener/.test(l.rel));
  expect(unsafe).toEqual([]);
});

// Known gap, documented in ACCESSIBILITY.md: the GitHub contribution grid cells (.gh-cell) are 17px.
// Anything else under 24px fails this test, so new regressions are caught.
const KNOWN_SMALL_TARGETS = '.gh-cell';

test('mobile touch targets meet WCAG 2.2 SC 2.5.8 (24x24, or 24px spacing exception)', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await page.goto('/en-gb');
  await page.waitForTimeout(1000);
  const failing = await page.evaluate((known) => {
    const els = [...document.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, [role="button"]')]
      .filter((el) => !el.matches(known))
      .map((el) => ({ el, r: el.getBoundingClientRect() }))
      .filter(({ r }) => r.width > 0 && r.height > 0);
    const inline = (el: HTMLElement) => el.tagName === 'A' && !!el.closest('p, li, dd') && getComputedStyle(el).display === 'inline';
    const touches = (cx: number, cy: number, r: DOMRect) => {
      const dx = Math.max(r.left - cx, 0, cx - r.right), dy = Math.max(r.top - cy, 0, cy - r.bottom);
      return dx * dx + dy * dy < 144; // circle of radius 12px
    };
    return els
      .filter(({ r }) => r.width < 24 || r.height < 24)
      .filter(({ el }) => !inline(el))
      .filter(({ el, r }) => {
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        return els.some((o) => o.el !== el && !o.el.contains(el) && !el.contains(o.el) && touches(cx, cy, o.r));
      })
      .map(({ el, r }) => `${el.tagName.toLowerCase()} "${(el.textContent ?? '').trim().slice(0, 30)}" ${Math.round(r.width)}x${Math.round(r.height)}`);
  }, KNOWN_SMALL_TARGETS);
  expect(failing).toEqual([]);
});

// The COVID-19 UK dashboard in the experience timeline: every measure, the empty state and the open data table.
async function openCovid(page: Page, theme: (typeof THEMES)[number]) {
  await setTheme(page, theme);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en-gb');
  await page.locator('.cv-mount').scrollIntoViewIfNeeded();
  await expect(page.getByRole('tablist', { name: 'COVID-19 measure' })).toBeVisible({ timeout: 20_000 });
  await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined))));
}

for (const theme of THEMES) {
  test(`axe: COVID-19 UK dashboard, each measure, empty state and data table (${theme})`, async ({ page }) => {
    await openCovid(page, theme);
    const scan = async (label: string) => {
      const { violations } = await new AxeBuilder({ page }).include('.cv').withTags(TAGS).analyze();
      expect(violations.map((v) => `${v.id} (${v.impact}): ${v.nodes[0]?.target.join(' ')}`), `axe violations: ${label} (${theme})`).toEqual([]);
    };
    for (const measure of ['Cases', 'Deaths', 'Hospital admissions', 'Vaccinations', 'Testing']) {
      await page.getByRole('tab', { name: measure }).click();
      await page.getByRole('button', { name: '2021' }).click();
      await scan(measure);
    }
    await page.getByRole('button', { name: 'Yearly' }).click();
    await scan('yearly view');
    await page.getByRole('button', { name: 'Monthly' }).click();
    await page.getByRole('tab', { name: 'Cases' }).click();
    await page.getByRole('button', { name: '2023' }).click();
    await expect(page.getByText('No figures to chart for 2023')).toBeVisible();
    await scan('empty state');
    await page.getByRole('button', { name: '2021' }).click();
    await page.getByText('View the data as a table').click();
    await scan('data table');
  });
}

test('COVID-19 UK dashboard: keyboard operation and visible focus', async ({ page }) => {
  await openCovid(page, 'light');
  const cases = page.getByRole('tab', { name: 'Cases' });
  await cases.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Deaths' })).toBeFocused();
  await expect(page.getByRole('tab', { name: 'Deaths' })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('End');
  await expect(page.getByRole('tab', { name: 'Testing' })).toBeFocused();
  // Every control has a visible focus outline (SC 2.4.7).
  for (const name of ['2022', 'Yearly']) {
    const button = page.getByRole('button', { name, exact: true });
    await button.focus();
    expect(await button.evaluate((el) => getComputedStyle(el).outlineStyle), name).not.toBe('none');
    await page.keyboard.press('Enter');
    await expect(button).toHaveAttribute('aria-pressed', 'true');
  }
  // The chart is reachable by keyboard and moves through values with the arrow keys (the tooltip is a live region).
  const chart = page.locator('.cv-chart svg.recharts-surface');
  await chart.focus();
  await expect(chart).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('.cv-tip')).toBeVisible();
});
