import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { bypassHeaders } from '../scripts/ci/vercel-bypass.mjs';

const HOST = 'https://dw-professional-qxlel9adf-domwokorachs-projects.vercel.app';

describe('vercel protection bypass headers', () => {
  it('sends the header to this project\'s own deployment hosts', () => {
    assert.deepEqual(bypassHeaders(HOST, 's3cret'), { 'x-vercel-protection-bypass': 's3cret' });
  });

  it('never sends it to the public domain or another host', () => {
    for (const url of ['https://www.dominicwokorach.me', 'https://example.com', 'https://dw-professional-abc-other-projects.vercel.app', `${HOST}.evil.example`, 'https://evil.example/dw-professional-abc-domwokorachs-projects.vercel.app']) {
      assert.equal(bypassHeaders(url, 's3cret'), undefined, url);
    }
  });

  it('requires https, a secret and a parseable URL', () => {
    assert.equal(bypassHeaders(HOST.replace('https', 'http'), 's3cret'), undefined);
    assert.equal(bypassHeaders(HOST, ''), undefined);
    assert.equal(bypassHeaders(HOST, undefined), undefined);
    assert.equal(bypassHeaders('not a url', 's3cret'), undefined);
    assert.equal(bypassHeaders(undefined, 's3cret'), undefined);
  });
});
