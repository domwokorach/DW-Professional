'use client';

import dynamic from 'next/dynamic';
import { useRef } from 'react';
import { useOnScreen } from '@/hooks/use-on-screen';

// Recharts and the dataset are one chunk that loads only once the card is near the viewport. The skeleton reserves
// the dashboard's height, so nothing shifts when it arrives.
const Skeleton = () => <div className="cv cv--loading" role="status"><div className="cv-skeleton" aria-hidden="true" /><span className="sr-only">Loading COVID-19 data</span></div>;
const Dashboard = dynamic(() => import('./CovidDashboard'), { loading: Skeleton });

/** The COVID-19 UK dashboard inside its timeline card. */
export default function CovidContext() {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useOnScreen(ref, { rootMargin: '300px', once: true });
  return <div ref={ref} className="cv-mount">{seen ? <Dashboard /> : <Skeleton />}</div>;
}
