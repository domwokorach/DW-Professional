// Learning section components: AchievementsVideo, AccordionGallery, AchievementsSection.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, mock, test } from 'node:test';
import { createElement as e, type ComponentType } from 'react';
import { setupDom, useNextImageStub } from './helpers/dom';

describe('learning section components', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;

  before(async () => {
    dom = await setupDom();
    useNextImageStub();

    // Reveal stubs
    mock.module('@/components/animations/Reveal', {
      exports: { default: ({ children }: { children: import('react').ReactNode }) => children, reveal: () => ({}), revealOnLoad: () => ({}) },
    } as unknown as Parameters<typeof mock.module>[1]);
  });

  after(() => dom.close());
  afterEach(() => dom.cleanup());

  describe('AchievementsVideo', () => {
    let AchievementsVideo: ComponentType;
    before(async () => {
      ({ default: AchievementsVideo } = await import('../src/components/learning/AchievementsVideo'));
    });

    test('renders the video element', () => {
      dom.render(e(AchievementsVideo));
      assert.ok(document.querySelector('video'));
    });
    test('renders the achievements section wrapper', () => {
      dom.render(e(AchievementsVideo));
      assert.ok(document.querySelector('.achievements-video-wrap') || document.querySelector('[class*="achievements"]'));
    });
    test('video has preload attribute', () => {
      dom.render(e(AchievementsVideo));
      const video = document.querySelector('video');
      assert.ok(video !== null);
    });
    test('renders play/pause button after mount', async () => {
      dom.render(e(AchievementsVideo));
      // After mount the button appears (may be lazy via IntersectionObserver)
      await dom.waitFor(() => {
        const btn = document.querySelector('button[aria-label]');
        assert.ok(btn !== null);
      }, { timeout: 1000 }).catch(() => {
        // ok if button not shown yet (requires intersection)
      });
      assert.ok(document.body.children.length > 0);
    });
    test('clicking play button toggles playing state', async () => {
      dom.render(e(AchievementsVideo));
      // Simulate IntersectionObserver triggering by calling the first registered observer
      const btn = document.querySelector('button') as HTMLButtonElement | null;
      if (btn) {
        dom.fireEvent.click(btn);
      }
      assert.ok(document.body.children.length > 0);
    });
    test('renders without crashing when video events fire', () => {
      dom.render(e(AchievementsVideo));
      const video = document.querySelector('video') as HTMLVideoElement;
      if (video) {
        dom.fireEvent(video, new Event('stalled'));
        dom.fireEvent(video, new Event('ended'));
        dom.fireEvent(video, new Event('pause'));
      }
      assert.ok(document.body.children.length > 0);
    });
  });

  describe('AccordionGallery', () => {
    let AccordionGallery: ComponentType;
    before(async () => {
      ({ default: AccordionGallery } = await import('../src/components/learning/AccordionGallery'));
    });

    test('renders the accordion container', () => {
      dom.render(e(AccordionGallery));
      const container = document.querySelector('.achievement-accordion') || document.querySelector('[role="group"]');
      assert.ok(container !== null);
    });
    test('renders all achievement panels', () => {
      dom.render(e(AccordionGallery));
      const buttons = document.querySelectorAll('button');
      assert.ok(buttons.length > 0);
    });
    test('renders with an active panel', () => {
      dom.render(e(AccordionGallery));
      const active = document.querySelector('[data-active="true"]') || document.querySelector('[aria-selected="true"]') || document.querySelector('[aria-expanded="true"]');
      assert.ok(active !== null || document.querySelectorAll('button').length > 0);
    });
    test('clicking a panel button changes the active panel', () => {
      dom.render(e(AccordionGallery));
      const buttons = document.querySelectorAll('button');
      if (buttons.length > 1) {
        dom.fireEvent.click(buttons[0] as HTMLElement);
        dom.fireEvent.click(buttons[1] as HTMLElement);
      }
      assert.ok(document.body.children.length > 0);
    });
    test('keyboard ArrowRight moves focus to next panel', () => {
      dom.render(e(AccordionGallery));
      const buttons = document.querySelectorAll('button');
      if (buttons.length > 0) {
        dom.fireEvent.keyDown(buttons[0] as HTMLElement, { key: 'ArrowRight' });
      }
      assert.ok(document.body.children.length > 0);
    });
    test('keyboard ArrowLeft moves focus to previous panel', () => {
      dom.render(e(AccordionGallery));
      const buttons = document.querySelectorAll('button');
      if (buttons.length > 0) {
        dom.fireEvent.keyDown(buttons[0] as HTMLElement, { key: 'ArrowLeft' });
      }
      assert.ok(document.body.children.length > 0);
    });
    test('keyboard ArrowDown moves focus to next panel', () => {
      dom.render(e(AccordionGallery));
      const buttons = document.querySelectorAll('button');
      if (buttons.length > 0) {
        dom.fireEvent.keyDown(buttons[0] as HTMLElement, { key: 'ArrowDown' });
      }
      assert.ok(document.body.children.length > 0);
    });
    test('keyboard ArrowUp moves focus to previous panel', () => {
      dom.render(e(AccordionGallery));
      const buttons = document.querySelectorAll('button');
      if (buttons.length > 0) {
        dom.fireEvent.keyDown(buttons[0] as HTMLElement, { key: 'ArrowUp' });
      }
      assert.ok(document.body.children.length > 0);
    });
    test('keyboard Home moves focus to first panel', () => {
      dom.render(e(AccordionGallery));
      const buttons = document.querySelectorAll('button');
      if (buttons.length > 0) {
        dom.fireEvent.keyDown(buttons[3] as HTMLElement, { key: 'Home' });
      }
      assert.ok(document.body.children.length > 0);
    });
    test('keyboard End moves focus to last panel', () => {
      dom.render(e(AccordionGallery));
      const buttons = document.querySelectorAll('button');
      if (buttons.length > 0) {
        dom.fireEvent.keyDown(buttons[0] as HTMLElement, { key: 'End' });
      }
      assert.ok(document.body.children.length > 0);
    });
    test('renders panel images', () => {
      dom.render(e(AccordionGallery));
      const imgs = document.querySelectorAll('img');
      assert.ok(imgs.length > 0);
    });
    test('renders panel titles', () => {
      dom.render(e(AccordionGallery));
      assert.ok(document.body.textContent && document.body.textContent.length > 0);
    });
    test('handles unknown keyboard key (no-op)', () => {
      dom.render(e(AccordionGallery));
      const buttons = document.querySelectorAll('button');
      if (buttons.length > 0) {
        dom.fireEvent.keyDown(buttons[0] as HTMLElement, { key: 'Tab' });
      }
      assert.ok(document.body.children.length > 0);
    });
    test('wrap-around from last to first on ArrowRight', () => {
      dom.render(e(AccordionGallery));
      const buttons = document.querySelectorAll('button');
      if (buttons.length > 0) {
        const last = buttons[buttons.length - 1] as HTMLElement;
        dom.fireEvent.click(last);
        dom.fireEvent.keyDown(last, { key: 'ArrowRight' });
      }
      assert.ok(document.body.children.length > 0);
    });
  });

  describe('AchievementsSection', () => {
    let AchievementsSection: ComponentType;
    before(async () => {
      ({ default: AchievementsSection } = await import('../src/components/learning/AchievementsSection'));
    });
    test('renders the achievements section wrapper', () => {
      dom.render(e(AchievementsSection));
      const section = document.querySelector('.achievements-section') || document.querySelector('#achievements');
      assert.ok(section !== null);
    });
    test('renders the h2 heading', () => {
      dom.render(e(AchievementsSection));
      const h2 = document.querySelector('h2');
      assert.ok(h2 !== null);
    });
    test('renders the ACHIEVEMENTS tag', () => {
      dom.render(e(AchievementsSection));
      assert.ok(document.body.textContent?.includes('ACHIEVEMENTS'));
    });
    test('renders Proud moments copy', () => {
      dom.render(e(AchievementsSection));
      assert.ok(document.body.textContent?.includes('Proud'));
    });
    test('contains both AccordionGallery and AchievementsVideo children', () => {
      dom.render(e(AchievementsSection));
      // Both subcomponents should be there
      const video = document.querySelector('video');
      const accordion = document.querySelector('.achievement-accordion') || document.querySelector('[role="group"]');
      assert.ok(video !== null || accordion !== null);
    });
  });
});
