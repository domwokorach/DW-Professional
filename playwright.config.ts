import { defineConfig, devices } from '@playwright/test';
import { bypassHeaders } from './scripts/ci/vercel-bypass.mjs';

// PLAYWRIGHT_BASE_URL set  -> test that deployed/running URL, start nothing (used for post-deploy smoke tests).
// otherwise                -> start the app: `next dev` locally, `next start` in CI (after `npm run build`).
const remote = process.env.PLAYWRIGHT_BASE_URL;
const port = Number(process.env.PORT ?? 3100);
const baseURL = remote ?? `http://127.0.0.1:${port}`;

// PW_GROUP gives each concurrent Playwright process (Jenkins runs several in parallel) its own report, JUnit file and
// artifact folder; Playwright clears outputDir at start, so sharing one would delete another process's traces.
const group = process.env.PW_GROUP;

// Deployment Protection bypass (trusted Vercel hosts only). Traces and video record request headers, so they are
// switched off for the smoke project whenever the header is in use, keeping the secret out of every report.
const bypass = bypassHeaders(remote, process.env.VERCEL_AUTOMATION_BYPASS_SECRET);

// Specs that belong to a dedicated project and must not run in every functional project.
const SPECIAL = /a11y|deployment|responsive|visual|expo-web/;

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
    { name: 'a11y', testMatch: /a11y\.spec\.ts/, use: { ...devices['Desktop Chrome'] } },
    { name: 'a11y-mobile', testMatch: /a11y\.spec\.ts/, use: { ...devices['Pixel 7'] } },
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

    // Viewport matrix (375px to 2560px); Chromium is enough because the checks are layout, not engine behaviour.
    { name: 'responsive', testMatch: /responsive\.spec\.ts/, use: { ...devices['Desktop Chrome'] } },
    // Screenshot baselines, per engine so each browser compares with its own rendering.
    { name: 'visual-chromium', testMatch: /visual\.spec\.ts/, use: { ...devices['Desktop Chrome'] } },
    { name: 'visual-firefox', testMatch: /visual\.spec\.ts/, use: { ...devices['Desktop Firefox'] } },
    { name: 'visual-webkit', testMatch: /visual\.spec\.ts/, use: { ...devices['Desktop Safari'] } },
    { name: 'visual-mobile', testMatch: /visual\.spec\.ts/, use: { ...devices['iPhone 14'] } },
    // Expo Web (EXPO_WEB_URL, normally http://localhost:8081). The spec skips itself when the variable is unset.
    { name: 'expo-web', testMatch: /expo-web\.spec\.ts/, use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: remote
    ? undefined
    : {
        command: process.env.CI ? `npx next start -p ${port}` : `npx next dev -p ${port}`,
        url: `${baseURL}/en-gb`,
        reuseExistingServer: !process.env.CI,
        timeout: 180_000,
        stdout: 'ignore',
        stderr: 'pipe',
      },
});
