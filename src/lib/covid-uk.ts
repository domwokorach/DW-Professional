/**
 * COVID-19 UK dashboard data: validation and the selectors the charts read. Platform-neutral (no DOM or React).
 * The numbers come from the UKHSA COVID-19 Archive through `scripts/import-covid-uk.mts`; nothing here
 * estimates, interpolates or fills a missing value. A month with no published figure stays `null`.
 */

export const COVID_METRICS = ['cases', 'deaths', 'admissions', 'vaccinations', 'testing'] as const;
export type CovidMetricId = (typeof COVID_METRICS)[number];
export const COVID_YEARS = [2020, 2021, 2022, 2023] as const;
export type CovidYear = (typeof COVID_YEARS)[number];
export type CovidGranularity = 'monthly' | 'yearly';

export interface CovidSeriesInfo { key: string; label: string; file: string; first: string | null; last: string | null; days: number }
export interface CovidMonth { m: string; d: number; v: Record<string, number | null> }
export interface CovidMetricData { kind: 'daily' | 'cumulative'; series: CovidSeriesInfo[]; months: CovidMonth[] }
export interface CovidSource { publisher: string; title: string; url: string; licence: string; licenceUrl: string; geography: string; from: string; to: string }
export interface CovidDataset { source: CovidSource; metrics: Record<CovidMetricId, CovidMetricData> }

/** One chart point: a month of the selected year, or a whole year. `values` are `null` where nothing was published. */
export interface CovidPoint {
  key: string;
  /** Short axis label: "Mar" or "2021". */
  label: string;
  /** Full label for tooltips, tables and descriptions: "March 2021" or "2021". */
  longLabel: string;
  values: Record<string, number | null>;
  /** Days with a published figure, and whether that falls short of the whole period. */
  days: number;
  partial: boolean;
}

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const monthName = (m: string) => MONTH_NAMES[Number(m.slice(5, 7)) - 1];
const daysInMonth = (m: string) => new Date(Date.UTC(Number(m.slice(0, 4)), Number(m.slice(5, 7)), 0)).getUTCDate();
const isLeap = (y: number) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
const isIsoDate = (s: unknown): s is string => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);

const isRecord = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x);

/** Formats a number with thousands separators in British English. */
export const formatCount = (n: number) => new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 }).format(n);
/** "11 January 2020" from an ISO date. */
export const formatDate = (iso: string) => `${Number(iso.slice(8, 10))} ${monthName(iso)} ${iso.slice(0, 4)}`;
/** "Sep 2022" from an ISO month or date. */
export const shortMonth = (iso: string) => `${monthName(iso).slice(0, 3)} ${iso.slice(0, 4)}`;

/** Checks an unknown value against the dataset shape and rules, and returns it typed. Throws a plain Error naming the first fault. */
export function parseCovidDataset(input: unknown): CovidDataset {
  if (!isRecord(input) || !isRecord(input.source) || !isRecord(input.metrics)) throw new Error('COVID-19 dataset: missing source or metrics');
  const { source } = input;
  for (const k of ['publisher', 'title', 'url', 'licence', 'licenceUrl', 'geography'] as const) {
    if (typeof source[k] !== 'string' || !source[k]) throw new Error(`COVID-19 dataset: source.${k} is missing`);
  }
  if (!isIsoDate(source.from) || !isIsoDate(source.to)) throw new Error('COVID-19 dataset: source range is not ISO dates');
  const from = source.from.slice(0, 7);
  const to = source.to.slice(0, 7);

  for (const id of COVID_METRICS) {
    const metric = input.metrics[id];
    if (!isRecord(metric) || !Array.isArray(metric.series) || !Array.isArray(metric.months)) throw new Error(`COVID-19 dataset: metric "${id}" is missing`);
    if (metric.kind !== 'daily' && metric.kind !== 'cumulative') throw new Error(`COVID-19 dataset: "${id}" has an unknown kind`);
    const keys = metric.series.map((s: unknown) => (isRecord(s) ? s.key : undefined));
    if (keys.length === 0 || keys.some((k: unknown) => typeof k !== 'string')) throw new Error(`COVID-19 dataset: "${id}" has an invalid series list`);
    let previous = '';
    for (const row of metric.months as unknown[]) {
      if (!isRecord(row) || typeof row.m !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(row.m)) throw new Error(`COVID-19 dataset: "${id}" has an invalid month`);
      if (row.m < from || row.m > to) throw new Error(`COVID-19 dataset: "${id}" ${row.m} is outside the stated range`);
      if (row.m <= previous) throw new Error(`COVID-19 dataset: "${id}" months are not in order (${row.m})`);
      previous = row.m;
      if (typeof row.d !== 'number' || !Number.isInteger(row.d) || row.d < 1 || row.d > daysInMonth(row.m)) throw new Error(`COVID-19 dataset: "${id}" ${row.m} has an invalid day count`);
      if (!isRecord(row.v) || Object.keys(row.v).length !== keys.length) throw new Error(`COVID-19 dataset: "${id}" ${row.m} does not match its series`);
      for (const k of keys as string[]) {
        const value = row.v[k];
        if (value === null) continue;
        if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) throw new Error(`COVID-19 dataset: "${id}" ${row.m} ${k} is not a published count`);
      }
    }
  }
  return input as unknown as CovidDataset;
}

