import { ExternalLink } from 'lucide-react';
import TechIcon from '@/components/ui/TechIcon';

export interface ProjectActionsProps {
  /** Project title, spoken after each link so several "Live demo" links on a page stay distinguishable. */
  title: string;
  /** Exact URL of the live project; no "Live demo" link without it. */
  liveUrl?: string;
  /** Public repository; no "Source code" link without it. */
  sourceUrl?: string;
  className?: string;
}

/**
 * The links under every project: Live demo and Source code, side by side as quiet text links. Both open in a new tab.
 * The visible text comes first in each accessible name (SC 2.5.3). Renders nothing when a project has neither link.
 * (lucide-react no longer ships brand icons, so the GitHub mark comes from the offline simple-icons set.)
 */
export default function ProjectActions({ title, liveUrl, sourceUrl, className }: ProjectActionsProps) {
  if (!liveUrl && !sourceUrl) return null;
  return (
    <ul className={`pact${className ? ` ${className}` : ''}`} role="list" aria-label={`${title} links`}>
      {liveUrl && (
        <li>
          <a className="pact__link" href={liveUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="pact__icon" size={15} strokeWidth={1.8} aria-hidden="true" />
            <span>Live demo</span>
            <span className="sr-only">: {title} (opens in a new tab)</span>
          </a>
        </li>
      )}
      {sourceUrl && (
        <li>
          <a className="pact__link" href={sourceUrl} target="_blank" rel="noopener noreferrer">
            <TechIcon icon="simple-icons:github" fallback="GH" className="pact__icon" />
            <span>Source code</span>
            <span className="sr-only">: {title} on GitHub (opens in a new tab)</span>
          </a>
        </li>
      )}
    </ul>
  );
}
