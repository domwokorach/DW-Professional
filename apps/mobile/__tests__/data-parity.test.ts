import { achievements, contactInfo, education, experiences, projects, socialLinks } from '~/lib/data';
import { localImages } from '~/lib/images';
import { projects as webProjects } from '@/data/projects';

// The website is the reference for content: the native app must expose exactly the same records.
describe('shared portfolio data', () => {
  it('lists all eight projects, identical to the website', () => {
    expect(projects).toHaveLength(8);
    expect(projects.map((p) => p.title)).toEqual(webProjects.map((p) => p.title));
  });

  it('has no duplicate project titles', () => {
    const titles = projects.map((p) => p.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('only links to https project URLs', () => {
    for (const p of projects) if (p.url) expect(p.url).toMatch(/^https:\/\//);
  });

  it('bundles a local image for every project image the website references', () => {
    for (const p of projects) if (p.image) expect(localImages[p.image.src]).toBeDefined();
  });

  it('keeps experience, education, achievements and social data populated', () => {
    expect(experiences.length).toBeGreaterThan(0);
    expect(education.length).toBeGreaterThan(0);
    expect(achievements.length).toBeGreaterThan(0);
    expect(socialLinks.length).toBeGreaterThan(0);
    expect(contactInfo).toBeDefined();
  });

  it('uses safe external URLs for social links', () => {
    for (const s of socialLinks) expect(s.href).toMatch(/^(https:\/\/|mailto:)/);
  });
});
