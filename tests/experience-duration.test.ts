import assert from 'node:assert/strict';
import test from 'node:test';
import { experience, earlierExperience } from '../src/data/experience';
import { formatDuration, monthsBetween, totalMonths } from '../src/lib/experience-duration';

const NOW = new Date('2026-11-25T12:00:00Z');
const label = (start: string, end?: string) => formatDuration(monthsBetween(start, end, NOW));

test('durations match the supplied career history', () => {
  assert.equal(label('2024-06', '2024-08'), '3 months');
  assert.equal(label('2022-01', '2024-06'), '2 years 6 months');
  assert.equal(label('2014-11', '2020-01'), '5 years 3 months');
  assert.equal(label('2018-09', '2020-01'), '1 year 5 months');
  assert.equal(label('2016-03', '2018-09'), '2 years 7 months');
  assert.equal(label('2015-03', '2016-09'), '1 year 7 months');
  assert.equal(label('2014-11', '2015-03'), '5 months');
  assert.equal(label('2013-09', '2014-05'), '9 months');
  assert.equal(label('2013-08', '2013-09'), '2 months');
  assert.equal(label('2005-09', '2009-05'), '3 years 9 months');
});

test('an active role grows from today rather than a hardcoded value', () => {
  assert.equal(monthsBetween('2024-01', undefined, NOW), 35);
  assert.equal(monthsBetween('2024-01', undefined, new Date('2026-12-01T00:00:00Z')), 36);
});

test('total experience merges overlapping periods instead of summing them', () => {
  assert.equal(totalMonths([{ start: '2024-01', end: '2024-06' }, { start: '2024-03', end: '2024-09' }]), 9);
  assert.equal(totalMonths([{ start: '2024-01', end: '2024-02' }, { start: '2024-03', end: '2024-04' }]), 4);
  assert.equal(totalMonths([{ start: '2024-01', end: '2024-02' }, { start: '2024-06', end: '2024-06' }]), 3);
  assert.equal(totalMonths([]), 0);
});

test('experience data: ongoing freelance first, Lloyds grouped once with four positions, overlaps preserved', () => {
  assert.equal(experience[0].end, undefined);
  const lloyds = experience.filter((e) => 'roles' in e);
  assert.equal(lloyds.length, 1);
  assert.equal(lloyds[0].roles.length, 4);
  // Overlaps are real (Sky and the career break sit inside Freelance dates); the merged total counts them once.
  const periods = experience.map((e) => ({ start: e.start.iso, end: e.end?.iso }));
  assert.ok(totalMonths(periods, NOW) < periods.reduce((sum, p) => sum + monthsBetween(p.start, p.end, NOW), 0));
  assert.equal(earlierExperience.length, 2);
});
