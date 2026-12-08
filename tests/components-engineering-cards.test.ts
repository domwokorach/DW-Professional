// ToolCard and CoverageChart in jsdom: every state the cards can be in (loading, no evidence, failed, stale, with
// details) and the coverage chart's published / not published / threshold wording.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { Workflow } from 'lucide-react';
import type { ToolMeta } from '../src/components/engineering/tool-meta';
import type { ToolStatus } from '../src/lib/engineering/types';
import { setupDom } from './helpers/dom';
import { isHttpsUrlOn } from './helpers/url';

const REPO = 'https://github.com/domwokorach/DW-Professional';
const SHA = 'a'.repeat(40);
const meta: ToolMeta = { id: 'eslint', name: 'ESLint', category: 'Static analysis', icon: Workflow, headline: ['errors', 'warnings'] };
const tool = (over: Partial<ToolStatus> = {}): ToolStatus => ({
  id: 'eslint', name: 'ESLint (live)', category: 'Linting', state: 'passed', source: 'github-actions', sha: SHA, shortSha: 'aaaaaaa', runId: 77, jobId: 88,
  executedAt: new Date(Date.now() - 5 * 60_000).toISOString(), durationMs: 125_000, target: null, environment: 'ci', reportUrl: `${REPO}/actions/runs/77`,
  jobUrl: `${REPO}/actions/runs/77/job/88`, runUrl: `${REPO}/actions/runs/77`,
  metrics: [{ key: 'errors', label: 'Errors', value: '0' }, { key: 'warnings', label: 'Warnings', value: 'Not published' }, { key: 'files', label: 'Files linted', value: '310' }],
  items: [], freshness: 'current', reason: null, notes: [], ...over,
});

