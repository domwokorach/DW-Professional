// Shared set-up for the database-backed tests: points the app at the throwaway test database, trusts the
// x-real-ip header (so each request can pose as its own client) and replaces next/headers with a cookie jar.
// Import this first and call useCookieJar() before importing any module that reads cookies.
import { mock } from 'node:test';

/** mock.module with the `exports` option (current in Node 24 at run time, not yet in @types/node). */
const mockModule = (name: string, exports: Record<string, unknown>) =>
  mock.module(name, { exports } as unknown as Parameters<typeof mock.module>[1]);

export const ORIGIN = 'https://www.dominicwokorach.me';
export const TEST_DB = process.env.TEST_DATABASE_URL;
export const skipNoDb = TEST_DB ? false : 'TEST_DATABASE_URL is not set';

// These tests delete rows. Refuse anything that is not clearly a local or throwaway test database.
if (TEST_DB) {
  const { hostname, pathname } = new URL(TEST_DB);
  if (!['127.0.0.1', 'localhost', '::1'].includes(hostname) && !/test/i.test(pathname)) {
    throw new Error(`Refusing to run destructive tests against ${hostname}${pathname}: TEST_DATABASE_URL must be local or a *test* database.`);
  }
}

if (TEST_DB) {
  process.env.DATABASE_URL = TEST_DB;
  delete process.env.PORTFOLIO_DATABASE_URL;
  process.env.TRUST_PROXY_HEADERS = 'true';
}

/** The browser's cookies, as next/headers' cookies() sees them. */
export const jar = new Map<string, string>();

export function useCookieJar() {
  mockModule('next/headers', {
    cookies: async () => ({
      get: (name: string) => (jar.has(name) ? { name, value: jar.get(name)! } : undefined),
      set: (name: string, value: string) => { if (value) jar.set(name, value); else jar.delete(name); },
    }),
  });
}

/** next/cache's revalidatePath needs a request scope; here it just records the paths. */
export const revalidated: string[] = [];
export function useNextCacheStub() {
  mockModule('next/cache', { revalidatePath: (path: string) => { revalidated.push(path); } });
}

/** Emails the routes tried to send, and a switch to make the provider fail. Needs RESEND_API_KEY, set here. */
export const outbox: Array<Record<string, any>> = [];
export const resend = { fail: false };
export function useFakeResend() {
  process.env.RESEND_API_KEY = 're_test_key';
  mockModule('resend', {
    Resend: class {
      emails = { send: async (mail: Record<string, any>, options?: Record<string, any>) => {
        if (resend.fail) return { data: null, error: { name: 'application_error' } };
        outbox.push({ ...mail, options });
        return { data: { id: 'email_1' }, error: null };
      } };
    },
  });
}

let ip = 0;
/** A request as a visitor on its own IP address would send it. */
export function req(path: string, init: { method?: string; body?: unknown; headers?: Record<string, string> } = {}) {
  const { method = 'POST', body, headers = {} } = init;
  return new Request(`${ORIGIN}${path}`, {
    method,
    headers: {
      origin: ORIGIN, host: 'www.dominicwokorach.me', 'x-real-ip': `198.51.100.${(ip++ % 250) + 1}`,
      'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_4) AppleWebKit/537.36 Chrome/124.0 Safari/537.36',
      ...(body === undefined ? {} : { 'content-type': 'application/json' }), ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}