/** Loads and validates the bundled dataset. Kept as a separate chunk so the charts' data is fetched only when the dashboard is. */
export async function loadCovidDataset(): Promise<CovidDataset> {
  const mod = await import('@/data/covid-uk.generated.json');
  return parseCovidDataset(mod.default);
}

const sumOrNull = (values: (number | null)[]) => (values.some((v) => v !== null) ? values.reduce<number>((n, v) => n + (v ?? 0), 0) : null);

/**
 * Points for one measure. Monthly: the twelve months of `year`, with a gap (`null`) where nothing was published.
 * Yearly: one point per year in `COVID_YEARS`; daily counts are summed from the published months and cumulative
 * series take the last published month of the year, so a year with no data is a gap, never zero.
 */
export function covidPoints(data: CovidDataset, metric: CovidMetricId, year: CovidYear, granularity: CovidGranularity): CovidPoint[] {
  const { series, months, kind } = data.metrics[metric];
  const keys = series.map((s) => s.key);
  if (granularity === 'monthly') {
    return Array.from({ length: 12 }, (_, i) => {
      const key = `${year}-${String(i + 1).padStart(2, '0')}`;
      const row = months.find((r) => r.m === key);
      return {
        key,
        label: monthName(key).slice(0, 3),
        longLabel: `${monthName(key)} ${year}`,
        values: Object.fromEntries(keys.map((k) => [k, row?.v[k] ?? null])),
        days: row?.d ?? 0,
        partial: !!row && row.d < daysInMonth(key),
      };
    });
  }
  return COVID_YEARS.map((y) => {
    const rows = months.filter((r) => r.m.startsWith(`${y}-`));
    const days = rows.reduce((n, r) => n + r.d, 0);
    const values = Object.fromEntries(keys.map((k) => {
      const published = rows.map((r) => r.v[k]).filter((v): v is number => v !== null);
      return [k, kind === 'daily' ? sumOrNull(published) : published.at(-1) ?? null];
    }));
    return { key: String(y), label: String(y), longLabel: String(y), values, days, partial: days > 0 && days < (isLeap(y) ? 366 : 365) };
  });
}

/** Whether any point holds a published figure. */
export const hasCovidData = (points: CovidPoint[]) => points.some((p) => Object.values(p.values).some((v) => v !== null));

export interface CovidSummary { label: string; value: number | null; note: string }

/**
 * The headline figure for a selected year: the year's published total for a daily count, or the latest published
 * cumulative figure. `value` is `null` when nothing was published, and `note` says what the figure covers.
 */
export function covidSummary(data: CovidDataset, metric: CovidMetricId, year: CovidYear): CovidSummary[] {
  const { series, kind } = data.metrics[metric];
  const yearPoint = covidPoints(data, metric, year, 'yearly').find((p) => p.key === String(year));
  const months = data.metrics[metric].months.filter((r) => r.m.startsWith(`${year}-`));
  return series.map((s) => {
    const value = yearPoint?.values[s.key] ?? null;
    let note = 'No figures published for this year';
    if (value !== null) {
      const published = months.filter((r) => r.v[s.key] !== null);
      const span = `${shortMonth(published[0].m)} to ${shortMonth(published[published.length - 1].m)}`;
      note = kind === 'daily' ? `Total for the months published (${span})` : `Latest published figure (${shortMonth(published[published.length - 1].m)})`;
    }
    return { label: s.label, value, note };
  });
}

/**
 * Plain-language explanations of what is missing or limited for this selection. Every sentence is derived from the
 * dataset's own coverage dates, except the two archive caveats and the vaccination restatement, which are guarded
 * by tests against the data.
 */
