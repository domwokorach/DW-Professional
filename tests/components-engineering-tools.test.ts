// Live engineering status: the summary and the eight tool cards, rendered in jsdom with the status route stubbed.
// Covers loading, error, stale, missing-data, failed, running and unconfigured states, refresh, expandable evidence,
// keyboard operation and external links.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { WORKFLOWS, workflowEvidence, type JobLike, type RunLike } from '../src/lib/engineering/actions';
import { buildTools, CONTEXTS, type ToolInputs } from '../src/lib/engineering/tools';
import type { CommitRef, EngineeringStatus, ToolStatus, WorkflowEvidence, WorkflowKey } from '../src/lib/engineering/types';
import { setupDom, stubFetch } from './helpers/dom';

const REPO = 'https://github.com/domwokorach/DW-Professional';
const NOW = new Date().toISOString();
const sha = (c: string) => c.repeat(40);
const ref = (c: string): CommitRef => ({ sha: sha(c), shortSha: c.repeat(7), url: `${REPO}/commit/${sha(c)}` });
const def = (key: WorkflowKey) => WORKFLOWS.find((w) => w.key === key) as (typeof WORKFLOWS)[number];
const run = (id: number, c = 'a', over: Partial<RunLike> = {}): RunLike => ({ id, head_sha: sha(c), head_branch: 'master', event: 'push', status: 'completed', conclusion: 'success', html_url: `${REPO}/actions/runs/${id}`, run_started_at: NOW, updated_at: NOW, ...over });
const step = (name: string, conclusion: string | null = 'success', status = 'completed') => ({ name, status, conclusion, started_at: '2026-12-01T10:00:00Z', completed_at: '2026-12-01T10:01:05Z' });
const job = (id: number, name: string, steps: ReturnType<typeof step>[] = [], conclusion: string | null = 'success'): JobLike => ({ id, name, status: 'completed', conclusion, runner_name: 'GitHub Actions 1', html_url: `${REPO}/actions/runs/1/job/${id}`, started_at: '2026-12-01T10:00:00Z', completed_at: '2026-12-01T10:03:00Z', steps });
const ev = (key: WorkflowKey, r: RunLike | null, jobs: JobLike[] | null, reference: CommitRef | null = ref('a')): WorkflowEvidence => workflowEvidence(def(key), r, { jobs }, reference);
const st = (context: string, description: string) => ({ context, state: 'success', description, created_at: NOW });

