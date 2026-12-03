import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { ENGINEERING_STATUS } from './fixtures/engineering-tools';
import { setupDom, stubFetch } from './helpers/dom';
import { TOOL_META } from '../src/components/engineering/tool-meta';

describe('EngineeringSection', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Section: typeof import('../src/components/engineering/EngineeringSection').default;
  let restoreFetch: (() => void) | undefined;

  before(async () => {
    dom = await setupDom();
    Section = (await import('../src/components/engineering/EngineeringSection')).default;
  });
  after(() => dom.close());
  afterEach(() => {
    restoreFetch?.();
    restoreFetch = undefined;
    dom.cleanup();
  });

  const renderSection = () => {
    restoreFetch = stubFetch(() => new Response(JSON.stringify(ENGINEERING_STATUS), { status: 200 })).restore;
    dom.render(e(Section));
  };

  test('shows live GitHub Actions results without the excluded tool rows', async () => {
    renderSection();
    await dom.screen.findByRole('heading', { name: 'Testing and quality tools' });

    const table = document.querySelector('table.eng-actions-table');
    assert.ok(table);
    assert.equal(table.querySelectorAll('tbody tr').length, TOOL_META.length);
    for (const id of ['typescript', 'unit', 'lighthouse']) {
      assert.equal(table.querySelector(`[data-tool="${id}"]`), null);
    }
    assert.match(document.body.textContent ?? '', /GitHub Actions Reporting/);
    assert.match(document.body.textContent ?? '', /Reporting source: GitHub Actions/);
    assert.doesNotMatch(document.body.textContent ?? '', /Jenkins/);
    assert.ok(dom.screen.getByRole('button', { name: /Refresh GitHub Actions evidence/ }));
  });

  test('links to GitHub Actions and uses safe external-link attributes', async () => {
    renderSection();
    await dom.screen.findByRole('heading', { name: 'Testing and quality tools' });

    const links = [...document.querySelectorAll<HTMLAnchorElement>('a.eng-link')];
    assert.ok(links.some((link) => link.textContent?.includes('GitHub Actions')));
    assert.ok(links.every((link) => link.target === '_blank' && /noopener/.test(link.rel)));
  });
});
