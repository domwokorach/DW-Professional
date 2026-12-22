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
    assert.ok(role && 'achievements' in role && role.achievements?.includes('Detection Monitor'));
  });
});

describe('freelance software developer experience', () => {
  const role = experience.find((e) => !('roles' in e) && `${e.organisation}|${e.title}` === FEATURED_ROLE_KEY);

  test('is self-employed in the United Kingdom from January 2024 to present', () => {
    assert.ok(role && !('roles' in role));
    assert.equal(role.employmentType, 'Self-employed');
    assert.equal(role.location, 'United Kingdom');
    assert.equal(role.start.iso, '2024-01');
    assert.equal(role.end, undefined);
    assert.ok(role.summary && role.bullets.length >= 7);
  });

  test('presents the five freelance projects once each, with a live link and a source link where public', async () => {
    const { projects } = await import('../src/data/projects');
    const live: Record<string, string> = {
      'ui-digital-transformation': 'https://ui-digital-transformation.vercel.app/',
      'enterprise-react-design-system': 'https://enterprise-react-design-system.vercel.app/',
      'catalogue-services': 'https://catalogue-services.vercel.app/',
      'payflow-acceptance-solution-app': 'https://pay-flow-acceptance-solution.vercel.app/',
      'media-streaming-data-platform': 'https://media-streaming-data-platform.vercel.app/',
    };
    for (const [id, url] of Object.entries(live)) {
      const matches = projects.filter((p) => p.id === id);
      assert.equal(matches.length, 1, `${id} appears once`);
      assert.equal(matches[0].url, url);
      assert.match(matches[0].sourceUrl ?? '', /^https:\/\/github\.com\/domwokorach\//);
      assert.ok(matches[0].image && existsSync(`public${matches[0].image.src}`), `${id} has a real screenshot`);
    }
    assert.equal(projects.filter((p) => /^PayFlow/.test(p.title)).length, 1);
  });
});
