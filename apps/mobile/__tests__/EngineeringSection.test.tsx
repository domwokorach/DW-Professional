import { fireEvent, screen } from '@testing-library/react-native';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { EngineeringSection } from '~/components/engineering/EngineeringSection';
import type { CoverageEvidence, CoverageMetrics, EngineeringStatus, ToolStatus, WorkflowEvidence } from '@/lib/engineering/types';
import { renderApp } from '../test-support/render';

const metric = (pct: number, covered: number, total: number) => ({ pct, covered, total, threshold: 80 });
const metrics: CoverageMetrics = {
  statements: metric(90, 90, 100),
  lines: metric(90, 90, 100),
  branches: metric(85, 17, 20),
  functions: metric(88, 44, 50),
};
const evidence = (source: CoverageEvidence['source'], sha: string, timestamp: string): CoverageEvidence => ({
  source,
  sha,
  branch: 'master',
  workflow: source === 'github-actions' ? 'CI (GitHub Actions)' : 'DW-Professional-CI (Jenkins)',
  suite: 'Unit, integration and component tests',
  timestamp,
  runUrl: source === 'github-actions' ? 'https://github.com/domwokorach/DW-Professional/actions/runs/1' : `https://github.com/domwokorach/DW-Professional/commit/${sha}`,
  reportUrl: source === 'github-actions' ? 'https://github.com/domwokorach/DW-Professional/actions/runs/1' : `https://github.com/domwokorach/DW-Professional/commit/${sha}`,
  metrics,
  coverageState: 'passed',
  testState: 'passed',
});

const current = evidence('github-actions', 'a'.repeat(40), '2026-12-01T10:00:00Z');
const previous = { ...evidence('github-actions', 'c'.repeat(40), '2026-11-30T10:00:00Z'), metrics: {
  statements: metric(88, 88, 100),
  lines: metric(88, 88, 100),
  branches: metric(80, 16, 20),
  functions: metric(86, 43, 50),
} };
const jenkins = evidence('jenkins', 'b'.repeat(40), '2026-12-01T09:00:00Z');
const ciWorkflow: WorkflowEvidence = {
  key: 'ci',
  name: 'CI',
  workflowUrl: 'https://github.com/domwokorach/DW-Professional/actions/workflows/ci.yml',
  check: { state: 'passed' },
  sha: current.sha,
  shortSha: current.sha.slice(0, 7),
  branch: 'master',
  event: 'push',
  runUrl: current.runUrl,
  startedAt: current.timestamp,
  updatedAt: current.timestamp!,
  durationMs: 65_000,
  checks: [],
  target: null,
  relation: { to: 'master', reference: null, matches: null },
};
const tool = (id: ToolStatus['id'], name: string, metrics: ToolStatus['metrics'] = []): ToolStatus => ({
  id,
  name,
  category: 'Testing',
  state: id === 'codeql' ? 'stale' : 'passed',
  source: 'github-actions',
  sha: current.sha,
  shortSha: current.sha.slice(0, 7),
  branch: 'master',
  runId: 1,
  jobId: 11,
  executedAt: current.timestamp,
  durationMs: 65_000,
  target: null,
  environment: 'ci',
  reportUrl: current.reportUrl,
  jobUrl: 'https://github.com/domwokorach/DW-Professional/actions/runs/1/job/11',
  runUrl: current.runUrl,
  metrics,
  items: [],
  freshness: id === 'codeql' ? 'stale' : 'current',
  reason: null,
  notes: [],
});
const status: EngineeringStatus = {
  fetchedAt: '2026-12-01T10:01:00Z',
  stale: false,
  commit: { sha: current.sha, shortSha: current.sha.slice(0, 7), url: current.reportUrl!, message: 'test', committedAt: current.timestamp! },
  ci: { state: 'passed' },
  lastSuccessfulBuild: null,
  deployment: { state: 'passed' },
  jenkins: { state: 'passed' },
  provenance: { reportBranch: 'master', masterHead: null, branchHead: { sha: jenkins.sha, shortSha: jenkins.sha.slice(0, 7), url: jenkins.reportUrl! }, deployed: null },
  coverage: {
    githubActions: current,
    jenkins,
    history: { githubActions: [previous], jenkins: [] },
  },
  sources: { githubActions: true, jenkins: true, vercel: false },
  report: null,
  actions: {
    head: { sha: current.sha, shortSha: current.sha.slice(0, 7), url: current.reportUrl! },
    workflows: { ci: ciWorkflow },
    history: [{
      key: 'ci',
      name: 'CI',
      state: 'failed',
      sha: 'b'.repeat(40),
      branch: 'master',
      runUrl: 'https://github.com/domwokorach/DW-Professional/actions/runs/2',
      startedAt: '2026-11-30T09:00:00Z',
      updatedAt: '2026-11-30T09:01:05Z',
      durationMs: 65_000,
    }],
    unavailable: [],
    thresholds: { lines: 80, branches: 80, functions: 80, statements: 80 },
    reportContext: 'engineering/test-report',
  },
  tools: [
    tool('eslint', 'ESLint', [{ key: 'errors', label: 'Errors', value: '0' }]),
    tool('typescript', 'TypeScript'),
    tool('unit', 'Node.js test runner', [
      { key: 'total', label: 'Total tests', value: '120' },
      { key: 'passed', label: 'Passed', value: '118' },
      { key: 'failed', label: 'Failed', value: '0' },
      { key: 'skipped', label: 'Skipped', value: '2' },
      { key: 'lines', label: 'Lines', value: '71.2%' },
    ]),
    tool('playwright', 'Playwright'),
    tool('axe', 'axe-core'),
    tool('codeql', 'CodeQL'),
    tool('sonar', 'SonarQube'),
    tool('lighthouse', 'Lighthouse CI'),
  ],
};