const ciJobs = (over: Record<string, ReturnType<typeof step>[]> = {}): JobLike[] => [
  job(11, 'Lint and type-check', over.quality ?? [step('ESLint'), step('TypeScript (web)'), step('TypeScript (Expo)')]),
  job(12, 'Unit, integration and component tests', [step('Tests with coverage (enforces thresholds in .c8rc.json)')]),
  job(13, 'Build and browser tests (Playwright, axe)', over.e2e ?? [step('Production build'), step('E2E and accessibility tests')]),
];
const workflows = (over: Partial<Record<WorkflowKey, WorkflowEvidence | null>> = {}): Record<WorkflowKey, WorkflowEvidence | null> => ({
  ci: ev('ci', run(1), ciJobs()),
  accessibility: ev('accessibility', run(2, 'b', { event: 'schedule' }), [job(21, 'axe-core against https://www.dominicwokorach.me')], null),
  security: ev('security', run(3), []),
  codeql: ev('codeql', run(4), [job(41, 'Analyze (javascript-typescript)')]),
  deployment: ev('deployment', run(5), [job(51, 'Smoke test')]),
  lighthouse: ev('lighthouse', run(6), [job(61, 'Lighthouse audit')]),
  ...over,
});
const inputs = (over: Partial<ToolInputs> = {}): ToolInputs => ({
  head: ref('a'), workflows: workflows(),
  report: { tests: { total: 120, passed: 118, failed: 0, skipped: 2 }, coverage: { lines: 71.2, branches: 80.5, functions: 66.1, statements: 70.9 }, sha: sha('a'), verifiedAt: NOW, runUrl: `${REPO}/actions/runs/1`, published: 'success' },
  statuses: {
    [sha('a')]: [st(CONTEXTS.eslint, 'errors=0 warnings=14 files=310'), st(CONTEXTS.playwright, 'total=64 passed=62 failed=0 skipped=2 flaky=1 secs=180 projects=chromium,mobile'), st(CONTEXTS.axeCi, 'pages=20 violations=0 critical=0 serious=0 moderate=0 minor=0'), st(CONTEXTS.lighthouseMobile, 'perf=91 a11y=100 bp=96 seo=100 lcp=2100 tbt=120 fcp=1300 cls=0.012')],
    [sha('b')]: [st(CONTEXTS.axeProduction, 'pages=10 violations=0 critical=0 serious=0 moderate=0 minor=0 target=www.dominicwokorach.me')],
  },
  sonar: { outcome: 'ok', gate: 'OK', analysedAt: NOW, revision: sha('a'), url: 'https://sonarcloud.io/dashboard?id=x', measures: { reliability_rating: '1.0', security_rating: '1.0', sqale_rating: '1.0', coverage: '71.2', duplicated_lines_density: '1.4', code_smells: '33', security_hotspots: '0' } },
  codeScanning: { outcome: 'ok', open: 0, critical: 0, high: 0, url: `${REPO}/security/code-scanning` },
  ...over,
});
const status = (over: Partial<EngineeringStatus> = {}, tools: ToolStatus[] = buildTools(inputs())): EngineeringStatus => ({
  fetchedAt: NOW, stale: false, commit: { ...ref('a'), message: 'feat: dashboard', committedAt: NOW }, ci: { state: 'passed' },
  lastSuccessfulBuild: { at: NOW, url: `${REPO}/actions/runs/1`, sha: sha('a') }, deployment: { state: 'passed', detail: 'success', url: 'https://dw-professional.vercel.app/', updatedAt: NOW },
  jenkins: { state: 'unavailable', detail: 'Jenkins results have not been published for this commit.' }, jenkinsReport: null, jenkinsLastSuccessful: null,
  provenance: { reportBranch: 'master', masterHead: ref('a'), branchHead: null, deployed: ref('a') }, report: null,
  actions: { head: ref('a'), workflows: workflows(), unavailable: [], thresholds: { lines: 80, branches: 80, functions: 80, statements: 80 }, reportContext: 'engineering/test-report' },
  tools, ...over,
});

