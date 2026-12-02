// Validates the static endpoint registry: uniqueness, required fields, public/auth consistency.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { API_ENDPOINTS, ENDPOINT_CATEGORIES } from '../src/data/api-endpoints';
import type { ApiEndpoint } from '../src/lib/engineering/types';

const VALID_CATEGORIES = ['engineering', 'github', 'auth', 'companies', 'comments', 'contact', 'resume', 'portfolio-access', 'admin', 'upload', 'csp', 'health'] as const;
const VALID_AUTH = ['none', 'session', 'token', 'rate-limited'] as const;
const VALID_METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD'] as const;

describe('API endpoint registry', () => {
  test('has at least one entry', () => {
    assert.ok(API_ENDPOINTS.length > 0);
  });

  test('every entry has the required shape', () => {
    for (const ep of API_ENDPOINTS) {
      assert.ok(typeof ep.path === 'string' && ep.path.startsWith('/api/'), `path must start with /api/: ${ep.path}`);
      assert.ok(ep.methods.length > 0, `${ep.path}: must have at least one method`);
      for (const m of ep.methods) {
        assert.ok((VALID_METHODS as readonly string[]).includes(m), `${ep.path}: unknown method ${m}`);
      }
      assert.ok((VALID_CATEGORIES as readonly string[]).includes(ep.category), `${ep.path}: unknown category ${ep.category}`);
      assert.ok(typeof ep.description === 'string' && ep.description.length > 0, `${ep.path}: description required`);
      assert.ok((VALID_AUTH as readonly string[]).includes(ep.auth), `${ep.path}: unknown auth ${ep.auth}`);
      assert.ok(typeof ep.public === 'boolean', `${ep.path}: public must be boolean`);
    }
  });

  test('endpoint paths are unique', () => {
    const seen = new Set<string>();
    for (const ep of API_ENDPOINTS) {
      assert.ok(!seen.has(ep.path), `duplicate path: ${ep.path}`);
      seen.add(ep.path);
    }
  });

  test('admin endpoints are not public', () => {
    for (const ep of API_ENDPOINTS.filter((e) => e.category === 'admin')) {
      assert.equal(ep.public, false, `admin endpoint must not be public: ${ep.path}`);
    }
  });

  test('public endpoints do not use session auth', () => {
    for (const ep of API_ENDPOINTS.filter((e: ApiEndpoint) => e.public)) {
      assert.notEqual(ep.auth, 'session', `public endpoint must not require session auth: ${ep.path}`);
    }
  });

  test('health endpoint exists and is public', () => {
    const health = API_ENDPOINTS.find((e) => e.path === '/api/health');
    assert.ok(health, '/api/health must be in the registry');
    assert.equal(health?.public, true);
    assert.ok(health?.methods.includes('GET'));
  });

  test('ENDPOINT_CATEGORIES covers all categories used in registry', () => {
    const registryCats = new Set(API_ENDPOINTS.map((e) => e.category));
    const catalogCats = new Set(ENDPOINT_CATEGORIES.filter((c) => c.key !== 'all').map((c) => c.key));
    for (const cat of registryCats) {
      assert.ok(catalogCats.has(cat), `category "${cat}" used in registry but missing from ENDPOINT_CATEGORIES`);
    }
  });
});
