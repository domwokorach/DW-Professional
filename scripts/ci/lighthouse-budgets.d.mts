type Env = Record<string, string | undefined>;
export type LighthouseResult = { kind: 'budget' | 'score'; id: string; max?: number; min?: number; unit?: string; value: number; failure: string | null };
export function lighthouseBudgets(env?: Env): { budgets: Record<string, { max: number; unit: string }>; minScores: Record<string, number> };
export function evaluateLighthouse(lhr: { audits: Record<string, { numericValue: number }>; categories: Record<string, { score: number }> }, env?: Env): LighthouseResult[];
