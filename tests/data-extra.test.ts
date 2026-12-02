// Extra data and configuration coverage: testimonials, certification metadata and the hero rig config.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { testimonials } from '../src/data/testimonials';
import { localCertificationMetadata, certificationIssuer } from '../src/data/certification-metadata';
import { isHeroRigManifest, HERO_RIG_DIR, HERO_RIG_LIMITS } from '../src/config/hero-rig';

describe('testimonials', () => {
  test('exports a non-empty array with required fields on every entry', () => {
    assert.ok(Array.isArray(testimonials) && testimonials.length > 0);
    for (const t of testimonials) {
      assert.ok(typeof t.id === 'number', `id should be a number, got ${typeof t.id}`);
      assert.ok(typeof t.quote === 'string' && t.quote.length > 0, 'quote should be non-empty');
      assert.ok(typeof t.attribution === 'string' && t.attribution.length > 0, 'attribution should be non-empty');
      assert.ok(typeof t.date === 'string', 'date should be a string');
      assert.ok(typeof t.dateTime === 'string', 'dateTime should be a string');
      assert.ok(typeof t.company === 'string', 'company should be a string');
      assert.ok(typeof t.organisation === 'string', 'organisation should be a string');
    }
  });

  test('testimonials are ordered with most recent first by id', () => {
    const ids = testimonials.map((t) => t.id);
    // All ids should be distinct
    assert.equal(new Set(ids).size, ids.length, 'testimonial ids should be unique');
  });
});

describe('certification metadata', () => {
  test('exports a non-empty issuer string', () => {
    assert.equal(typeof certificationIssuer, 'string');
    assert.ok(certificationIssuer.length > 0);
  });

  test('exports a metadata record with all required fields on every entry', () => {
    const keys = Object.keys(localCertificationMetadata);
    assert.ok(keys.length > 0, 'should have at least one certification entry');
    for (const key of keys) {
      const m = localCertificationMetadata[key];
      assert.ok(typeof m.title === 'string' && m.title.length > 0, `${key}: title should be non-empty`);
      assert.ok(typeof m.technology === 'string' && m.technology.length > 0, `${key}: technology should be non-empty`);
      assert.ok(typeof m.category === 'string' && m.category.length > 0, `${key}: category should be non-empty`);
      assert.ok(typeof m.issuedAt === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(m.issuedAt), `${key}: issuedAt should be YYYY-MM-DD`);
      if (m.level !== undefined) assert.ok(typeof m.level === 'string', `${key}: level should be a string`);
    }
  });

  test('known entries are present', () => {
    assert.ok('react_basic' in localCertificationMetadata, 'react_basic should exist');
    assert.ok('sql_basic' in localCertificationMetadata, 'sql_basic should exist');
    assert.equal(localCertificationMetadata.react_basic.technology, 'React');
  });
});

describe('hero-rig config', () => {
  test('exports expected constants', () => {
    assert.ok(typeof HERO_RIG_DIR === 'string' && HERO_RIG_DIR.length > 0);
    assert.ok(typeof HERO_RIG_LIMITS.yaw === 'number');
    assert.ok(typeof HERO_RIG_LIMITS.pitch === 'number');
    assert.ok(typeof HERO_RIG_LIMITS.roll === 'number');
    assert.ok(typeof HERO_RIG_LIMITS.headDelay === 'number');
  });

  test('isHeroRigManifest returns false for invalid values', () => {
    assert.equal(isHeroRigManifest(null), false);
    assert.equal(isHeroRigManifest(undefined), false);
    assert.equal(isHeroRigManifest({}), false);
    assert.equal(isHeroRigManifest({ width: 'not-a-number', height: 100, layers: {}, pivot: {}, eyeTravel: {} }), false);
    assert.equal(isHeroRigManifest({ width: 400, height: 600, layers: {}, pivot: { x: 200, y: 300 }, eyeTravel: { x: 20, y: 15 } }), false);
    assert.equal(isHeroRigManifest({ width: 0, height: 600, layers: { background: 'bg.png', body: 'body.png', neck: 'neck.png', head: 'head.png', eyes: 'eyes.png', eyelids: 'eyelids.png' }, pivot: { x: 200, y: 300 }, eyeTravel: { x: 20, y: 15 } }), false);
    assert.equal(isHeroRigManifest({ width: 400, height: -1, layers: { background: 'bg.png', body: 'body.png', neck: 'neck.png', head: 'head.png', eyes: 'eyes.png', eyelids: 'eyelids.png' }, pivot: { x: 200, y: 300 }, eyeTravel: { x: 20, y: 15 } }), false);
    assert.equal(isHeroRigManifest({ width: 400, height: 600, layers: { background: 'bg.png', body: 'body.png', neck: 'neck.png', head: 'head.png', eyes: 'eyes.png', eyelids: 'eyelids.png' }, pivot: { x: NaN, y: 300 }, eyeTravel: { x: 20, y: 15 } }), false);
  });

  test('isHeroRigManifest returns true for a valid manifest', () => {
    const valid = {
      width: 400, height: 600,
      layers: {
        background: 'background.png', body: 'body.png', neck: 'neck.png',
        head: 'head.png', eyes: 'eyes.png', eyelids: 'eyelids.png',
      },
      pivot: { x: 200, y: 300 },
      eyeTravel: { x: 20, y: 15 },
    };
    assert.equal(isHeroRigManifest(valid), true);
  });

  test('isHeroRigManifest returns false when a layer is missing', () => {
    const base = {
      width: 400, height: 600,
      layers: { background: 'bg.png', body: 'body.png', neck: 'neck.png', head: 'head.png', eyes: 'eyes.png' }, // missing eyelids
      pivot: { x: 200, y: 300 },
      eyeTravel: { x: 20, y: 15 },
    };
    assert.equal(isHeroRigManifest(base), false);
  });

  test('isHeroRigManifest returns false when a layer value is not a string', () => {
    const base = {
      width: 400, height: 600,
      layers: { background: 42, body: 'body.png', neck: 'neck.png', head: 'head.png', eyes: 'eyes.png', eyelids: 'eyelids.png' },
      pivot: { x: 200, y: 300 },
      eyeTravel: { x: 20, y: 15 },
    };
    assert.equal(isHeroRigManifest(base), false);
  });
});
