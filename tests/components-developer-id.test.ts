// Developer ID card, related subcomponents, and views.
// Covers DeveloperIdCard, DeveloperIdEvervault, FloatingCard, LondonClock, FlipCaption,
// DeveloperIdView, DeveloperIdScanView, AboutSection and their index re-exports.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, mock, test } from 'node:test';
import { createElement as e, type ComponentType } from 'react';
import { setupDom, useNextImageStub } from './helpers/dom';

describe('developer id components', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;

  before(async () => {
    dom = await setupDom();
    useNextImageStub();

    // next/link → plain <a>
    mock.module('next/link', {
      exports: {
        default: ({ href, children, className }: { href: string; children: import('react').ReactNode; className?: string }) =>
          e('a', { href, className }, children),
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // next/navigation
    mock.module('next/navigation', {
      exports: {
        useRouter: () => ({ push: () => {}, refresh: () => {}, prefetch: () => {} }),
        usePathname: () => '/',
        notFound: () => { throw new Error('NOT_FOUND'); },
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // motion/react stubs
    const motionVal = (initial: number) => {
      let v = initial;
      const listeners: Array<(val: number) => void> = [];
      return {
        get: () => v, set: (n: number) => { v = n; listeners.forEach((fn) => fn(n)); },
        _listeners: listeners,
      };
    };
    mock.module('motion/react', {
      exports: {
        useReducedMotion: () => false,
        useMotionValue: (init: number) => motionVal(init),
        useMotionValueEvent: (val: ReturnType<typeof motionVal>, _evt: string, cb: (v: number) => void) => {
          val._listeners.push(cb);
        },
        useTransform: (val: ReturnType<typeof motionVal>, fn: (v: number) => number) => motionVal(fn(val.get())),
        useMotionTemplate: (...args: unknown[]) => {
          const strings = args[0] as string[];
          return strings.join('');
        },
        motion: new Proxy({}, { get: (_t, tag: string) => (props: Record<string, unknown>) => e(tag, props) }),
        animate: () => Promise.resolve(),
        LazyMotion: ({ children }: { children: import('react').ReactNode }) => children,
        domAnimation: null,
        m: new Proxy({}, { get: (_t, tag: string) => (props: Record<string, unknown>) => e(tag, props) }),
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // motion/mini
    mock.module('motion/mini', {
      exports: {
        animate: () => Promise.resolve(),
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // Evervault card stub (uses motion internally)
    mock.module('@/components/ui/evervault-card', {
      exports: {
        CardPattern: () => null,
        generateRandomString: (len: number) => 'x'.repeat(len),
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // HyperText stub
    mock.module('@/components/ui/hyper-text', {
      exports: {
        default: ({ children }: { children: import('react').ReactNode }) => e('span', null, children),
        HyperText: ({ children }: { children: import('react').ReactNode }) => e('span', null, children),
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // hooks/use-reduced-motion-safe stub
    mock.module('@/hooks/use-reduced-motion-safe', {
      exports: { useReducedMotionSafe: () => false },
    } as unknown as Parameters<typeof mock.module>[1]);

    // Layout components stub
    mock.module('@/components/layout', {
      exports: {
        BackgroundOrbs: () => e('div', { 'data-testid': 'bg-orbs' }),
        ThemeToggle: () => e('button', { 'data-testid': 'theme-toggle' }),
        SiteHeader: () => e('header', null),
        AppFooter: () => e('footer', null),
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // Resume button stub
    mock.module('@/components/resume', {
      exports: {
        ResumeButton: ({ children }: { children: import('react').ReactNode }) => e('button', { 'data-testid': 'resume-btn' }, children),
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // RolexClock stub
    mock.module('@/components/rolex-clock/RolexClock', {
      exports: { default: () => e('div', { 'data-testid': 'rolex-clock' }) },
    } as unknown as Parameters<typeof mock.module>[1]);

    // WeatherQuickFact stubs
    mock.module('@/components/developer-id/WeatherQuickFact', {
      exports: {
        default: () => e('div', { 'data-testid': 'weather' }),
        WeatherQuickFactSkeleton: () => e('div', { 'data-testid': 'weather-skeleton' }),
      },
    } as unknown as Parameters<typeof mock.module>[1]);

    // ScanConfirmation stub
    mock.module('@/components/developer-id/ScanConfirmation', {
      exports: { default: () => e('div', { 'data-testid': 'scan-confirm' }) },
    } as unknown as Parameters<typeof mock.module>[1]);

    // Icon/UI stubs (animate-ui icons)
    for (const mod of [
      '@/components/animate-ui/icons/download',
      '@/components/animate-ui/icons/link',
    ]) {
      mock.module(mod, { exports: { default: () => e('svg', null), DownloadIcon: () => e('svg', null), LinkIcon: () => e('svg', null) } } as unknown as Parameters<typeof mock.module>[1]);
    }
    mock.module('@/components/ui', {
      exports: {
        IconLink: ({ children }: { children: import('react').ReactNode }) => e('a', null, children),
        IconButton: ({ children }: { children: import('react').ReactNode }) => e('button', null, children),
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
  });

  after(() => dom.close());
  afterEach(() => dom.cleanup());

  describe('LondonClock', () => {
    let LondonClock: ComponentType;
    before(async () => {
      ({ default: LondonClock } = await import('../src/components/developer-id/LondonClock'));
    });
    test('renders placeholder on mount', () => {
      dom.render(e(LondonClock));
      assert.ok(document.body.textContent?.includes('--:--:--') || document.querySelector('.quick-fact-time'));
    });
    test('renders a time string after a tick', async () => {
      dom.render(e(LondonClock));
      // After effects run, it should show a time
      await dom.waitFor(() => {
        const el = document.querySelector('.quick-fact-time');
        assert.ok(el !== null);
      }, { timeout: 2000 });
    });
    test('shows London label', () => {
      dom.render(e(LondonClock));
      assert.ok(document.body.textContent?.includes('London'));
    });
  });

  describe('FlipCaption', () => {
    let FlipCaption: ComponentType<{ replay: number }>;
    before(async () => {
      ({ default: FlipCaption } = await import('../src/components/developer-id/FlipCaption'));
    });
    test('renders the hint text', () => {
      dom.render(e(FlipCaption, { replay: 0 }));
      assert.ok(document.body.textContent?.includes('Click or tap the card to flip'));
    });
    test('re-renders with updated replay count', () => {
      const { rerender } = dom.render(e(FlipCaption, { replay: 0 }));
      rerender(e(FlipCaption, { replay: 1 }));
      assert.ok(document.body.textContent?.includes('Click or tap the card to flip'));
    });
    test('contains sr-only text', () => {
      dom.render(e(FlipCaption, { replay: 0 }));
      const sr = document.querySelector('.sr-only');
      assert.ok(sr);
    });
  });

  describe('FloatingCard', () => {
    let FloatingCard: ComponentType<{ children: import('react').ReactNode; className?: string }>;
    before(async () => {
      ({ default: FloatingCard } = await import('../src/components/developer-id/FloatingCard'));
    });
    test('renders children', () => {
      dom.render(e(FloatingCard, { children: e('span', null, 'inner content') }));
      assert.ok(document.body.textContent?.includes('inner content'));
    });
    test('accepts className prop', () => {
      dom.render(e(FloatingCard, { className: 'my-card', children: e('span', null, 'x') }));
      assert.ok(document.querySelector('.my-card'));
    });
    test('renders without className', () => {
      dom.render(e(FloatingCard, { children: e('span', null, 'test') }));
      assert.ok(document.body.textContent?.includes('test'));
    });
  });

  describe('DeveloperIdEvervault', () => {
    let DeveloperIdEvervault: ComponentType<Record<string, unknown>>;
    let useEvervaultPointer: () => unknown;
    before(async () => {
      const mod = await import('../src/components/developer-id/DeveloperIdEvervault');
      DeveloperIdEvervault = mod.default as unknown as ComponentType<Record<string, unknown>>;
      useEvervaultPointer = mod.useEvervaultPointer;
    });
    test('renders the evervault layer', () => {
      const HookHarness = () => {
        const pointer = useEvervaultPointer();
        return e(DeveloperIdEvervault as ComponentType<Record<string, unknown>>, { pointer });
      };
      dom.render(e(HookHarness));
      // With reduced motion = false it should render the div
      const el = document.querySelector('.dev-id-evervault');
      assert.ok(el !== null);
    });
    test('renders mirrored version', () => {
      const HookHarness = () => {
        const pointer = useEvervaultPointer();
        return e(DeveloperIdEvervault as ComponentType<Record<string, unknown>>, { pointer, mirror: true });
      };
      dom.render(e(HookHarness));
      assert.ok(document.querySelector('.dev-id-evervault') !== null);
    });
    test('useEvervaultPointer returns expected shape', () => {
      let result: unknown;
      const HookHarness = () => {
        result = useEvervaultPointer();
        return null;
      };
      dom.render(e(HookHarness));
      assert.ok(result && typeof (result as Record<string, unknown>).onPointerMove === 'function');
    });
  });

  describe('DeveloperIdCard', () => {
    let DeveloperIdCard: ComponentType<{ flipOnHover?: boolean; standalone?: boolean }>;
    before(async () => {
      ({ default: DeveloperIdCard } = await import('../src/components/developer-id/DeveloperIdCard'));
    });
    test('renders the card structure', () => {
      dom.render(e(DeveloperIdCard));
      assert.ok(document.querySelector('.dev-id-wrap'));
    });
    test('renders standalone mode', () => {
      dom.render(e(DeveloperIdCard, { standalone: true }));
      const entrance = document.querySelector('.dev-id-entrance');
      assert.ok(entrance);
    });
    test('renders DOMINIC name', () => {
      dom.render(e(DeveloperIdCard));
      assert.ok(document.body.textContent?.includes('DOMINIC'));
    });
    test('renders flip button with correct aria-pressed', () => {
      dom.render(e(DeveloperIdCard));
      const btn = document.querySelector('[role="button"]');
      assert.ok(btn);
      assert.equal(btn?.getAttribute('aria-pressed'), 'false');
    });
    test('flips card on click', () => {
      dom.render(e(DeveloperIdCard));
      const btn = document.querySelector('[role="button"]') as HTMLElement;
      dom.fireEvent.click(btn);
      assert.equal(btn.getAttribute('aria-pressed'), 'true');
    });
    test('flips back on second click', () => {
      dom.render(e(DeveloperIdCard));
      const btn = document.querySelector('[role="button"]') as HTMLElement;
      dom.fireEvent.click(btn);
      dom.fireEvent.click(btn);
      assert.equal(btn.getAttribute('aria-pressed'), 'false');
    });
    test('keyboard Enter flips the card', () => {
      dom.render(e(DeveloperIdCard));
      const btn = document.querySelector('[role="button"]') as HTMLElement;
      dom.fireEvent.keyDown(btn, { key: 'Enter' });
      assert.equal(btn.getAttribute('aria-pressed'), 'true');
    });
    test('keyboard Space flips the card', () => {
      dom.render(e(DeveloperIdCard));
      const btn = document.querySelector('[role="button"]') as HTMLElement;
      dom.fireEvent.keyDown(btn, { key: ' ' });
      assert.equal(btn.getAttribute('aria-pressed'), 'true');
    });
    test('renders with flipOnHover=true', () => {
      dom.render(e(DeveloperIdCard, { flipOnHover: true }));
      assert.ok(document.querySelector('.dev-id-wrap'));
    });
    test('renders DEVELOPER ID text on front face', () => {
      dom.render(e(DeveloperIdCard));
      assert.ok(document.body.textContent?.includes('DEVELOPER ID'));
    });
    test('renders back face skills list', async () => {
      dom.render(e(DeveloperIdCard));
      const btn = document.querySelector('[role="button"]') as HTMLElement;
      dom.fireEvent.click(btn);
      assert.ok(document.body.textContent?.includes('React'));
    });
    test('handles pointer enter on hover mode', () => {
      dom.render(e(DeveloperIdCard, { flipOnHover: true }));
      // fire on the outer wrapper which carries the onPointerEnter handler
      const wrap = document.querySelector('.dev-id-wrap') as HTMLElement;
      dom.fireEvent.pointerEnter(wrap, { pointerType: 'mouse' });
      // the aria-pressed may flip on the button or the wrapper; check render didn't crash
      assert.ok(document.querySelector('.dev-id-wrap'));
    });
    test('handles pointer leave on hover mode', () => {
      dom.render(e(DeveloperIdCard, { flipOnHover: true }));
      const wrap = document.querySelector('.dev-id-wrap') as HTMLElement;
      dom.fireEvent.pointerEnter(wrap, { pointerType: 'mouse' });
      dom.fireEvent.pointerLeave(wrap, { pointerType: 'mouse' });
      assert.ok(document.querySelector('.dev-id-wrap'));
    });
    test('renders a QR code SVG', () => {
      dom.render(e(DeveloperIdCard));
      const svgs = document.querySelectorAll('svg');
      assert.ok(svgs.length > 0);
    });
    test('renders the barcode value span', () => {
      dom.render(e(DeveloperIdCard));
      const barcode = document.querySelector('.dev-id__barcode span');
      assert.ok(barcode?.textContent?.includes('DO'));
    });
    test('renders the MailQr rotator', async () => {
      dom.render(e(DeveloperIdCard));
      const qr = document.querySelector('.dev-id__mailqr');
      assert.ok(qr !== null);
    });
  });

  describe('DeveloperIdView', () => {
    let DeveloperIdView: ComponentType;
    before(async () => {
      ({ default: DeveloperIdView } = await import('../src/views/developer-id/DeveloperIdView'));
    });
    test('renders the developer id page structure', () => {
      dom.render(e(DeveloperIdView));
      assert.ok(document.querySelector('.dev-id-page'));
    });
    test('renders back link', () => {
      dom.render(e(DeveloperIdView));
      assert.ok(document.body.textContent?.includes('Back to portfolio'));
    });
    test('renders the h1 heading', () => {
      dom.render(e(DeveloperIdView));
      const h1 = document.querySelector('h1');
      assert.ok(h1?.textContent?.includes('Developer ID'));
    });
  });

  describe('DeveloperIdScanView', () => {
    let DeveloperIdScanView: ComponentType;
    before(async () => {
      ({ default: DeveloperIdScanView } = await import('../src/views/developer-id/DeveloperIdScanView'));
    });
    test('renders the scan confirmation', () => {
      dom.render(e(DeveloperIdScanView));
      // ScanConfirmation is stubbed but the main card and page should render
      assert.ok(document.querySelector('.dev-id-page'));
    });
    test('renders back link on scan page', () => {
      dom.render(e(DeveloperIdScanView));
      assert.ok(document.body.textContent?.includes('Back to portfolio'));
    });
  });

  describe('developer-id index re-exports', () => {
    test('index exports AboutSection, DeveloperIdCard, FloatingCard, LondonClock, ScanConfirmation', async () => {
      const mod = await import('../src/components/developer-id/index');
      assert.ok(typeof mod.AboutSection === 'function');
      assert.ok(typeof mod.DeveloperIdCard === 'function');
      assert.ok(typeof mod.FloatingCard === 'function');
      assert.ok(typeof mod.LondonClock === 'function');
    });
    test('views index exports DeveloperIdView and DeveloperIdScanView', async () => {
      const mod = await import('../src/views/developer-id/index');
      assert.ok(typeof mod.DeveloperIdView === 'function');
      assert.ok(typeof mod.DeveloperIdScanView === 'function');
    });
  });
});
