#!/usr/bin/env node
// Runs k6/portfolio.js with the installed k6, or with the grafana/k6 Docker image when k6 is not installed.
//   PROFILE=smoke|load|stress|spike|soak   BASE_URL=http://localhost:3100   npm run test:load
// Load testing a public production site is refused: set K6_ALLOW_REMOTE=1 only for a staging host you are authorised to load.
import { spawnSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';

const baseUrl = process.env.BASE_URL ?? 'http://localhost:3100';
const host = new URL(baseUrl).hostname;
const local = ['localhost', '127.0.0.1', '::1', '[::1]'].includes(host);
if (/(^|\.)dominicwokorach\.me$/.test(host)) {
  console.error(`k6: refusing to load test production (${host}). Run it against a local or staging server.`);
  process.exit(2);
}
if (!local && process.env.K6_ALLOW_REMOTE !== '1') {
  console.error(`k6: ${host} is not a local address. Set K6_ALLOW_REMOTE=1 if you are authorised to load test it.`);
  process.exit(2);
}

mkdirSync('reports/k6', { recursive: true });
const profile = process.env.PROFILE ?? 'smoke';
const summary = `reports/k6/${profile}-summary.json`;

const hasK6 = spawnSync('k6', ['version'], { stdio: 'ignore' }).status === 0;
let cmd, args;
if (hasK6) {
  cmd = 'k6';
  args = ['run', '--summary-export', summary, '-e', `BASE_URL=${baseUrl}`, '-e', `PROFILE=${profile}`, 'k6/portfolio.js'];
} else {
  // Inside the container "localhost" is the container, so point it at the host.
  const dockerUrl = local ? baseUrl.replace(/\/\/(localhost|127\.0\.0\.1)/, '//host.docker.internal') : baseUrl;
  cmd = 'docker';
  args = ['run', '--rm', '-v', `${process.cwd()}:/work`, '-w', '/work', 'grafana/k6:1.4.0', 'run', '--summary-export', summary,
    '-e', `BASE_URL=${dockerUrl}`, '-e', `PROFILE=${profile}`, 'k6/portfolio.js'];
}
console.log(`k6: profile=${profile} target=${baseUrl} via ${hasK6 ? 'local k6' : 'Docker (grafana/k6)'}`);
process.exit(spawnSync(cmd, args, { stdio: 'inherit' }).status ?? 1);
