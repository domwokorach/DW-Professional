import type { CheckState, CoverageMetrics, CoverageSummary, CoverageThresholds } from './types';

const METRIC_KEYS = ['statements', 'lines', 'branches', 'functions'] as const;

function record(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
}

/** Validates the archived c8 JSON against LCOV before accepting raw coverage counts. */
export function coverageFromArtifacts(summaryInput: unknown, lcov: string, thresholds: CoverageThresholds): CoverageSummary | null {
  const total = record(record(summaryInput)?.total);
  if (!total) return null;
  const counts = (key: 'lines' | 'branches' | 'functions') => {
    const matches = [...lcov.matchAll(new RegExp(`^(?:${key === 'lines' ? 'LH|LF' : key === 'branches' ? 'BRH|BRF' : 'FNH|FNF'}):(\\d+)\\r?$`, 'gm'))];
    const hitsKey = key === 'lines' ? 'LH' : key === 'branches' ? 'BRH' : 'FNH';
    const foundKey = key === 'lines' ? 'LF' : key === 'branches' ? 'BRF' : 'FNF';
    const result = {
      covered: matches.filter((match) => match[0].startsWith(`${hitsKey}:`)).reduce((sum, match) => sum + Number(match[1]), 0),
      total: matches.filter((match) => match[0].startsWith(`${foundKey}:`)).reduce((sum, match) => sum + Number(match[1]), 0),
    };
    return result.total > 0 && result.covered <= result.total ? result : { covered: -1, total: -1 };
  };
  const metrics = {} as CoverageMetrics;
  for (const key of METRIC_KEYS) {
    const raw = record(total[key]);
    const { covered, total: metricTotal, pct } = raw ?? {};
    if (!Number.isInteger(covered) || !Number.isInteger(metricTotal) || Number(metricTotal) < 1 ||
      Number(covered) < 0 || Number(covered) > Number(metricTotal) || typeof pct !== 'number' ||
      !Number.isFinite(pct) || pct < 0 || pct > 100 ||
      Math.abs(pct - (Number(covered) / Number(metricTotal)) * 100) > 0.1) return null;
    if (key !== 'statements') {
      const lcovCount = counts(key);
      if (lcovCount.covered !== covered || lcovCount.total !== metricTotal) return null;
    }
    const threshold = thresholds[key];
    if (!Number.isFinite(threshold) || threshold < 0 || threshold > 100) return null;
    metrics[key] = { pct, covered: Number(covered), total: Number(metricTotal), threshold };
  }
  return {
    statements: metrics.statements.pct,
    lines: metrics.lines.pct,
    branches: metrics.branches.pct,
    functions: metrics.functions.pct,
    metrics,
  };
}

export function hasCompleteCoverageMetrics(metrics: Partial<CoverageMetrics> | undefined): metrics is CoverageMetrics {
  return Boolean(metrics && ['statements', 'lines', 'branches', 'functions'].every((key) => {
    const metric = metrics[key as keyof CoverageMetrics];
    return metric && Number.isFinite(metric.pct) && Number.isInteger(metric.covered) && Number.isInteger(metric.total) &&
      Number.isFinite(metric.threshold) && metric.total > 0 && metric.covered >= 0 && metric.covered <= metric.total;
  }));
}

export function usesConfiguredCoverageThresholds(metrics: CoverageMetrics, thresholds: CoverageThresholds): boolean {
  return METRIC_KEYS.every((key) => metrics[key].threshold === thresholds[key]);
}

/** The published state must agree with the exact c8 thresholds and counts. */
export function verifiedCoverageState(metrics: CoverageMetrics, published: string | null | undefined): CheckState {
  const passed = Object.values(metrics).every((metric) => metric.pct >= metric.threshold);
  if ((passed && published === 'success') || (!passed && published === 'failure')) return passed ? 'passed' : 'failed';
  return 'unavailable';
}

export function coverageThresholdState(metrics: CoverageMetrics): CheckState {
  return Object.values(metrics).every((metric) => metric.pct >= metric.threshold) ? 'passed' : 'failed';
}
