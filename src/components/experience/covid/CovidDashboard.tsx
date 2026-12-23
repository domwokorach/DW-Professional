'use client';

import { AnimatePresence, motion } from 'motion/react';
import { Component, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { covidIntro, covidMetricConfig } from '@/data/covid-uk';
import { useMediaQuery } from '@/hooks/use-media-query';
import { useMotionAllowed } from '@/hooks/use-motion-allowed';
import {
  COVID_YEARS, covidNotes, covidPoints, covidSummary, describeCovidChart, formatCount, hasCovidData,
  type CovidDataset, type CovidGranularity, type CovidMetricId, type CovidYear,
} from '@/lib/covid-uk';
import AnimatedNumber from './AnimatedNumber';
import CovidChart from './CovidChart';
import { useCovidDataset } from './use-covid-dataset';

/** Catches a chart that fails to draw, so the rest of the timeline card stays usable. */
class ChartBoundary extends Component<{ children: ReactNode; onRetry: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="cv-state" role="alert">
        <p>The chart could not be drawn. The figures are still available in the data table below.</p>
        <button type="button" className="cv-btn" onClick={() => { this.setState({ failed: false }); this.props.onRetry(); }}>Try again</button>
      </div>
    );
  }
}

const GRANULARITIES: { value: CovidGranularity; label: string }[] = [{ value: 'monthly', label: 'Monthly' }, { value: 'yearly', label: 'Yearly' }];

