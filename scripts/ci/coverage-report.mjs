import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const METRICS = [
  ['statements', 'stm'],
  ['lines', 'lin'],
  ['branches', 'brn'],
  ['functions', 'fun'],
];

function readJson(path) {
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch {
    return null;
  }
}

function readText(path) {
  try {
    return readFileSync(path, 'utf8');
  } catch {
    return null;
  }
}

export function readCoverageReport(directory = 'reports/coverage', configPath = '.c8rc.json') {
  const summary = readJson(join(directory, 'coverage-summary.json'))?.total;
  const lcov = readText(join(directory, 'lcov.info'));
  const config = readJson(configPath);
  if (!summary || !lcov || !config) throw new Error('c8 summary, LCOV report or .c8rc.json is missing or invalid');

  const metrics = Object.fromEntries(METRICS.map(([key]) => {
    const item = summary[key];
    if (!item || !Number.isInteger(item.covered) || !Number.isInteger(item.total) || item.total <= 0 ||
      item.covered < 0 || item.covered > item.total || typeof item.pct !== 'number' ||
      Math.abs(item.pct - (item.covered / item.total) * 100) > 0.1) {
      throw new Error(`c8 ${key} coverage is missing or inconsistent`);
    }
    const threshold = config[key];
    if (typeof threshold !== 'number' || threshold < 0 || threshold > 100) {
      throw new Error(`.c8rc.json has no valid ${key} threshold`);
    }
    return [key, { pct: item.pct, covered: item.covered, total: item.total, threshold }];
  }));

  const sumOf = (key) => [...lcov.matchAll(new RegExp(`^${key}:(\\d+)$`, 'gm'))].reduce((total, match) => total + Number(match[1]), 0);
  const lcovMetrics = {
    lines: [sumOf('LH'), sumOf('LF')],
    branches: [sumOf('BRH'), sumOf('BRF')],
    functions: [sumOf('FNH'), sumOf('FNF')],
  };
  for (const [key, [covered, total]] of Object.entries(lcovMetrics)) {
    const metric = metrics[key];
    if (!total || covered !== metric.covered || total !== metric.total) throw new Error(`c8 ${key} coverage disagrees with LCOV`);
  }

  return {
    metrics,
    passed: METRICS.every(([key]) => metrics[key].pct >= metrics[key].threshold),
  };
}

export function formatCoverageDescription(report, build) {
  const fields = METRICS.map(([key, short]) => {
    const { pct, covered, total } = report.metrics[key];
    return `${short}=${pct.toFixed(2)}:${covered}/${total}`;
  });
  const thresholds = METRICS.map(([key, short]) => `${short}t=${report.metrics[key].threshold}`);
  return [...(build ? [`build=${build}`] : []), ...fields, ...thresholds].join(' ');
}
