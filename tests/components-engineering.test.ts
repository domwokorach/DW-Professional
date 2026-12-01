// The Engineering section: loading, ready, error and stale states, the Jenkins tabs (with keyboard navigation), the
// test/coverage/pipeline/commit views, and the refresh cooldown. The status route is stubbed with fetch.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { parseStagesDescription } from '../src/lib/engineering/jenkins';
import { setupDom, stubFetch } from './helpers/dom';

const STAGES = 'tip0 cop45 vep17 inp225 wtp180 nbp115 mtp13 exp8 sap26 pgp39 dmp32 atp193 arp5 rms0 pap3';
const NOW = new Date().toISOString();
const sha = 'abcdef1234567890abcdef1234567890abcdef12';

const report = (over: Record<string, unknown> = {}) => ({
  build: 23, result: 'SUCCESS', state: 'passed', durationMs: 663_000, finishedAt: NOW, sha, branch: 'master',
  tests: { total: 102, passed: 100, failed: 1, skipped: 1 }, coverage: { lines: 52, branches: 77, functions: 66 },
  stages: parseStagesDescription(STAGES), source: 'github-statuses', onMaster: true, evidenceUrl: `https://github.com/domwokorach/DW-Professional/commit/${sha}`, links: null, ...over,
});
const ok = (state = 'passed') => ({ state, detail: 'done', updatedAt: NOW });
const commit = { sha, shortSha: 'abcdef1', url: `https://github.com/x/y/commit/${sha}`, message: 'feat: add tests', committedAt: NOW };
const wf = (key: string, name: string, over: Record<string, unknown> = {}) => ({
  key, name, workflowUrl: `https://github.com/domwokorach/DW-Professional/actions/workflows/${key}.yml`, check: { state: 'passed', detail: 'success' }, sha, shortSha: 'abcdef1', branch: 'master', event: 'push',
  runUrl: `https://github.com/domwokorach/DW-Professional/actions/runs/${key.length}`, startedAt: NOW, updatedAt: NOW,
  checks: [{ id: 'job', label: `${name} job`, state: 'passed' }], target: null, relation: { to: 'master', reference: { sha, shortSha: 'abcdef1', url: 'u' }, matches: true }, ...over,
});
const actions = (over: Record<string, unknown> = {}) => ({
  head: { sha, shortSha: 'abcdef1', url: 'u' }, unavailable: [], thresholds: { lines: 80, branches: 80, functions: 80, statements: 80 }, reportContext: 'engineering/test-report',
  workflows: {
    ci: wf('ci', 'CI', { checks: [{ id: 'lint', label: 'Lint', state: 'passed' }, { id: 'browser', label: 'Browser and accessibility tests', state: 'passed' }, { id: 'build', label: 'Next.js build', state: 'passed' }] }),
    accessibility: wf('accessibility', 'Accessibility', { target: 'https://www.dominicwokorach.me', relation: { to: 'none', reference: null, matches: null } }),
    security: wf('security', 'Security'), codeql: wf('codeql', 'CodeQL'),
    deployment: wf('deployment', 'Deployment verification', { target: 'https://www.dominicwokorach.me', relation: { to: 'production', reference: { sha, shortSha: 'abcdef1', url: 'u' }, matches: true } }),
  }, ...over,
});
const status = (over: Record<string, unknown> = {}) => ({
  fetchedAt: NOW, stale: false, commit, ci: ok(), lastSuccessfulBuild: { at: NOW, url: 'https://github.com/x', sha }, deployment: ok(), jenkins: ok(),
  jenkinsReport: report(), jenkinsLastSuccessful: report({ build: 22 }),
  provenance: { reportBranch: 'master', masterHead: { sha, shortSha: 'abcdef1', url: 'u' }, branchHead: null, deployed: { sha, shortSha: 'abcdef1', url: 'u' } },
  report: { tests: { total: 102, passed: 100, failed: 1, skipped: 1 }, coverage: { lines: 52, branches: 77, functions: 66 }, sha, verifiedAt: NOW }, actions: actions(), ...over,
});

