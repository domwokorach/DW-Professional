// Tool results for browser tests that stub /api/engineering/status. Fixtures only: nothing here is ever served to visitors.
import type { ToolStatus } from '../../src/lib/engineering/types';

const REPO = 'https://github.com/domwokorach/DW-Professional';
export const SHA = 'a'.repeat(40);
const m = (key: string, label: string, value: string) => ({ key, label, value });
const base = (over: Partial<ToolStatus> & Pick<ToolStatus, 'id' | 'name' | 'category'>): ToolStatus => ({
  state: 'passed', source: 'github-actions', sha: SHA, shortSha: 'aaaaaaa', runId: 1, jobId: 11, executedAt: '2026-12-01T10:02:00.000Z', durationMs: 65_000,
  target: null, environment: 'ci', reportUrl: `${REPO}/actions/runs/1`, jobUrl: `${REPO}/actions/runs/1/job/11`, runUrl: `${REPO}/actions/runs/1`,
  metrics: [], items: [], freshness: 'current', reason: null, notes: [], ...over,
});

export const TOOLS: ToolStatus[] = [
  base({ id: 'eslint', name: 'ESLint', category: 'Static analysis', metrics: [m('errors', 'Errors', '0'), m('warnings', 'Warnings', '14')] }),
  base({ id: 'typescript', name: 'TypeScript', category: 'Type checking', metrics: [m('errors', 'Type errors', 'Not published')], notes: ['The error count is not published separately.'] }),
  base({ id: 'unit', name: 'Node.js test runner', category: 'Unit & integration', metrics: [m('total', 'Total tests', '120'), m('passed', 'Passed', '118'), m('failed', 'Failed', '0'), m('skipped', 'Skipped', '2'), m('lines', 'Lines', '71.2%')] }),
  base({ id: 'codeql', name: 'CodeQL', category: 'Security', state: 'stale', freshness: 'stale', reason: 'Passed for aaaaaaa; master is now at ccccccc. This does not verify the latest commit.', metrics: [m('languages', 'Languages analysed', 'javascript-typescript'), m('open', 'Open findings', 'Not published')] }),
];
