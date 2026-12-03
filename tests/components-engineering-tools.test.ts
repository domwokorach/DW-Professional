import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { ENGINEERING_STATUS } from './fixtures/engineering-tools';
import { setupDom, stubFetch } from './helpers/dom';
import { TOOL_META } from '../src/components/engineering/tool-meta';

describe('GitHub Actions testing and quality table', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Cards: typeof import('../src/components/engineering/EngineeringCards').default;
  let restoreFetch: (() => void) | undefined;

  before(async () => {
    dom = await setupDom();
    Cards = (await import('../src/components/engineering/EngineeringCards')).default;
  });
  after(() => dom.close());
  afterEach(() => {
    restoreFetch?.();
    restoreFetch = undefined;
    dom.cleanup();
  });

  const renderCards = () => {
    restoreFetch = stubFetch(() => new Response(JSON.stringify(ENGINEERING_STATUS), { status: 200 })).restore;
    dom.render(e(Cards));
  };

  test('shows only visible tool rows and their relevant result fields', async () => {
    renderCards();
    await dom.screen.findByRole('heading', { name: 'Testing and quality tools' });
    await dom.screen.findByText(/Last verified:/);

    const table = document.querySelector('table.eng-actions-table');
    assert.ok(table);
    assert.deepEqual(
      [...table.querySelectorAll('thead th')].map((cell) => cell.textContent),
      ['Tool', 'Status', 'Metrics', 'Duration', 'Commit', 'Branch', 'Last execution', 'Evidence'],
    );
    assert.equal(table.querySelectorAll('tbody tr').length, TOOL_META.length);
    for (const id of ['typescript', 'unit', 'lighthouse']) {
      assert.equal(table.querySelector(`[data-tool="${id}"]`), null);
    }
    assert.doesNotMatch(table.textContent ?? '', /Node\.js test runner|TypeScript|Lighthouse CI|120/);
    assert.match(table.textContent ?? '', /65 s/);
    assert.match(table.textContent ?? '', /aaaaaaa/);
    assert.match(table.textContent ?? '', /master/);
    assert.ok((document.querySelector('.eng-summary')?.textContent ?? '').includes(`out of ${TOOL_META.length}`));
  });

  test('shows the manual refresh control and excludes Jenkins reporting', async () => {
    renderCards();
    await dom.screen.findByRole('heading', { name: 'Testing and quality tools' });

    assert.ok(dom.screen.getByRole('button', { name: /Refresh GitHub Actions evidence/ }));
    assert.match(document.body.textContent ?? '', /Reporting source: GitHub Actions/);
    assert.doesNotMatch(document.body.textContent ?? '', /Jenkins/);
    assert.equal(document.querySelector('.eng-tool'), null);
    assert.equal(document.querySelector('.eng-card'), null);
  });
});
