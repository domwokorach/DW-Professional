// Comprehensive branch coverage for src/lib/request.server.ts.
// All functions are pure with no external dependencies.
import assert from 'node:assert/strict';
import { afterEach, before, describe, test } from 'node:test';
import { clientIp, deviceSummary, isSameOrigin, trustedClientIp, userAgent } from '../src/lib/request.server';

const req = (headers: Record<string, string | undefined> = {}) =>
  new Request('https://example.com/', {
    headers: Object.fromEntries(Object.entries(headers).filter(([, v]) => v !== undefined) as [string, string][]),
  });

const env = process.env as Record<string, string | undefined>;
const origVercel = env.VERCEL;
const origTrust = env.TRUST_PROXY_HEADERS;
const origNodeEnv = env.NODE_ENV;

afterEach(() => {
  const restore = (key: string, value: string | undefined) => {
    if (value === undefined) Reflect.deleteProperty(env, key);
    else env[key] = value;
  };
  restore('VERCEL', origVercel);
  restore('TRUST_PROXY_HEADERS', origTrust);
  restore('NODE_ENV', origNodeEnv);
});

describe('clientIp', () => {
  test('returns x-forwarded-for first element', () => {
    assert.equal(clientIp(req({ 'x-forwarded-for': '1.2.3.4, 5.6.7.8' })), '1.2.3.4');
  });
  test('falls back to x-real-ip', () => {
    assert.equal(clientIp(req({ 'x-real-ip': '10.0.0.1' })), '10.0.0.1');
  });
  test('returns unknown when no IP headers', () => {
    assert.equal(clientIp(req()), 'unknown');
  });
  test('returns unknown when IP is too long', () => {
    assert.equal(clientIp(req({ 'x-real-ip': 'a'.repeat(65) })), 'unknown');
  });
  test('accepts an IP exactly 64 chars (edge of limit)', () => {
    const ip = '1'.repeat(64);
    assert.equal(clientIp(req({ 'x-real-ip': ip })), ip);
  });
  test('returns unknown when IP is empty string', () => {
    assert.equal(clientIp(req({ 'x-real-ip': '' })), 'unknown');
  });
  test('x-forwarded-for takes precedence over x-real-ip', () => {
    assert.equal(clientIp(req({ 'x-forwarded-for': '9.9.9.9', 'x-real-ip': '8.8.8.8' })), '9.9.9.9');
  });
});

describe('userAgent', () => {
  test('returns the user agent string', () => {
    assert.equal(userAgent(req({ 'user-agent': 'Mozilla/5.0' })), 'Mozilla/5.0');
  });
  test('returns null when user-agent is absent', () => {
    assert.equal(userAgent(req()), null);
  });
  test('returns null when user-agent is empty string', () => {
    assert.equal(userAgent(req({ 'user-agent': '' })), null);
  });
  test('truncates user agent at 400 chars', () => {
    const long = 'A'.repeat(500);
    const result = userAgent(req({ 'user-agent': long }));
    assert.ok(result !== null);
    assert.equal(result?.length, 400);
  });
});

