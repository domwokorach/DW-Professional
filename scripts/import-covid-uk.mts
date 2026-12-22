/**
 * Builds src/data/covid-uk.generated.json from the UKHSA "COVID-19 Archive" downloads
 * (https://ukhsa-dashboard.data.gov.uk/covid-19-archive-data-download). Only the United Kingdom `overview_*`
 * files are read. Days with no published value are left out; nothing is estimated, interpolated or filled.
 * Daily values are aggregated to months (sum for daily counts, last published value for cumulative series).
 * Needs `unzip`. Usage: npx tsx scripts/import-covid-uk.mts <directory holding cases.zip, deaths.zip, ...>
 */
import { execFileSync } from 'node:child_process';
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'csv-parse/sync';

const dir = process.argv[2];
if (!dir) { console.error('Usage: npx tsx scripts/import-covid-uk.mts <archive directory>'); process.exit(2); }

const FROM = '2020-01-01';
const TO = '2023-12-31';
const OUT = 'src/data/covid-uk.generated.json';

type Kind = 'daily' | 'cumulative';
interface SeriesDef { key: string; label: string; file: string }
interface MetricDef { id: string; zip: string; folder: string; kind: Kind; series: SeriesDef[] }

const metrics: MetricDef[] = [
  { id: 'cases', zip: 'cases', folder: 'Cases', kind: 'daily', series: [{ key: 'cases', label: 'New cases by specimen date', file: 'overview_newCasesBySpecimenDate' }] },
  { id: 'deaths', zip: 'deaths', folder: 'Deaths', kind: 'daily', series: [{ key: 'deaths', label: 'Deaths within 28 days of a positive test, by date of death', file: 'overview_newDeaths28DaysByDeathDate' }] },
  { id: 'admissions', zip: 'healthcare', folder: 'Healthcare', kind: 'daily', series: [{ key: 'admissions', label: 'New hospital admissions of patients with COVID-19', file: 'overview_newAdmissions' }] },
  {
    id: 'vaccinations', zip: 'vaccinations', folder: 'Vaccinations', kind: 'cumulative',
    series: [
      { key: 'first', label: 'People with a first dose', file: 'overview_cumPeopleVaccinatedFirstDoseByPublishDate' },
      { key: 'second', label: 'People with a second dose', file: 'overview_cumPeopleVaccinatedSecondDoseByPublishDate' },
      { key: 'booster', label: 'People with a booster or third dose', file: 'overview_cumPeopleVaccinatedThirdInjectionByPublishDate' },
    ],
  },
  { id: 'testing', zip: 'testing', folder: 'Testing', kind: 'daily', series: [{ key: 'tests', label: 'New virus test results by publish date', file: 'overview_newVirusTestsByPublishDate' }] },
];

/** Published daily values for one file, as [date, value] pairs in date order. Blank values are skipped. */
function readDaily(zip: string, folder: string, file: string): [string, number][] {
  const path = join(dir, `${zip}.zip`);
  if (!existsSync(path)) throw new Error(`Missing ${path}`);
  const csv = execFileSync('unzip', ['-p', path, `${folder}/${file}.csv`], { maxBuffer: 256 * 1024 * 1024 }).toString('utf8');
  const rows = parse(csv, { columns: true, skip_empty_lines: true }) as Record<string, string>[];
  const out: [string, number][] = [];
  for (const r of rows) {
    if (r.area_name !== 'United Kingdom') throw new Error(`${file}: unexpected area "${r.area_name}"`);
    if (r.value === '' || r.date < FROM || r.date > TO) continue;
    const value = Number(r.value);
    if (!Number.isFinite(value)) throw new Error(`${file}: ${r.date} has a non-numeric value`);
    out.push([r.date, value]);
  }
  return out.sort((a, b) => a[0].localeCompare(b[0]));
}

const monthOf = (date: string) => date.slice(0, 7);
const result: Record<string, unknown> = {};

for (const metric of metrics) {
  const perSeries = metric.series.map((s) => ({ s, daily: readDaily(metric.zip, metric.folder, s.file) }));
  const months = [...new Set(perSeries.flatMap(({ daily }) => daily.map(([d]) => monthOf(d))))].sort();
  const rows = months.map((m) => {
    const v: Record<string, number | null> = {};
    let days = 0;
    for (const { s, daily } of perSeries) {
      const inMonth = daily.filter(([d]) => monthOf(d) === m);
      days = Math.max(days, inMonth.length);
      v[s.key] = inMonth.length === 0 ? null : metric.kind === 'daily' ? inMonth.reduce((n, [, x]) => n + x, 0) : inMonth[inMonth.length - 1][1];
    }
    return { m, d: days, v };
  });
  result[metric.id] = {
    kind: metric.kind,
    series: perSeries.map(({ s, daily }) => ({ key: s.key, label: s.label, file: `${metric.folder}/${s.file}.csv`, first: daily[0]?.[0] ?? null, last: daily.at(-1)?.[0] ?? null, days: daily.length })),
    months: rows,
  };
  console.log(`${metric.id}: ${rows.length} months, ${perSeries.map(({ s, daily }) => `${s.key} ${daily[0]?.[0]}..${daily.at(-1)?.[0]} (${daily.length} days)`).join('; ')}`);
}

const output = {
  source: {
    publisher: 'UK Health Security Agency',
    title: 'COVID-19 Archive data download (decommissioned Coronavirus (COVID-19) in the UK dashboard)',
    url: 'https://ukhsa-dashboard.data.gov.uk/covid-19-archive-data-download',
    licence: 'Open Government Licence v3.0',
    licenceUrl: 'https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/',
    geography: 'United Kingdom',
    from: FROM,
    to: TO,
  },
  metrics: result,
};
writeFileSync(OUT, `${JSON.stringify(output, null, 1)}\n`);
console.log(`Wrote ${OUT}`);
