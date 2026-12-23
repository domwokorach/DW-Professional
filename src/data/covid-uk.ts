/** Display configuration and copy for the COVID-19 UK dashboard. The figures themselves are in covid-uk.generated.json. */
import type { CovidMetricId } from '@/lib/covid-uk';

export type CovidChartType = 'area' | 'line' | 'bar';

export interface CovidMetricConfig {
  id: CovidMetricId;
  /** Tab label. */
  tab: string;
  /** Chart title. */
  title: string;
  chart: CovidChartType;
  /** What the figures count, in the archive's own terms. */
  definition: string;
}

export const covidMetricConfig: CovidMetricConfig[] = [
  { id: 'cases', tab: 'Cases', title: 'Confirmed COVID-19 cases', chart: 'area', definition: 'Daily new cases by the date the sample was taken, added up for each month or year.' },
  { id: 'deaths', tab: 'Deaths', title: 'COVID-19 deaths', chart: 'line', definition: 'People who died within 28 days of a positive test, by date of death, added up for each month or year.' },
  { id: 'admissions', tab: 'Hospital admissions', title: 'Hospital admissions', chart: 'bar', definition: 'New admissions to hospital of patients with COVID-19, added up for each month or year.' },
  { id: 'vaccinations', tab: 'Vaccinations', title: 'Vaccinations (cumulative)', chart: 'line', definition: 'Cumulative number of people vaccinated, by the date the figures were published. Each point is the last published figure in the month or year.' },
  { id: 'testing', tab: 'Testing', title: 'COVID-19 testing', chart: 'area', definition: 'New confirmed positive, negative or void virus test results, by publish date, added up for each month or year.' },
];

/** Line styles that distinguish series without relying on colour alone (WCAG 1.4.1). */
export const covidSeriesStyle: Record<string, { colour: string; dash?: string }> = {
  cases: { colour: 'var(--cv-c1)' },
  deaths: { colour: 'var(--cv-c2)' },
  admissions: { colour: 'var(--cv-c3)' },
  tests: { colour: 'var(--cv-c5)' },
  first: { colour: 'var(--cv-c4)' },
  second: { colour: 'var(--cv-c3)', dash: '8 4' },
  booster: { colour: 'var(--cv-c5)', dash: '2 3' },
};

export const covidIntro = {
  heading: 'Interactive data: the pandemic in official figures',
  body: 'United Kingdom totals from the UK Health Security Agency COVID-19 Archive. Every value is a published figure; where a measure has no figure for a period, the chart leaves it blank and says why.',
};
