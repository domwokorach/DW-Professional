'use client';

import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis, type TooltipContentProps } from 'recharts';
import type { ReactElement } from 'react';
import { covidSeriesStyle, type CovidChartType } from '@/data/covid-uk';
import { formatCount, type CovidGranularity, type CovidPoint, type CovidSeriesInfo, type CovidYear } from '@/lib/covid-uk';

const compact = new Intl.NumberFormat('en-GB', { notation: 'compact', maximumFractionDigits: 1 });
const AXIS = { fontSize: 12, fill: 'var(--text-2)' } as const;
const DURATION = 900;

type Row = { key: string; label: string; longLabel: string; partial: boolean; days: number } & Record<string, string | number | boolean | null>;

/** Tooltip with the actual figures. The chart's own live region announces it for keyboard users. */
function CovidTooltip({ active, payload, series }: Partial<TooltipContentProps> & { series: CovidSeriesInfo[] }) {
  const row = payload?.[0]?.payload as Row | undefined;
  if (!active || !row) return null;
  return (
    <div className="cv-tip">
      <p className="cv-tip__title">{row.longLabel}</p>
      {series.map((s) => (
        <p key={s.key} className="cv-tip__row">
          <span className="cv-tip__swatch" aria-hidden="true" style={{ background: covidSeriesStyle[s.key]?.colour }} />
          {s.label}: <strong>{typeof row[s.key] === 'number' ? formatCount(row[s.key] as number) : 'No figure published'}</strong>
        </p>
      ))}
      {row.partial && <p className="cv-tip__note">Part of this period only: {row.days} days published.</p>}
    </div>
  );
}

interface Props {
  type: CovidChartType;
  points: CovidPoint[];
  series: CovidSeriesInfo[];
  granularity: CovidGranularity;
  year: CovidYear;
  animated: boolean;
  /** Accessible name of the chart surface, which takes keyboard focus. */
  label: string;
  /** Fixed starting size so the chart reserves its space before it measures its container. */
  height: number;
}

/** One responsive Recharts chart. Colours are the --cv-* tokens; series differ by dash as well as colour. */
export default function CovidChart({ type, points, series, granularity, year, animated, label, height }: Props) {
  const data: Row[] = points.map((p) => ({ key: p.key, label: p.label, longLabel: p.longLabel, partial: p.partial, days: p.days, ...p.values }));
  const common = { 'aria-label': label, data, margin: { top: 8, right: 12, bottom: 4, left: 0 } };
  const motion = { isAnimationActive: animated, animationDuration: DURATION, animationEasing: 'ease-out' as const };
  const axes = [
    <CartesianGrid key="grid" stroke="var(--line)" vertical={false} />,
    <XAxis key="x" dataKey="label" tick={AXIS} tickLine={false} axisLine={{ stroke: 'var(--line)' }} interval="preserveStartEnd" minTickGap={12} />,
    <YAxis key="y" tick={AXIS} tickLine={false} axisLine={false} width={52} tickFormatter={(v: number) => compact.format(v)} />,
    <Tooltip key="tip" content={(props: TooltipContentProps) => <CovidTooltip {...props} series={series} />} cursor={{ stroke: 'var(--ink)', strokeOpacity: 0.4 }} isAnimationActive={false} />,
  ];
  // Yearly view shows every year; the selected one is marked so the year filter still has a visible effect.
  const marker: ReactElement[] = granularity === 'yearly' && type !== 'bar' ? [<ReferenceLine key="year" x={String(year)} stroke="var(--ink)" strokeDasharray="3 3" strokeOpacity={0.5} />] : [];

  let chart: ReactElement;
  if (type === 'bar') {
    chart = (
      <BarChart {...common}>
        {axes}
        {series.map((s) => (
          <Bar key={s.key} dataKey={s.key} fill={covidSeriesStyle[s.key]?.colour} radius={[3, 3, 0, 0]} {...motion}>
            {data.map((r) => <Cell key={r.key} fillOpacity={granularity === 'yearly' && r.key !== String(year) ? 0.45 : 1} />)}
          </Bar>
        ))}
      </BarChart>
    );
  } else if (type === 'area') {
    chart = (
      <AreaChart {...common}>
        <defs>
          {series.map((s) => (
            <linearGradient key={s.key} id={`cv-fill-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={covidSeriesStyle[s.key]?.colour} stopOpacity={0.45} />
              <stop offset="100%" stopColor={covidSeriesStyle[s.key]?.colour} stopOpacity={0.04} />
            </linearGradient>
          ))}
        </defs>
        {axes}
        {marker}
        {series.map((s) => <Area key={s.key} type="monotone" dataKey={s.key} stroke={covidSeriesStyle[s.key]?.colour} strokeWidth={2.5} fill={`url(#cv-fill-${s.key})`} connectNulls={false} dot={granularity === 'yearly'} {...motion} />)}
      </AreaChart>
    );
  } else {
    chart = (
      <LineChart {...common}>
        {axes}
        {marker}
        {series.map((s) => <Line key={s.key} type="monotone" dataKey={s.key} stroke={covidSeriesStyle[s.key]?.colour} strokeDasharray={covidSeriesStyle[s.key]?.dash} strokeWidth={2.5} connectNulls={false} dot={granularity === 'yearly' || points.filter((p) => p.values[s.key] !== null).length < 3} {...motion} />)}
      </LineChart>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={height} initialDimension={{ width: 640, height }}>
      {chart}
    </ResponsiveContainer>
  );
}
