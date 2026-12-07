// Shared jsdom set-up for component tests. Call setupDom() once at the top of a test file (before importing any
// component), then use the returned Testing Library helpers. Each file runs in its own process, so globals are safe.
import { createElement } from 'react';
import { JSDOM } from 'jsdom';
import { mock } from 'node:test';

export type Nav = { assigned: string[] };

/**
 * `intersecting: true` makes every IntersectionObserver report its target as on screen as soon as it is observed, for components
 * that wait until they are near the viewport before fetching. The default observer never reports, so nothing waits on it.
 */
export async function setupDom(url = 'https://www.dominicwokorach.me/', { intersecting = false }: { intersecting?: boolean } = {}) {
  const dom = new JSDOM('<!doctype html><html><head></head><body></body></html>', { url, pretendToBeVisual: true });
  const win = dom.window as unknown as Window & typeof globalThis;
  const nav: Nav = { assigned: [] };

  // jsdom cannot navigate and its Location is unforgeable, so components see a stand-in that records navigation.
  const location = new Proxy({} as Location, {
    get(_target, key) {
      if (key === 'assign' || key === 'replace') return (to: string) => { nav.assigned.push(String(to)); };
      const value = Reflect.get(win.location, key);
      return typeof value === 'function' ? value.bind(win.location) : value;
    },
  });
  const windowProxy: Window = new Proxy(win, {
    get(target, key) {
      if (key === 'location') return location;
      if (key === 'window' || key === 'self') return windowProxy;
      const value = Reflect.get(target, key);
      return typeof value === 'function' && !/^[A-Z]/.test(String(key)) ? value.bind(target) : value;
    },
  });

  const matchMedia = (query: string) => ({
    matches: false, media: query, onchange: null,
    addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, dispatchEvent: () => false,
  });
  (win as unknown as Record<string, unknown>).matchMedia = matchMedia;
  class Observer { observe(_target?: Element) { void _target; } unobserve() {} disconnect() {} takeRecords() { return []; } }
  class VisibleObserver extends Observer {
    constructor(private cb: (entries: unknown[]) => void) { super(); }
    observe(target: Element) { queueMicrotask(() => this.cb([{ target, isIntersecting: true }])); }
  }
  (win as unknown as Record<string, unknown>).ResizeObserver ??= Observer;
  (win as unknown as Record<string, unknown>).IntersectionObserver ??= intersecting ? VisibleObserver : Observer;
  (win as unknown as Record<string, unknown>).scrollTo = () => {};
  win.HTMLElement.prototype.scrollIntoView = () => {};
  // jsdom has <dialog> but not showModal/close.
  const dialog = win.HTMLDialogElement.prototype as unknown as Record<string, unknown>;
  dialog.showModal = function (this: HTMLDialogElement) { this.setAttribute('open', ''); };
  dialog.close = function (this: HTMLDialogElement) { this.removeAttribute('open'); this.dispatchEvent(new win.Event('close')); };
  // No canvas in jsdom: components that draw degrade to nothing.
  (win.HTMLCanvasElement.prototype as unknown as Record<string, unknown>).getContext = () => null;

  const define = (name: string, value: unknown) => Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
  define('window', windowProxy);
  define('self', windowProxy);
  define('location', location);
  define('history', win.history);
  for (const name of [
    'document', 'navigator', 'localStorage', 'sessionStorage', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame',
    'Node', 'Element', 'HTMLElement', 'HTMLInputElement', 'HTMLButtonElement', 'HTMLFormElement', 'HTMLAnchorElement', 'HTMLImageElement',
    'SVGElement', 'Event', 'CustomEvent', 'MouseEvent', 'KeyboardEvent', 'FocusEvent', 'InputEvent', 'PointerEvent', 'File', 'FileList', 'FileReader',
    'MutationObserver', 'ResizeObserver', 'IntersectionObserver', 'DOMParser', 'Image', 'matchMedia', 'DocumentFragment', 'ShadowRoot',
  ]) define(name, (win as unknown as Record<string, unknown>)[name]);
  // Every other DOM constructor and enum (NodeFilter, Range, HTMLSelectElement…) that Node does not already provide.
  for (const name of Object.getOwnPropertyNames(win)) {
    if (/^[A-Z]/.test(name) && !(name in globalThis)) define(name, (win as unknown as Record<string, unknown>)[name]);
  }
  define('IS_REACT_ACT_ENVIRONMENT', true);

  const rtl = await import('@testing-library/react');
  return { ...rtl, dom, nav, close: () => { rtl.cleanup(); win.close(); } };
}

