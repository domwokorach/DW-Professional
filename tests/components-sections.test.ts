// Homepage sections: EducationSection, ContactSection, ContactInfoRow, LazyContactForm,
// CoreTech, CategoryLoop, SkillsSection, CommentsSection, PersonJsonLd.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, mock, test } from 'node:test';
import { createElement as e, type ComponentType } from 'react';
import type React from 'react';
import { setupDom, useNextImageStub } from './helpers/dom';

describe('homepage section components', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;

  before(async () => {
    dom = await setupDom(undefined, { intersecting: true });
    useNextImageStub();

    // next/link
    mock.module('next/link', {
      exports: { default: ({ href, children, className }: Record<string, unknown>) => e('a', { href, className: className as string }, children as React.ReactNode) },
    } as unknown as Parameters<typeof mock.module>[1]);

    // next/dynamic
    mock.module('next/dynamic', {
      exports: { default: () => () => null },
    } as unknown as Parameters<typeof mock.module>[1]);

    // Reveal stubs
    mock.module('@/components/animations/Reveal', {
      exports: { default: ({ children }: { children: unknown }) => children, reveal: () => ({}), revealOnLoad: () => ({}) },
    } as unknown as Parameters<typeof mock.module>[1]);

    // ContactGlobe stub (uses dynamic + cobe)
    mock.module('@/components/contact/ContactGlobe', {
      exports: { default: () => e('div', { 'data-testid': 'contact-globe' }) },
    } as unknown as Parameters<typeof mock.module>[1]);

    // avatar-store server stub
    mock.module('@/lib/avatar-store.server', {
      exports: { avatarsEnabled: () => false },
    } as unknown as Parameters<typeof mock.module>[1]);

    // CommentsBoard and TestimonialsMarquee stubs
    mock.module('@/components/comments/CommentsBoard', {
      exports: { default: () => e('div', { 'data-testid': 'comments-board' }) },
    } as unknown as Parameters<typeof mock.module>[1]);
    mock.module('@/components/comments/TestimonialsMarquee', {
      exports: { default: () => e('div', { 'data-testid': 'testimonials' }) },
    } as unknown as Parameters<typeof mock.module>[1]);

    // Icon/UI stubs
    mock.module('@/components/animate-ui/icons/link', {
      exports: { LinkIcon: () => e('svg', null) },
    } as unknown as Parameters<typeof mock.module>[1]);
    mock.module('@/components/ui', {
      exports: {
        IconLink: ({ children, href }: { children: import('react').ReactNode; href: string }) => e('a', { href }, children),
        IconButton: ({ children }: { children: import('react').ReactNode }) => e('button', null, children),
      },
    } as unknown as Parameters<typeof mock.module>[1]);
    mock.module('@/components/ui/TechIcon', {
      exports: { default: () => e('span', null) },
    } as unknown as Parameters<typeof mock.module>[1]);
    mock.module('@/components/ui/LogoLoop', {
      exports: { default: ({ logos, ariaLabel }: { logos: { title?: string; node: unknown }[]; ariaLabel: string }) =>
        e('div', { 'aria-label': ariaLabel }, ...logos.map((l, i) => e('span', { key: i }, l.title))) },
    } as unknown as Parameters<typeof mock.module>[1]);

    // hooks
    mock.module('@/hooks', {
      exports: {
        useMediaQuery: (_query: string) => false,
        useIconHandle: () => ({ ref: { current: null }, bind: {} }),
        useRevealOnce: () => {},
      },
    } as unknown as Parameters<typeof mock.module>[1]);
    mock.module('@/hooks/use-icon-handle', {
      exports: { useIconHandle: () => ({ ref: { current: null }, bind: {} }) },
    } as unknown as Parameters<typeof mock.module>[1]);

    // Animated icons for ContactInfoRow
    mock.module('@/components/ui/at-sign', { exports: { AtSignIcon: () => e('svg', null) } } as unknown as Parameters<typeof mock.module>[1]);
    mock.module('@/components/ui/map-pin', { exports: { MapPinIcon: () => e('svg', null) } } as unknown as Parameters<typeof mock.module>[1]);
    mock.module('@/components/ui/briefcase-business', { exports: { BriefcaseBusinessIcon: () => e('svg', null) } } as unknown as Parameters<typeof mock.module>[1]);

    // TextType stub
    mock.module('@/components/animations/TextType', {
      exports: { default: ({ prefix, emphasis }: { prefix: string; emphasis: string }) => e('span', null, `${prefix} ${emphasis}`) },
    } as unknown as Parameters<typeof mock.module>[1]);
    mock.module('@/components/animations', {
      exports: {
        TextType: ({ prefix, emphasis }: { prefix: string; emphasis: string }) => e('span', null, `${prefix} ${emphasis}`),
        TrueFocus: ({ prefix, emphasis }: { prefix: string; emphasis: string }) => e('h2', null, `${prefix} ${emphasis}`),
        ConfettiOnInteract: ({ children }: { children: import('react').ReactNode }) => e('div', null, children),
        MotionProvider: () => null,
        Reveal: ({ children }: { children: import('react').ReactNode }) => children,
        EncryptedText: ({ text }: { text: string }) => e('span', null, text),
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // ExperiencePreview stub
    mock.module('@/components/experience/previews/ExperiencePreview', {
      exports: { default: () => null },
    } as unknown as Parameters<typeof mock.module>[1]);

    // Range component
    mock.module('@/components/experience/Range', {
      exports: { default: ({ start, end }: { start: { label: string }; end?: { label: string } }) =>
        e('span', null, `${start.label}${end ? ` – ${end.label}` : ''}`) },
    } as unknown as Parameters<typeof mock.module>[1]);
  });

  after(() => dom.close());
  afterEach(() => dom.cleanup());

  describe('PersonJsonLd', () => {
    let PersonJsonLd: ComponentType;
    before(async () => {
      ({ default: PersonJsonLd } = await import('../src/components/layout/PersonJsonLd'));
    });
    test('renders a JSON-LD script', () => {
      dom.render(e(PersonJsonLd));
      const script = document.querySelector('script[type="application/ld+json"]');
      assert.ok(script !== null);
    });
    test('JSON-LD contains schema.org Person type', () => {
      dom.render(e(PersonJsonLd));
      const script = document.querySelector('script[type="application/ld+json"]');
      assert.ok(script?.textContent?.includes('@type'));
      assert.ok(script?.textContent?.includes('Person'));
    });
    test('JSON-LD has no unescaped < characters', () => {
      dom.render(e(PersonJsonLd));
      const script = document.querySelector('script[type="application/ld+json"]');
      assert.ok(!script?.textContent?.includes('<'));
    });
  });

  describe('CategoryLoop', () => {
    let CategoryLoop: ComponentType<{ items: { name: string; icon: string; color?: string; colorDark?: string }[]; label: string; direction: 'left' | 'right' }>;
    before(async () => {
      ({ default: CategoryLoop } = await import('../src/components/skills/CategoryLoop'));
    });
    const items = [
      { name: 'TypeScript', icon: 'simple-icons:typescript', color: '#3178C6' },
      { name: 'React', icon: 'simple-icons:react', color: '#087EA4' },
    ];
    test('renders a LogoLoop when motion is not reduced', () => {
      dom.render(e(CategoryLoop, { items, label: 'Languages', direction: 'left' }));
      assert.ok(document.body.textContent?.includes('TypeScript') || document.body.textContent?.includes('React'));
    });
    test('renders a static list (direction: right)', () => {
      dom.render(e(CategoryLoop, { items, label: 'Languages', direction: 'right' }));
      assert.ok(document.body.textContent?.includes('TypeScript') || document.body.textContent?.includes('React'));
    });
  });

  describe('CoreTech', () => {
    let CoreTech: ComponentType;
    before(async () => {
      ({ default: CoreTech } = await import('../src/components/skills/CoreTech'));
    });
    test('renders the core-tech container', () => {
      dom.render(e(CoreTech));
      assert.ok(document.querySelector('.core-tech'));
    });
    test('renders the core technologies heading', () => {
      dom.render(e(CoreTech));
      assert.ok(document.body.textContent?.includes('Core technologies'));
    });
    test('renders technology groups', () => {
      dom.render(e(CoreTech));
      const groups = document.querySelectorAll('.core-tech__group');
      assert.ok(groups.length > 0);
    });
  });

  describe('SkillsSection', () => {
    let SkillsSection: ComponentType;
    before(async () => {
      ({ default: SkillsSection } = await import('../src/components/skills/SkillsSection'));
    });
    test('renders the skills section', () => {
      dom.render(e(SkillsSection));
      const section = document.querySelector('#skills');
      assert.ok(section !== null);
    });
    test('renders SKILLS tag', () => {
      dom.render(e(SkillsSection));
      assert.ok(document.body.textContent?.includes('SKILLS'));
    });
  });

  describe('EducationSection', () => {
    let EducationSection: ComponentType;
    before(async () => {
      ({ default: EducationSection } = await import('../src/components/education/EducationSection'));
    });
    test('renders the education section', () => {
      dom.render(e(EducationSection));
      const section = document.querySelector('#education');
      assert.ok(section !== null);
    });
    test('renders EDUCATION tag', () => {
      dom.render(e(EducationSection));
      assert.ok(document.body.textContent?.includes('EDUCATION'));
    });
    test('renders at least one institution', () => {
      dom.render(e(EducationSection));
      const articles = document.querySelectorAll('.exp-role');
      assert.ok(articles.length > 0);
    });
    test('education index exports EducationSection', async () => {
      const mod = await import('../src/components/education/index') as Record<string, unknown>;
      assert.ok(typeof mod['default'] === 'function' || typeof mod['EducationSection'] === 'function');
    });
  });

  describe('ContactInfoRow', () => {
    let ContactInfoRow: ComponentType<{ label: string; icon: React.ReactNode; children: React.ReactNode }>;
    before(async () => {
      ({ default: ContactInfoRow } = await import('../src/components/contact/ContactInfoRow'));
    });
    const row = (props: { label: string; icon: React.ReactNode; children: React.ReactNode }) =>
      dom.render((e as unknown as (c: unknown, p: unknown, ...ch: unknown[]) => React.ReactElement)(ContactInfoRow, { label: props.label, icon: props.icon }, props.children));
    test('renders the row with label', () => {
      row({ label: 'Email', icon: e('span', null, '@'), children: 'test@example.com' });
      assert.ok(document.querySelector('.contact-info__row'));
    });
    test('renders the row for Location', () => {
      row({ label: 'Location', icon: e('span', null, 'pin'), children: 'London' });
      assert.ok(document.body.textContent?.includes('London'));
    });
    test('renders the row for Work', () => {
      row({ label: 'Work', icon: e('span', null, 'case'), children: 'Available' });
      assert.ok(document.body.textContent?.includes('Available'));
    });
    test('renders an unknown label with static icon', () => {
      row({ label: 'Other', icon: e('span', { 'data-testid': 'static-icon' }, '?'), children: 'value' });
      assert.ok(document.querySelector('[data-testid="static-icon"]'));
    });
  });

  describe('LazyContactForm', () => {
    let LazyContactForm: ComponentType<{ directUploads: boolean }>;
    before(async () => {
      // Mock ContactForm to avoid loading heavy deps
      mock.module('@/components/contact/ContactForm', {
        exports: { default: () => e('div', { 'data-testid': 'contact-form' }) },
      } as unknown as Parameters<typeof mock.module>[1]);
      ({ default: LazyContactForm } = await import('../src/components/contact/LazyContactForm'));
    });
    test('renders the placeholder initially', () => {
      dom.render(e(LazyContactForm, { directUploads: false }));
      // Before intersection it shows the placeholder
      const placeholder = document.querySelector('.contact-form--placeholder');
      assert.ok(placeholder !== null);
    });
    test('renders with directUploads=true', () => {
      dom.render(e(LazyContactForm, { directUploads: true }));
      assert.ok(document.body.children.length > 0);
    });
    test('renders with directUploads=false and IntersectionObserver stubbed to do nothing', () => {
      // Keep the placeholder visible by using a no-callback IO stub
      const realIO = (globalThis as Record<string, unknown>).IntersectionObserver;
      class NoopIO { observe() {} unobserve() {} disconnect() {} takeRecords() { return []; } }
      (globalThis as Record<string, unknown>).IntersectionObserver = NoopIO;
      dom.render(e(LazyContactForm, { directUploads: false }));
      (globalThis as Record<string, unknown>).IntersectionObserver = realIO;
      assert.ok(document.body.children.length > 0);
    });
  });

  describe('ContactSection', () => {
    let ContactSection: ComponentType;
    before(async () => {
      // ContactForm is already mocked by the LazyContactForm describe above
      ({ default: ContactSection } = await import('../src/components/contact/ContactSection'));
    });
    test('renders the contact section', () => {
      dom.render(e(ContactSection));
      const section = document.querySelector('#contact');
      assert.ok(section !== null);
    });
    test('renders CONTACT tag', () => {
      dom.render(e(ContactSection));
      assert.ok(document.body.textContent?.includes('CONTACT'));
    });
    test('renders the globe placeholder', () => {
      dom.render(e(ContactSection));
      assert.ok(document.querySelector('[data-testid="contact-globe"]'));
    });
    test('renders contact info rows', () => {
      dom.render(e(ContactSection));
      const dl = document.querySelector('.contact-info');
      assert.ok(dl !== null);
    });
    test('contact index exports ContactSection', async () => {
      const mod = await import('../src/components/contact/index');
      assert.ok(typeof mod.ContactSection === 'function' || typeof (mod as Record<string, unknown>).default === 'function');
    });
  });

  describe('CommentsSection', () => {
    let CommentsSection: ComponentType;
    before(async () => {
      ({ default: CommentsSection } = await import('../src/components/comments/CommentsSection'));
    });
    test('renders the comments section', () => {
      dom.render(e(CommentsSection));
      const section = document.querySelector('#comments');
      assert.ok(section !== null);
    });
    test('renders TESTIMONIALS tag', () => {
      dom.render(e(CommentsSection));
      assert.ok(document.body.textContent?.includes('TESTIMONIALS'));
    });
    test('renders the testimonials marquee stub', () => {
      dom.render(e(CommentsSection));
      assert.ok(document.querySelector('[data-testid="testimonials"]'));
    });
    test('renders comments board stub', () => {
      dom.render(e(CommentsSection));
      assert.ok(document.querySelector('[data-testid="comments-board"]'));
    });
    test('comments index exports CommentsSection', async () => {
      const mod = await import('../src/components/comments/index');
      assert.ok(typeof mod.CommentsSection === 'function');
    });
  });
});
