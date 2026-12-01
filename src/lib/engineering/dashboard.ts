// Pure view-model helpers for the engineering dashboard. No I/O and no invented values: anything that cannot be
// derived from the API response comes back as null so the UI can say "Not published" instead of showing a zero.
import type { Check, CheckState, JenkinsReport, JenkinsStage, SuiteCounts, SuiteKey } from './types';

/** 663000 → "11m 03s"; 8000 → "8s". Null for missing or negative input. */
export function formatDuration(ms: number | null | undefined): string | null {
  if (typeof ms !== 'number' || !Number.isFinite(ms) || ms < 0) return null;
  const s = Math.round(ms / 1000);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ${String(s % 60).padStart(2, '0')}s`;
  return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
}

export interface TestSegment { key: 'passed' | 'failed' | 'skipped'; label: string; value: number }
export interface TestBreakdown {
  total: number;
  segments: TestSegment[];
  /** Passed ÷ executed (passed + failed; skipped tests did not run), one decimal place. Null when nothing executed, so an empty or fully skipped run is never shown as 100%. */
  rate: number | null;
  executed: number;
}

/** Passed ÷ executed, one decimal place; null when no test executed. Skipped tests are excluded from both sides. */
export function passPercent(c: { passed: number; failed: number }): number | null {
  const executed = c.passed + c.failed;
  return executed > 0 ? Math.round((c.passed / executed) * 1000) / 10 : null;
}

/** Splits reported totals into chart segments. Tests that are neither passed, failed nor skipped are not invented. */
export function testBreakdown(tests: { total: number; passed: number; failed: number; skipped: number } | null | undefined): TestBreakdown | null {
  if (!tests) return null;
  const { total, passed, failed, skipped } = tests;
  if (![total, passed, failed, skipped].every((n) => Number.isInteger(n) && n >= 0) || passed + failed + skipped > total) return null;
  return {
    total,
    segments: [
      { key: 'passed', label: 'Passed', value: passed },
      { key: 'failed', label: 'Failed', value: failed },
      { key: 'skipped', label: 'Skipped', value: skipped },
    ],
    rate: passPercent({ passed, failed }),
    executed: passed + failed,
  };
}

export interface LeafStage { id: string; label: string; state: CheckState; durationMs: number | null; group: string | null; order: number }

/** Executable stages only (no parent groups), in pipeline order, each tagged with its nearest group. */
export function leafStages(stages: JenkinsStage[] | null | undefined): LeafStage[] {
  const out: LeafStage[] = [];
  const walk = (nodes: JenkinsStage[], group: string | null) => {
    for (const n of nodes) {
      if (n.children?.length) walk(n.children, n.label);
      else out.push({ id: n.id, label: n.label, state: n.state, durationMs: typeof n.durationMs === 'number' ? n.durationMs : null, group, order: out.length });
    }
  };
  walk(stages ?? [], null);
  return out;
}

export type DurationView = 'order' | 'longest' | 'passed' | 'failed' | 'skipped';

export function stagesForView(stages: LeafStage[], view: DurationView): LeafStage[] {
  switch (view) {
    case 'order': return stages;
    case 'longest': return [...stages].filter((s) => s.durationMs !== null).sort((a, b) => (b.durationMs ?? 0) - (a.durationMs ?? 0) || a.order - b.order);
    case 'passed': return stages.filter((s) => s.state === 'passed');
    case 'failed': return stages.filter((s) => s.state === 'failed' || s.state === 'unstable');
    case 'skipped': return stages.filter((s) => s.state === 'skipped');
  }
}

/** Ids of the `n` longest stages that actually took time, used only for emphasis. */
export function longestIds(stages: LeafStage[], n = 3): Set<string> {
  return new Set(stagesForView(stages, 'longest').filter((s) => (s.durationMs ?? 0) > 0).slice(0, n).map((s) => s.id));
}

/**
 * Public wording for the GitHub Actions check. A billing block gets the short sentence the owner approved; the full
 * diagnostic stays available as `detail`. The state itself is never changed here.
 */
export function ciHeadline(check: Check): { headline: string; detail: string | null } {
  const detail = check.detail?.trim() || null;
  if (check.state === 'blocked' && detail && /billing/i.test(detail)) {
    return { headline: 'Blocked — GitHub Actions billing restriction. Tests did not run.', detail };
  }
  return { headline: detail ?? '', detail: null };
}

export const SUITE_LABELS: Record<SuiteKey, string> = {
  unit: 'Unit testing', component: 'Component testing', integration: 'Integration testing', e2e: 'Browser E2E testing',
  mobile: 'Mobile testing', a11y: 'Accessibility testing', smoke: 'Smoke testing', native: 'Native iOS and Android',
};
const SUITE_ORDER: SuiteKey[] = ['unit', 'component', 'integration', 'e2e', 'mobile', 'a11y', 'smoke', 'native'];

export interface SuiteRow extends SuiteCounts {
  key: SuiteKey;
  label: string;
  total: number;
  executed: number;
  /** Passed ÷ executed, or null: not published, nothing executed, or every test skipped. */
  rate: number | null;
  /** Why there is no percentage, or what the percentage leaves out. Skipped tests are never counted as passed. */
  note: string | null;
}

/** One row per suite, always in the same order. A suite the build did not publish has rate null and says so. */
export function suiteRows(suites: Partial<Record<SuiteKey, SuiteCounts>> | null | undefined): SuiteRow[] {
  return SUITE_ORDER.map((key) => {
    const c = suites?.[key];
    const label = SUITE_LABELS[key];
    if (!c) {
      return { key, label, passed: 0, failed: 0, skipped: 0, total: 0, executed: 0, rate: null, note: key === 'smoke' ? 'Not run: needs a deployed URL' : key === 'native' ? 'Not executed: no native test report was published' : 'Not published for this build' };
    }
    const executed = c.passed + c.failed;
    const note = executed === 0
      ? (c.skipped > 0 ? `All ${c.skipped} tests were skipped, so nothing was verified` : 'No tests executed')
      : c.skipped > 0 ? `${c.skipped} skipped; not counted as passed` : null;
    return { key, label, ...c, total: executed + c.skipped, executed, rate: passPercent(c), note };
  });
}

/** Stage id → the suites whose results are that stage's evidence (JUnit counts, not just Jenkins' stage colour). */
const STAGE_SUITES: Record<string, SuiteKey[]> = { un: ['unit'], cm: ['component'], it: ['integration'], ex: ['mobile'], ch: ['e2e'], ff: ['e2e'], wk: ['e2e'], ax: ['a11y'], sm: ['smoke'] };

/**
 * Plain-language evidence for a stage, or null when the published data holds nothing beyond Jenkins' own state.
 * `caution` is true when some tests were skipped or none executed: the stage may be green, but it did not verify everything.
 */
export function stageEvidence(id: string, report: Pick<JenkinsReport, 'suites' | 'coverage'>): { text: string; caution: boolean } | null {
  if (id === 'cv' && report.coverage) {
    const c = report.coverage;
    return { text: `Coverage ${c.statements !== undefined ? `statements ${c.statements}%, ` : ''}lines ${c.lines}%, branches ${c.branches}%, functions ${c.functions}%`, caution: false };
  }
  const keys = STAGE_SUITES[id];
  if (!keys) return null;
  const row = suiteRows(report.suites).find((r) => r.key === keys[0]);
  if (!row || row.total === 0) return keys[0] === 'e2e' || keys[0] === 'smoke' ? null : { text: 'No test results published for this stage', caution: true };
  // Browser stages share one E2E total across engines; the per-engine split is not published.
  const scope = keys[0] === 'e2e' ? ' (all browsers combined)' : '';
  return { text: `${row.passed} passed, ${row.failed} failed, ${row.skipped} skipped${scope}${row.note ? `. ${row.note}` : ''}`, caution: row.skipped > 0 || row.executed === 0 };
}
