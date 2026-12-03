import { fireEvent, screen } from '@testing-library/react-native';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import { EngineeringSection } from '~/components/engineering/EngineeringSection';
import type { CoverageEvidence, CoverageMetrics, EngineeringStatus } from '@/lib/engineering/types';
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
};

describe('EngineeringSection coverage summary (Expo)', () => {
  beforeEach(() => {
    jest.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => status } as Response);
  });
  afterEach(() => { jest.restoreAllMocks(); });

  it('shows live metrics, the comparable-run change and an expandable report', async () => {
    await renderApp(<EngineeringSection />);
    expect(await screen.findByText('Coverage Summary')).toBeTruthy();
    expect(screen.getAllByText('90.00%')).toHaveLength(2);
    expect(screen.getAllByText(/Change: \+2\.00 percentage points/)).toHaveLength(3);
    expect(screen.getByText('Historical coverage trend')).toBeTruthy();

    await fireEvent.press(screen.getByRole('button', { name: 'Show detailed coverage evidence' }));
    expect(screen.getByText(/Workflow: CI \(GitHub Actions\)/)).toBeTruthy();
    expect(screen.getByText(/Test suite: Unit, integration and component tests/)).toBeTruthy();
  });

  it('switches to Jenkins without combining its evidence with GitHub Actions', async () => {
    await renderApp(<EngineeringSection />);
    await screen.findByText('Coverage Summary');
    await fireEvent.press(screen.getByRole('radio', { name: 'Jenkins' }));
    expect(screen.getByText(/Jenkins · master · bbbbbbb/)).toBeTruthy();
    expect(screen.queryByText(/Change: \+2\.00 percentage points/)).toBeNull();
  });
});
