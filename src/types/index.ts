export type CoreTech = {
  name: string;
  /** Iconify id. Brands use simple-icons (or logos for multi-colour marks); concepts use tabler. */
  icon: string;
  /** Icon colour; omitted for multi-colour logos, which carry their own colours. */
  color?: string;
  /** Icon colour in dark mode (a lighter variant); falls back to `color`. */
  colorDark?: string;
};

/** A labelled group of technologies in the Skills section. */
export type TechGroup = { title: string; items: CoreTech[] };

export type Period = {
  /** Display text, e.g. "01/2026" */
  label: string;
  /** Machine-readable value for <time dateTime>, e.g. "2026-01" */
  iso: string;
};

/** One position. A role with no `end` is current. */
export type CareerRole = {
  title: string;
  /** Omitted for entries without an employer, e.g. a historical context entry. */
  organisation?: string;
  /** `context` marks a historical entry shown on the timeline that is not employment or a position held. */
  kind?: 'context';
  /** E.g. "Self-employed", shown beside the organisation. */
  employmentType?: string;
  location: string;
  start: Period;
  end?: Period;
  /** A short professional summary shown above the bullets. */
  summary?: string;
  bullets: string[];
  /** A single achievements statement, shown under its own label. */
  achievements?: string;
};

/** One employer holding several consecutive positions, newest first. */
export type CareerEmployer = {
  employer: string;
  start: Period;
  end?: Period;
  roles: CareerRole[];
};

export type EducationEntry = {
  institution: string;
  /** Years only; the approved record has no months. */
  start: Period;
  end: Period;
  qualifications: string[];
};

export type Project = {
  id: string;
  title: string;
  headline?: string;
  /** One string per paragraph. */
  description: string[];
  /** Primary label shown beside the number; one of `focus`. */
  category: string;
  focus: string[];
  tech: string[];
  /** Optional key features, listed in the expanded project view. */
  features?: string[];
  /** Hides the number and category label above the title (the Live badge, if any, stays). */
  hideLabel?: boolean;
  /** Marks an entry whose details, screenshot and link are not yet available. */
  placeholder?: boolean;
  /** Non-interactive public-facing notice for work that cannot be linked or demonstrated. */
  confidential?: boolean;
  /** Live project, opened in a new tab. */
  url?: string;
  /** Optional visible text for the live link; defaults to "View project". */
  linkLabel?: string;
  /** Optional preview screenshot shown at the top of the card (decorative; the title names the project). */
  image?: { src: string; width: number; height: number };
  /** Public source repository, opened in a new tab beside the live link. */
  sourceUrl?: string;
  /** Technology label (as listed in `tech`) to its key in the offline icon set; labels without a key render as text only. */
  techIcons?: Record<string, string>;
  /** Written case study shown in the expanded project view. One string per point. */
  caseStudy?: ProjectCaseStudy;
};

export type ProjectCaseStudy = {
  objectives: string[];
  architecture: string[];
  implementation: string[];
  challenges: string[];
};

export type Certification = {
  id: string;
  number: string;
  name: string;
  objectKey: string;
  fileType: 'pdf' | 'image';
  issuer?: string;
  technology?: string;
  category?: string;
  level?: string;
  /** ISO calendar date read from S3 object metadata. */
  issuedAt?: string;
  /** Short-lived server-generated URL for the S3 object. */
  url: string;
  /** Optional verification URL read from S3 object metadata. */
  credentialUrl?: string;
};

export type ContactInfoItem = { label: string; value: string; href?: string; /** Iconify id */ icon: string };

export type QuickFact = { label: string; value: string };

export type SocialLink = { label: string; href: string; /** Iconify id */ icon: string };
