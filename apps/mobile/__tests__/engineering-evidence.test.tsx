import { screen } from '@testing-library/react-native';
import JenkinsEvidence from '~/components/engineering/JenkinsEvidence';
import type { EngineeringStatus, JenkinsReport } from '@/lib/engineering/types';
import { renderApp } from '../test-support/render';

const A = 'a'.repeat(40);
const B = 'b'.repeat(40);
const ref = (sha: string) => ({ sha, shortSha: sha.slice(0, 7), url: `https://example.test/${sha}` });
const check = { state: 'passed' as const };

const report: JenkinsReport = {
  build: 7, result: 'SUCCESS', state: 'passed', durationMs: 120_000, finishedAt: '2026-12-02T09:00:00Z', sha: A, branch: null, onMaster: true,
  tests: { total: 10, passed: 9, failed: 1, skipped: 0 }, coverage: null, suites: null, testsComplete: true, source: 'github-statuses',
  evidenceUrl: `https://example.test/${A}`, links: null,
  stages: [
    { id: 'in', label: 'Install', state: 'passed', durationMs: 5_000 },
    { id: 'un', label: 'Unit tests', state: 'passed', durationMs: 60_000 },
    { id: 'ch', label: 'Chromium E2E', state: 'passed', durationMs: 30_000 },
  ] as JenkinsReport['stages'],
};
const status = {
  fetchedAt: '2026-12-02T09:05:00Z', stale: false, commit: null, ci: check, lastSuccessfulBuild: null, deployment: check, jenkins: check,
  jenkinsReport: report, jenkinsLastSuccessful: report, report: null,
  provenance: { reportBranch: 'master', masterHead: ref(A), branchHead: null, deployed: ref(B) },
} as EngineeringStatus;

describe('JenkinsEvidence (Expo)', () => {
  it('shows commit provenance from the shared comparison, including what production runs', async () => {
    await renderApp(<JenkinsEvidence status={status} />);
    expect(screen.getByText('Commit provenance')).toBeTruthy();
    expect(screen.getByLabelText(/Latest master commit: aaaaaaa\. Same as tested/)).toBeTruthy();
    expect(screen.getByLabelText(/Jenkins-tested commit: aaaaaaa\. Reference/)).toBeTruthy();
    expect(screen.getByLabelText(/Deployed production commit: bbbbbbb\. Different commit/)).toBeTruthy();
    expect(screen.getByText(/Does not verify the deployed code; production runs bbbbbbb/)).toBeTruthy();
  });

  it('says commits cannot be compared when provenance is missing, instead of inventing a match', async () => {
    await renderApp(<JenkinsEvidence status={{ ...status, provenance: null }} />);
    expect(screen.getByLabelText(/Latest master commit: not confirmed\. Cannot compare/)).toBeTruthy();
    expect(screen.getByLabelText(/Deployed production commit: not confirmed\. Cannot compare/)).toBeTruthy();
  });

  it('lists the longest stages by measured duration, longest first', async () => {
    await renderApp(<JenkinsEvidence status={status} />);
    expect(screen.getByText('Longest stages')).toBeTruthy();
    const items = screen.getAllByLabelText(/^(Unit tests|Chromium E2E|Install): \d/);
    expect(items.map((i) => i.props.accessibilityLabel)).toEqual(['Unit tests: 1m 00s', 'Chromium E2E: 30s', 'Install: 5s']);
  });

  it('reports the pass rate as passed over executed from the published totals', async () => {
    await renderApp(<JenkinsEvidence status={status} />);
    expect(screen.getByLabelText('Overall pass rate: 90%')).toBeTruthy();
  });
});