describe('engineering cards', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let ToolCard: typeof import('../src/components/engineering/ToolCard').default;
  let formatDuration: typeof import('../src/components/engineering/ToolCard').formatDuration;
  let CoverageChart: typeof import('../src/components/engineering/CoverageChart').default;
  before(async () => {
    dom = await setupDom();
    ({ default: ToolCard, formatDuration } = await import('../src/components/engineering/ToolCard'));
    CoverageChart = (await import('../src/components/engineering/CoverageChart')).default;
  });
  after(() => dom.close());
  afterEach(() => dom.cleanup());

  const text = () => document.body.textContent ?? '';
  const card = (t: ToolStatus | null, props: { loading?: boolean; stale?: boolean } = {}) =>
    dom.render(e('ul', null, e(ToolCard, { meta, tool: t, loading: props.loading ?? false, stale: props.stale ?? false, index: 0 })));

  test('durations are exact, and never negative or non-finite', () => {
    assert.equal(formatDuration(null), null);
    assert.equal(formatDuration(-1), null);
    assert.equal(formatDuration(Number.NaN), null);
    assert.equal(formatDuration(38_000), '38 s');
    assert.equal(formatDuration(252_000), '4 min 12 s');
    assert.equal(formatDuration(65_000), '1 min 05 s');
  });

  test('a card still loading shows a status skeleton and no verdict', () => {
    card(null, { loading: true });
    assert.ok(dom.screen.getByRole('status', { name: 'Checking ESLint' }));
    assert.ok(text().includes('ESLint'));
  });

  test('without a tool the card uses its own name and says no result was published', () => {
    card(null);
    assert.ok(text().includes('Static analysis'));
    assert.ok(text().includes('No result has been published for this tool.'));
    assert.ok(document.querySelector('.eng-tool__facts') === null);
    assert.ok(document.querySelector('.eng-tool__toggle') === null);
  });

  test('a tool with no metrics explains why, using its own reason', () => {
    card(tool({ metrics: [], reason: 'GitHub Actions did not return this workflow.', shortSha: null, executedAt: null, durationMs: null, jobUrl: null, reportUrl: null }));
    assert.ok(text().includes('GitHub Actions did not return this workflow.'));
    assert.ok(dom.screen.getByRole('button', { name: /Show details/ }), 'a reason alone is still something to expand');
    dom.cleanup();
    card(tool({ metrics: [], reason: null }));
    assert.ok(text().includes('No result has been published for this tool.'));
  });

  test('headline numbers, commit, time and duration come from the tool, and Not published is muted', () => {
    card(tool({ reason: 'Counts are partial.', freshness: 'stale', state: 'failed', label: 'Errors found' }), { stale: true });
    assert.ok(text().includes('ESLint (live)'));
    assert.ok(text().includes('Counts are partial.'));
    assert.ok(text().includes('Older commit'));
    assert.ok(text().includes('Errors found'));
    assert.ok(text().includes('2 min 05 s'));
    assert.ok(text().includes('5 min old'));
    assert.equal(document.querySelector('.eng-tool__facts a')?.getAttribute('href'), `${REPO}/commit/${SHA}`);
    assert.ok(document.querySelector('dd.is-muted'), 'the unpublished value is marked');
    assert.equal(document.querySelector('.eng-tool__links')?.textContent?.includes('Job'), true);
  });

  test('a stale tool is not also flagged as an older commit, and other sources say Source', () => {
    card(tool({ state: 'stale', freshness: 'stale', source: 'github-status', reportUrl: `${REPO}/x`, executedAt: null, durationMs: null }));
    assert.equal(text().includes('Older commit'), false);
    assert.ok(text().includes('Source'));
    assert.ok(text().includes('Report'));
  });

  test('a report that is the same page as the job is linked once', () => {
    card(tool({ reportUrl: `${REPO}/actions/runs/77/job/88` }));
    assert.equal(document.querySelector('.eng-tool__links')?.textContent?.includes('Report'), false);
  });

  test('the evidence panel opens with every row, and closes again', async () => {
    card(tool({
      target: 'https://www.dominicwokorach.me', source: 'none', runId: null, jobId: null,
      notes: ['Only a subset of issues is found.'],
      items: [
        { id: 'a', label: 'Linked check', state: 'passed', url: `${REPO}/x`, note: 'A note.', metrics: [{ key: 'k', label: 'Pages', value: '20' }] },
        { id: 'b', label: 'Plain check', state: 'not_run' },
      ],
    }));
    const toggle = dom.screen.getByRole('button', { name: /Show details/ });
    assert.equal(toggle.getAttribute('aria-expanded'), 'false');
    dom.fireEvent.click(toggle);
    await dom.waitFor(() => assert.ok(text().includes('Only a subset of issues is found.')));
    assert.ok(text().includes('Files linted'), 'metrics beyond the headline sit in the panel');
    const targetTerm = [...document.querySelectorAll('dt')].find((dt) => dt.textContent === 'Target');
    assert.ok(isHttpsUrlOn(targetTerm?.nextElementSibling?.textContent ?? '', 'www.dominicwokorach.me'), 'the audited target is shown as the exact production origin');
    assert.ok(text().includes('No evidence found'));
    assert.ok(text().includes('A note.'));
    assert.equal(text().includes('Workflow run'), false);
    assert.ok(dom.screen.getByRole('link', { name: /Linked check/ }));
    assert.ok(dom.screen.getByRole('button', { name: /Hide details/ }));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /Hide details/ }));
    await dom.waitFor(() => assert.equal(text().includes('Only a subset of issues is found.'), false));
  });

  test('run and job ids are listed when the tool has them', async () => {
    card(tool({ notes: ['x'] }));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /Show details/ }));
    await dom.waitFor(() => assert.ok(text().includes('Workflow run')));
    assert.ok(text().includes('GitHub Actions job and published report'));
    assert.ok(text().includes('88'));
  });

  test('a tool with only headline metrics has nothing to expand', () => {
    card(tool({ metrics: [{ key: 'errors', label: 'Errors', value: '0' }], jobUrl: null, reportUrl: null }));
    assert.ok(document.querySelector('.eng-tool__toggle') === null);
  });

  const thresholds = { lines: 80, branches: 80, functions: 80, statements: 80 };

  test('published metrics show their value and whether the threshold is met', () => {
    dom.render(e(CoverageChart, { coverage: { lines: 90.5, branches: 70, functions: 80, statements: 85 }, source: 'GitHub Actions', thresholds }));
    assert.ok(dom.screen.getByRole('button', { name: 'Lines coverage 90.5%' }));
    assert.ok(text().includes('Threshold 80% · met'));
    assert.ok(text().includes('Threshold 80% · below threshold'));
    assert.ok(text().includes('Repository threshold 80%: met.'));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Branches coverage 70%' }));
    assert.ok(text().includes('Repository threshold 80%: not met.'));
  });

  test('a metric CI did not publish says so and never shows zero', () => {
    dom.render(e(CoverageChart, { coverage: { lines: 90, branches: 80, functions: 70 }, source: 'Jenkins', thresholds: null }));
    assert.ok(dom.screen.getByRole('button', { name: 'Statements coverage not published' }));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Statements coverage not published' }));
    assert.ok(text().includes('Statements coverage: Not published'));
    assert.ok(text().includes('Not published'));
    assert.equal(text().includes('Threshold'), false);
    assert.equal(text().includes('Repository threshold'), false);
  });

  test('no coverage at all lists all four metrics as not published', () => {
    dom.render(e(CoverageChart, { coverage: null, source: 'none' }));
    assert.equal(dom.screen.getAllByText('Not published').length, 4);
    assert.equal(document.querySelectorAll('.eng-ring__value').length, 0);
  });

  test('a metric without a threshold in an otherwise thresholded run has no verdict', () => {
    dom.render(e(CoverageChart, { coverage: { lines: 50, branches: 50, functions: 50 }, source: 'CI', thresholds: { lines: 80, branches: 80, functions: 80 } as never }));
    assert.ok(text().includes('Threshold 80% · below threshold'));
    assert.equal(document.querySelectorAll('.eng-bar__rule').length, 3);
  });
});