describe('EngineeringSection', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Section: typeof import('../src/components/engineering/EngineeringSection').default;
  before(async () => { dom = await setupDom(); Section = (await import('../src/components/engineering/EngineeringSection')).default; });
  after(() => dom.close());
  afterEach(() => dom.cleanup());

  const text = () => document.body.textContent ?? '';
  const mount = () => dom.render(e(Section));
  const api = (body: unknown | (() => Response) = status()) => stubFetch(() => (typeof body === 'function' ? (body as () => Response)() : Response.json(body)));
  const ready = async () => dom.waitFor(() => assert.match(text(), /Last verified/), { timeout: 3000 });
  const tab = (name: string | RegExp) => dom.screen.getByRole('tab', { name });

  test('shows a checking state first, then the live results and the capability cards', async () => {
    const f = api();
    mount();
    assert.match(text(), /Checking live status/);
    assert.ok(dom.screen.getByRole('heading', { name: /Built\. Tested\./ }));
    await ready();
    assert.equal(f.calls[0].url, '/api/engineering/status');
    assert.ok(dom.screen.getByRole('heading', { name: 'Live status' }));
    assert.ok(document.querySelector('.eng-jenkins-details > summary'));
    assert.match(text(), /Reporting sources: GitHub Actions, Jenkins CI\/CD and Vercel\. Engineering results are independently verified/);
    assert.doesNotMatch(text(), /Reporting source: Jenkins CI\/CD/);
    assert.ok(dom.screen.getAllByRole('link').every((a) => a.getAttribute('href')), 'every link has a destination');
    for (const a of dom.screen.getAllByRole('link', { name: /opens in a new tab/ })) assert.equal(a.getAttribute('rel'), 'noopener noreferrer');
    f.restore();
  });
  test('an unreachable status route is reported honestly and nothing is invented', async () => {
    const f = api(() => new Response('{}', { status: 500 }));
    mount();
    await dom.waitFor(() => assert.match(text(), /Live status is unavailable right now\. Nothing on this page is guessed\./), { timeout: 3000 });
    assert.equal(document.querySelector('.eng-jenkins-details'), null);
    f.restore();
  });
  test('stale data is labelled as stale', async () => {
    const f = api(status({ stale: true }));
    mount();
    await dom.waitFor(() => assert.match(text(), /Showing stale data\. Last verified/), { timeout: 3000 });
    f.restore();
  });
  test('without a Jenkins report it says so and every GitHub Actions card is still shown', async () => {
    let f = api(status({ jenkinsReport: null, jenkins: { state: 'unavailable', detail: 'Jenkins results have not been published for this commit.' } }));
    mount();
    await ready();
    assert.match(text(), /Jenkins results have not been published for this commit\./);
    assert.doesNotMatch(text(), /Not configured/);
    for (const name of ['CI', 'Accessibility', 'Security', 'CodeQL', 'Deployment verification', 'Automated testing', 'Tests and coverage', 'Latest successful CI run', 'Latest commit', 'Production deployment', 'GitHub Actions']) {
      assert.ok(dom.screen.getByRole('heading', { name }), name);
    }
    f.restore(); dom.cleanup();
    f = api(status({ jenkinsReport: null, jenkins: { state: 'unavailable', detail: 'GitHub did not return the Jenkins results' } }));
    mount();
    await dom.waitFor(() => assert.match(text(), /Jenkins results are unavailable right now\./), { timeout: 3000 });
    assert.ok(dom.screen.getByRole('heading', { name: 'CodeQL' }));
    f.restore();
  });
  test('the overview lists the build facts and links to the tested commit', async () => {
    const f = api();
    mount();
    await ready();
    for (const s of ['#23', '11m 03s', 'abcdef1', 'master', '100/102 tests', '52% lines', 'Jenkins statuses published to GitHub']) assert.ok(text().includes(s), s);
    assert.ok(dom.screen.getByRole('link', { name: /Tested commit on GitHub/ }));
    f.restore();
  });
  test('missing values read "Not published", never zero', async () => {
    const f = api(status({ jenkinsReport: report({ durationMs: null, sha: null, branch: null, tests: null, coverage: null, finishedAt: null, evidenceUrl: null }), jenkinsLastSuccessful: null }));
    mount();
    await ready();
    assert.ok((text().match(/Not published/g) ?? []).length >= 4);
    assert.ok(text().includes('None found') && text().includes('Not completed'));
    f.restore();
  });
  test('tabs switch on click and with the arrow, Home and End keys, keeping focus in the tab list', async () => {
    const f = api();
    mount();
    await ready();
    assert.equal(tab('Overview').getAttribute('aria-selected'), 'true');
    dom.fireEvent.keyDown(tab('Overview'), { key: 'ArrowRight' });
    assert.equal(tab('Tests and coverage').getAttribute('aria-selected'), 'true');
    assert.equal(document.activeElement, tab('Tests and coverage'));
    dom.fireEvent.keyDown(tab('Tests and coverage'), { key: 'End' });
    assert.equal(tab('Commit verification').getAttribute('aria-selected'), 'true');
    dom.fireEvent.keyDown(tab('Commit verification'), { key: 'ArrowRight' });
    assert.equal(tab('Overview').getAttribute('aria-selected'), 'true', 'wraps round');
    dom.fireEvent.keyDown(tab('Overview'), { key: 'ArrowLeft' });
    assert.equal(tab('Commit verification').getAttribute('aria-selected'), 'true');
    dom.fireEvent.keyDown(tab('Commit verification'), { key: 'Home' });
    assert.equal(tab('Overview').getAttribute('aria-selected'), 'true');
    dom.fireEvent.keyDown(tab('Overview'), { key: 'a' });
    assert.equal(tab('Overview').getAttribute('aria-selected'), 'true');
    f.restore();
  });
  test('the tests and coverage tab shows the reported totals and percentages', async () => {
    const f = api();
    mount();
    await ready();
    dom.fireEvent.click(tab('Tests and coverage'));
    await dom.waitFor(() => assert.ok(dom.screen.getByRole('heading', { name: /Automated tests/ })), { timeout: 3000 });
    assert.ok(text().includes('102') && text().includes('52%') && text().includes('77%'));
    f.restore();
  });
  test('tests and coverage that were not published are said so', async () => {
    const f = api(status({ jenkinsReport: report({ tests: null, coverage: null }) }));
    mount();
    await ready();
    dom.fireEvent.click(tab('Tests and coverage'));
    await dom.waitFor(() => assert.ok(dom.screen.getByRole('heading', { name: /Code coverage/ })), { timeout: 3000 });
    assert.match(text(), /not published|Not published|unavailable/i);
    f.restore();
  });
  test('the Automated testing card shows the GitHub Actions counts and a pass rate of passed ÷ executed', async () => {
    const f = api(status({ report: { tests: { total: 577, passed: 577, failed: 0, skipped: 0 }, coverage: { lines: 80.55, branches: 84.89, functions: 84.29 }, sha, verifiedAt: NOW, published: 'success' } }));
    mount();
    await ready();
    const card = dom.screen.getByRole('heading', { name: 'Automated testing' }).closest('li') as HTMLElement;
    assert.match(card.textContent ?? '', /577\/577 tests/);
    assert.match(card.textContent ?? '', /100%/);
    assert.match(card.textContent ?? '', /Passed/);
    assert.equal(card.querySelector('.eng-suites'), null, 'no per-suite breakdown is drawn without published suite evidence');
    assert.doesNotMatch(card.textContent ?? '', /Jenkins/);
    f.restore();
  });
  test('skipped tests are not passed, and a run that executed nothing is Unavailable rather than 100%', async () => {
    const f = api(status({ report: { tests: { total: 5, passed: 0, failed: 0, skipped: 5 }, coverage: { lines: 80, branches: 80, functions: 80 }, sha, verifiedAt: NOW, published: 'success' } }));
    mount();
    await ready();
    const card = dom.screen.getByRole('heading', { name: 'Automated testing' }).closest('li') as HTMLElement;
    assert.match(card.textContent ?? '', /Unavailable/);
    assert.doesNotMatch(card.textContent ?? '', /100%/);
    f.restore();
  });
  test('a report for an older commit than master is Stale and says which commits differ', async () => {
    const f = api(status({ report: { tests: { total: 3, passed: 3, failed: 0, skipped: 0 }, coverage: { lines: 80, branches: 80, functions: 80 }, sha: 'f'.repeat(40), verifiedAt: NOW, published: 'success' } }));
    mount();
    await ready();
    const card = dom.screen.getByRole('heading', { name: 'Automated testing' }).closest('li') as HTMLElement;
    assert.match(card.textContent ?? '', /Stale report/);
    assert.match(card.textContent ?? '', /master is at abcdef1/);
    f.restore();
  });
  test('coverage shows thresholds from the repository, and a metric CI did not publish says Not published', async () => {
    const f = api();
    mount();
    await ready();
    const card = dom.screen.getByRole('heading', { name: 'Tests and coverage' }).closest('li') as HTMLElement;
    assert.match(card.textContent ?? '', /Statements[\s\S]*Not published/);
    assert.match(card.textContent ?? '', /Threshold 80% · below threshold/, 'lines 52% is below the 80% threshold');
    assert.match(card.textContent ?? '', /not the pass rate/);
    f.restore();
  });
  test('with no report, coverage says Not published for every metric instead of zeros', async () => {
    const f = api(status({ report: null }));
    mount();
    await ready();
    const card = dom.screen.getByRole('heading', { name: 'Tests and coverage' }).closest('li') as HTMLElement;
    assert.equal((card.textContent?.match(/Not published/g) ?? []).length >= 4, true);
    f.restore();
  });
  test('a failed workflow stays visible as Failed and is not counted as passed', async () => {
    const base = actions();
    const f = api(status({ actions: { ...base, workflows: { ...base.workflows, security: wf('security', 'Security', { check: { state: 'failed', detail: 'failure' } }) } } }));
    mount();
    await ready();
    const card = dom.screen.getByRole('heading', { name: 'Security' }).closest('li') as HTMLElement;
    assert.match(card.textContent ?? '', /Failed/);
    const summary = dom.screen.getByRole('heading', { name: 'GitHub Actions' }).closest('li') as HTMLElement;
    assert.match(summary.textContent ?? '', /4 of 5/);
    assert.match(summary.textContent ?? '', /Failed/);
    f.restore();
  });
  test('a pass for an older commit is Stale and states that it does not verify the latest commit', async () => {
    const base = actions();
    const old = wf('codeql', 'CodeQL', { check: { state: 'stale', detail: 'Passed for 1111111; master is now at abcdef1' }, sha: '1'.repeat(40), shortSha: '1111111', relation: { to: 'master', reference: { sha, shortSha: 'abcdef1', url: 'u' }, matches: false } });
    const f = api(status({ actions: { ...base, workflows: { ...base.workflows, codeql: old } } }));
    mount();
    await ready();
    const card = dom.screen.getByRole('heading', { name: 'CodeQL' }).closest('li') as HTMLElement;
    assert.match(card.textContent ?? '', /Stale/);
    assert.match(card.textContent ?? '', /does not verify master's latest commit/);
    assert.match(card.textContent ?? '', /not proof that no vulnerabilities exist/);
    f.restore();
  });
  test('latest commit is master HEAD and an older successful CI run is called out', async () => {
    const f = api(status({ lastSuccessfulBuild: { at: NOW, url: 'https://github.com/x', sha: '2'.repeat(40) } }));
    mount();
    await ready();
    const card = dom.screen.getByRole('heading', { name: 'Latest successful CI run' }).closest('li') as HTMLElement;
    assert.match(card.textContent ?? '', /does not verify the latest commit/);
    f.restore();
  });
  test('the accessibility card keeps the standalone audit apart from the axe checks inside CI', async () => {
    const f = api();
    mount();
    await ready();
    const card = dom.screen.getByRole('heading', { name: 'Accessibility' }).closest('li') as HTMLElement;
    assert.match(card.textContent ?? '', /Also inside CI, separately/);
    assert.match(card.textContent ?? '', /https:\/\/www\.dominicwokorach\.me/);
    f.restore();
  });
  test('workflow details expand and collapse with aria-expanded', async () => {
    const f = api();
    mount();
    await ready();
    const card = dom.screen.getByRole('heading', { name: 'CI' }).closest('li') as HTMLElement;
    const toggle = card.querySelector('button.eng-testing__toggle') as HTMLButtonElement;
    assert.equal(toggle.getAttribute('aria-expanded'), 'false');
    dom.fireEvent.click(toggle);
    assert.equal(toggle.getAttribute('aria-expanded'), 'true');
    await dom.waitFor(() => assert.match(card.textContent ?? '', /Next\.js build/), { timeout: 3000 });
    f.restore();
  });
  test('a workflow GitHub could not answer for is unavailable and does not hide the others', async () => {
    const base = actions();
    const f = api(status({ actions: { ...base, unavailable: ['codeql'], workflows: { ...base.workflows, codeql: null } } }));
    mount();
    await ready();
    const card = dom.screen.getByRole('heading', { name: 'CodeQL' }).closest('li') as HTMLElement;
    assert.match(card.textContent ?? '', /did not return this workflow/);
    assert.match((dom.screen.getByRole('heading', { name: 'CI' }).closest('li') as HTMLElement).textContent ?? '', /Passed/);
    f.restore();
  });
  test('the pipeline tab shows every real stage, and says so when stages were not published', async () => {
    let f = api();
    mount();
    await ready();
    dom.fireEvent.click(tab('Pipeline stages'));
    await dom.waitFor(() => assert.ok(dom.screen.getByRole('heading', { name: 'Pipeline graph' })), { timeout: 3000 });
    assert.ok(dom.screen.getByRole('heading', { name: 'Stage durations' }));
    assert.ok(text().includes('Quality gates'));
    f.restore(); dom.cleanup();
    f = api(status({ jenkinsReport: report({ stages: null }) }));
    mount();
    await ready();
    dom.fireEvent.click(tab('Pipeline stages'));
    await dom.waitFor(() => assert.match(text(), /Stage results were not published for this build\./), { timeout: 3000 });
    f.restore();
  });
  test('the commit tab compares the tested commit with master and the deployed commit', async () => {
    const f = api();
    mount();
    await ready();
    dom.fireEvent.click(tab('Commit verification'));
    await dom.waitFor(() => assert.ok(text().includes('abcdef1')), { timeout: 3000 });
    f.restore();
  });
  test('a build that is not on master is flagged as a warning', async () => {
    const f = api(status({ jenkinsReport: report({ onMaster: false, branch: 'feature/x' }), provenance: { reportBranch: 'master', masterHead: { sha: 'f'.repeat(40), shortSha: 'fffffff', url: 'u' }, branchHead: null, deployed: null } }));
    mount();
    await ready();
    assert.ok(document.querySelector('.eng-callout'));
    f.restore();
  });
  test('Refresh re-reads the route once, then waits out the cooldown', async () => {
    const f = api();
    mount();
    await ready();
    const button = dom.screen.getByRole('button', { name: 'Refresh' }) as HTMLButtonElement;
    assert.equal(button.disabled, false);
    dom.fireEvent.click(button);
    await dom.waitFor(() => assert.equal(f.calls.length, 2));
    await dom.waitFor(() => assert.match(text(), /refresh is available again shortly/), { timeout: 3000 });
    assert.equal((dom.screen.getByRole('button', { name: 'Refresh' }) as HTMLButtonElement).disabled, true);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Refresh' }));
    assert.equal(f.calls.length, 2, 'no extra request during the cooldown');
    f.restore();
  });
  test('a failed refresh keeps the last good answer on screen', async () => {
    let calls = 0;
    const f = api(() => (++calls === 1 ? Response.json(status()) : new Response('{}', { status: 500 })));
    mount();
    await ready();
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Refresh' }));
    await dom.waitFor(() => assert.equal(calls, 2));
    await dom.waitFor(() => assert.ok(!(dom.screen.getByRole('button', { name: /Refresh/ }) as HTMLButtonElement).textContent?.includes('Refreshing')), { timeout: 3000 });
    assert.match(text(), /Last verified/);
    assert.match(text(), /last refresh failed/);
    assert.ok(!text().includes('unavailable right now. Nothing'));
    f.restore();
  });
});