describe('Live engineering status', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Cards: typeof import('../src/components/engineering/EngineeringCards').default;
  before(async () => { dom = await setupDom(); Cards = (await import('../src/components/engineering/EngineeringCards')).default; });
  after(() => dom.close());
  afterEach(() => dom.cleanup());

  const text = () => document.body.textContent ?? '';
  const api = (body: unknown | (() => Response)) => stubFetch(() => (typeof body === 'function' ? (body as () => Response)() : Response.json(body)));
  const card = (id: string) => document.querySelector(`[data-tool="${id}"]`) as HTMLElement;
  const loaded = async (body: unknown | (() => Response) = status()) => { const f = api(body); dom.render(e(Cards)); await dom.waitFor(() => assert.match(text(), /Last verified|Showing stale data/), { timeout: 3000 }); return f; };

  test('shows the new heading and description, then eight cards in order', async () => {
    const f = await loaded();
    assert.ok(dom.screen.getByRole('heading', { name: 'Live engineering status' }));
    assert.match(text(), /Real-time engineering quality, automated testing, security and performance results, verified through GitHub Actions, Jenkins CI\/CD and Vercel\./);
    assert.match(text(), /Every result is associated with the commit, workflow, deployment or quality report that produced it\./);
    const names = [...document.querySelectorAll('.eng-tool .eng-stat__title')].map((h) => h.textContent);
    assert.deepEqual(names, ['ESLint', 'TypeScript', 'Node.js test runner', 'Playwright', 'axe-core', 'CodeQL', 'SonarQube', 'Lighthouse CI']);
    const categories = [...document.querySelectorAll('.eng-tool__category')].map((c) => c.textContent);
    assert.deepEqual(categories, ['Static analysis', 'Type checking', 'Unit & integration', 'E2E, browser & API', 'Accessibility', 'Security', 'Code quality', 'Performance']);
    f.restore();
  });
  test('the removed workflow-heavy sections are gone', async () => {
    const f = await loaded();
    for (const gone of ['Latest evidence', 'Latest successful CI run', 'GitHub Actions workflows', 'Deployment verification', 'Quality evidence', 'Automated testing']) {
      assert.equal(dom.screen.queryByRole('heading', { name: gone }), null, gone);
    }
    assert.ok(document.querySelector('.eng-jenkins-details'), 'Jenkins reporting is kept');
    f.restore();
  });
  test('the summary shows overall status, verified checks out of eight, commits, deployment and the UTC check time', async () => {
    const f = await loaded();
    const summary = document.querySelector('.eng-summary') as HTMLElement;
    assert.match(summary.textContent ?? '', /All checks verified/);
    assert.match(summary.textContent ?? '', /8\s*out of 8/);
    assert.match(summary.textContent ?? '', /Latest master commit\s*aaaaaaa/);
    assert.match(summary.textContent ?? '', /Latest successful CI run\s*aaaaaaa.*latest commit/);
    assert.match(summary.textContent ?? '', /Production deployment\s*Passed.*commit\s*aaaaaaa/);
    assert.match(summary.querySelector('time')?.textContent ?? '', /\d{4}.*UTC$/);
    const links = [...summary.querySelectorAll('a')].map((a) => a.getAttribute('href'));
    assert.ok(links.includes(`${REPO}/commit/${sha('a')}`) && links.includes(`${REPO}/actions/runs/1`) && links.includes('https://dw-professional.vercel.app/'));
    f.restore();
  });
  test('the latest master commit, latest successful run and deployed commit stay independent', async () => {
    const f = await loaded(status({ lastSuccessfulBuild: { at: NOW, url: `${REPO}/actions/runs/7`, sha: sha('c') }, provenance: { reportBranch: 'master', masterHead: ref('a'), branchHead: null, deployed: ref('d') } }));
    const t = document.querySelector('.eng-summary')?.textContent ?? '';
    assert.match(t, /Latest master commit\s*aaaaaaa/);
    assert.match(t, /Latest successful CI run\s*ccccccc.*older than master/);
    assert.match(t, /commit\s*ddddddd\s*· master at\s*aaaaaaa/);
    f.restore();
  });
  test('each card shows only its own tool numbers, with commit, UTC time, duration and a job link', async () => {
    const f = await loaded();
    const eslint = card('eslint');
    assert.match(eslint.textContent ?? '', /Passed/);
    assert.match(eslint.textContent ?? '', /Errors\s*0/);
    assert.match(eslint.textContent ?? '', /Warnings\s*14/);
    assert.match(eslint.textContent ?? '', /aaaaaaa/);
    assert.match(eslint.textContent ?? '', /UTC/);
    assert.match(eslint.textContent ?? '', /1 min 05 s/);
    assert.ok([...eslint.querySelectorAll('a')].some((a) => /\/job\/11$/.test(a.getAttribute('href') ?? '')));
    assert.match(card('unit').textContent ?? '', /Total tests\s*120/);
    assert.match(card('playwright').textContent ?? '', /Flaky\s*1/);
    assert.match(card('lighthouse').textContent ?? '', /Performance\s*91/);
    assert.match(card('sonarqube').textContent ?? '', /Quality gate\s*Passed/);
    f.restore();
  });
  test('a failed ESLint step is Failed and the other cards keep their own results', async () => {
    const ci = ev('ci', run(1, 'a', { conclusion: 'failure' }), ciJobs({ quality: [step('ESLint', 'failure'), step('TypeScript (web)'), step('TypeScript (Expo)')] }));
    const f = await loaded(status({}, buildTools(inputs({ workflows: workflows({ ci }) }))));
    assert.match(card('eslint').querySelector('.eng-pill')?.textContent ?? '', /Failed/);
    assert.match(card('typescript').querySelector('.eng-pill')?.textContent ?? '', /Passed/);
    assert.match(document.querySelector('.eng-summary')?.textContent ?? '', /Failing checks/);
    f.restore();
  });
  test('a running step shows Running', async () => {
    const ci = ev('ci', run(1, 'a', { status: 'in_progress', conclusion: null }), ciJobs({ e2e: [step('Production build'), step('E2E and accessibility tests', null, 'in_progress')] }));
    const f = await loaded(status({}, buildTools(inputs({ workflows: workflows({ ci }) }))));
    assert.match(card('playwright').querySelector('.eng-pill')?.textContent ?? '', /Running/);
    f.restore();
  });
  test('a result for an older commit is Stale and is not counted as verified', async () => {
    const codeql = ev('codeql', run(4), [job(41, 'Analyze (javascript-typescript)')], ref('c'));
    const tools = buildTools(inputs({ head: ref('c'), workflows: workflows({ codeql }) }));
    const f = await loaded(status({}, tools));
    assert.match(card('eslint').querySelector('.eng-pill')?.textContent ?? '', /Stale/);
    assert.match(card('eslint').textContent ?? '', /master is now at ccccccc/);
    assert.match(document.querySelector('.eng-summary')?.textContent ?? '', /0\s*out of 8/);
    f.restore();
  });
  test('unconfigured and not-run services say so and show no scores', async () => {
    const tools = buildTools(inputs({ sonar: { outcome: 'not_configured', url: 'https://sonarcloud.io/x', reason: 'No SonarQube Cloud project exists for this repository yet.' }, workflows: workflows({ lighthouse: ev('lighthouse', null, null) }) }));
    const f = await loaded(status({}, tools));
    assert.match(card('sonarqube').querySelector('.eng-pill')?.textContent ?? '', /Not configured/);
    assert.match(card('sonarqube').textContent ?? '', /No SonarQube Cloud project exists/);
    assert.doesNotMatch(card('sonarqube').textContent ?? '', /Reliability|Coverage/);
    assert.match(card('lighthouse').querySelector('.eng-pill')?.textContent ?? '', /Not run/);
    assert.match(document.querySelector('.eng-summary')?.textContent ?? '', /Partially verified/);
    f.restore();
  });
  test('missing report data reads Not published, never zero', async () => {
    const f = await loaded(status({}, buildTools(inputs({ statuses: {}, report: null }))));
    assert.match(card('eslint').textContent ?? '', /Errors\s*Not published/);
    assert.match(card('unit').textContent ?? '', /Total tests\s*Not published/);
    f.restore();
  });
  test('CodeQL does not imply zero findings when the count is unavailable', async () => {
    const f = await loaded(status({}, buildTools(inputs({ codeScanning: { outcome: 'unavailable', reason: 'no token', url: `${REPO}/security/code-scanning` } }))));
    assert.match(card('codeql').textContent ?? '', /Open findings\s*Not published/);
    dom.fireEvent.click(card('codeql').querySelector('.eng-tool__toggle') as HTMLElement);
    await dom.waitFor(() => assert.match(card('codeql').textContent ?? '', /does not imply zero vulnerabilities/));
    f.restore();
  });
  test('evidence details expand and collapse with aria-expanded, by click and by keyboard activation', async () => {
    const f = await loaded();
    const toggle = card('playwright').querySelector('.eng-tool__toggle') as HTMLButtonElement;
    assert.equal(toggle.tagName, 'BUTTON', 'a native button is focusable and operable with Enter and Space');
    assert.equal(toggle.getAttribute('aria-expanded'), 'false');
    assert.equal(document.getElementById(toggle.getAttribute('aria-controls') ?? ''), null);
    toggle.focus();
    assert.equal(document.activeElement, toggle);
    dom.fireEvent.click(toggle);
    await dom.waitFor(() => assert.equal(toggle.getAttribute('aria-expanded'), 'true'));
    const panel = document.getElementById(toggle.getAttribute('aria-controls') ?? '') as HTMLElement;
    assert.ok(panel);
    assert.match(panel.textContent ?? '', /Only Chromium was executed/, 'cross-browser testing is not claimed for Chromium alone');
    assert.match(panel.textContent ?? '', /Mobile browser emulation/);
    dom.fireEvent.click(toggle);
    await dom.waitFor(() => assert.equal(toggle.getAttribute('aria-expanded'), 'false'));
    f.restore();
  });
  test('the axe card keeps the standalone production audit apart from the CI check', async () => {
    const f = await loaded();
    dom.fireEvent.click(card('axe').querySelector('.eng-tool__toggle') as HTMLElement);
    await dom.waitFor(() => assert.match(card('axe').textContent ?? '', /Standalone audit of https:\/\/www\.dominicwokorach\.me/));
    assert.match(card('axe').textContent ?? '', /Commit check in CI/);
    f.restore();
  });
  test('every external evidence link opens in a new tab safely and points at GitHub, Vercel or SonarQube', async () => {
    const f = await loaded();
    dom.fireEvent.click(card('unit').querySelector('.eng-tool__toggle') as HTMLElement);
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.eng-live a')];
    assert.ok(links.length >= 20);
    for (const a of links) {
      assert.match(a.getAttribute('href') ?? '', /^https:\/\/(github\.com\/domwokorach\/DW-Professional|sonarcloud\.io|[a-z0-9-]+\.vercel\.app)\b/);
      assert.equal(a.getAttribute('target'), '_blank');
      assert.match(a.getAttribute('rel') ?? '', /noopener/);
      assert.match(a.textContent ?? '', /opens in a new tab/);
    }
    f.restore();
  });
  test('loading shows skeletons for all eight cards with no results', async () => {
    const f = api(() => new Response('{}', { status: 500 }));
    f.restore();
    const pending = stubFetch(() => new Promise<Response>(() => undefined));
    dom.render(e(Cards));
    assert.equal(document.querySelectorAll('.eng-tool').length, 8);
    assert.equal(document.querySelectorAll('.eng-tool .eng-skeleton').length, 16);
    assert.match(text(), /Checking live status/);
    assert.equal(document.querySelector('.eng-live')?.getAttribute('aria-busy'), 'true');
    pending.restore();
  });
  test('an unreachable route leaves every card Unavailable and invents nothing', async () => {
    const f = api(() => new Response('{}', { status: 500 }));
    dom.render(e(Cards));
    await dom.waitFor(() => assert.match(text(), /Live status is unavailable right now\. Nothing on this page is guessed\./), { timeout: 3000 });
    assert.equal(document.querySelectorAll('.eng-tool').length, 8);
    for (const c of document.querySelectorAll('.eng-tool .eng-pill')) assert.match(c.textContent ?? '', /Unavailable/);
    assert.doesNotMatch(text(), /Passed/);
    f.restore();
  });
  test('an older answer without tool results shows Unavailable cards, not results inferred from workflows', async () => {
    const f = await loaded(status({ tools: undefined }));
    for (const c of document.querySelectorAll('.eng-tool .eng-pill')) assert.match(c.textContent ?? '', /Unavailable/);
    f.restore();
  });
  test('stale server data is labelled and the cards say it is the last-known result', async () => {
    const f = await loaded(status({ stale: true }));
    assert.match(text(), /Showing stale data\. Last verified/);
    assert.match(document.querySelector('.eng-summary')?.textContent ?? '', /last-known result/);
    assert.match(card('eslint').textContent ?? '', /Stale data/);
    f.restore();
  });
  test('Refresh re-reads the route once, then waits out the cooldown', async () => {
    const f = await loaded();
    const button = dom.screen.getByRole('button', { name: 'Refresh' }) as HTMLButtonElement;
    dom.fireEvent.click(button);
    await dom.waitFor(() => assert.equal(f.calls.length, 2));
    await dom.waitFor(() => assert.match(text(), /refresh is available again shortly/), { timeout: 3000 });
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Refresh' }));
    assert.equal(f.calls.length, 2);
    f.restore();
  });
  test('a failed refresh keeps the last good cards on screen', async () => {
    let calls = 0;
    const f = await loaded(() => (++calls === 1 ? Response.json(status()) : new Response('{}', { status: 500 })));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Refresh' }));
    await dom.waitFor(() => assert.equal(calls, 2));
    await dom.waitFor(() => assert.match(text(), /last refresh failed/), { timeout: 3000 });
    assert.match(card('eslint').textContent ?? '', /Errors\s*0/);
    f.restore();
  });
});