export function covidNotes(data: CovidDataset, metric: CovidMetricId, year: CovidYear): string[] {
  const { series, months } = data.metrics[metric];
  const notes: string[] = [];
  const firsts = series.map((s) => s.first).filter((d): d is string => !!d).sort();
  const lasts = series.map((s) => s.last).filter((d): d is string => !!d).sort();
  const first = firsts[0];
  const last = lasts.at(-1);
  const inYear = months.filter((r) => r.m.startsWith(`${year}-`));

  if (!first || !last) return ['No figures were published for this measure.'];
  if (inYear.length === 0) {
    if (String(year) > last.slice(0, 4)) notes.push(`No UK-wide figures were published for ${year}. The last published figure for this measure is dated ${formatDate(last)}, after which the UK-wide series ends in the archive.`);
    else if (String(year) < first.slice(0, 4)) notes.push(`No figures were published for ${year}. The first published figure is dated ${formatDate(first)}.`);
    else notes.push(`No figures were published for ${year}.`);
  } else {
    if (first.startsWith(`${year}-`) && first.slice(8) !== '01') notes.push(`Published figures start on ${formatDate(first)}, so ${shortMonth(first)} covers part of the month.`);
    if (last.startsWith(`${year}-`) && last.slice(8) !== String(daysInMonth(last.slice(0, 7))).padStart(2, '0')) notes.push(`Published figures end on ${formatDate(last)}, so ${shortMonth(last)} covers part of the month.`);
    // Months inside the series' overall span (first to last published date) that have no figure.
    const yearMonths = inYear.map((r) => Number(r.m.slice(5)));
    const startMonth = first.startsWith(`${year}-`) ? Number(first.slice(5, 7)) : 1;
    const endMonth = last.startsWith(`${year}-`) ? Number(last.slice(5, 7)) : 12;
    const gaps = Array.from({ length: endMonth - startMonth + 1 }, (_, i) => startMonth + i).filter((n) => !yearMonths.includes(n));
    if (gaps.length) notes.push(`No figures were published for ${new Intl.ListFormat('en-GB', { style: 'long', type: 'conjunction' }).format(gaps.map((n) => MONTH_NAMES[n - 1]))} ${year}; these months are left blank, not estimated.`);
  }

  if (metric === 'vaccinations') {
    const before = months.filter((r) => r.m < '2023-01').at(-1);
    const after = months.find((r) => r.m >= '2023-01');
    if (before && after && (before.v.first ?? 0) > (after.v.first ?? 0)) {
      notes.push(`Cumulative totals fall between ${shortMonth(before.m)} (${formatCount(before.v.first ?? 0)} first doses) and ${shortMonth(after.m)} (${formatCount(after.v.first ?? 0)}), with no figures published in between. The archive gives no reason for the change, so the two periods are not directly comparable.`);
    }
  }
  if (metric === 'cases') notes.push('The four UK nations defined cases and reinfections differently, so UK totals combine figures counted on slightly different bases.');
  if (metric === 'testing' || metric === 'vaccinations') notes.push('These figures are shown by publish date. The archive warns that publish-date data may include backlogs or later revisions, so it is not a reliable indicator of trends over time.');
  if (metric === 'deaths') notes.push('Deaths are those within 28 days of a positive test, shown by date of death. They are not all deaths with COVID-19 on the death certificate.');
  return notes;
}

/** A sentence for screen readers describing the shape of the selected chart, built only from the plotted figures. */
export function describeCovidChart(title: string, points: CovidPoint[], key: string, granularity: CovidGranularity, year: CovidYear): string {
  const known = points.filter((p) => p.values[key] !== null);
  const scope = granularity === 'monthly' ? `by month in ${year}` : `by year, ${COVID_YEARS[0]} to ${COVID_YEARS[COVID_YEARS.length - 1]}`;
  if (known.length === 0) return `${title}, ${scope}. No figures were published for this selection.`;
  const value = (p: CovidPoint) => p.values[key] as number;
  const high = known.reduce((a, b) => (value(b) > value(a) ? b : a));
  const low = known.reduce((a, b) => (value(b) < value(a) ? b : a));
  const range = known.length === 1 ? `One period is published, ${known[0].longLabel}, at ${formatCount(value(known[0]))}.` : `${known.length} periods are published, from ${known[0].longLabel} to ${known[known.length - 1].longLabel}. The highest is ${formatCount(value(high))} in ${high.longLabel} and the lowest is ${formatCount(value(low))} in ${low.longLabel}.`;
  return `${title}, ${scope}. ${range}`;
}
