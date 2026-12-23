/**
 * Live projects shown under the Freelance role's Achievements. Platform-neutral (no DOM or React) for the website.
 * Screenshots are real captures of the live URLs
 * (`npm run capture:featured`); a project whose capture is missing renders an honest "preview unavailable" frame.
 */

export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  description: string;
  /** Exact URL supplied by the owner. */
  url: string;
  /** Public repository, only where the owner has one for this project. */
  sourceUrl?: string;
  /** Public paths of real screenshots; null until a clean capture exists. */
  screenshots: { desktop: string | null; mobile: string | null };
}

export interface FeaturedImage { src: string; width: number; height: number }

export const FEATURED_DESKTOP = { width: 1440, height: 900 } as const;
export const FEATURED_MOBILE = { width: 780, height: 1688 } as const;

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'payflow-acceptance-solution',
    title: 'PayFlow Acceptance Solution',
    category: 'Fintech and Payment Solutions',
    description: 'A payment operations dashboard covering payments, merchants, connectors, analytics and reconciliation in a sandbox environment.',
    url: 'https://pay-flow-acceptance-solution.vercel.app/',
    sourceUrl: 'https://github.com/domwokorach/PayFlow-Acceptance-Solution',
    screenshots: { desktop: '/experience-projects/payflow-desktop.webp', mobile: '/experience-projects/payflow-mobile.webp' },
  },
  {
    id: 'hr-connect',
    title: 'HR Connect',
    category: 'Enterprise Applications and Human Resources',
    description: 'An HR dashboard for managing people information in one place.',
    url: 'https://hr-connect-delta.vercel.app/',
    screenshots: { desktop: null, mobile: null },
  },
  {
    id: 'detection-monitor-platform',
    title: 'Detection Monitor Platform',
    category: 'Financial Compliance, Transaction Monitoring and AML Investigations',
    description: 'An AML command center for UK transaction monitoring and investigations.',
    url: 'https://detection-monitor.vercel.app/',
    screenshots: { desktop: null, mobile: null },
  },
  {
    id: 'media-streaming-data-platform',
    title: 'Media Streaming Data Platform',
    category: 'Full-Stack Engineering, Media and Data Analytics',
    description: 'A UK television and streaming analytics dashboard over a FastAPI data service, with scheduled airtime, Ofcom statistics and audience data kept separate and labelled by source.',
    url: 'https://media-streaming-data-platform.vercel.app/',
    sourceUrl: 'https://github.com/domwokorach/media-streaming-data-platform',
    screenshots: { desktop: '/experience-projects/media-streaming-desktop.webp', mobile: '/experience-projects/media-streaming-mobile.webp' },
  },
];

/** The role whose Achievements the gallery sits under, keyed like `previewForRole`. */
export const FEATURED_ROLE_KEY = 'Freelance|Freelance Software Developer';

export const hostOf = (url: string) => new URL(url).host;
