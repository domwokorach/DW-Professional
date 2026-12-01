'use client';

import { ArrowUpRight, Clock, type LucideIcon } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';
import type { BrandName } from '@/data/brand-icons';
import { formatWhen } from '@/lib/engineering/format';
import type { CheckState } from '@/lib/engineering/types';
import BrandMark from './BrandMark';
import StatusPill from './StatusPill';

export const NEW_TAB = <span className="sr-only"> (opens in a new tab)</span>;

export function EvidenceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="eng-evidence" href={href} target="_blank" rel="noopener noreferrer">
      {children}<ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />{NEW_TAB}
    </a>
  );
}

interface Props {
  icon: LucideIcon;
  /** Official brand mark to show instead of `icon`; `icon` stays the fallback if the mark is missing. */
  brand?: BrandName;
  title: string;
  /** Omit for cards that report a fact rather than a pass/fail result. */
  state?: CheckState | 'checking';
  stale?: boolean;
  /** Exact state wording; defaults to the generic label for `state`. */
  label?: string;
  when?: string | null;
  whenLabel?: string;
  evidence?: { href: string; label: string } | null;
  index?: number;
  children: ReactNode;
}

/** One Live status card: icon, heading, the real state as text, supporting facts, timestamp and evidence. */
export default function StatusCard({ icon: Icon, brand, title, state, stale, label, when, whenLabel = 'Reported', evidence, index = 0, children }: Props) {
  const reduced = useReducedMotion();
  return (
    <motion.li
      className={`eng-stat${state ? ` eng-stat--${state}` : ''}`}
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: Math.min(index, 6) * 0.04, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="eng-stat__head">
        <span className="eng-stat__icon" aria-hidden="true">
          {brand ? <BrandMark name={brand} fallback={Icon} size={18} /> : <Icon size={18} strokeWidth={1.6} />}
        </span>
        <h4 className="eng-stat__title">{title}</h4>
        {state && <StatusPill state={state} stale={stale} label={label} />}
      </div>
      <div className="eng-stat__body">
        {children}
        {state === 'checking' && <><span className="eng-skeleton" aria-hidden="true" /><span className="eng-skeleton" aria-hidden="true" style={{ width: '60%', marginTop: 8 }} /></>}
      </div>
      {(when || evidence) && (
        <div className="eng-stat__foot">
          {when ? (
            <span className="eng-stat__when"><Clock size={13} strokeWidth={1.6} aria-hidden="true" /><span className="sr-only">{whenLabel}: </span>{formatWhen(when)}</span>
          ) : <span />}
          {evidence && <EvidenceLink href={evidence.href}>{evidence.label}</EvidenceLink>}
        </div>
      )}
    </motion.li>
  );
}
