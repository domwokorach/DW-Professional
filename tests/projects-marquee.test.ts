import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, test } from 'node:test';
import { stackIcons } from '../src/data/stack-icons';
import { projects } from '../src/data/projects';
import { buildMarqueeColumns, latestIntersecting, marqueeConfig } from '../src/components/projects/marquee-config';

describe('projects data', () => {
  test('eleven projects in the approved order', () => {
    assert.deepEqual(projects.map((p) => p.title), [
      'Telecom Customer Portal',
      'PayFlow Acceptance Solution Platform',
      'Detection Monitor Platform',
      'Human Resource Platform',
      'UI Digital Transformation',
      'Enterprise React Design System',
      'PayFlow Acceptance Solution',
      'Azure DevOps Dashboard',
      'British Streaming — Web App, iOS & Android',
      'Catalogue Services',
      'Media Streaming Data Platform',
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

describe('Media Streaming Data Platform entry', () => {
  const p = projects.find((x) => x.id === 'media-streaming-data-platform');
  test('links the exact live application and public source repository, with a real screenshot', () => {
    assert.ok(p);
    assert.equal(p.url, 'https://media-streaming-data-platform.vercel.app/');
    assert.equal(p.sourceUrl, 'https://github.com/domwokorach/media-streaming-data-platform');
    assert.equal(p.category, 'Full-Stack Engineering, Media & Data Analytics');
    assert.equal(p.linkLabel, 'Live Demo');
    assert.ok(p.image && existsSync(`public${p.image.src}`));
  });
  test('lists only technologies confirmed in the source repository, each icon key present in the offline icon set', () => {
    assert.ok(p);
    assert.deepEqual(p.tech, ['React', 'TypeScript', 'Python', 'FastAPI', 'Tailwind CSS', 'Recharts', 'AWS Lambda', 'Docker', 'GitHub Actions', 'Vercel']);
    for (const [label, key] of Object.entries(p.techIcons ?? {})) {
      assert.ok(p.tech.includes(label), `${label} is a listed technology`);
      assert.ok(key in stackIcons, `${key} exists in the icon set`);
    }
  });
  test('has a case study with objectives, architecture, implementation and challenges', () => {
    assert.ok(p?.caseStudy);
    for (const part of ['objectives', 'architecture', 'implementation', 'challenges'] as const) assert.ok(p.caseStudy[part].length >= 3, part);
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
