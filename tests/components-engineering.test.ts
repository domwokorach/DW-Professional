import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { setupDom } from './helpers/dom';

describe('EngineeringSection', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Section: typeof import('../src/components/engineering/EngineeringSection').default;

  before(async () => {
    dom = await setupDom();
    Section = (await import('../src/components/engineering/EngineeringSection')).default;
  });
  after(() => dom.close());
  afterEach(() => dom.cleanup());

  test('shows the GitHub Actions and Jenkins table without live dashboard sections', () => {
    dom.render(e(Section));
    const text = document.body.textContent ?? '';

    assert.ok(dom.screen.getByRole('heading', { name: /GitHub Actions and Jenkins/ }));
    assert.match(text, /Automated continuous integration and delivery pipelines/);
    assert.ok(document.querySelector('table.eng-cicd-table'));
    assert.match(text, /ESLint/);
    assert.match(text, /TypeScript/);
    assert.match(text, /Node\.js/);
    assert.match(text, /Playwright/);
    assert.match(text, /axe-core/);
    assert.match(text, /CodeQL/);
    assert.match(text, /SonarQube/);
    assert.match(text, /Lighthouse/);
    assert.equal(dom.screen.queryByRole('heading', { name: /Live engineering status/i }), null);
    assert.equal(document.querySelector('.eng-live'), null);
    assert.equal(document.querySelector('.eng-jenkins-details'), null);
    assert.equal(document.querySelector('.restgql'), null);
    assert.equal(document.querySelector('.api-health'), null);
    assert.equal(document.querySelector('.eng-design-system'), null);
  });

  test('links to GitHub Actions and the Jenkins pipeline securely', () => {
    dom.render(e(Section));
    const links = [...document.querySelectorAll<HTMLAnchorElement>('a.eng-link')];
    assert.ok(links.some((link) => link.textContent?.includes('GitHub Actions')));
    assert.ok(links.some((link) => link.textContent?.includes('Jenkins pipeline')));
    for (const link of links) {
      assert.equal(link.target, '_blank');
      assert.match(link.rel, /noopener/);
    }
  });
});
