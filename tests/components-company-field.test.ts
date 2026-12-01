// The shared Company field: debounced UK company search, every result state, picking a company, live verification
// and clearing. The search and verify APIs are stubbed with fetch (the real routes are covered in companies-db).
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e, useState } from 'react';
import { setupDom, stubFetch } from './helpers/dom';

const acme = { companyNumber: '00445790', companyName: 'ACME TRADING LIMITED', companyStatus: 'Active', companyType: 'Private limited company', address: '1 High St, London', locality: 'London', source: 'live' };
const dissolved = { companyNumber: '01234567', companyName: 'ACME OLD LTD', companyStatus: 'Dissolved', companyType: null, address: null, locality: null, source: 'cached' };

describe('CompanyField', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let CompanyField: typeof import('../src/components/contact/CompanyField').default;
  before(async () => { dom = await setupDom(); CompanyField = (await import('../src/components/contact/CompanyField')).default; });
  after(() => dom.close());
  afterEach(() => dom.cleanup());

  const log: { text: string[]; selection: Array<unknown> } = { text: [], selection: [] };
  const Harness = ({ variant = 'contact' as 'contact' | 'comment' | 'resume' }) => {
    const [value, setValue] = useState('');
    const [selection, setSelection] = useState<any>(null);
    return e(CompanyField, {
      id: 'co', value, selection, variant, maxLength: 120, invalid: false, onBlur() {},
      onTextChange: (t: string) => { log.text.push(t); setValue(t); },
      onSelectionChange: (s: unknown) => { log.selection.push(s); setSelection(s); },
    });
  };
  const input = () => dom.screen.getByRole('combobox') as HTMLInputElement;
  const text = () => document.body.textContent ?? '';
  const typeQuery = (q: string) => {
    input().focus();
    dom.fireEvent.change(input(), { target: { value: q } });
    dom.fireEvent.keyDown(input(), { key: 'ArrowDown' }); // Base UI opens its list from the keyboard
  };
  const search = (handler: (url: string) => Response) => stubFetch((url) => handler(url));

  test('short text triggers no search, and typing is passed through', () => {
    const f = search(() => Response.json({ companies: [] }));
    dom.render(e(Harness));
    typeQuery('a');
    assert.equal(input().value, 'a');
    assert.equal(f.calls.length, 0);
    f.restore();
  });
  test('typing searches after a pause, shows results with source and status, and drops stale requests', async () => {
    const f = search(() => Response.json({ companies: [acme, dissolved], liveAvailable: true }));
    dom.render(e(Harness));
    typeQuery('ac'); typeQuery('acme');
    await dom.waitFor(() => assert.ok(dom.screen.getByRole('option', { name: /ACME TRADING LIMITED/ })), { timeout: 3000 });
    assert.equal(f.calls.length, 1, 'only the latest query is searched');
    assert.equal(f.calls[0].url, '/api/companies/search?q=acme');
    const option = dom.screen.getByRole('option', { name: /ACME TRADING LIMITED/ });
    for (const s of ['Company no. 00445790', 'Active', 'London', 'Companies House · Live']) assert.ok(option.textContent?.includes(s), s);
    assert.ok(dom.screen.getByRole('option', { name: /ACME OLD LTD/ }).textContent?.includes('Company database · Cached'));
    assert.equal(option.querySelector('mark')?.textContent, 'ACME', 'the typed text is highlighted');
    assert.equal(dom.screen.getByRole('option', { name: /ACME OLD LTD/ }).querySelector('[data-tone]')?.getAttribute('data-tone'), 'inactive');
    f.restore();
  });
  test('picking a company fills the name, records the selection and then upgrades it with live verification', async () => {
    const f = search((url) => url.includes('/verify')
      ? Response.json({ company: { ...acme, companyName: 'ACME TRADING LTD' }, verified: true, verifiedAt: '2026-05-01T10:00:00.000Z' })
      : Response.json({ companies: [acme] }));
    dom.render(e(Harness, { variant: 'comment' }));
    typeQuery('acme');
    dom.fireEvent.click(await dom.screen.findByRole('option', { name: /ACME TRADING LIMITED/ }, { timeout: 3000 }));
    await dom.waitFor(() => assert.equal(input().value, 'ACME TRADING LTD'), { timeout: 3000 });
    assert.ok(f.calls.some((c) => c.url === '/api/companies/verify?number=00445790'));
    await dom.waitFor(() => assert.match(text(), /Verified with Companies House · 01 May 2026/));
    assert.match(text(), /Company verified with Companies House/);
    assert.ok(text().includes('1 High St, London'));
    f.restore();
  });
  test('a failed verification keeps the pick, an unverified resume pick says it is not checked live', async () => {
    const f = search((url) => url.includes('/verify') ? new Response('{}', { status: 503 }) : Response.json({ companies: [acme] }));
    dom.render(e(Harness, { variant: 'resume' }));
    typeQuery('acme');
    dom.fireEvent.click(await dom.screen.findByRole('option', { name: /ACME TRADING LIMITED/ }, { timeout: 3000 }));
    await dom.waitFor(() => assert.match(text(), /not checked live/));
    assert.equal(input().value, 'ACME TRADING LIMITED');
    f.restore();
  });
  test('a network failure during verification keeps the pick from search', async () => {
    const f = search((url) => { if (url.includes('/verify')) throw new TypeError('network down'); return Response.json({ companies: [acme] }); });
    dom.render(e(Harness));
    typeQuery('acme');
    dom.fireEvent.click(await dom.screen.findByRole('option', { name: /ACME TRADING LIMITED/ }, { timeout: 3000 }));
    await dom.waitFor(() => assert.ok(f.calls.some((c) => c.url.includes('/verify'))), { timeout: 3000 });
    assert.equal(input().value, 'ACME TRADING LIMITED');
    assert.match(text(), /Company no\. 00445790/);
    f.restore();
  });
  test('the clear button removes the pick and the text', async () => {
    const f = search((url) => url.includes('/verify') ? new Response('{}', { status: 503 }) : Response.json({ companies: [acme] }));
    dom.render(e(Harness));
    typeQuery('acme');
    dom.fireEvent.click(await dom.screen.findByRole('option', { name: /ACME TRADING LIMITED/ }, { timeout: 3000 }));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Remove ACME TRADING LIMITED' }));
    assert.equal(input().value, '');
    assert.equal(log.selection.at(-1), null);
    f.restore();
  });
  test('no matches, rate limiting, server errors and invalid characters are each explained without blocking typing', async () => {
    const cases: Array<[() => Response, RegExp]> = [
      [() => Response.json({ companies: [] }), /No matching companies found\./],
      [() => new Response('{}', { status: 429 }), /Too many searches\. Please try again shortly\./],
      [() => new Response('{}', { status: 500 }), /Company suggestions are temporarily unavailable\..*enter your company name manually/],
      [() => new Response('{}', { status: 400 }), /No matching companies found\./],
    ];
    for (const [respond, expected] of cases) {
      const f = search(respond);
      dom.render(e(Harness));
      typeQuery('zzz');
      await dom.waitFor(() => assert.match(text(), expected), { timeout: 3000 });
      assert.equal(input().value, 'zzz');
      f.restore(); dom.cleanup();
    }
  });
  test('saved-records-only results are labelled as possibly out of date', async () => {
    const f = search(() => Response.json({ companies: [dissolved], liveAvailable: false }));
    dom.render(e(Harness));
    typeQuery('acme');
    await dom.waitFor(() => assert.match(text(), /Showing saved company records\./), { timeout: 3000 });
    assert.match(text(), /Live Companies House search is unavailable/);
    assert.match(dom.screen.getByRole('status').textContent ?? '', /Showing saved company records\./);
    f.restore();
  });
  test('results show the registered office address, falling back to the town', async () => {
    const f = search(() => Response.json({ companies: [acme, { ...dissolved, locality: 'Leeds' }], liveAvailable: true }));
    dom.render(e(Harness));
    typeQuery('acme');
    await dom.waitFor(() => assert.ok(dom.screen.getByRole('option', { name: /ACME TRADING LIMITED/ })), { timeout: 3000 });
    assert.equal(dom.screen.getByRole('option', { name: /ACME TRADING LIMITED/ }).querySelector('.company-option__address')?.textContent, '1 High St, London');
    assert.equal(dom.screen.getByRole('option', { name: /ACME OLD LTD/ }).querySelector('.company-option__address')?.textContent, 'Leeds');
    f.restore();
  });
  test('a network failure recovers by itself: the search is retried once and the suggestions appear', async () => {
    let n = 0;
    const f = search(() => { if (n++ === 0) throw new TypeError('network down'); return Response.json({ companies: [acme], liveAvailable: true }); });
    dom.render(e(Harness));
    typeQuery('acme');
    await dom.waitFor(() => assert.match(text(), /temporarily unavailable/), { timeout: 3000 });
    assert.equal(input().value, 'acme', 'typing is never blocked');
    await dom.waitFor(() => assert.ok(dom.screen.getByRole('option', { name: /ACME TRADING LIMITED/ })), { timeout: 5000 });
    assert.equal(f.calls.length, 2);
    f.restore();
  });
  test('a persistent outage is retried twice and then left alone, with manual entry still available', async () => {
    const f = search(() => new Response('{}', { status: 503 }));
    dom.render(e(Harness));
    typeQuery('acme');
    await dom.waitFor(() => assert.equal(f.calls.length, 3), { timeout: 12000 });
    await new Promise((r) => setTimeout(r, 1000));
    assert.equal(f.calls.length, 3, 'no further retries');
    assert.match(text(), /Company suggestions are temporarily unavailable\./);
    assert.equal(input().value, 'acme');
    f.restore();
  });
  test('typing a new query during a pending retry cancels it', async () => {
    const f = search((url) => url.includes('q=acme%20ltd') ? Response.json({ companies: [acme] }) : new Response('{}', { status: 503 }));
    dom.render(e(Harness));
    typeQuery('acme');
    await dom.waitFor(() => assert.equal(f.calls.length, 1), { timeout: 3000 });
    typeQuery('acme ltd');
    await dom.screen.findByRole('option', { name: /ACME TRADING LIMITED/ }, { timeout: 3000 });
    await new Promise((r) => setTimeout(r, 2500));
    assert.deepEqual(f.calls.map((c) => c.url), ['/api/companies/search?q=acme', '/api/companies/search?q=acme%20ltd']);
    f.restore();
  });
  test('while searching, the popup shows the status and skeleton rows', async () => {
    const f = search(() => new Promise<Response>(() => {}) as unknown as Response);
    dom.render(e(Harness));
    typeQuery('acme');
    await dom.waitFor(() => assert.ok(document.querySelectorAll('.company-skeleton').length === 3), { timeout: 3000 });
    assert.match(text(), /Searching UK companies…/);
    f.restore();
  });
  test('a 404 means search is not configured: the field becomes a plain text box and stops searching', async () => {
    const f = search(() => new Response('{}', { status: 404 }));
    dom.render(e(Harness));
    typeQuery('acme');
    await dom.waitFor(() => assert.equal(f.calls.length, 1), { timeout: 3000 });
    typeQuery('acme ltd');
    await new Promise((r) => setTimeout(r, 450));
    assert.equal(f.calls.length, 1);
    assert.equal(input().value, 'acme ltd');
    f.restore();
  });
});