describe('EngineeringSection coverage summary (Expo)', () => {
  beforeEach(() => {
    jest.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => status } as Response);
  });
  afterEach(() => { jest.restoreAllMocks(); });

  it('shows live tool status, metrics and evidence alongside comparable coverage history', async () => {
    await renderApp(<EngineeringSection />);
    expect(await screen.findByLabelText('ESLint status: Passed')).toBeTruthy();
    expect(screen.getByLabelText('CodeQL status: Stale')).toBeTruthy();
    expect(screen.getByText(/Results: Total tests 120 · Passed 118 · Failed 0 · Skipped 2/)).toBeTruthy();
    expect(screen.getByText(/Coverage: Lines 71\.2%/)).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Refresh GitHub Actions evidence' })).toBeTruthy();
    expect(await screen.findByText('Recent workflow history (1)')).toBeTruthy();
    expect(screen.getByText(/CI · Failed/)).toBeTruthy();
    expect(await screen.findByText('Coverage Summary')).toBeTruthy();
    expect(screen.getAllByText('90.00%')).toHaveLength(2);
    expect(screen.getAllByText(/Change: \+2\.00 percentage points/)).toHaveLength(3);
    expect(screen.getByText('Historical coverage trend')).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'Show detailed coverage evidence' }));
    expect(screen.getByText(/Workflow: CI \(GitHub Actions\)/)).toBeTruthy();
    expect(screen.getByText(/Test suite: Unit, integration and component tests/)).toBeTruthy();
  });

  it('keeps the displayed coverage source Actions-only even when legacy Jenkins data exists', async () => {
    await renderApp(<EngineeringSection />);
    await screen.findByText('Coverage Summary');
    expect(screen.getByText(/GitHub Actions · master · aaaaaaa/)).toBeTruthy();
    expect(screen.queryByText(/Jenkins/)).toBeNull();
    expect(screen.queryByRole('radio')).toBeNull();
  });
});
