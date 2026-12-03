'use client';

import { useRef, useState } from 'react';
import {
  PAGE_SPEED_AUDITS, PAGE_SPEED_CATEGORIES, PAGE_SPEED_DEVICES, PAGE_SPEED_REPORT, PAGE_SPEED_URL,
  type PageSpeedDevice, type PageSpeedReport, type PageSpeedResult,
} from '@/lib/engineering/pagespeed';
import StatusPill from './StatusPill';

const STATE_LABELS = {
  fresh: 'Newly retrieved',
  cached: 'Cached result',
  stale: 'Cached result · latest attempt failed',
  unavailable: 'Analysis unavailable',
  not_configured: 'PageSpeed Insights is not configured',
};

const utc = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'long', timeZone: 'UTC' });

function Score({ value }: { value?: number }) {
  if (value === undefined) return 'Not reported';
  const band = value >= 90 ? 'Good' : value >= 50 ? 'Needs improvement' : 'Poor';
  return <><span>{value} / 100</span>{' '}<StatusPill state={value >= 90 ? 'passed' : value >= 50 ? 'pending' : 'failed'} label={band} /></>;
}

function DeviceReport({ device, result }: { device: PageSpeedDevice; result?: PageSpeedResult }) {
  const run = result?.run;
  return (
    <div className="eng-pagespeed__device">
      <h4>{device === 'mobile' ? 'Mobile' : 'Desktop'}</h4>
      {result && <p>{STATE_LABELS[result.state]}</p>}
      <p>Analysed at {run ? <time dateTime={run.analysedAt}>{utc.format(new Date(run.analysedAt))}</time> : 'Not reported'}</p>
      <dl>
        {Object.keys(PAGE_SPEED_CATEGORIES).map((key) => {
          const category = key as keyof typeof PAGE_SPEED_CATEGORIES;
          return <div key={category}><dt>{PAGE_SPEED_CATEGORIES[category]}</dt><dd><Score value={run?.scores[category]} /></dd></div>;
        })}
        {Object.keys(PAGE_SPEED_AUDITS).map((key) => {
          const audit = key as keyof typeof PAGE_SPEED_AUDITS;
          return <div key={audit}><dt>{PAGE_SPEED_AUDITS[audit]}</dt><dd>{run?.audits[audit] ?? 'Not reported'}</dd></div>;
        })}
      </dl>
    </div>
  );
}

export default function PageSpeedPanel() {
  const [open, setOpen] = useState(false);
  const [report, setReport] = useState<PageSpeedReport>();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const pending = useRef(false);

  async function refresh() {
    if (pending.current) return;
    pending.current = true;
    setLoading(true);
    setMessage('Checking PageSpeed Insights…');
    try {
      const response = await fetch('/api/engineering/pagespeed', { cache: 'no-store' });
      if (response.status === 429) {
        setMessage('Too many refresh requests. Wait one minute and try again.');
        return;
      }
      if (!response.ok) throw new Error('PageSpeed request failed.');
      const data: PageSpeedReport = await response.json();
      setReport(data);
      setMessage(`Mobile: ${STATE_LABELS[data.mobile.state]}. Desktop: ${STATE_LABELS[data.desktop.state]}.`);
    } catch {
      setMessage('PageSpeed Insights could not be refreshed.');
    } finally {
      setLoading(false);
      pending.current = false;
    }
  }

  return (
    <details className="eng-pagespeed" onToggle={(event) => {
      const expanded = event.currentTarget.open;
      setOpen(expanded);
      if (expanded && !report) void refresh();
    }}>
      <summary>Google PageSpeed Insights · production website</summary>
      {open && (
        <>
          <p>Google Lighthouse lab results for {PAGE_SPEED_URL}. GitHub Lighthouse CI reports separate build results.</p>
          <div className="eng-pagespeed__actions">
            <button type="button" className="eng-refresh" disabled={loading} onClick={refresh} aria-label="Refresh PageSpeed Insights">Refresh</button>
            <a className="eng-link" href={PAGE_SPEED_REPORT} target="_blank" rel="noopener noreferrer">
              View PageSpeed Insights Report<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <p role="status" className="eng-pagespeed__status">{message}</p>
          <div className="eng-pagespeed__grid" aria-busy={loading}>
            {PAGE_SPEED_DEVICES.map((device) => <DeviceReport key={device} device={device} result={report?.[device]} />)}
          </div>
        </>
      )}
    </details>
  );
}
