import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, test } from 'node:test';
import { FEATURED_ROLE_KEY, featuredProjects, hostOf } from '../src/data/featured-projects';
import { experience } from '../src/data/experience';

describe('featured project previews', () => {
  test('uses the exact owner-supplied URLs, once each', () => {
    assert.deepEqual(featuredProjects.map((p) => p.url), [
      'https://pay-flow-acceptance-solution.vercel.app/',
      'https://hr-connect-delta.vercel.app/',
      'https://detection-monitor.vercel.app/',
      'https://media-streaming-data-platform.vercel.app/',
    ]);
    assert.equal(new Set(featuredProjects.map((p) => p.id)).size, featuredProjects.length);
    assert.deepEqual(featuredProjects.map((p) => hostOf(p.url)).length, 4);
  });
  test('every project has a title, category and description', () => {
    for (const p of featuredProjects) assert.ok(p.title && p.category && p.description, p.id);
  });
  test('a screenshot path is only listed when the real file exists', () => {
    for (const p of featuredProjects) for (const path of Object.values(p.screenshots)) {
      if (path) assert.ok(existsSync(`public${path}`), `${p.id}: missing ${path}`);
    }
  });
  test('the gallery belongs to the Freelance role that carries the Achievements text', () => {
    const role = experience.find((e) => !('roles' in e) && `${e.organisation}|${e.title}` === FEATURED_ROLE_KEY);
    assert.ok(role && 'achievements' in role && role.achievements?.startsWith('Built Detection Monitor'));
  });
});
