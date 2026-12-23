// The COVID-19 UK dashboard: loading, error with retry, the five measures, year and view filters, the empty state,
// the data table, keyboard tab navigation, attribution and the reduced-motion preference.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, mock, test } from 'node:test';
import { cloneElement, createElement as e, type ComponentType, type ReactElement } from 'react';
import raw from '../src/data/covid-uk.generated.json';
import { parseCovidDataset, type CovidDataset } from '../src/lib/covid-uk';
import { setupDom } from './helpers/dom';

describe('COVID-19 UK dashboard', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Dashboard: ComponentType<{ loader?: () => Promise<CovidDataset> }>;
  const dataset = parseCovidDataset(raw);
  const ok = () => Promise.resolve(dataset);
  const text = (el: Element | null) => el?.textContent ?? '';

  before(async () => {
    dom = await setupDom();
    // jsdom has no layout, so Recharts' ResponsiveContainer would measure zero; give the chart a fixed size instead.
    const real = await import('recharts');
    mock.module('recharts', {
      exports: { ...real, ResponsiveContainer: ({ children, height }: { children: ReactElement<{ width: number; height: number }>; height: number }) => cloneElement(children, { width: 600, height }) },
    } as unknown as Parameters<typeof mock.module>[1]);
    document.documentElement.setAttribute('data-a11y-motion', 'reduced'); // counters show their value at once
    Dashboard = (await import('../src/components/experience/covid/CovidDashboard')).default;
  });
  afterEach(() => dom.cleanup());
  after(() => dom.close());

  const tab = (r: ReturnType<typeof dom.render>, name: string) => r.getByRole('tab', { name });

  test('shows a loading status, then the dashboard', async () => {
    const r = dom.render(e(Dashboard, { loader: ok }));
    assert.ok(r.getByRole('status'));
    await dom.waitFor(() => assert.ok(r.getByRole('tablist', { name: 'COVID-19 measure' })));
    assert.equal(r.getAllByRole('tab').length, 5);
    await dom.waitFor(() => assert.equal(r.container.querySelector('.cv-chart svg') !== null, true));
    r.unmount();
  });

  test('a failed load is an alert with a working retry', async () => {
    let calls = 0;
    const loader = () => (++calls === 1 ? Promise.reject(new Error('Network down')) : ok());
    const r = dom.render(e(Dashboard, { loader }));
    const alert = await dom.waitFor(() => r.getByRole('alert'));
    assert.match(text(alert), /could not be loaded/);
    assert.match(text(alert), /Network down/);
    dom.fireEvent.click(r.getByRole('button', { name: 'Try again' }));
    await dom.waitFor(() => assert.ok(r.getByRole('tablist')));
    assert.equal(calls, 2);
    r.unmount();
  });

  test('a validation failure is reported, not drawn', async () => {
    const r = dom.render(e(Dashboard, { loader: () => Promise.reject(new Error('COVID-19 dataset: "cases" 2020-01 is not a published count')) }));
    assert.match(text(await dom.waitFor(() => r.getByRole('alert'))), /not a published count/);
    r.unmount();
  });

  test('cases 2020 shows the published total, the definition, the notes and the source', async () => {
    const r = dom.render(e(Dashboard, { loader: ok }));
    await dom.waitFor(() => assert.ok(r.getByRole('tablist')));
    assert.equal(tab(r, 'Cases').getAttribute('aria-selected'), 'true');
    assert.match(text(r.container.querySelector('.cv-counter')), /2,689,666/);
    assert.match(text(r.container.querySelector('.cv-notes')), /start on 11 January 2020/);
    const source = r.getByRole('link', { name: /UK Health Security Agency/ });
    assert.match(source.getAttribute('href') ?? '', /^https:\/\/ukhsa-dashboard\.data\.gov\.uk\//);
    assert.ok(r.getByRole('link', { name: /Open Government Licence/ }));
    assert.match(text(r.container.querySelector('.cv-source')), /Contains public sector information/);
    r.unmount();
  });

  test('the table gives every month with its figure, and marks unpublished ones', async () => {
    const r = dom.render(e(Dashboard, { loader: ok }));
    await dom.waitFor(() => assert.ok(r.getByRole('tablist')));
    const table = r.getByRole('table', { name: /Confirmed COVID-19 cases, by month in 2020/ });
    assert.equal(table.querySelectorAll('tbody tr').length, 12);
    assert.equal(table.querySelectorAll('th[scope="row"]').length, 12);
    dom.fireEvent.click(r.getByRole('button', { name: '2022' }));
    await dom.waitFor(() => assert.match(text(r.container.querySelector('.cv-table tbody')), /No figure published/));
    r.unmount();
  });

  test('2023 has no UK-wide cases: an explained empty state, no chart and no table', async () => {
    const r = dom.render(e(Dashboard, { loader: ok }));
    await dom.waitFor(() => assert.ok(r.getByRole('tablist')));
    dom.fireEvent.click(r.getByRole('button', { name: '2023' }));
    await dom.waitFor(() => assert.match(text(r.getByRole('status')), /No figures to chart for 2023/));
    assert.equal(r.container.querySelector('.cv-chart'), null);
    assert.equal(r.container.querySelector('.cv-table'), null);
    assert.match(text(r.container.querySelector('.cv-counter')), /No figures/);
    assert.match(text(r.container.querySelector('.cv-notes')), /19 May 2022/);
    r.unmount();
  });

  test('every measure draws its own chart type and legend', async () => {
    const r = dom.render(e(Dashboard, { loader: ok }));
    await dom.waitFor(() => assert.ok(r.getByRole('tablist')));
    dom.fireEvent.click(r.getByRole('button', { name: '2021' })); // every measure has figures for 2021
    const expected: [string, string][] = [['Cases', '.recharts-area'], ['Deaths', '.recharts-line'], ['Hospital admissions', '.recharts-bar'], ['Vaccinations', '.recharts-line'], ['Testing', '.recharts-area']];
    for (const [name, selector] of expected) {
      dom.fireEvent.click(tab(r, name));
      await dom.waitFor(() => assert.equal(r.container.querySelector(`.cv-chart ${selector}`) !== null, true, name));
    }
    assert.equal(r.container.querySelectorAll('.cv-legend li').length, 0);
    dom.fireEvent.click(tab(r, 'Vaccinations'));
    await dom.waitFor(() => assert.equal(r.container.querySelectorAll('.cv-legend li').length, 3));
    assert.match(text(r.container.querySelector('.cv-notes')), /publish date/);
    r.unmount();
  });

  test('the yearly view explains itself and lists the four years', async () => {
    const r = dom.render(e(Dashboard, { loader: ok }));
    await dom.waitFor(() => assert.ok(r.getByRole('tablist')));
    dom.fireEvent.click(r.getByRole('button', { name: 'Yearly' }));
    await dom.waitFor(() => assert.match(text(r.container), /The yearly view shows every year/));
    assert.equal(r.getByRole('button', { name: 'Yearly' }).getAttribute('aria-pressed'), 'true');
    assert.equal(r.getByRole('table').querySelectorAll('tbody tr').length, 4);
    r.unmount();
  });

  test('tabs move with the arrow, Home and End keys and keep one tab in the tab order', async () => {
    const r = dom.render(e(Dashboard, { loader: ok }));
    await dom.waitFor(() => assert.ok(r.getByRole('tablist')));
    dom.fireEvent.keyDown(tab(r, 'Cases'), { key: 'ArrowRight' });
    assert.equal(tab(r, 'Deaths').getAttribute('aria-selected'), 'true');
    dom.fireEvent.keyDown(tab(r, 'Deaths'), { key: 'End' });
    assert.equal(tab(r, 'Testing').getAttribute('aria-selected'), 'true');
    dom.fireEvent.keyDown(tab(r, 'Testing'), { key: 'ArrowRight' });
    assert.equal(tab(r, 'Cases').getAttribute('aria-selected'), 'true');
    dom.fireEvent.keyDown(tab(r, 'Cases'), { key: 'ArrowLeft' });
    assert.equal(tab(r, 'Testing').getAttribute('aria-selected'), 'true');
    dom.fireEvent.keyDown(tab(r, 'Testing'), { key: 'Home' });
    assert.equal(tab(r, 'Cases').getAttribute('aria-selected'), 'true');
    dom.fireEvent.keyDown(tab(r, 'Cases'), { key: 'x' });
    assert.equal(r.getAllByRole('tab').filter((t) => t.getAttribute('tabindex') === '0').length, 1);
    r.unmount();
  });

  test('the chart is a labelled figure with a screen-reader description', async () => {
    const r = dom.render(e(Dashboard, { loader: ok }));
    await dom.waitFor(() => assert.ok(r.getByRole('tablist')));
    const figure = r.getByRole('figure');
    assert.match(text(r.container.querySelector(`#${figure.getAttribute('aria-labelledby')}`)), /Confirmed COVID-19 cases, by month in 2020/);
    assert.match(text(r.container.querySelector(`#${figure.getAttribute('aria-describedby')}`)), /periods are published, from January 2020/);
    assert.match(text(r.container), /arrow keys/);
    r.unmount();
  });

  test('with motion allowed the counter keeps the final figure in text for assistive technology', async () => {
    document.documentElement.removeAttribute('data-a11y-motion');
    const r = dom.render(e(Dashboard, { loader: ok }));
    await dom.waitFor(() => assert.ok(r.getByRole('tablist')));
    assert.equal(r.container.querySelector('.cv-counter__value .sr-only')?.textContent, '2,689,666');
    assert.equal(r.container.querySelector('.cv-counter__value [aria-hidden="true"]') !== null, true);
    r.unmount();
    document.documentElement.setAttribute('data-a11y-motion', 'reduced');
  });
});