/** Replaces fetch with a handler and records the calls. */
export function stubFetch(handler: (url: string, init?: RequestInit) => Response | Promise<Response>) {
  const calls: Array<{ url: string; init?: RequestInit }> = [];
  const real = globalThis.fetch;
  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input instanceof Request ? input.url : input);
    calls.push({ url, init });
    return handler(url, init);
  }) as typeof fetch;
  return { calls, restore: () => { globalThis.fetch = real; } };
}

// NOTE for test authors: never pass a DOM node to assert.equal/deepEqual. On failure Node pretty-prints the whole
// jsdom object graph, which takes tens of seconds. Assert on a boolean (`assert.ok(query === null)`) instead.

/** A fake XMLHttpRequest whose responses come from `handler`; records every request and reports upload progress. */
export type XhrCall = { method: string; url: string; headers: Record<string, string>; body: unknown };
export function stubXhr(handler: (call: XhrCall) => { status: number; response?: unknown } | 'network-error') {
  const calls: XhrCall[] = [];
  class FakeXhr {
    status = 0; response: unknown = null; responseType = '';
    upload: { onprogress: ((e: { lengthComputable: boolean; loaded: number; total: number }) => void) | null } = { onprogress: null };
    onload: (() => void) | null = null; onerror: (() => void) | null = null; onabort: (() => void) | null = null; ontimeout: (() => void) | null = null;
    private call: XhrCall = { method: '', url: '', headers: {}, body: null };
    open(method: string, url: string) { this.call.method = method; this.call.url = url; }
    setRequestHeader(name: string, value: string) { this.call.headers[name] = value; }
    send(body: unknown) {
      this.call.body = body; calls.push(this.call);
      setTimeout(() => {
        this.upload.onprogress?.({ lengthComputable: true, loaded: 50, total: 100 });
        const result = handler(this.call);
        if (result === 'network-error') return this.onerror?.();
        this.status = result.status; this.response = result.response ?? null;
        this.onload?.();
      }, 0);
    }
  }
  const real = (globalThis as Record<string, unknown>).XMLHttpRequest;
  (globalThis as Record<string, unknown>).XMLHttpRequest = FakeXhr;
  return { calls, restore: () => { (globalThis as Record<string, unknown>).XMLHttpRequest = real; } };
}

/** Makes the contact form's deliberate 5 s minimum "Sending…" time instant (other timers are untouched). */
export function skipMinimumLoading() {
  const real = globalThis.setTimeout;
  globalThis.setTimeout = ((fn: (...a: unknown[]) => void, ms?: number, ...args: unknown[]) => real(fn, (ms ?? 0) > 4000 ? 0 : ms, ...args)) as typeof setTimeout;
  return () => { globalThis.setTimeout = real; };
}

/**
 * next/image is CommonJS, so Node's ESM loader hands components its module object instead of the component (webpack
 * smooths that over in the real build). Tests render a plain <img> with the same src, size and alt. Call before
 * importing any component that uses it.
 */
export function useNextImageStub() {
  const Image = ({ src, alt, width, height, ...rest }: Record<string, unknown>) => {
    const { sizes: _sizes, priority: _priority, fill: _fill, quality: _quality, placeholder: _placeholder, ...img } = rest;
    void [_sizes, _priority, _fill, _quality, _placeholder];
    return createElement('img', { src: String(src), alt: String(alt ?? ''), width: width as number, height: height as number, ...img });
  };
  mock.module('next/image', { exports: { default: Image } } as unknown as Parameters<typeof mock.module>[1]);
}
