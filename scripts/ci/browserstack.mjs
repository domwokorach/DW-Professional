#!/usr/bin/env node
// Runs the read-only smoke checks on real devices through BrowserStack Automate.
//   BROWSERSTACK_USERNAME, BROWSERSTACK_ACCESS_KEY   account credentials (GitHub Actions secrets; never committed)
//   PLAYWRIGHT_BASE_URL                              a deployed URL BrowserStack can reach (never a destructive target)
// Without credentials this reports BLOCKED and exits 2: it never reports a pass it did not run.
import { spawnSync } from 'node:child_process';

const { BROWSERSTACK_USERNAME: user, BROWSERSTACK_ACCESS_KEY: key, PLAYWRIGHT_BASE_URL: url } = process.env;
if (!user || !key) {
  console.error('BLOCKED: BROWSERSTACK_USERNAME and BROWSERSTACK_ACCESS_KEY are not set, so no real-device test ran.');
  process.exit(2);
}
if (!url) {
  console.error('BLOCKED: set PLAYWRIGHT_BASE_URL to a deployed URL that BrowserStack can reach.');
  process.exit(2);
}
// The SDK is fetched on demand (pinned) instead of being added as a dependency of the site.
const r = spawnSync('npx', ['--yes', 'browserstack-node-sdk@1.81.1', 'playwright', 'test', '--project=smoke'], { stdio: 'inherit', env: process.env });
process.exit(r.status ?? 1);
