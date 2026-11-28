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

export type ExperienceImage = {
  src: string;
  fallbackSrc: string;
  originalSrc: string;
  alt: string;
  width: number;
  height: number;
};

export type ExperienceProject = {
  name: string;
  description: string;
  /** Non-interactive public-facing notice for work that cannot be linked or demonstrated. */
  visibility?: 'confidential' | 'professional-development';
  /** External project or demonstration, opened in a new tab. */
  url?: string;
  /** Optional explicit accessible name for the external action. */
  actionLabel?: string;
  /** Optional visible text for the external action; defaults to "View Project". */
  linkLabel?: string;
  /** Optional inline demonstration. MP4 is primary; a fallback asset may also be supplied. */
  video?: {
    src: string;
    fallbackSrc?: string;
    poster?: string;
    width: number;
    height: number;
  };
  /** Optional card image with an enlarged, accessible preview. */
  image?: ExperienceImage;
  /** Short category label shown above the description. */
  category?: string;
  /** Lucide icon for a rotation card (see RotationCards). */
  icon?: 'users' | 'smartphone' | 'panels' | 'workflow';
  /** Subtle gold accent for the entry that matters most to the career story. */
  featured?: boolean;
  /** Illustrative interactive or animated preview shown under this project. */
  preview?: 'html-email' | 'digital-banking-testing' | 'innovation-graph';
  /** Responsibilities, challenges and achievements specific to this project. */
  insights?: { responsibilities: string[]; challenges?: string[]; achievements?: string[] };
};

export type Experience = {
  role: string;
  company?: string;
  /** Secondary line for entries without an employer, e.g. a career break. */
  description?: string;
  location?: string;
  start: Period;
  /** Omitted for the current role. */
  end?: Period;
  /** Duties, technical contributions and day-to-day activity. */
  responsibilities: string[];
  /** Technical and business problems addressed in the role; omitted where the evidence does not support any. */
  challenges?: string[];
  /** Outcomes and contributions; never statistics unless verified. */
  achievements?: string[];
  /** Heading for `projects`, e.g. "Freelance projects"; the count is added automatically. */
  projectsLabel?: string;
  /** 'rotation' shows `projects` as icon cards (departmental rotations) instead of the numbered list. */
  projectsLayout?: 'rotation';
  projects?: ExperienceProject[];
  /** Optional image gallery displayed with this role's project group. */
  projectGallery?: ExperienceImage[];
  /** e.g. "Full-time", "Freelance". */
  employmentType?: string;
  /** e.g. "Remote", "Hybrid". */
  workplaceType?: string;
  /** Skills shown as badges; only list skills that are genuinely part of the role. */
  skills?: string[];
  /** Employer/organisation website, opened in a new tab. */
  website?: string;
  /** Verified logo asset; used instead of `mark` when supplied. */
  logo?: { src: string; alt: string };
  /** Text monogram shown where no authentic logo is available, e.g. "LBG". */
  mark?: string;
  /** Calendar or globe icon in the circle instead of the text monogram, for periods without an employer. */
  markIcon?: 'calendar' | 'globe';
  /** Shown in place of the start–end range when no verified dates exist, e.g. "Ongoing". */
  dateLabel?: string;
  /** Hides the computed duration, e.g. when the end month is not known. */
  hideDuration?: boolean;
  /** Short label for the timeline jump links; defaults to `role`. */
  navLabel?: string;
  /** Education and career breaks get their own labels instead of "Responsibilities". */
  kind?: 'education' | 'career-break';
  /** Overrides the "Responsibilities" heading, e.g. "Experience" for a career break. */
  responsibilitiesLabel?: string;
  /** Overrides the "Problems & Challenges" heading. */
  challengesLabel?: string;
  /** Overrides the "Achievements" heading. */
  achievementsLabel?: string;
  /** Overrides the aria-label for `skills`, e.g. "Transferable skills". */
  skillsLabel?: string;
  /** Illustrative interactive preview shown beneath the responsibilities and projects. */
  preview?: 'ui-transformation-terminal';
};

/** One employer holding several consecutive roles, rendered as a single expandable card. */
export type ExperienceGroup = {
  employer: string;
  logo?: { src: string; alt: string };
  mark?: string;
  employmentType: string;
  /** e.g. "Remote", "Hybrid". */
  workplaceType?: string;
  location: string;
  start: Period;
  end?: Period;
  /** Newest first. */
  roles: Experience[];
};

export type ExperienceItem = Experience | ExperienceGroup;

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
