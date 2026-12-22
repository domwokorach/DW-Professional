import type { CareerEmployer, CareerRole, EducationEntry, Period } from '@/types';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** `p('01/2026')` → { label: 'Jan 2026', iso: '2026-01' } */
const p = (mmYyyy: string): Period => {
  const [mm, yyyy] = mmYyyy.split('/');
  return { label: `${MONTHS[Number(mm) - 1]} ${yyyy}`, iso: `${yyyy}-${mm}` };
};

/**
 * Approved professional experience, in the approved reading order. Dates overlap where the real periods overlap
 * (Freelance, Professional Development, Sky and the COVID-19 UK context entry); they are never adjusted to hide that.
 * A role with no `end` is current. A `roles` entry is one employer holding several positions, newest first.
 */
export const experience: (CareerRole | CareerEmployer)[] = [
  {
    title: 'Freelance Software Developer',
    organisation: 'Freelance',
    employmentType: 'Self-employed',
    location: 'United Kingdom',
    start: p('01/2024'),
    summary: 'Designing, developing and maintaining modern web applications across multiple domains, with a focus on scalable architecture, responsive interfaces, accessibility, reusable components and software engineering best practices.',
    bullets: [
      'Design and develop modern frontend and full-stack web applications.',
      'Build reusable enterprise UI components and design systems.',
      'Develop backend services and API integrations.',
      'Implement accessible, responsive and user-centred interfaces.',
      'Apply automated testing, code quality and software security practices.',
      'Manage version control, CI/CD workflows and cloud deployments.',
      'Maintain technical documentation and project architecture.',
      'Developed project management and news applications to improve workflow visibility and content navigation.',
    ],
    achievements: 'Built UI Digital Transformation, Enterprise React Design System, Catalogue Services, PayFlow Acceptance Solution and Media Streaming Data Platform, alongside Detection Monitor for UK transaction monitoring and AML investigations, Workspace Team with GitHub integration, Software Engineer Workspace and HR Connect (HR dashboard).',
  },
  {
    title: 'Professional Development',
    location: 'London',
    start: p('09/2024'),
    end: p('01/2026'),
    bullets: [
      'Completed frontend and full-stack development courses covering APIs, databases and software testing.',
      'Used coding challenges to debug technical issues and improve application maintainability.',
      'Earned Codecademy certifications in software development.',
    ],
  },
  {
    title: 'Software Engineer (Placement)',
    organisation: 'Sky',
    location: 'Osterley, London',
    start: p('06/2024'),
    end: p('08/2024'),
    bullets: [
      'Developed Python, React and TypeScript components for catalogue, pricing and billing; participated in Agile development, code reviews and mock testing.',
      'Integrated REST APIs with AWS-hosted microservices to improve data exchange between business applications.',
      'Demonstrated working components and automated workflows; gained Docker, Kubernetes and CI/CD experience.',
    ],
  },
  {
    title: 'COVID-19 UK',
    kind: 'context',
    location: 'United Kingdom',
    start: p('01/2020'),
    end: p('12/2023'),
    summary: 'Historical overview of the COVID-19 pandemic in the United Kingdom, supported by interactive visualisations of official public health data.',
    bullets: [],
  },
  {
    employer: 'Lloyds Banking Group',
    start: p('10/2014'),
    end: p('01/2020'),
    roles: [
      {
        title: 'Frontend Developer',
        location: 'London Bridge',
        start: p('09/2018'),
        end: p('01/2020'),
        bullets: [
          'Developed and maintained the Innovation Community event platform supporting innovation programmes and employee engagement.',
          'Improved accessibility through WCAG 2.1 AA interfaces and reduced duplicated development effort using reusable design-system components.',
          'Improved information access for 300+ students and candidates (database records); components adopted across multiple projects reduced duplication and accelerated Agile feature delivery.',
        ],
      },
      {
        title: 'Web Developer, Innovation, Architecture and Strategy',
        location: 'London Bridge',
        start: p('03/2016'),
        end: p('09/2018'),
        bullets: [
          'Designed accessible UI components, functional icons, design-system elements and UX prototypes for internal applications and youth-focused banking concepts.',
          'Created an interactive organisational map to simplify intranet navigation and help colleagues locate departments, teams, HR contacts and line managers.',
          'Improved internal knowledge discovery and streamlined manual processes through Python automation, Neo4j graph database initiatives and AI-powered search prototypes.',
        ],
      },
      {
        title: 'Software Engineer',
        location: 'Moorgate, London',
        start: p('03/2015'),
        end: p('03/2016'),
        bullets: [
          'Developed reusable, accessible UI components for Lloyds and Halifax across desktop, tablet and mobile; participated in daily stand-ups and sprint planning.',
          'Resolved defects using command-line Git, browser DevTools, code reviews and testing. Worked with DevOps to validate Jenkins builds and assess release risks.',
          'Improved application quality and maintainability; supported weekly CI/CD production releases within a group serving 10 million+ online customers and 4.5 million mobile users.',
        ],
      },
      {
        title: 'Trainee Digital Transformation',
        location: 'Moorgate, London',
        start: p('10/2014'),
        end: p('03/2015'),
        bullets: [
          'Completed an engineering apprenticeship across HR, DevOps, Mobile Engineering and Software Engineering, gaining practical team experience.',
          'Explored career pathways through team projects, practical learning and colleague feedback.',
          'Identified software engineering as the best fit for my skills, progressing into a Software Engineer role.',
        ],
      },
    ],
  },
];

/** Volunteer experience before the Lloyds Banking Group apprenticeship. */
export const earlierExperience: CareerRole[] = [
  {
    title: 'Career Development (Volunteer)',
    organisation: 'Leonard Cheshire',
    location: 'Vauxhall, London (Remote)',
    start: p('09/2013'),
    end: p('05/2014'),
    bullets: [
      'Volunteered while completing IT support and web design training with employment adviser support.',
      'Improved my CV and practised mock interviews and the STAR technique with Lloyds Banking Group.',
      'Passed apprenticeship assessments and a face-to-face interview, securing a Lloyds Banking Group apprenticeship.',
    ],
  },
  {
    title: 'Web Development Training (Volunteer)',
    organisation: 'Lion Web Vision',
    location: 'West Ham, London',
    start: p('08/2013'),
    end: p('09/2013'),
    bullets: [
      'Developed responsive WordPress layouts for a school in Brazil using HTML, CSS, images and content within a small development team.',
      'Researched WordPress setup, independently created three design concepts and refined the selected layout with manager feedback.',
      'Delivered the selected website for live preview, improving usability and gaining practical development experience.',
    ],
  },
];

/** Academic qualifications. The approved record gives years only, so no months are shown. */
export const education: EducationEntry[] = [
  {
    institution: 'Hammersmith & West London College',
    start: { label: '2005', iso: '2005' },
    end: { label: '2009', iso: '2009' },
    qualifications: ['BTEC National Diploma (MMP)', 'BTEC First Diploma (M)', 'GNVQ (M)'],
  },
];

/**
 * Certification titles from the approved profile. The HackerRank certificates are also held, with issue dates and
 * credential links, in certifications.generated.json (shown by the Certifications section). No credential links
 * or dates are recorded here for Codecademy or TypeScript, so none are shown.
 */
export const certificationGroups: { issuer: string; items: string[] }[] = [
  { issuer: 'Codecademy', items: ['React', 'Express', 'Python', 'Search Algorithms'] },
  { issuer: 'HackerRank', items: ['JavaScript', 'SQL', 'Angular', 'React', 'Software Engineer'] },
  { issuer: 'Additional', items: ['TypeScript Certification'] },
];
