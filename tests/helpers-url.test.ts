import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { isHttpsUrlOn, parseUrl, textLinksTo, urlsIn } from './helpers/url';

const HOST = 'www.dominicwokorach.me';

describe('URL assertion helpers', () => {
  test('parseUrl returns null for malformed input', () => {
    assert.equal(parseUrl('not a url'), null);
    assert.equal(parseUrl(''), null);
    assert.equal(parseUrl('https://')?.hostname, undefined);
    assert.equal(parseUrl(`https://${HOST}`)?.hostname, HOST);
  });

  test('accepts the exact https origin', () => {
    assert.ok(isHttpsUrlOn(`https://${HOST}`, HOST));
    assert.ok(isHttpsUrlOn(`https://${HOST}/admin/comments`, HOST, '/admin/comments'));
  });

  test('rejects misleading hostnames', () => {
    assert.equal(isHttpsUrlOn(`https://${HOST}.evil.com`, HOST), false);
    assert.equal(isHttpsUrlOn(`https://evil.com/${HOST}`, HOST), false);
    assert.equal(isHttpsUrlOn(`https://evil.com?u=https://${HOST}`, HOST), false);
    assert.equal(isHttpsUrlOn(`https://${HOST}@evil.com`, HOST), false);
    assert.equal(isHttpsUrlOn(`https://evil-${HOST}`, HOST), false);
  });

  test('rejects the wrong protocol, wrong path and malformed values', () => {
    assert.equal(isHttpsUrlOn(`http://${HOST}`, HOST), false);
    assert.equal(isHttpsUrlOn(`https://${HOST}/other`, HOST), false);
    assert.equal(isHttpsUrlOn('garbage', HOST), false);
    assert.equal(isHttpsUrlOn('', HOST), false);
  });

  test('textLinksTo looks at parsed hostnames, not substrings', () => {
    assert.ok(textLinksTo(`Target https://${HOST} was checked.`, HOST));
    assert.ok(textLinksTo(`See https://${HOST}/admin/comments.`, HOST, '/admin/comments'));
    assert.equal(textLinksTo(`Target https://${HOST}.evil.com`, HOST), false);
    assert.equal(textLinksTo(`Target https://evil.com/${HOST}`, HOST), false);
    assert.equal(textLinksTo('no links here', HOST), false);
  });

  test('urlsIn ignores text that is not a URL', () => {
    assert.deepEqual(urlsIn('plain text, no links'), []);
    assert.equal(urlsIn(`a https://${HOST}. b`)[0]?.hostname, HOST);
  });
});
