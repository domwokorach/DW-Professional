// The Lighthouse quality gates, in one place: scripts/ci/lighthouse.mjs enforces them and scripts/ci/tool-evidence.mjs uses
// the same verdict for the commit status, so a device's status always agrees with that device's own audit.
// Budgets are deliberately tolerant of a loaded CI host; tighten them through the LH_* environment variables.
const num = (env, k, d) => Number(env[k] ?? d);

export function lighthouseBudgets(env = process.env) {
  return {
    budgets: {
      'largest-contentful-paint': { max: num(env, 'LH_LCP_MS', 4000), unit: 'ms' },
      'cumulative-layout-shift': { max: num(env, 'LH_CLS', 0.1), unit: '' },
      'total-blocking-time': { max: num(env, 'LH_TBT_MS', 600), unit: 'ms' },
      'first-contentful-paint': { max: num(env, 'LH_FCP_MS', 3000), unit: 'ms' },
    },
    minScores: { performance: num(env, 'LH_MIN_PERF', 0.6), accessibility: num(env, 'LH_MIN_A11Y', 0.95), seo: num(env, 'LH_MIN_SEO', 0.9), 'best-practices': num(env, 'LH_MIN_BP', 0.9) },
  };
}

/** One entry per gate for a Lighthouse report: its name, measured value and, when the gate fails, the reason. */
export function evaluateLighthouse(lhr, env = process.env) {
  const { budgets, minScores } = lighthouseBudgets(env);
  const results = [];
  for (const [id, b] of Object.entries(budgets)) {
    const v = lhr.audits[id].numericValue;
    results.push({ kind: 'budget', id, max: b.max, unit: b.unit, value: v, failure: v > b.max ? `${id} ${v} exceeds ${b.max}` : null });
  }
  for (const [id, min] of Object.entries(minScores)) {
    const s = lhr.categories[id].score;
    results.push({ kind: 'score', id, min, value: s, failure: s < min ? `${id} score ${s} below ${min}` : null });
  }
  return results;
}
