// The admin proxy: signed-out visitors are sent to the login page, API calls are never redirected, every response
// is no-store / no-index / no-framing, and production adds HTTPS-only behaviour.
import assert from 'node:assert/strict';
import { afterEach, describe, test } from 'node:test';
import { NextRequest } from 'next/server';
import { config, proxy } from '../src/proxy';
import { LOGIN_PATH, SESSION_COOKIE } from '../src/lib/admin/constants';

const req = (path: string, init: { cookie?: boolean; proto?: string } = {}) =>
  new NextRequest(`https://www.dominicwokorach.me${path}`, {
    headers: { ...(init.cookie ? { cookie: `${SESSION_COOKIE}=abc` } : {}), ...(init.proto ? { 'x-forwarded-proto': init.proto } : {}) },
  });
const setEnv = (v: string) => { (process.env as Record<string, string>).NODE_ENV = v; };

describe('admin proxy', () => {
  const saved = process.env.NODE_ENV;
  afterEach(() => setEnv(saved ?? 'test'));

  test('a signed-out visitor is redirected to the login page, remembering where they were going', () => {
    const res = proxy(req('/admin/comments?tab=pending'));
    assert.equal(res.status, 307);
    const to = new URL(res.headers.get('location') ?? '');
    assert.equal(to.pathname, LOGIN_PATH);
    assert.equal(to.searchParams.get('next'), '/admin/comments?tab=pending');
  });

  test('the login page itself, and any page with a session cookie, are let through', () => {
    assert.equal(proxy(req(LOGIN_PATH)).headers.get('location'), null);
    assert.equal(proxy(req('/admin/comments', { cookie: true })).headers.get('location'), null);
  });

  test('admin API calls are never redirected, so clients get the route\'s own 401', () => {
    const res = proxy(req('/api/admin/comments'));
    assert.equal(res.headers.get('location'), null);
    assert.equal(res.headers.get('x-middleware-next'), '1');
  });

  test('every response is uncacheable, unindexable and unframeable, with a stricter report-only CSP', () => {
    for (const res of [proxy(req('/admin/x')), proxy(req('/admin/x', { cookie: true })), proxy(req('/api/admin/x'))]) {
      assert.equal(res.headers.get('cache-control'), 'no-store');
      assert.equal(res.headers.get('x-robots-tag'), 'noindex, nofollow');
      assert.equal(res.headers.get('x-frame-options'), 'DENY');
      assert.equal(res.headers.get('referrer-policy'), 'same-origin');
      assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
      assert.equal(res.headers.get('strict-transport-security'), null, 'HSTS is production only');
      const csp = res.headers.get('content-security-policy-report-only') ?? '';
      assert.match(csp, /frame-ancestors 'none'/);
      assert.doesNotMatch(csp, /frame-ancestors 'self'/);
    }
  });

  test('production adds HSTS, and plain HTTP is redirected to HTTPS with a 308', () => {
    setEnv('production');
    assert.equal(proxy(req('/admin/x', { cookie: true })).headers.get('strict-transport-security'), 'max-age=31536000; includeSubDomains');
    const res = proxy(req('/admin/x', { proto: 'http' }));
    assert.equal(res.status, 308);
    assert.ok((res.headers.get('location') ?? '').startsWith('https://'));
    assert.equal(proxy(req('/admin/x', { cookie: true, proto: 'https' })).status, 200);
    setEnv('test');
    assert.equal(proxy(req('/admin/x', { cookie: true, proto: 'http' })).status, 200, 'outside production the forwarded protocol is ignored');
  });

  test('only the admin area is matched', () => {
    assert.deepEqual(config.matcher, ['/admin', '/admin/:path*', '/api/admin/:path*']);
  });
});
