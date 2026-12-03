import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { setupDom } from './helpers/dom';

describe('Engineering CI/CD table', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Cards: typeof import('../src/components/engineering/EngineeringCards').default;

  before(async () => {
    dom = await setupDom();
    Cards = (await import('../src/components/engineering/EngineeringCards')).default;
  });
  after(() => dom.close());
  afterEach(() => dom.cleanup());

  test('uses the requested three-column table shape', () => {
    dom.render(e(Cards));
    const table = document.querySelector('table.eng-cicd-table');
    assert.ok(table);
    assert.deepEqual(
      [...table.querySelectorAll('thead th')].map((cell) => cell.textContent),
      ['Testing tool', 'Purpose', 'Reporting source'],
    );
    assert.equal(table.querySelectorAll('tbody tr').length, 8);
  });

  test('does not render live status, tool cards or redundant navigation', () => {
    dom.render(e(Cards));
    assert.equal(document.querySelector('.eng-live'), null);
    assert.equal(document.querySelector('.eng-tool'), null);
    assert.equal(document.querySelector('.eng-card'), null);
    assert.equal(document.querySelector('.eng-actions'), null);
  });
});
