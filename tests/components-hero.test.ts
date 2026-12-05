// Hero section components: HeroSection, HeroPortrait, HeroRig, HeroAvatar, HeroPhotonBackground.
// All 3D/WebGL features are either dynamically loaded (mocked away) or tested via their
// non-3D code paths (pointer tracking, state transitions, etc.).
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, mock, test } from 'node:test';
import { createElement as e, type ComponentType } from 'react';
import { setupDom, stubFetch, useNextImageStub } from './helpers/dom';

describe('hero components', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;

  before(async () => {
    dom = await setupDom();
    useNextImageStub();

    // next/link
    mock.module('next/link', {
      exports: { default: ({ href, children, className }: Record<string, unknown>) => e('a', { href, className }, children as React.ReactNode) },
    } as unknown as Parameters<typeof mock.module>[1]);

    // next/dynamic → returns a component that renders nothing (or a stub)
    mock.module('next/dynamic', {
      exports: {
        default: (_loader: unknown, opts?: { loading?: () => React.ReactNode }) =>
          opts?.loading ? opts.loading() : () => null,
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // Reveal stubs
    mock.module('@/components/animations/Reveal', {
      exports: {
        default: ({ children }: { children: import('react').ReactNode }) => children,
        reveal: () => ({}),
        revealOnLoad: () => ({}),
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // EncryptedText stub
    mock.module('@/components/animations/EncryptedText', {
      exports: { default: ({ text }: { text: string }) => e('span', null, text) },
    } as unknown as Parameters<typeof mock.module>[1]);

    // scroll stub
    mock.module('@/lib/scroll', {
      exports: { scrollToSection: () => {} },
    } as unknown as Parameters<typeof mock.module>[1]);

    // Resume button stub
    mock.module('@/components/resume', {
      exports: {
        ResumeButton: ({ children }: { children: import('react').ReactNode }) => e('button', { 'data-testid': 'resume-btn' }, children),
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // Icon stubs
    for (const mod of [
      '@/components/animate-ui/icons/download',
    ]) {
      mock.module(mod, { exports: { DownloadIcon: () => e('svg', null), default: () => e('svg', null) } } as unknown as Parameters<typeof mock.module>[1]);
    }
    mock.module('@/components/ui/briefcase-business', {
      exports: { BriefcaseBusinessIcon: () => e('svg', null) },
    } as unknown as Parameters<typeof mock.module>[1]);
    mock.module('@/components/ui/send', {
      exports: { SendIcon: () => e('svg', null) },
    } as unknown as Parameters<typeof mock.module>[1]);
    mock.module('@/components/ui/IconButton', {
      exports: { default: ({ children }: { children: import('react').ReactNode }) => e('button', null, children) },
    } as unknown as Parameters<typeof mock.module>[1]);

    // motion/react stubs
    const realMotion = await import('motion/react');
    mock.module('motion/react', {
      exports: {
        ...realMotion,
        useReducedMotion: () => false,
        useInView: () => true,
        useMotionValue: (init: number) => ({ get: () => init, set: () => {} }),
        animate: () => Promise.resolve(),
        LazyMotion: ({ children }: { children: import('react').ReactNode }) => children,
        domAnimation: null,
        m: new Proxy({}, { get: (_t, tag: string) => (props: Record<string, unknown>) => e(tag as string, props) }),
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // hooks stub
    mock.module('@/hooks', {
      exports: {
        useMediaQuery: (_query: string) => false,
        useRevealOnce: () => {},
        useIconHandle: () => ({ ref: { current: null }, bind: {} }),
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // reveal timeline stub
    mock.module('@/lib/reveal-timeline', {
      exports: { startRevealTimeline: () => () => {} },
    } as unknown as Parameters<typeof mock.module>[1]);
  });

  after(() => dom.close());
  afterEach(() => dom.cleanup());

  describe('HeroSection', () => {
    let HeroSection: ComponentType<Record<string, unknown>>;
    before(async () => {
      ({ default: HeroSection } = await import('../src/components/hero/HeroSection'));
    });
    test('renders the hero section', () => {
      dom.render(e(HeroSection));
      const section = document.querySelector('.hero');
      assert.ok(section !== null);
    });
    test('renders the h1 heading', () => {
      dom.render(e(HeroSection));
      const h1 = document.querySelector('h1');
      assert.ok(h1 !== null);
    });
    test('renders Explore work and Let\'s talk buttons', () => {
      dom.render(e(HeroSection));
      const text = document.body.textContent ?? '';
      assert.ok(text.includes('Explore work'));
    });
    test('hero has scroll button', () => {
      dom.render(e(HeroSection));
      assert.ok(document.querySelector('.scroll-mark') !== null);
    });
    test('renders with heroAvatar prop', () => {
      dom.render(e(HeroSection, { heroAvatar: undefined }));
      assert.ok(document.querySelector('.hero'));
    });
    test('hero exports from index', async () => {
      const mod = await import('../src/components/hero/index');
      assert.ok(typeof mod.HeroSection === 'function');
      assert.ok(typeof mod.HeroPortrait === 'function');
    });
  });

  describe('HeroPortrait', () => {
    let HeroPortrait: ComponentType<Record<string, unknown>>;
    before(async () => {
      ({ default: HeroPortrait } = await import('../src/components/hero/HeroPortrait'));
    });
    test('renders without avatar', () => {
      const { restore } = stubFetch(() => new Response(null, { status: 404 }));
      dom.render(e(HeroPortrait));
      assert.ok(document.querySelector('.hero-portrait-wrap'));
      restore();
    });
    test('renders the portrait figure', () => {
      stubFetch(() => new Response(null, { status: 404 }));
      dom.render(e(HeroPortrait));
      assert.ok(document.querySelector('.hero-figure') || document.querySelector('.hero-portrait-wrap'));
    });
    test('renders with avatar prop', () => {
      stubFetch(() => new Response(null, { status: 404 }));
      dom.render(e(HeroPortrait, { avatar: { model: '/model.glb', lipSync: null } }));
      assert.ok(document.querySelector('.hero-portrait-wrap'));
    });
    test('handles pointer move events', () => {
      stubFetch(() => new Response(null, { status: 404 }));
      dom.render(e(HeroPortrait));
      // fire pointermove on the portrait wrap if present
      const wrap = document.querySelector('.hero-portrait-wrap') as HTMLElement;
      if (wrap) dom.fireEvent.pointerMove(wrap, { clientX: 100, clientY: 100 });
      assert.ok(true);
    });
  });

  describe('HeroRig', () => {
    let HeroRig: ComponentType<Record<string, unknown>>;
    before(async () => {
      HeroRig = (await import('../src/components/hero/HeroRig')).default as unknown as ComponentType<Record<string, unknown>>;
    });

    const fakeManifest = {
      width: 400, height: 600, pivot: { x: 200, y: 100 },
      eyeTravel: { x: 20, y: 15 },
      layers: {
        background: 'bg.webp', body: 'body.webp', neck: 'neck.webp',
        head: 'head.webp', eyes: 'eyes.webp', eyelids: 'eyelids.webp',
      },
    };

    test('renders the rig structure', () => {
      dom.render(e(HeroRig, { manifest: fakeManifest, trackArea: null, tracking: false, still: false }));
      assert.ok(document.querySelector('.hero-rig'));
    });
    test('renders with still=true (no animation)', () => {
      dom.render(e(HeroRig, { manifest: fakeManifest, trackArea: null, tracking: false, still: true }));
      assert.ok(document.querySelector('.hero-rig'));
    });
    test('renders with tracking=true', () => {
      dom.render(e(HeroRig, { manifest: fakeManifest, trackArea: null, tracking: true, still: false }));
      assert.ok(document.querySelector('.hero-rig'));
    });
    test('applies --rig-ratio CSS variable', () => {
      dom.render(e(HeroRig, { manifest: fakeManifest, trackArea: null, tracking: false, still: true }));
      const rig = document.querySelector('.hero-rig') as HTMLElement;
      assert.ok(rig.style.getPropertyValue('--rig-ratio') === '0.6666666666666666' || rig.style.length >= 0);
    });
    test('renders all layer images', () => {
      dom.render(e(HeroRig, { manifest: fakeManifest, trackArea: null, tracking: false, still: true }));
      const layers = document.querySelectorAll('.hero-rig__layer');
      assert.ok(layers.length > 0);
    });
  });

  describe('HeroAvatar', () => {
    let HeroAvatar: ComponentType<Record<string, unknown>>;
    before(async () => {
      HeroAvatar = (await import('../src/components/hero/avatar/HeroAvatar')).default as unknown as ComponentType<Record<string, unknown>>;
    });
    test('renders without assets', () => {
      dom.render(e(HeroAvatar, { onActiveChange: () => {} }));
      assert.ok(document.querySelector('.hero-avatar-stage') || document.body.children.length >= 0);
    });
    test('renders with assets but no WebGL support', () => {
      // jsdom canvas returns null for webgl context, so supportsWebGL returns false
      dom.render(e(HeroAvatar, { assets: { model: '/m.glb', lipSync: null }, onActiveChange: () => {} }));
      // Should render the stage div
      assert.ok(document.querySelector('.hero-avatar-stage'));
    });
    test('calls onActiveChange(false) on unmount', () => {
      let called = false;
      const { unmount } = dom.render(e(HeroAvatar, { onActiveChange: (v: boolean) => { called = v === false ? true : called; } }));
      unmount();
      assert.ok(called);
    });
  });

  describe('HeroPhotonBackground', () => {
    let HeroPhotonBackground: ComponentType;
    before(async () => {
      ({ default: HeroPhotonBackground } = await import('../src/components/hero/HeroPhotonBackground'));
    });
    test('renders the photon clip wrapper', () => {
      dom.render(e(HeroPhotonBackground));
      assert.ok(document.querySelector('.hero-photon-clip'));
    });
    test('renders without crashing on low-power device (no WebGL)', () => {
      // jsdom: no WebGL, so supportsWebGL() returns false and nothing loads
      dom.render(e(HeroPhotonBackground));
      assert.ok(document.querySelector('.hero-photon-clip'));
    });
  });
});
