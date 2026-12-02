import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

export const NEW_TAB = <span className="sr-only"> (opens in a new tab)</span>;

/** External evidence link: always a new tab with noopener, announced as such. */
export function EvidenceLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="eng-evidence" href={href} target="_blank" rel="noopener noreferrer">
      {children}<ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />{NEW_TAB}
    </a>
  );
}
