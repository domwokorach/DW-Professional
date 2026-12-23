// Site chrome: the header (desktop nav, compact menu, active-section tracking, scroll behaviour) and the footer.
// matchMedia and IntersectionObserver are controllable so the tests can switch width and scroll position.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { setupDom } from './helpers/dom';

describe('site layout', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Header: typeof import('../src/components/layout/SiteHeader').default;
  let Footer: typeof import('../src/components/layout/AppFooter').default;
  let consent: typeof import('../src/lib/consent');
  let navItems: readonly string[];

  // Controllable environment.
  const queries = new Set<{ query: string; listeners: Set<() => void>; mq: { matches: boolean } }>();
  let compact = false;
  let reduced = false;
  const scrolls: Array<{ el: string; behavior?: string }> = [];
  const topScrolls: Array<Record<string, unknown>> = [];
  let observer: ((entries: unknown[]) => void) | null = null;
  const observed: string[] = [];

  before(async () => {
    dom = await setupDom();
    (window as unknown as Record<string, unknown>).matchMedia = (query: string) => {
      const entry = { query, listeners: new Set<() => void>(), mq: { matches: false } };
      const mq = {
        get matches() { return /reduced-motion/.test(query) ? reduced : compact; },
        media: query, onchange: null,
        addEventListener: (_: string, fn: () => void) => entry.listeners.add(fn),
        removeEventListener: (_: string, fn: () => void) => entry.listeners.delete(fn),
        addListener() {}, removeListener() {}, dispatchEvent: () => false,
      };
      entry.mq = mq as { matches: boolean };
      queries.add(entry);
      return mq;
    };
    (globalThis as Record<string, unknown>).matchMedia = (window as unknown as { matchMedia: unknown }).matchMedia;
    class FakeIO {
      constructor(cb: (entries: unknown[]) => void) { observer = cb; }
      observe(el: Element) { observed.push(el.id); }
      unobserve() {} disconnect() {} takeRecords() { return []; }
    }
    (globalThis as Record<string, unknown>).IntersectionObserver = FakeIO;
    (window as unknown as Record<string, unknown>).scrollTo = (o: Record<string, unknown>) => { topScrolls.push(o); };
    window.HTMLElement.prototype.scrollIntoView = function (this: HTMLElement, o?: ScrollIntoViewOptions) { scrolls.push({ el: this.id, behavior: o?.behavior }); };
    Header = (await import('../src/components/layout/SiteHeader')).default;
    Footer = (await import('../src/components/layout/AppFooter')).default;
    consent = await import('../src/lib/consent');
    navItems = (await import('../src/config')).navItems;
  });
  after(() => dom.close());
  afterEach(() => {
    dom.cleanup(); document.body.innerHTML = ''; compact = false; reduced = false; scrolls.length = 0; topScrolls.length = 0;
    observed.length = 0; observer = null; window.localStorage.clear();
  });

  const sections = () => navItems.forEach((n) => { const s = document.createElement('section'); s.id = n.toLowerCase(); document.body.append(s); });
  const setCompact = (value: boolean) => { compact = value; queries.forEach((q) => q.listeners.forEach((fn) => fn())); };
  const toggle = () => dom.screen.getByRole('button', { name: /navigation menu/, hidden: true }) as HTMLButtonElement;
  const panel = () => document.getElementById('site-menu')!;

  describe('SiteHeader', () => {
    test('shows the brand and the primary navigation, and watches every section on the page', () => {
      sections();
      dom.render(e(Header));
      assert.ok(dom.screen.getByRole('button', { name: /back to top/i }));
      assert.ok(document.querySelector('nav.nav-pill'));
      assert.deepEqual(observed.sort(), navItems.map((n) => n.toLowerCase()).sort());
    });
    test('the menu lists Projects (not Work) exactly once, in order, on desktop and in the compact panel', () => {
      assert.deepEqual([...navItems], ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Achievements', 'Contact']);
      sections();
      setCompact(true);
      dom.render(e(Header));
      const labels = (root: ParentNode) => [...root.querySelectorAll('button')].map((b) => b.textContent);
      for (const root of [document.querySelector('nav.nav-pill')!, panel()]) {
        assert.equal(labels(root).filter((l) => l === 'Projects').length, 1);
        assert.ok(!labels(root).includes('Work'));
      }
    });
    test('the brand scrolls to the top, smoothly unless the visitor prefers reduced motion', () => {
      dom.render(e(Header));
      dom.fireEvent.click(dom.screen.getByRole('button', { name: /back to top/i }));
      assert.equal(topScrolls[0].behavior, 'smooth');
      reduced = true;
      dom.fireEvent.click(dom.screen.getByRole('button', { name: /back to top/i }));
      assert.equal(topScrolls[1].behavior, 'auto');
    });
    test('the section in view is marked as current in the menu', async () => {
      sections();
      setCompact(true);
      dom.render(e(Header));
      const work = document.getElementById('projects')!;
      observer!([{ target: work, isIntersecting: true, intersectionRect: { height: 200 } }]);
      await dom.waitFor(() => assert.equal(panel().querySelector('[aria-current=true]')?.textContent, 'Projects'));
      observer!([{ target: work, isIntersecting: false, intersectionRect: { height: 0 } }, { target: document.getElementById('skills')!, isIntersecting: true, intersectionRect: { height: 90 } }]);
      await dom.waitFor(() => assert.equal(panel().querySelector('[aria-current=true]')?.textContent, 'Skills'));
    });
    test('the menu opens with focus on the current item, and Escape closes it and returns focus to the button', async () => {
      sections();
      setCompact(true);
      dom.render(e(Header));
      assert.equal(toggle().getAttribute('aria-expanded'), 'false');
      assert.ok(panel().hasAttribute('inert'));
      dom.fireEvent.click(toggle());
      assert.equal(toggle().getAttribute('aria-expanded'), 'true');
      assert.equal(toggle().getAttribute('aria-label'), 'Close navigation menu');
      assert.ok(!panel().hasAttribute('inert'));
      assert.equal((document.activeElement as HTMLElement).textContent, 'About', 'starts on the current section');
      dom.fireEvent.keyDown(document, { key: 'Escape' });
      await dom.waitFor(() => assert.equal(toggle().getAttribute('aria-expanded'), 'false'));
      assert.equal(document.activeElement, toggle());
    });
    test('a pointer press outside closes the menu, but one inside the menu or on the button does not', async () => {
      sections();
      setCompact(true);
      dom.render(e(Header));
      dom.fireEvent.click(toggle());
      dom.fireEvent.pointerDown(panel());
      assert.equal(toggle().getAttribute('aria-expanded'), 'true');
      dom.fireEvent.pointerDown(toggle());
      assert.equal(toggle().getAttribute('aria-expanded'), 'true');
      dom.fireEvent.pointerDown(document.body);
      await dom.waitFor(() => assert.equal(toggle().getAttribute('aria-expanded'), 'false'));
    });
    test('choosing an item closes the menu, scrolls to the section and moves keyboard focus into it', async () => {
      sections();
      setCompact(true);
      dom.render(e(Header));
      dom.fireEvent.click(toggle());
      dom.fireEvent.click([...panel().querySelectorAll('button')].find((b) => b.textContent === 'Contact')!);
      assert.deepEqual(scrolls, [{ el: 'contact', behavior: 'smooth' }]);
      assert.equal(document.activeElement?.id, 'contact');
      assert.equal(document.getElementById('contact')!.getAttribute('tabindex'), '-1');
      await dom.waitFor(() => assert.equal(toggle().getAttribute('aria-expanded'), 'false'));
    });
    test('widening the window back to desktop closes an open menu', async () => {
      sections();
      setCompact(true);
      dom.render(e(Header));
      dom.fireEvent.click(toggle());
      assert.equal(toggle().getAttribute('aria-expanded'), 'true');
      setCompact(false);
      await dom.waitFor(() => assert.equal(toggle().getAttribute('aria-expanded'), 'false'));
    });
    test('the desktop navigation scrolls to the chosen section', () => {
      sections();
      dom.render(e(Header));
      const item = [...document.querySelectorAll<HTMLElement>('nav.nav-pill button, nav.nav-pill [role=radio], nav.nav-pill [role=tab]')].find((b) => b.textContent?.trim() === 'Experience')!;
      assert.ok(item, 'the Experience item exists');
      dom.fireEvent.click(item);
      assert.ok(scrolls.some((s) => s.el === 'experience'));
    });
  });

  describe('AppFooter', () => {
    test('links to the legal pages and every social profile, opening external ones safely', () => {
      dom.render(e(Footer));
      const legal = document.querySelector('nav[aria-labelledby=footer-legal]')!.querySelectorAll('a');
      assert.ok(legal.length >= 3);
      legal.forEach((a) => assert.ok(a.getAttribute('href')));
      const social = [...document.querySelectorAll<HTMLAnchorElement>('a.footer-link--social')];
      assert.ok(social.length >= 2);
      for (const a of social) { assert.equal(a.getAttribute('target'), '_blank'); assert.equal(a.getAttribute('rel'), 'noopener noreferrer'); assert.match(a.textContent ?? '', /opens in a new tab/); }
      assert.ok(dom.screen.getByText(/© 2026 DOMINIC/));
    });
    test('"Cookie preferences" clears the stored choice and "Back to top" scrolls up', () => {
      consent.setConsent('accepted');
      dom.render(e(Footer));
      dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Cookie preferences' }));
      assert.equal(consent.getConsent(), null);
      dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Back to top' }));
      assert.equal(topScrolls[0].top, 0);
    });
  });
});
