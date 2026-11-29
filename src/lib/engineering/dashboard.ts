// Pure view-model helpers for the engineering dashboard. No I/O and no invented values: anything that cannot be
// derived from the API response comes back as null so the UI can say "Not published" instead of showing a zero.
import type { Check, CheckState, JenkinsStage } from './types';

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
  /** Passed ÷ total, one decimal place. Null for an empty suite, so an empty run is never shown as 100%. */
  rate: number | null;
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
    rate: total > 0 ? Math.round((passed / total) * 1000) / 10 : null,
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
