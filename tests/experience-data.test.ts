import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { certificationGroups, earlierExperience, education, experience } from '../src/data/experience';
import type { CareerRole } from '../src/types';

const named = (name: string) => experience.find((e) => ('roles' in e ? e.employer : e.organisation ?? e.title) === name);
const range = (r: { start: { iso: string }; end?: { iso: string } }) => `${r.start.iso}..${r.end?.iso ?? 'present'}`;

describe('approved professional experience', () => {
  test('order: Freelance, Professional Development, Sky, COVID-19 UK, Lloyds Banking Group', () => {
    assert.deepEqual(
      experience.map((e) => ('roles' in e ? e.employer : e.title)),
      ['Freelance Software Developer', 'Professional Development', 'Software Engineer (Placement)', 'COVID-19 UK', 'Lloyds Banking Group'],
    );
  });

  test('dates are exactly the approved dates, with overlaps left in place', () => {
    assert.deepEqual(experience.map(range), ['2024-01..present', '2024-09..2026-01', '2024-06..2024-08', '2020-01..2023-12', '2014-10..2020-01']);
  });

  test('COVID-19 UK is a historical context entry, not employment, and the career break is gone', () => {
    const covid = named('COVID-19 UK') as CareerRole;
    assert.equal(covid.kind, 'context');
    assert.equal(covid.organisation, undefined);
    assert.equal(covid.employmentType, undefined);
    assert.equal(covid.location, 'United Kingdom');
    assert.deepEqual([covid.start.label, covid.end?.label], ['Jan 2020', 'Dec 2023']);
    assert.match(covid.summary ?? '', /Historical overview of the COVID-19 pandemic in the United Kingdom/);
    assert.deepEqual(covid.bullets, []);
    assert.equal(JSON.stringify(experience).includes('Career Break'), false);
    assert.equal(experience.filter((e) => !('roles' in e) && e.kind === 'context').length, 1);
  });

  test('Sky is a Software Engineer placement, Jun 2024 to Aug 2024, Osterley', () => {
    const sky = named('Sky') as CareerRole;
    assert.equal(sky.title, 'Software Engineer (Placement)');
    assert.equal(sky.start.label, 'Jun 2024');
    assert.equal(sky.end?.label, 'Aug 2024');
    assert.equal(sky.location, 'Osterley, London');
  });

  test('Freelance is current and carries the approved achievements', () => {
    const f = named('Freelance') as CareerRole;
    assert.equal(f.end, undefined);
    for (const name of ['Detection Monitor', 'Workspace Team', 'Software Engineer Workspace', 'HR Connect']) assert.match(f.achievements ?? '', new RegExp(name));
  });

  test('Lloyds Banking Group holds the four approved positions, newest first', () => {
    const l = named('Lloyds Banking Group');
    assert.ok(l && 'roles' in l);
    assert.deepEqual(
      l.roles.map((r) => [r.title, range(r), r.location]),
      [
        ['Frontend Developer', '2018-09..2020-01', 'London Bridge'],
        ['Web Developer, Innovation, Architecture and Strategy', '2016-03..2018-09', 'London Bridge'],
        ['Software Engineer', '2015-03..2016-03', 'Moorgate, London'],
        ['Trainee Digital Transformation', '2014-10..2015-03', 'Moorgate, London'],
      ],
    );
    assert.equal(l.start.iso, l.roles.at(-1)?.start.iso);
    assert.equal(l.end?.iso, l.roles[0].end?.iso);
  });

  test('earlier experience is volunteer work: Leonard Cheshire, then Lion Web Vision', () => {
    assert.deepEqual(earlierExperience.map((r) => [r.organisation, r.title, range(r)]), [
      ['Leonard Cheshire', 'Career Development (Volunteer)', '2013-09..2014-05'],
      ['Lion Web Vision', 'Web Development Training (Volunteer)', '2013-08..2013-09'],
    ]);
  });

  test('every role has bullets and no empty text', () => {
    const roles = [...experience.flatMap((e) => ('roles' in e ? e.roles : [e])), ...earlierExperience].filter((r) => r.kind !== 'context');
    for (const r of roles) {
      assert.ok(r.bullets.length >= 1, r.title);
      for (const b of r.bullets) assert.ok(b.trim().length > 20, `${r.title}: "${b}"`);
    }
  });

  test('education is Hammersmith & West London College, 2005 to 2009, with the approved qualifications', () => {
    assert.equal(education.length, 1);
    assert.equal(education[0].institution, 'Hammersmith & West London College');
    assert.deepEqual([education[0].start.label, education[0].end.label], ['2005', '2009']);
    assert.deepEqual(education[0].qualifications, ['BTEC National Diploma (MMP)', 'BTEC First Diploma (M)', 'GNVQ (M)']);
  });

  test('certification groups match the approved list', () => {
    assert.deepEqual(certificationGroups, [
      { issuer: 'Codecademy', items: ['React', 'Express', 'Python', 'Search Algorithms'] },
      { issuer: 'HackerRank', items: ['JavaScript', 'SQL', 'Angular', 'React', 'Software Engineer'] },
      { issuer: 'Additional', items: ['TypeScript Certification'] },
    ]);
  });
});