describe('deviceSummary', () => {
  test('returns null for empty user agent', () => {
    assert.equal(deviceSummary(req({ 'user-agent': '' })), null);
  });
  test('returns null when no user-agent header', () => {
    assert.equal(deviceSummary(req()), null);
  });
  test('detects iPhone as Mobile · iOS · Safari', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) AppleWebKit/605.1 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' }));
    assert.ok(r?.includes('Mobile'));
    assert.ok(r?.includes('iOS'));
  });
  test('detects Android mobile as Mobile · Android', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36' }));
    assert.ok(r?.includes('Mobile'));
    assert.ok(r?.includes('Android'));
    assert.ok(r?.includes('Chrome'));
  });
  test('detects Android tablet (no Mobile keyword)', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 (Linux; Android 14; Nexus 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36' }));
    assert.ok(r?.includes('Tablet'));
  });
  test('detects Windows desktop with Chrome', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36' }));
    assert.ok(r?.includes('Desktop'));
    assert.ok(r?.includes('Windows'));
    assert.ok(r?.includes('Chrome'));
  });
  test('detects macOS with Safari', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_1) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15' }));
    assert.ok(r?.includes('macOS'));
    assert.ok(r?.includes('Safari'));
  });
  test('detects Firefox on Linux', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64; rv:109.0) Gecko/20100101 Firefox/121.0' }));
    assert.ok(r?.includes('Linux'));
    assert.ok(r?.includes('Firefox'));
  });
  test('detects Edge on Windows', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 Edg/120.0.0.0' }));
    assert.ok(r?.includes('Edge'));
  });
  test('detects Opera browser', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 OPR/106.0.0.0' }));
    assert.ok(r?.includes('Opera'));
  });
  test('detects Samsung Internet browser', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 (Linux; Android 12; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/21.0 Chrome/120.0.0.0 Mobile Safari/537.36' }));
    assert.ok(r?.includes('Samsung Internet'));
  });
  test('detects automated client (bot)', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)' }));
    assert.ok(r?.includes('Automated client'));
  });
  test('uses sec-ch-ua-platform hint when present', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 Chrome/120', 'sec-ch-ua-platform': '"Windows"' }));
    assert.ok(r?.includes('Windows'));
  });
  test('uses sec-ch-ua-mobile hint for mobile detection', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 Chrome/120', 'sec-ch-ua-mobile': '?1' }));
    assert.ok(r?.includes('Mobile'));
  });
  test('detects ChromeOS', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 (X11; CrOS x86_64 15329.44.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36' }));
    assert.ok(r?.includes('ChromeOS'));
  });
  test('falls back to Unknown OS', () => {
    const r = deviceSummary(req({ 'user-agent': 'SomeUnknownBrowser/1.0' }));
    assert.ok(r?.includes('Unknown OS'));
  });
  test('detects FxiOS (Firefox on iOS)', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) FxiOS/121.0' }));
    assert.ok(r?.includes('Firefox'));
  });
  test('detects CriOS (Chrome on iOS) as Chrome', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) CriOS/120.0.0.0 Mobile Safari/604.1' }));
    assert.ok(r?.includes('Chrome'));
  });
  test('detects iPad as Tablet', () => {
    const r = deviceSummary(req({ 'user-agent': 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' }));
    assert.ok(r?.includes('Tablet'));
  });
});

describe('isSameOrigin', () => {
  test('returns true when origin matches host', () => {
    assert.ok(isSameOrigin(req({ host: 'example.com', origin: 'https://example.com' })));
  });
  test('returns false when host is absent', () => {
    assert.equal(isSameOrigin(req({ origin: 'https://example.com' })), false);
  });
  test('returns false when origin is absent', () => {
    assert.equal(isSameOrigin(req({ host: 'example.com' })), false);
  });
  test('returns false when origin is "null" (privacy mode)', () => {
    assert.equal(isSameOrigin(req({ host: 'example.com', origin: 'null' })), false);
  });
  test('returns false when origin host does not match', () => {
    assert.equal(isSameOrigin(req({ host: 'example.com', origin: 'https://evil.com' })), false);
  });
  test('returns false when origin is an invalid URL', () => {
    assert.equal(isSameOrigin(req({ host: 'example.com', origin: 'not-a-url' })), false);
  });
  test('uses x-forwarded-host when present', () => {
    assert.ok(isSameOrigin(req({ 'x-forwarded-host': 'example.com', host: 'proxy.internal', origin: 'https://example.com' })));
  });
  test('falls back to referer when origin is absent', () => {
    assert.ok(isSameOrigin(req({ host: 'example.com', referer: 'https://example.com/page' })));
  });
  test('returns false when referer host does not match', () => {
    assert.equal(isSameOrigin(req({ host: 'example.com', referer: 'https://other.com/page' })), false);
  });
});

describe('trustedClientIp', () => {
  before(() => {
    delete process.env.VERCEL;
    delete process.env.TRUST_PROXY_HEADERS;
  });
  test('returns null when environment is not trusted', () => {
    env.NODE_ENV = 'test';
    delete process.env.VERCEL;
    delete process.env.TRUST_PROXY_HEADERS;
    assert.equal(trustedClientIp(req({ 'x-real-ip': '1.2.3.4' })), null);
  });
  test('returns IP when VERCEL=1', () => {
    process.env.VERCEL = '1';
    assert.equal(trustedClientIp(req({ 'x-real-ip': '1.2.3.4' })), '1.2.3.4');
  });
  test('returns IP when TRUST_PROXY_HEADERS=true', () => {
    delete process.env.VERCEL;
    process.env.TRUST_PROXY_HEADERS = 'true';
    assert.equal(trustedClientIp(req({ 'x-real-ip': '10.0.0.1' })), '10.0.0.1');
  });
  test('returns IP when NODE_ENV=development', () => {
    delete env.VERCEL;
    delete env.TRUST_PROXY_HEADERS;
    env.NODE_ENV = 'development';
    assert.equal(trustedClientIp(req({ 'x-forwarded-for': '192.168.1.1' })), '192.168.1.1');
  });
  test('returns null when IP format is invalid', () => {
    process.env.VERCEL = '1';
    assert.equal(trustedClientIp(req({ 'x-real-ip': 'invalid-ip!' })), null);
  });
  test('returns null when no IP header present', () => {
    process.env.VERCEL = '1';
    assert.equal(trustedClientIp(req()), null);
  });
  test('accepts IPv6 address', () => {
    process.env.VERCEL = '1';
    const result = trustedClientIp(req({ 'x-real-ip': '2001:db8::1' }));
    assert.equal(result, '2001:db8::1');
  });
  test('uses x-forwarded-for first element when x-real-ip absent', () => {
    process.env.VERCEL = '1';
    assert.equal(trustedClientIp(req({ 'x-forwarded-for': '5.5.5.5, 6.6.6.6' })), '5.5.5.5');
  });
});
