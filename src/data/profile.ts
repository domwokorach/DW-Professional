/**
 * Approved professional profile. The single source for the About copy, site and social metadata, JSON-LD,
 * the GitHub bio, so wording is never maintained in more than one place.
 */
export const profile = {
  name: 'Dominic Wokorach Olanya',
  /** Display name used in the hero and About heading. */
  shortName: 'DOMINIC',
  jobTitle: 'Software Developer',
  location: 'London, United Kingdom',
  headline: 'Software Developer | Frontend & Full-Stack Development | React, TypeScript, Next.js & Python | Accessibility, UI/UX & CI/CD',
  /** Paragraphs, in reading order. */
  summary: [
    'Software Developer with experience in frontend engineering, digital transformation, accessible web applications and full-stack development.',
    'Experienced in building responsive, user-focused applications using React, TypeScript, JavaScript, Next.js and Python, with practical experience in REST APIs, AWS microservices, design systems, software testing and CI/CD workflows.',
    'Professional experience includes software engineering and digital innovation at Sky and Lloyds Banking Group, alongside freelance software development since January 2024 across enterprise design systems, backend services, payment platforms, transaction monitoring, HR dashboards and media streaming applications.',
    'Focused on accessibility, application performance, maintainable architecture, user experience and continuous professional development.',
  ],
  /** GitHub profile bio. GitHub's limit is 160 characters; checked in tests/profile-data.test.ts. */
  githubBio: 'Software Developer | React, TypeScript, Next.js & Python | Accessible web applications, full-stack development, UI/UX & CI/CD.',
  links: {
    linkedin: 'https://www.linkedin.com/in/dominic-w-3673523b/',
    github: 'https://github.com/domwokorach',
    portfolio: 'https://www.dominicwokorach.me',
  },
} as const;

/** Short search/social description (a trimmed form of the summary, same facts). */
export const profileDescription =
  'Freelance Software Developer in the UK: accessible frontend and full-stack applications, design systems, Python backends, payment and media platforms. Previously Sky and Lloyds Banking Group.';