function Dashboard({ data }: { data: CovidDataset }) {
  const [metricId, setMetricId] = useState<CovidMetricId>('cases');
  const [year, setYear] = useState<CovidYear>(2020);
  const [granularity, setGranularity] = useState<CovidGranularity>('monthly');
  const [boundaryKey, setBoundaryKey] = useState(0);
  const animated = useMotionAllowed();
  const phone = useMediaQuery('(max-width: 600px)');
  const uid = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const config = covidMetricConfig.find((m) => m.id === metricId) ?? covidMetricConfig[0];
  const { series } = data.metrics[metricId];
  const points = covidPoints(data, metricId, year, granularity);
  const populated = hasCovidData(points);
  const summary = covidSummary(data, metricId, year);
  const notes = covidNotes(data, metricId, year);
  const scope = granularity === 'monthly' ? `by month in ${year}` : 'by year';
  const descriptions = series.map((s) => describeCovidChart(series.length > 1 ? `${config.title}: ${s.label}` : config.title, points, s.key, granularity, year));
  const panelKey = `${metricId}-${year}-${granularity}`;

  const onTabKey = (event: KeyboardEvent, index: number) => {
    const last = covidMetricConfig.length - 1;
    const next = event.key === 'ArrowRight' ? (index === last ? 0 : index + 1) : event.key === 'ArrowLeft' ? (index === 0 ? last : index - 1) : event.key === 'Home' ? 0 : event.key === 'End' ? last : -1;
    if (next < 0) return;
    event.preventDefault();
    setMetricId(covidMetricConfig[next].id);
    tabRefs.current[next]?.focus();
  };

  const Panel = animated ? motion.div : 'div';
  const panelMotion = animated ? { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -6 }, transition: { duration: 0.25 } } : {};

  return (
    <div className="cv">
      <h4 className="cv-heading">{covidIntro.heading}</h4>
      <p className="cv-intro">{covidIntro.body}</p>

      <div className="cv-tabs" role="tablist" aria-label="COVID-19 measure">
        {covidMetricConfig.map((m, i) => (
          <button
            key={m.id}
            ref={(el) => { tabRefs.current[i] = el; }}
            type="button"
            role="tab"
            id={`${uid}-tab-${m.id}`}
            aria-selected={m.id === metricId}
            aria-controls={`${uid}-panel`}
            tabIndex={m.id === metricId ? 0 : -1}
            className="cv-tab"
            onClick={() => setMetricId(m.id)}
            onKeyDown={(e) => onTabKey(e, i)}
          >
            {m.tab}
          </button>
        ))}
      </div>

      <div className="cv-filters">
        <div className="cv-seg" role="group" aria-label="Year">
          {COVID_YEARS.map((y) => (
            <button key={y} type="button" className="cv-btn" aria-pressed={y === year} onClick={() => setYear(y)}>{y}</button>
          ))}
        </div>
        <div className="cv-seg" role="group" aria-label="View">
          {GRANULARITIES.map((g) => (
            <button key={g.value} type="button" className="cv-btn" aria-pressed={g.value === granularity} onClick={() => setGranularity(g.value)}>{g.label}</button>
          ))}
        </div>
      </div>
      {granularity === 'yearly' && <p className="cv-hint">The yearly view shows every year, 2020 to 2023. The selected year, {year}, is marked and drives the figures above the chart.</p>}

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${metricId}`} tabIndex={-1} className="cv-panel">
        <AnimatePresence mode="wait" initial={false}>
          <Panel key={panelKey} {...panelMotion}>
            <ul className="cv-counters" aria-label={`${config.title}, ${year}`}>
              {summary.map((s) => (
                <motion.li key={s.label} className="cv-counter" whileHover={animated ? { y: -2 } : undefined} transition={{ duration: 0.15 }}>
                  <span className="cv-counter__label">{s.label}</span>
                  <strong className="cv-counter__value">{s.value === null ? <span className="cv-counter__none">No figures</span> : <AnimatedNumber value={s.value} animated={animated} />}</strong>
                  <span className="cv-counter__note">{s.note}</span>
                </motion.li>
              ))}
            </ul>

            <figure className="cv-figure" aria-labelledby={`${uid}-cap`} aria-describedby={`${uid}-desc`}>
              <figcaption id={`${uid}-cap`} className="cv-caption">
                <strong>{config.title}</strong>, {scope}
                <span className="cv-caption__def">{config.definition}</span>
              </figcaption>
              <p id={`${uid}-desc`} className="sr-only">{descriptions.join(' ')}</p>
              {populated ? (
                <ChartBoundary key={boundaryKey} onRetry={() => setBoundaryKey((n) => n + 1)}>
                  <div className="cv-chart">
                    <CovidChart type={config.chart} points={points} series={series} granularity={granularity} year={year} animated={animated} label={`${config.title}, ${scope}. Use the left and right arrow keys to move between values.`} height={phone ? 240 : 320} />
                  </div>
                  <p className="cv-hint">Keyboard: focus the chart, then use the left and right arrow keys to read each value.</p>
                  {series.length > 1 && (
                    <ul className="cv-legend" aria-label="Chart legend">
                      {series.map((s) => <li key={s.key} className={`cv-legend__item cv-legend__item--${s.key}`}>{s.label}</li>)}
                    </ul>
                  )}
                </ChartBoundary>
              ) : (
                <div className="cv-state" role="status">
                  <p><strong>No figures to chart for {year}.</strong></p>
                  <p>The chart is left empty rather than showing estimated numbers.</p>
                </div>
              )}
            </figure>

            {notes.length > 0 && (
              <section className="cv-notes" aria-label="About these figures">
                <h5>About these figures</h5>
                <ul>{notes.map((n) => <li key={n}>{n}</li>)}</ul>
              </section>
            )}

            {populated && (
              <details className="cv-table">
                <summary>View the data as a table</summary>
                <div className="cv-table__scroll">
                  <table>
                    <caption>{config.title}, {scope}</caption>
                    <thead>
                      <tr><th scope="col">Period</th>{series.map((s) => <th key={s.key} scope="col">{s.label}</th>)}</tr>
                    </thead>
                    <tbody>
                      {points.map((p) => (
                        <tr key={p.key}>
                          <th scope="row">{p.longLabel}{p.partial ? <span className="cv-table__part"> (part of period: {p.days} days)</span> : null}</th>
                          {series.map((s) => <td key={s.key}>{p.values[s.key] === null ? <span className="cv-table__none">No figure published</span> : formatCount(p.values[s.key] as number)}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            )}
          </Panel>
        </AnimatePresence>
      </div>

      <p className="cv-source">
        Source: <a href={data.source.url} target="_blank" rel="noopener noreferrer">{data.source.publisher}, COVID-19 Archive data download<span className="sr-only"> (opens in a new tab)</span></a>, from the decommissioned Coronavirus (COVID-19) in the UK dashboard. {data.source.geography} figures, {data.source.from.slice(0, 4)} to {data.source.to.slice(0, 4)}.
        Contains public sector information licensed under the <a href={data.source.licenceUrl} target="_blank" rel="noopener noreferrer">{data.source.licence}<span className="sr-only"> (opens in a new tab)</span></a>.
        The archive could not be fully validated against the original dashboard.
      </p>
    </div>
  );
}

/** The dashboard with its loading and error states. Mounted by CovidContext once the card is near the viewport. */
export default function CovidDashboard({ loader }: { loader?: () => Promise<CovidDataset> }) {
  const { state, retry } = useCovidDataset(loader);
  if (state.status === 'loading') return <div className="cv cv--loading" role="status" aria-live="polite"><div className="cv-skeleton" aria-hidden="true" /><span className="sr-only">Loading COVID-19 data</span></div>;
  if (state.status === 'error') {
    return (
      <div className="cv cv-state" role="alert">
        <p><strong>The COVID-19 data could not be loaded.</strong></p>
        <p>{state.message}</p>
        <button type="button" className="cv-btn" onClick={retry}>Try again</button>
      </div>
    );
  }
  return <Dashboard data={state.data} />;
}
