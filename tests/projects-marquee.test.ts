import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, test } from 'node:test';
import { projects } from '../src/data/projects';
import { buildMarqueeColumns, latestIntersecting, marqueeConfig } from '../src/components/projects/marquee-config';

describe('projects data', () => {
  test('eleven projects in the approved order', () => {
    assert.deepEqual(projects.map((p) => p.title), [
      'Telecom Customer Portal',
      'PayFlow Acceptance Solution Platform',
      'Detection Monitor Platform',
      'HR Connect Dashboard',
      'Meridian Digital Banking',
      'UI Digital Transformation',
      'Enterprise React Design System',
      'PayFlow Acceptance Solution',
      'Azure DevOps Dashboard',
      'British Streaming — Web App, iOS & Android',
      'Catalogue Services',
    ]);
    assert.equal(new Set(projects.map((p) => p.id)).size, projects.length);
    assert.equal(projects.length, 11);
  });
  test('Catalogue Services links the exact live demo, with a real screenshot and only verified technologies', () => {
    const p = projects.find((x) => x.id === 'catalogue-services');
    assert.ok(p);
    assert.equal(p.url, 'https://catalogue-services.vercel.app/');
    assert.equal(p.category, 'Python & Backend Engineering');
    assert.equal(p.linkLabel, 'Live Demo');
    assert.deepEqual(p.tech, ['Python', 'REST API', 'Playwright', 'GitHub Actions', 'Docker']);
    assert.ok(p.image && existsSync(`public${p.image.src}`));
  });
});

describe('removed project', () => {
  test('The Daily Wire News is gone from the data and its screenshot is deleted', () => {
    assert.ok(!projects.some((p) => /daily wire/i.test(`${p.id} ${p.title}`)));
    assert.equal(existsSync('public/projects/the-daily-wire.webp'), false);
  });
});

describe('3D marquee columns', () => {
  const columns = buildMarqueeColumns(projects);
  const tiles = columns.flat();
  test('fills every column using only real screenshots of existing projects', () => {
    assert.equal(columns.length, marqueeConfig.columns);
    for (const t of tiles) {
      const p = projects.find((x) => x.id === t.projectId);
      assert.ok(p?.image, `${t.projectId} has a screenshot`);
      assert.equal(t.src, p.image.src);
      assert.ok(existsSync(`public${t.src}`), `${t.src} exists`);
    }
  });
  test('repeated screenshots do not count as extra projects', () => {
    const primary = tiles.filter((t) => t.primary);
    assert.equal(primary.length, new Set(tiles.map((t) => t.projectId)).size);
    assert.equal(primary.length, projects.filter((p) => p.image).length);
  });
  test('no screenshots yields no marquee', () => {
    assert.deepEqual(buildMarqueeColumns(projects.map(({ image: _i, ...p }) => p)), []);
  });
});

describe('marquee visibility', () => {
  test('a batch of queued observer entries resolves to the newest one, not the oldest', () => {
    assert.equal(latestIntersecting([{ isIntersecting: false }, { isIntersecting: true }]), true);
    assert.equal(latestIntersecting([{ isIntersecting: true }, { isIntersecting: false }]), false);
  });
  test('a single entry is used as it is and an empty batch changes nothing', () => {
    assert.equal(latestIntersecting([{ isIntersecting: true }]), true);
    assert.equal(latestIntersecting([]), null);
  });
});
