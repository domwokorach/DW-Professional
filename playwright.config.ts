import { defineConfig, devices } from '@playwright/test';
import { bypassHeaders } from './scripts/ci/vercel-bypass.mjs';

// PLAYWRIGHT_BASE_URL set  -> test that deployed/running URL, start nothing (used for post-deploy smoke tests).
// otherwise                -> start the app: `next dev` locally, `next start` in CI (after `npm run build`).
const remote = process.env.PLAYWRIGHT_BASE_URL;
const port = Number(process.env.PORT ?? 3100);
// `localhost`, not 127.0.0.1: `next dev` blocks dev resources (HMR, hydration chunks) requested from other origins, so on
// 127.0.0.1 the page never hydrates and interactive tests fail. `next start` (CI) does not care.
const baseURL = remote ?? `http://localhost:${port}`;

// PW_GROUP gives each concurrent Playwright process (Jenkins runs several in parallel) its own report, JUnit file and
// artifact folder; Playwright clears outputDir at start, so sharing one would delete another process's traces.
const group = process.env.PW_GROUP;

// Deployment Protection bypass (trusted Vercel hosts only). Traces and video record request headers, so they are
// switched off for the smoke project whenever the header is in use, keeping the secret out of every report.
const bypass = bypassHeaders(remote, process.env.VERCEL_AUTOMATION_BYPASS_SECRET);

// Specs that belong to a dedicated project and must not run in every functional project.
const SPECIAL = /a11y|deployment|responsive|visual|api\.spec|auth\.spec/;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.PW_WORKERS ? Number(process.env.PW_WORKERS) : process.env.CI ? 2 : undefined,
  timeout: Number(process.env.PW_TIMEOUT ?? 45_000),
  expect: {
    timeout: 10_000,
    // Visual baselines: animations frozen, small anti-aliasing differences tolerated, anything larger fails.
    toHaveScreenshot: { animations: 'disabled', caret: 'hide', scale: 'css', maxDiffPixelRatio: 0.01 },
  },
  reporter: [
    ['list'],
    ['html', { outputFolder: group ? `playwright-report/${group}` : 'playwright-report', open: 'never' }],
    // includeProjectInTestName keeps the same spec in different browsers apart (unique class + name in Jenkins history).
    // Machine-readable results (durations, projects, retries, flaky/skipped status) for dashboards and the evidence publisher.
    ['json', { outputFile: group ? `reports/json/e2e-${group}.json` : 'reports/json/e2e.json' }],
    ['junit', { outputFile: group ? `reports/junit/e2e-${group}.xml` : 'reports/junit/e2e.xml', includeProjectInTestName: true, stripANSIControlSequences: true }],
  ],
  outputDir: group ? `test-results/${group}` : 'test-results',
  use: {
    baseURL,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'on-first-retry',
  },
  projects: [
    // Existing projects (names are referenced by the Jenkinsfile, package.json and GitHub Actions).
    { name: 'chromium', testIgnore: SPECIAL, use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', testIgnore: SPECIAL, use: { ...devices['Pixel 7'] } },
    { name: 'a11y', testDir: 'tests/accessibility', testMatch: /\.spec\.ts$/, use: { ...devices['Desktop Chrome'] } },
    { name: 'a11y-mobile', testDir: 'tests/accessibility', testMatch: /\.spec\.ts$/, use: { ...devices['Pixel 7'] } },
    {
      name: 'smoke',
      testMatch: /deployment\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], ...(bypass ? { extraHTTPHeaders: bypass, trace: 'off' as const, video: 'off' as const } : {}) },
    },

    // Cross-browser. `chrome` and `msedge` drive the installed branded browsers (channels), not Playwright's Chromium build;
    // they need Google Chrome / Microsoft Edge installed on the agent. `webkit` is the Safari-compatible engine, not Safari itself.
    { name: 'firefox', testIgnore: SPECIAL, use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', testIgnore: SPECIAL, use: { ...devices['Desktop Safari'] } },
    { name: 'chrome', testIgnore: SPECIAL, use: { ...devices['Desktop Chrome'], channel: 'chrome' } },
    { name: 'msedge', testIgnore: SPECIAL, use: { ...devices['Desktop Edge'], channel: 'msedge' } },
    // Device emulation only (viewport, user agent, touch). This is not native iOS or Android testing.
    { name: 'mobile-safari', testIgnore: SPECIAL, use: { ...devices['iPhone 14'] } },

    // API contract tests (APIRequestContext only, no page is opened) and authentication flows.
    { name: 'api', testMatch: /api\.spec\.ts/ },
    { name: 'auth', testMatch: /auth\.spec\.ts/, use: { ...devices['Desktop Chrome'] } },

    // More emulated devices. Emulation sets viewport, user agent, device scale factor and touch; it does not run on real
    // hardware or a real mobile engine, so it is not a substitute for device testing.
    { name: 'mobile-galaxy', testIgnore: SPECIAL, use: { ...devices['Galaxy S24'] } },
    { name: 'tablet-ipad', testIgnore: SPECIAL, use: { ...devices['iPad Pro 11'] } },
    { name: 'tablet-ipad-landscape', testIgnore: SPECIAL, use: { ...devices['iPad Pro 11 landscape'] } },
    { name: 'tablet-android', testIgnore: SPECIAL, use: { ...devices['Galaxy Tab S9'] } },

    // Viewport matrix (375px to 2560px); Chromium is enough because the checks are layout, not engine behaviour.
    { name: 'responsive', testMatch: /responsive\.spec\.ts/, use: { ...devices['Desktop Chrome'] } },
    { name: 'responsive-firefox', testMatch: /responsive\.spec\.ts/, use: { ...devices['Desktop Firefox'] } },
    { name: 'responsive-webkit', testMatch: /responsive\.spec\.ts/, use: { ...devices['Desktop Safari'] } },
    // Screenshot baselines, per engine so each browser compares with its own rendering.
    { name: 'visual-chromium', testMatch: /visual\.spec\.ts/, use: { ...devices['Desktop Chrome'] } },
    { name: 'visual-firefox', testMatch: /visual\.spec\.ts/, use: { ...devices['Desktop Firefox'] } },
    { name: 'visual-webkit', testMatch: /visual\.spec\.ts/, use: { ...devices['Desktop Safari'] } },
    { name: 'visual-mobile', testMatch: /visual\.spec\.ts/, use: { ...devices['iPhone 14'] } },
  ],
  webServer: remote
    ? undefined
    : {
        command: process.env.CI ? `npx next start -p ${port}` : `npx next dev -p ${port}`,
        url: `${baseURL}/en-gb`,
        reuseExistingServer: !process.env.CI,
        // The admin sign-in throttle and rate limits key on the client address; tests send their own x-forwarded-for.
        // RESUME_PUBLIC_URL and RESUME_DOWNLOAD_URL are safe placeholders: the redirect routes are checked without ever contacting a real document host.
        env: { TRUST_PROXY_HEADERS: 'true', RESUME_PUBLIC_URL: process.env.RESUME_PUBLIC_URL ?? 'https://example.com/resume.pdf', RESUME_DOWNLOAD_URL: process.env.RESUME_DOWNLOAD_URL ?? 'https://example.com/resume.pdf' },
        timeout: 180_000,
        stdout: 'ignore',
        stderr: 'pipe',
      },
});
