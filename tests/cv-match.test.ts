import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { education, experiences } from '../src/data/experience';

// The portfolio's Employer History must match Dominic Wokorach Olanya's CV (Dominic_Wokorach_Olanya_CV.docx):
// role titles, dates, locations and responsibility wording are checked exactly. Entries that the CV does not list
// (Freelance, Professional Development) and the extra challenges/achievements/projects fields are intentionally not
// compared. Change the CV and this test together, never one without the other.
type Cv = { title: string; bullets: string[]; start: string; end: string; location: string };
const CV: Record<string, Omit<Cv, 'start' | 'end' | 'location'>> = {
  sky: { title: 'Software Engineer', bullets: [
    'Delivered Python, React and TypeScript components that enhanced catalogue, pricing, and billing workflows.',
    'Integrated REST APIs with AWS-hosted microservices improving data exchange across business applications.',
    'Contributed to cloud-native solutions deployed through Docker and Kubernetes environments.',
    'Supported high-quality software delivery through Agile collaboration, code reviews, testing, and CI/CD practices.'] },
  break: { title: 'Career Break – Travel and Personal Development', bullets: [
    'Completed international travel across North America and South Asia, gaining valuable cross-cultural experience.',
    'Developed adaptability, communication and problem-solving skills through cross-cultural experiences.',
    'Maintained technical knowledge through self-directed learning and professional development activities.'] },
  l1: { title: 'Senior Frontend Developer', bullets: [
    'Developed and maintained an enterprise event platform supporting innovation programmes and employee engagement initiatives.',
    'Improved digital accessibility through WCAG 2.1 AA-compliant user interfaces across desktop and mobile platforms.',
    'Developed reusable design-system components adopted across multiple projects, reducing duplication and accelerating feature delivery.',
    'Collaborated with cross-functional stakeholders to successfully deliver features within Agile release cycles.'] },
  l2: { title: 'Senior Web Developer, Innovation & Architecture and Strategy', bullets: [
    'Developed Python-based automation tooling that streamlined manual processes and improved operational efficiency across innovation teams.',
    'Contributed to Neo4j graph database initiatives improving internal search and knowledge discovery capabilities.',
    'Designed UX prototypes and wireframes supporting youth-focused digital banking concepts.',
    'Built AI-powered search proofs of concept that improved access to internal knowledge resources.'] },
  l3: { title: 'Junior UI Delivery and Transformation', bullets: [
    'Developed reusable frontend components supporting scalable and maintainable UI architecture.',
    'Improved application quality through performance enhancements and defect resolution.',
    'Contributed to responsive web applications supporting multiple business functions.'] },
  l4: { title: 'Trainee Digital Transformation', bullets: [
    'Completed an engineering apprenticeship, gaining cross-functional experience across DevOps, Mobile Engineering, and UI Digital Transformation.',
    'Supported digital initiatives while building strong foundations in software engineering and operational practices.',
    'Collaborated with multidisciplinary teams to gain practical experience across the software development lifecycle.'] },
  lc: { title: 'Career Developer', bullets: [
    'Completed a structured career development programme focused on building technical skills and preparing for a career in the technology sector.',
    'Gained foundational knowledge of IT support, responsive web design and digital technologies.',
    'Developed communication, problem-solving and organisational skills through professional development and practical learning activities.',
    'Established a strong foundation for career progression into software engineering and digital transformation.'] },
  lwv: { title: 'Web Development Training', bullets: [
    'Developed, enhanced and maintained WordPress websites, applying web development and content management skills.',
    'Designed and customised responsive web pages using HTML and CSS, optimising usability and cross-device compatibility.',
    'Executed website deployments, performed maintenance and resolved technical issues.',
    'Applied technical problem-solving skills and streamlined web development workflows.'] },
};

const DATES: Record<string, [string, string, string]> = {
  sky: ['2024-06', '2026-09', 'Osterley, London, United Kingdom'],
  break: ['2022-01', '2024-06', 'International'],
  l1: ['2018-09', '2020-01', 'London Bridge, London, United Kingdom'],
  l2: ['2016-03', '2018-09', 'London Bridge, London, United Kingdom'],
  l3: ['2015-03', '2016-03', 'Moorgate, London, United Kingdom'],
  l4: ['2014-10', '2015-03', 'Moorgate, London, United Kingdom'],
  lc: ['2013-09', '2014-05', 'Vauxhall, South London, United Kingdom'],
  lwv: ['2013-08', '2013-09', 'West Ham, East London'],
};

type Role = { role: string; location?: string; start: { iso: string }; end?: { iso: string }; responsibilities: string[] };
const roles: Role[] = [];
for (const e of experiences as unknown as Array<Role & { roles?: Role[] }>) { if (e.roles) roles.push(...e.roles); else roles.push(e); }
const byDates = (start: string, end: string) => roles.find((r) => r.start.iso === start && r.end?.iso === end);

describe('Employer History matches the CV', () => {
  for (const [key, cv] of Object.entries(CV)) {
    const [start, end, location] = DATES[key];
    test(`${cv.title} (${start} to ${end})`, () => {
      const r = byDates(start, end);
      assert.ok(r, `no role with the CV's dates ${start} to ${end}`);
      assert.equal(r.role, cv.title, 'title');
      assert.equal(r.location, location, 'location');
      assert.deepEqual(r.responsibilities, cv.bullets, 'responsibilities must be the CV bullets, in order, with no extras');
    });
  }

  test('education: BTEC National Diploma at Hammersmith & West London College, Sep 2005 to Jun 2009', () => {
    const e = education[0];
    assert.equal(e.start.iso, '2005-09');
    assert.equal(e.end?.iso, '2009-06');
    assert.match(e.role, /Hammersmith & West London College/);
    assert.ok(e.responsibilities.some((b) => /BTEC National Diploma/.test(b) && /DMM/.test(b)));
  });

  test('the CV roles appear newest first, then education', () => {
    const order = ['2024-06', '2022-01', '2018-09', '2016-03', '2015-03', '2014-10', '2013-09', '2013-08'];
    const seen = roles.filter((r) => order.includes(r.start.iso) && !['Freelance Software Developer', 'Professional Development'].includes(r.role)).map((r) => r.start.iso);
    assert.deepEqual(seen, order);
  });
});
