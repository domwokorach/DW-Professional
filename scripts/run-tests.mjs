// Runs a named suite with Node's built-in test runner (via tsx), always writing a real JUnit XML report
// to reports/junit/<suite>.xml. With --coverage it also collects V8 coverage through c8 (HTML, LCOV,
// JSON summary in reports/coverage) and enforces the thresholds in .c8rc.json.
// With --collect it only accumulates V8 coverage data (no threshold check) so suites can run in parallel;
// `npm run coverage:report` then merges everything and enforces the thresholds once.
// Reports are written by the runner itself; nothing here fabricates results.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { normaliseFile } from './ci/normalise-junit.mjs';

const SUITES = {
  // Pure logic and server helpers; no database, browser or network.
  unit: ['admin-auth', 'clock-angles', 'design-tokens-contrast', 'experience-data', 'profile-data', 'security-headers', 'experience-duration', 'engineering-data', 'engineering-status', 'jenkins-status', 'engineering-provenance', 'engineering-dashboard', 'github-contributions', 'linkedin-oidc', 'resume-unit', 'companies-live', 'animation-tokens', 'experience-previews', 'projects-marquee', 'linkedin-routes', 'contact-route', 'site-preview', 'weather-email-legal', 's3-uploads', 'api-github-engineering', 'avatar-logic', 'certifications-server', 'junit-reporting', 'engineering-evidence', 'engineering-actions', 'engineering-tools', 'tool-evidence', 'featured-projects', 'publish-status-startup', 'vercel-bypass', 'company-csv', 'data-extra', 'device', 'request-server', 'enquiry-email', 'comments-feed-cache', 'engineering-format', 'engineering-mapping', 'admin-proxy', 'stores-unavailable', 'validation-edges', 'github-contributions-server', 'admin-session-page', 'components-certifications-carousel', 'accessibility-preferences'],
  // Route handlers and stores; the database-backed cases need TEST_DATABASE_URL and report as skipped without it.
  integration: ['companies-db', 'resume-company', 'resume-flow', 'resume-regression', 'admin-comments', 'portfolio-access', 'avatar-and-resume-admin'],
  // React components rendered in jsdom with Testing Library.
  component: ['certifications-carousel', 'scroll-reveal', 'components-admin', 'components-moderation', 'components-access-table', 'components-resume-table', 'components-contact', 'components-company-field', 'components-comments', 'components-portfolio-access', 'components-engineering', 'components-engineering-tools', 'components-github', 'components-resume', 'components-layout', 'components-projects', 'components-experience', 'components-widgets', 'avatar-hooks', 'components-developer-id', 'components-hero', 'components-sections', 'components-learning-extended', 'components-animations-extended', 'pages-coverage', 'components-misc-coverage', 'performance-deferral', 'components-engineering-cards', 'components-attachment-field', 'components-accessibility'],
};

SUITES.unit.push('pagespeed', 'helpers-url');
SUITES.integration.push('pagespeed-route');
SUITES.unit.push('video-preview', 'covid-uk');
SUITES.component.push('components-covid', 'media-player');

const [suite = 'all', ...flags] = process.argv.slice(2);
const coverage = flags.includes('--coverage');
const collect = flags.includes('--collect');
const all = readdirSync('tests').filter((f) => f.endsWith('.test.ts')).map((f) => f.replace(/\.test\.ts$/, ''));
const names = suite === 'all' ? all : SUITES[suite];
if (!names) { console.error(`Unknown suite "${suite}". Use: all, ${Object.keys(SUITES).join(', ')}`); process.exit(2); }
const unassigned = all.filter((n) => !Object.values(SUITES).flat().includes(n));
if (suite === 'all' && unassigned.length) console.warn(`Note: not in a named suite (still run under "all"): ${unassigned.join(', ')}`);

// Database-backed tests: use the throwaway Postgres from `npm run test:db:up` when TEST_DATABASE_URL is unset,
// and say so loudly when it is down instead of letting those tests skip unnoticed.
const THROWAWAY_DB = 'postgres://postgres:postgres@127.0.0.1:5440/portfolio_test';
if (!process.env.TEST_DATABASE_URL && suite !== 'unit' && suite !== 'component') {
  const up = spawnSync('pg_isready', ['-q', '-h', '127.0.0.1', '-p', '5440']).status === 0;
  if (up) process.env.TEST_DATABASE_URL = THROWAWAY_DB;
  else console.warn('WARNING: no test database, so the database-backed tests will be SKIPPED. Run `npm run test:db:up` first.');
}

mkdirSync('reports/junit', { recursive: true });
const nodeArgs = [
  '--import', 'tsx', '--import', './tests/helpers/register-css.mjs', '--experimental-test-module-mocks', '--test', '--test-concurrency=1',
  '--test-reporter=spec', '--test-reporter-destination=stdout',
  '--test-reporter=junit', `--test-reporter-destination=reports/junit/${suite}.xml`,
  ...names.map((n) => `tests/${n}.test.ts`),
];
const c8 = collect ? ['c8', '--clean=false', '--check-coverage=false', '--reporter=json-summary'] : ['c8', '--check-coverage'];
const [cmd, args] = coverage || collect ? ['npx', [...c8, 'node', ...nodeArgs]] : ['node', nodeArgs];
const result = spawnSync(cmd, args, { stdio: 'inherit', env: { ...process.env, NODE_ENV: 'test' } });
// Group cases into one <testsuite> per file so Jenkins counts them all (see scripts/ci/normalise-junit.mjs).
const report = `reports/junit/${suite}.xml`;
if (existsSync(report)) normaliseFile(report, suite);
process.exit(result.status ?? 1);
