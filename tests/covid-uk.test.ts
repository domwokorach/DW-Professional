// COVID-19 UK dashboard data: the generated UKHSA dataset is valid, the selectors never invent a figure, and every
// explanatory note is true of the data it describes.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { readFileSync } from 'node:fs';
import raw from '../src/data/covid-uk.generated.json';
import {
  COVID_METRICS, COVID_YEARS, covidNotes, covidPoints, covidSummary, describeCovidChart, formatCount, formatDate, hasCovidData, loadCovidDataset, parseCovidDataset,
} from '../src/lib/covid-uk';

const data = parseCovidDataset(raw);
const clone = () => JSON.parse(JSON.stringify(raw)) as typeof raw;

describe('generated dataset', () => {
  test('is the United Kingdom, from the UKHSA archive, under the OGL', () => {
    assert.equal(data.source.publisher, 'UK Health Security Agency');
    assert.equal(data.source.geography, 'United Kingdom');
    assert.match(data.source.url, /^https:\/\/ukhsa-dashboard\.data\.gov\.uk\//);
    assert.match(data.source.licence, /Open Government Licence/);
    assert.deepEqual(Object.keys(data.metrics), [...COVID_METRICS]);
  });

  test('series coverage matches what was published, and every series names its archive file', () => {
    const last = (id: (typeof COVID_METRICS)[number]) => data.metrics[id].series[0].last;
    assert.equal(last('cases'), '2022-05-19');
    assert.equal(last('deaths'), '2022-05-19');
    assert.equal(last('testing'), '2022-05-19');
    assert.equal(last('admissions'), '2022-09-11');
    assert.equal(last('vaccinations'), '2023-05-17');
    for (const id of COVID_METRICS) for (const s of data.metrics[id].series) assert.match(s.file, /\/overview_.+\.csv$/, `${id}/${s.key}`);
  });

  test('2020 UK cases by specimen date total the published figure', () => {
    assert.equal(covidSummary(data, 'cases', 2020)[0].value, 2_689_666);
  });

  test('no UK-wide figure exists after the archive series end', () => {
    for (const id of ['cases', 'deaths', 'admissions', 'testing'] as const) {
      assert.equal(hasCovidData(covidPoints(data, id, 2023, 'monthly')), false, id);
      assert.equal(covidSummary(data, id, 2023)[0].value, null, id);
    }
  });
});

describe('validation', () => {
  test('accepts the real data and rejects each kind of fault', () => {
    const cases: [string, (d: ReturnType<typeof clone>) => void, RegExp][] = [
      ['missing source', (d) => { delete (d as Partial<typeof d>).source; }, /missing source/],
      ['bad month', (d) => { d.metrics.cases.months[0].m = '2020-13'; }, /invalid month/],
      ['out of range', (d) => { d.metrics.cases.months[0].m = '2019-12'; }, /outside the stated range/],
      ['out of order', (d) => { d.metrics.cases.months[1].m = d.metrics.cases.months[0].m; }, /not in order/],
      ['day count', (d) => { d.metrics.cases.months[0].d = 40; }, /day count/],
      ['negative', (d) => { d.metrics.cases.months[0].v.cases = -1; }, /not a published count/],
      ['NaN-like string', (d) => { (d.metrics.cases.months[0].v as Record<string, unknown>).cases = 'x'; }, /not a published count/],
      ['series mismatch', (d) => { (d.metrics.cases.months[0].v as Record<string, unknown>).extra = 1; }, /does not match its series/],
      ['unknown kind', (d) => { (d.metrics.cases as { kind: string }).kind = 'weekly'; }, /unknown kind/],
      ['missing metric', (d) => { delete (d.metrics as Partial<typeof d.metrics>).testing; }, /"testing" is missing/],
    ];
    for (const [name, mutate, message] of cases) {
      const d = clone();
      mutate(d);
      assert.throws(() => parseCovidDataset(d), message, name);
    }
    assert.throws(() => parseCovidDataset(null), /missing source/);
  });

  test('loadCovidDataset loads and validates the bundled file', async () => {
    const loaded = await loadCovidDataset();
    assert.equal(loaded.source.geography, 'United Kingdom');
  });
});

describe('selectors', () => {
  test('monthly view always has twelve points and leaves unpublished months blank, never zero', () => {
    const points = covidPoints(data, 'cases', 2022, 'monthly');
    assert.equal(points.length, 12);
    assert.equal(points[0].values.cases, 3_753_952);
    assert.equal(points[4].partial, true);
    assert.equal(points[4].days, 19);
    assert.equal(points[5].values.cases, null);
    assert.equal(points[5].days, 0);
  });

  test('yearly view sums daily counts and takes the last published value of a cumulative series', () => {
    const cases = covidPoints(data, 'cases', 2020, 'yearly');
    assert.deepEqual(cases.map((p) => p.key), COVID_YEARS.map(String));
    const monthly = data.metrics.cases.months.filter((m) => m.m.startsWith('2021-')).reduce((n, m) => n + (m.v.cases ?? 0), 0);
    assert.equal(cases[1].values.cases, monthly);
    assert.equal(cases[3].values.cases, null);
    assert.equal(cases[2].partial, true);
    const vax = covidPoints(data, 'vaccinations', 2021, 'yearly');
    assert.equal(vax[0].values.first, null);
    assert.equal(vax[1].values.first, data.metrics.vaccinations.months.find((m) => m.m === '2021-12')?.v.first);
    assert.equal(vax[2].values.first, data.metrics.vaccinations.months.find((m) => m.m === '2022-09')?.v.first);
  });

  test('a leap year counts 366 days, so a full 2020 is not partial', () => {
    const synthetic = clone();
    synthetic.metrics.deaths.months = Array.from({ length: 12 }, (_, i) => ({ m: `2020-${String(i + 1).padStart(2, '0')}`, d: [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][i], v: { deaths: 1 } }));
    assert.equal(covidPoints(parseCovidDataset(synthetic), 'deaths', 2020, 'yearly')[0].partial, false);
  });

  test('summary notes say what the figure covers', () => {
    assert.match(covidSummary(data, 'cases', 2022)[0].note, /Jan 2022 to May 2022/);
    assert.match(covidSummary(data, 'vaccinations', 2021)[0].note, /Latest published figure \(Dec 2021\)/);
    assert.equal(covidSummary(data, 'cases', 2023)[0].note, 'No figures published for this year');
  });

  test('formatting is British English', () => {
    assert.equal(formatCount(1234567), '1,234,567');
    assert.equal(formatDate('2020-01-11'), '11 January 2020');
  });
});

describe('notes explain missing data and reporting changes', () => {
  test('first and last partial months are explained from the coverage dates', () => {
    assert.ok(covidNotes(data, 'cases', 2020).some((n) => /start on 11 January 2020/.test(n)));
    assert.ok(covidNotes(data, 'cases', 2022).some((n) => /end on 19 May 2022/.test(n)));
    assert.ok(covidNotes(data, 'admissions', 2020).some((n) => /start on 22 March 2020/.test(n)));
  });

  test('a year with no figures says when the series ended and does not estimate', () => {
    const notes = covidNotes(data, 'cases', 2023);
    assert.match(notes[0], /No UK-wide figures were published for 2023/);
    assert.match(notes[0], /19 May 2022/);
  });

  test('the vaccination restatement note is true: the 2023 total is below the 2022 total', () => {
    const months = data.metrics.vaccinations.months;
    const before = months.filter((m) => m.m < '2023-01').at(-1);
    const after = months.find((m) => m.m >= '2023-01');
    assert.ok(before && after && (after.v.first ?? 0) < (before.v.first ?? 0));
    const notes = covidNotes(data, 'vaccinations', 2022).join(' ');
    assert.match(notes, /Cumulative totals fall/);
    assert.match(notes, /October, November and December 2022/);
    assert.match(covidNotes(data, 'vaccinations', 2023).join(' '), /January, February and March 2023/);
  });

  test('archive caveats appear for the measures they apply to', () => {
    assert.ok(covidNotes(data, 'testing', 2021).some((n) => /publish date/.test(n)));
    assert.ok(covidNotes(data, 'vaccinations', 2021).some((n) => /publish date/.test(n)));
    assert.ok(covidNotes(data, 'cases', 2021).some((n) => /four UK nations/.test(n)));
    assert.ok(covidNotes(data, 'deaths', 2021).some((n) => /within 28 days/.test(n)));
    assert.equal(covidNotes(data, 'admissions', 2021).length, 0);
  });
});

describe('accessible chart descriptions', () => {
  test('state the range, high and low from the plotted figures', () => {
    const points = covidPoints(data, 'cases', 2021, 'monthly');
    const text = describeCovidChart('Confirmed COVID-19 cases', points, 'cases', 'monthly', 2021);
    assert.match(text, /by month in 2021/);
    assert.match(text, /12 periods are published, from January 2021 to December 2021/);
    assert.match(text, /highest is 3,335,076 in December 2021/);
    assert.match(text, /lowest is 75,850 in April 2021/);
  });

  test('say so when nothing was published, and handle a single period', () => {
    assert.match(describeCovidChart('Cases', covidPoints(data, 'cases', 2023, 'monthly'), 'cases', 'monthly', 2023), /No figures were published/);
    const one = covidPoints(data, 'cases', 2023, 'yearly').filter((p) => p.key === '2020');
    assert.match(describeCovidChart('Cases', one, 'cases', 'yearly', 2020), /One period is published, 2020, at 2,689,666/);
  });
});

describe('chart colours meet 3:1 against the card in both themes (SC 1.4.11)', () => {
  const css = readFileSync(new URL('../src/styles/covid.css', import.meta.url), 'utf8');
  const base = readFileSync(new URL('../src/styles/base.css', import.meta.url), 'utf8');
  const luminance = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (a: string, b: string) => { const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x); return (hi + 0.05) / (lo + 0.05); };
  const colours = (block: RegExp) => Object.fromEntries([...(css.match(block)?.[0] ?? '').matchAll(/--(cv-c\d):(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));

  test('series colours against --white', () => {
    const light = { colours: colours(/:root\{[^}]+\}/), card: base.match(/:root\{[^}]*?--white:(#[0-9a-f]{6})/i)?.[1] };
    const dark = { colours: colours(/:root\[data-theme="dark"\]\{[^}]+\}/), card: base.match(/:root\[data-theme="dark"\]\{[^}]*?--white:(#[0-9a-f]{6})/i)?.[1] };
    for (const [name, theme] of Object.entries({ light, dark })) {
      assert.ok(theme.card, `${name} card colour`);
      assert.equal(Object.keys(theme.colours).length, 5, `${name} series colours`);
      for (const [token, hex] of Object.entries(theme.colours)) assert.ok(ratio(hex, theme.card as string) >= 3, `${name} ${token} ${hex} on ${theme.card}: ${ratio(hex, theme.card as string).toFixed(2)}`);
    }
  });
});
