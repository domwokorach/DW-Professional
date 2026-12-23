// The projects gallery with the real project data: selection by arrows, dots and keys, the pause toggle, and the
// details dialog (focus trap, Escape, backdrop, scroll lock, focus return), plus the card and image fallback.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { projects } from '../src/data/projects';
import { setupDom, useNextImageStub } from './helpers/dom';

describe('projects', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Carousel: typeof import('../src/components/projects/ProjectCarousel').default;
  let Section: typeof import('../src/components/projects/ProjectsSection').default;
  let Card: typeof import('../src/components/projects/ProjectCard').default;
  let Image_: typeof import('../src/components/projects/ProjectImage').default;

  before(async () => {
    dom = await setupDom();
    useNextImageStub();
    Carousel = (await import('../src/components/projects/ProjectCarousel')).default;
    Section = (await import('../src/components/projects/ProjectsSection')).default;
    Card = (await import('../src/components/projects/ProjectCard')).default;
    Image_ = (await import('../src/components/projects/ProjectImage')).default;
    window.requestAnimationFrame = (cb) => setTimeout(() => cb(0), 0) as unknown as number;
  });
  after(() => dom.close());
  afterEach(() => { dom.cleanup(); document.body.removeAttribute('style'); });

  const text = () => document.body.textContent ?? '';
  const mount = (initialIndex = 0) => dom.render(e(Carousel, { projects, initialIndex }));
  const live = () => document.querySelector('[aria-live=polite].sr-only')!.textContent ?? '';
  const region = () => dom.screen.getByRole('region', { name: 'Projects' });
  const count = projects.length;
  const dialog = () => document.querySelector<HTMLElement>('[role=dialog]');

  test('the section is a labelled landmark that opens on the first project with a screenshot', () => {
    dom.render(e(Section));
    const section = document.getElementById('projects')!;
    assert.equal(section.getAttribute('aria-labelledby'), 'projects-heading');
    const first = Math.max(0, projects.findIndex((p) => p.image));
    assert.ok(live().includes(`Project ${first + 1} of ${count}: ${projects[first].title}`));
  });
  test('the section is #projects and keeps a single #work anchor inside it for old links', () => {
    dom.render(e(Section));
    const section = document.getElementById('projects')!;
    const legacy = document.getElementById('work')!;
    assert.ok(section.contains(legacy));
    assert.equal(legacy.getAttribute('aria-hidden'), 'true');
    assert.equal(document.querySelectorAll('#work, #projects').length, 2);
  });
  test('arrows step through the projects and wrap round at both ends', () => {
    mount(0);
    assert.ok(live().includes(`Project 1 of ${count}: ${projects[0].title}`));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Previous project' }));
    assert.ok(live().includes(`Project ${count} of ${count}: ${projects[count - 1].title}`), 'wraps to the last');
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Next project' }));
    assert.ok(live().includes(`Project 1 of ${count}`), 'wraps to the first');
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Next project' }));
    assert.ok(live().includes(`Project 2 of ${count}: ${projects[1].title}`));
  });
  test('each dot selects its project and marks it as current', () => {
    mount(0);
    const dots = dom.screen.getAllByRole('button', { name: /^Show project/ });
    assert.equal(dots.length, count);
    dom.fireEvent.click(dots[3]);
    assert.ok(live().includes(`Project 4 of ${count}: ${projects[3].title}`));
    assert.equal(dom.screen.getAllByRole('button', { name: /^Show project/ })[3].getAttribute('aria-current'), 'true');
    assert.equal(document.querySelectorAll('[aria-current=true]').length, 1);
    assert.ok(dots[0].getAttribute('aria-label')!.includes(projects[0].title));
  });
  test('the keyboard moves with the arrows, Home and End while the region has focus', () => {
    mount(2);
    dom.fireEvent.keyDown(region(), { key: 'ArrowRight' });
    assert.ok(live().includes(`Project 4 of ${count}`));
    dom.fireEvent.keyDown(region(), { key: 'ArrowLeft' });
    dom.fireEvent.keyDown(region(), { key: 'ArrowLeft' });
    assert.ok(live().includes(`Project 2 of ${count}`));
    dom.fireEvent.keyDown(region(), { key: 'End' });
    assert.ok(live().includes(`Project ${count} of ${count}`));
    dom.fireEvent.keyDown(region(), { key: 'Home' });
    assert.ok(live().includes(`Project 1 of ${count}`));
    dom.fireEvent.keyDown(region(), { key: 'x' });
    assert.ok(live().includes(`Project 1 of ${count}`));
  });
  test('the pause control labels and toggles the screenshot animation', () => {
    mount();
    const toggle = () => dom.screen.getByRole('button', { name: /screenshot animation/ });
    assert.equal(toggle().getAttribute('aria-label'), 'Pause screenshot animation');
    assert.equal(toggle().getAttribute('aria-pressed'), 'false');
    dom.fireEvent.click(toggle());
    assert.equal(toggle().getAttribute('aria-label'), 'Resume screenshot animation');
    assert.equal(toggle().getAttribute('aria-pressed'), 'true');
  });
  test('the information panel shows the selected project and marks live projects', () => {
    const liveIndex = projects.findIndex((p) => p.url);
    mount(liveIndex);
    assert.equal(document.querySelector('.pcr__title')?.textContent, projects[liveIndex].title);
    assert.ok(document.querySelector('.pcr__meta .pc-live'), 'the Live badge is shown for a project with a URL');
    const noUrl = projects.findIndex((p) => !p.url);
    if (noUrl >= 0) { dom.cleanup(); mount(noUrl); assert.ok(!document.querySelector('.pcr__meta .pc-live')); }
  });

  describe('details dialog', () => {
    const open = (index = projects.findIndex((p) => p.url)) => { mount(index); dom.fireEvent.click(dom.screen.getByRole('button', { name: /View details/ })); return projects[index]; };

    test('opens as a modal dialog with the full description, features, focus areas, technologies and link', async () => {
      const p = open();
      await dom.waitFor(() => assert.ok(dialog()));
      assert.equal(dialog()!.getAttribute('aria-modal'), 'true');
      assert.ok(dialog()!.querySelector('h3')?.textContent === p.title);
      for (const para of p.description) assert.ok(dialog()!.textContent!.includes(para));
      assert.ok(dialog()!.textContent!.includes(p.focus.join(' · ')));
      for (const t of p.tech) assert.ok(dialog()!.textContent!.includes(t), t);
      if (p.features?.length) for (const f of p.features) assert.ok(dialog()!.textContent!.includes(f));
      const link = dialog()!.querySelector<HTMLAnchorElement>('a.xp-link')!;
      assert.equal(link.getAttribute('href'), p.url);
      assert.equal(link.getAttribute('target'), '_blank');
      assert.equal(link.getAttribute('rel'), 'noopener noreferrer');
      assert.match(link.getAttribute('aria-label')!, /opens in a new tab/);
      assert.equal(document.activeElement?.className, 'xp-close', 'focus starts on the close button');
      assert.equal(dom.screen.getByRole('button', { name: new RegExp(`Close ${p.title.replace(/[()]/g, '.')} details`), hidden: true }).tagName, 'BUTTON');
    });
    test('Media Streaming Data Platform shows its case study, technology icons and both links in the dialog', () => {
      const index = projects.findIndex((x) => x.id === 'media-streaming-data-platform');
      const p = open(index);
      const d = dialog()!;
      assert.deepEqual([...d.querySelectorAll('.xp-case h5')].map((h) => h.textContent), ['Objectives', 'Architecture', 'Implementation', 'Technical challenges']);
      assert.equal(d.querySelector('.xp-case')!.getAttribute('aria-labelledby'), d.querySelector('.xp-case h4')!.id);
      for (const part of Object.values(p.caseStudy!)) for (const point of part) assert.ok(d.textContent!.includes(point));
      assert.equal(d.querySelectorAll('.pc-tags .pc-tag__icon').length, Object.keys(p.techIcons!).length);
      assert.ok([...d.querySelectorAll('.pc-tag__icon')].every((i) => i.getAttribute('aria-hidden') === 'true'));
      const links = [...d.querySelectorAll<HTMLAnchorElement>('.xp-actions a')];
      assert.deepEqual(links.map((a) => a.getAttribute('href')), [p.url, p.sourceUrl]);
      assert.deepEqual(links.map((a) => a.textContent), ['Live Demo', 'Source Code']);
      assert.ok(links.every((a) => a.target === '_blank' && a.rel === 'noopener noreferrer' && /opens in a new tab/.test(a.getAttribute('aria-label')!)));
    });
    test('projects without a source repository or case study render neither', () => {
      open(projects.findIndex((x) => x.id === 'azure-devops-dashboard'));
      assert.equal(dialog()!.querySelector('.xp-case'), null);
      assert.equal(dialog()!.querySelectorAll('.xp-actions a').length, 1);
    });
    test('locks page scrolling while open and restores it on close', async () => {
      document.body.style.overflow = 'auto';
      open();
      await dom.waitFor(() => assert.equal(document.body.style.overflow, 'hidden'));
      dom.fireEvent.keyDown(dialog()!.closest('.xp-layer')!, { key: 'Escape' });
      await dom.waitFor(() => assert.equal(document.body.style.overflow, 'auto'));
    });
    test('Escape closes it and focus returns to the View details button', async () => {
      open();
      await dom.waitFor(() => assert.ok(dialog()));
      dom.fireEvent.keyDown(dialog()!.closest('.xp-layer')!, { key: 'Escape' });
      await dom.waitFor(() => assert.ok(dialog() === null), { timeout: 3000 });
      await dom.waitFor(() => assert.ok(document.activeElement === document.querySelector('[data-pcr-open]')));
    });
    test('the close button, the backdrop and the area around the panel also close it, but clicking inside does not', async () => {
      const closes = async (act: () => void) => { open(); await dom.waitFor(() => assert.ok(dialog())); act(); await dom.waitFor(() => assert.ok(dialog() === null), { timeout: 3000 }); dom.cleanup(); };
      await closes(() => dom.fireEvent.click(document.querySelector('.xp-close')!));
      await closes(() => dom.fireEvent.click(document.querySelector('.xp-backdrop')!));
      await closes(() => dom.fireEvent.click(document.querySelector('.xp-stage')!));
      open();
      await dom.waitFor(() => assert.ok(dialog()));
      dom.fireEvent.click(document.querySelector('.xp-panel__title')!);
      assert.ok(dialog());
    });
    test('Tab and Shift+Tab loop inside the dialog', async () => {
      open();
      await dom.waitFor(() => assert.ok(dialog()));
      const layer = dialog()!.closest('.xp-layer')!;
      const items = [...dialog()!.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')];
      assert.ok(items.length >= 2);
      items[items.length - 1].focus();
      dom.fireEvent.keyDown(layer, { key: 'Tab' });
      assert.ok(document.activeElement === items[0], 'Tab from the last goes to the first');
      dom.fireEvent.keyDown(layer, { key: 'Tab', shiftKey: true });
      assert.ok(document.activeElement === items[items.length - 1], 'Shift+Tab from the first goes to the last');
      (document.querySelector('[data-pcr-open]') as HTMLElement).focus();
      dom.fireEvent.keyDown(layer, { key: 'Tab' });
      assert.ok(document.activeElement === items[0], 'focus that escaped is pulled back in');
    });
    test('a project without a link has no link or Live status in its dialog', async () => {
      const noUrl = projects.findIndex((p) => !p.url);
      if (noUrl < 0) return;
      open(noUrl);
      await dom.waitFor(() => assert.ok(dialog()));
      assert.ok(dialog()!.querySelector('a.xp-link') === null);
      assert.ok(dialog()!.querySelector('.pc-live') === null);
    });
  });

  describe('ProjectCard and ProjectImage', () => {
    const base = { id: 'p1', title: 'Demo Project', description: ['First paragraph.', 'Second paragraph.'], category: 'Web', focus: ['A', 'B'], tech: ['React', 'TypeScript'] };
    test('shows number, category, description, focus areas and technologies', () => {
      dom.render(e(Card, { project: base as never, index: 4 }));
      assert.equal(document.querySelector('.pc-num')?.textContent, '05');
      assert.equal(dom.screen.getByRole('heading', { name: 'Demo Project' }).id, 'project-p1');
      assert.ok(text().includes('First paragraph.') && text().includes('A · B'));
      assert.deepEqual([...document.querySelectorAll('.pc-tags li')].map((li) => li.textContent), ['React', 'TypeScript']);
    });
    test('placeholder, confidential, hidden-label and live variants are each presented properly', () => {
      dom.render(e(Card, { project: { ...base, placeholder: true, confidential: true, hideLabel: true } as never, index: 0 }));
      assert.ok(text().includes('Details coming soon') && text().includes('Internal Project · Confidential'));
      assert.ok(document.querySelector('.pc-num') === null);
      assert.ok(document.querySelector('.pc-kicker') === null, 'a hidden label with no live link leaves no kicker');
      dom.cleanup();
      dom.render(e(Card, { project: { ...base, hideLabel: true, url: 'https://demo.example' } as never, index: 0 }));
      assert.match(document.querySelector('.pc-kicker')!.textContent!, /Category: Web/);
      assert.ok(document.querySelector('.pc-num') === null && document.querySelector('.pc-live'));
      dom.cleanup();
      dom.render(e(Card, { project: { ...base, url: 'https://demo.example', linkLabel: 'Open demo', headline: 'Fast', image: { src: '/x.png', width: 100, height: 50 } } as never, index: 0 }));
      assert.ok(document.querySelector('.pc-live') && text().includes('Fast'));
      const link = dom.screen.getByRole('link', { name: /Open demo: Demo Project live project/ });
      assert.equal(link.getAttribute('href'), 'https://demo.example');
      assert.ok(document.querySelector('.pc-shot img'));
    });
    test('a screenshot that fails to load is replaced by the title, and a project with no image renders nothing', () => {
      const withImage = { ...base, image: { src: '/missing.png', width: 100, height: 50 } };
      dom.render(e(Image_, { project: withImage as never, alt: 'Demo screenshot', sizes: '100vw' }));
      dom.fireEvent.error(document.querySelector('img')!);
      assert.ok(document.querySelector('img') === null);
      assert.equal(dom.screen.getByRole('img', { name: 'Demo screenshot' }).textContent, 'Demo Project');
      dom.cleanup();
      dom.render(e(Image_, { project: base as never, sizes: '100vw' }));
      assert.ok(document.querySelector('img') === null);
      assert.ok(document.querySelector('.xp-missing') === null);
    });
  });
});
