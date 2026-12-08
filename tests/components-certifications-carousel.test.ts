// The certifications carousel itself (cards, counter, pagination, arrows, keyboard) rendered in jsdom with the real
// swipeable-cards library. Certificate files are private signed URLs, so previews are only ever loaded, never fetched here.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, mock, test } from 'node:test';
import { createElement as e } from 'react';
import type { Certification } from '../src/types';
import { setupDom } from './helpers/dom';

const cert = (n: number, over: Partial<Certification> = {}): Certification => ({
  id: `c${n}`, number: String(n).padStart(2, '0'), name: `Certificate ${n}`, objectKey: `k/${n}.png`, fileType: 'image', url: `https://signed.example/${n}.png?sig=private`, ...over,
});

let reduced = false;

describe('CertificationsCarousel', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Carousel: typeof import('../src/components/learning/CertificationsCarousel').default;
  before(async () => {
    dom = await setupDom();
    mock.module('@/hooks/use-reduced-motion-safe', { exports: { useReducedMotionSafe: () => reduced } } as unknown as Parameters<typeof mock.module>[1]);
    // jsdom has no Web Animations; the swipeable-cards library animates cards with element.animate.
    (window.HTMLElement.prototype as unknown as Record<string, unknown>).animate = () => ({
      finished: Promise.resolve(), cancel() {}, finish() {}, play() {}, pause() {}, reverse() {}, addEventListener() {}, removeEventListener() {}, onfinish: null, oncancel: null,
    });
    Carousel = (await import('../src/components/learning/CertificationsCarousel')).default;
  });
  after(() => dom.close());
  afterEach(() => { dom.cleanup(); reduced = false; });
  const text = () => document.body.textContent ?? '';

  test('with no certificates it says so, and shows the reason when there is one', () => {
    dom.render(e(Carousel, { certifications: [] }));
    assert.ok(dom.screen.getByRole('status'));
    assert.ok(text().includes('No certificates available'));
    dom.cleanup();
    dom.render(e(Carousel, { certifications: [], error: 'The certificate store is offline.' }));
    assert.ok(text().includes('The certificate store is offline.'));
  });

  test('the first certificate is shown with its counter, and every one is reachable from the pagination', async () => {
    dom.render(e(Carousel, { certifications: [cert(1), cert(2, { category: 'Frontend', level: 'Advanced', issuer: 'HackerRank', technology: 'React', issuedAt: '2025-10-01', credentialUrl: 'https://verify.example/2' }), cert(3, { fileType: 'pdf' })] }));
    await dom.waitFor(() => assert.ok(dom.screen.getByLabelText('Choose a certificate')));
    assert.ok(text().includes('01 / 03'));
    assert.equal(dom.screen.getAllByRole('button', { name: /Show certificate/ }).length, 3);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Show certificate 2: Certificate 2' }));
    await dom.waitFor(() => assert.ok(text().includes('02 / 03')));
    assert.ok(text().includes('Frontend') && text().includes('Advanced') && text().includes('HackerRank · React') && text().includes('2025-10-01'));
    assert.equal(document.querySelector<HTMLAnchorElement>('a.cert-card__link[href="https://verify.example/2"]') !== null, true, 'the credential link is preferred over the file');
    assert.ok(text().includes('Issuer not specified'));
    assert.ok(document.querySelector('iframe') === null, 'a PDF is only framed while it is the front card');
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Show certificate 3: Certificate 3' }));
    await dom.waitFor(() => assert.ok(document.querySelector('iframe') !== null));
    assert.match(document.querySelector('iframe')?.getAttribute('src') ?? '', /#page=1&view=FitH&toolbar=0&navpanes=0$/);
    dom.fireEvent.load(document.querySelector('iframe')!);
    dom.fireEvent.error(document.querySelector('iframe')!);
  });

  test('previous and next move through the stack, and the arrow keys do the same', async () => {
    dom.render(e(Carousel, { certifications: [cert(1), cert(2), cert(3)] }));
    await dom.waitFor(() => assert.ok(text().includes('01 / 03')));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Previous certificate' }));
    await dom.waitFor(() => assert.ok(text().includes('03 / 03')));
    const region = dom.screen.getByLabelText(/Certification carousel/);
    dom.fireEvent.keyDown(region, { key: 'ArrowLeft' });
    await dom.waitFor(() => assert.ok(text().includes('02 / 03')));
    dom.fireEvent.keyDown(region, { key: 'Enter' });
    assert.ok(text().includes('02 / 03'), 'other keys do nothing');
    assert.ok(region.getAttribute('tabindex') === '0');
  });

  test('with reduced motion Next and the right arrow advance the stack directly, without a swipe animation', async () => {
    reduced = true;
    dom.render(e(Carousel, { certifications: [cert(1), cert(2), cert(3)] }));
    await dom.waitFor(() => assert.ok(text().includes('01 / 03')));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Next certificate' }));
    await dom.waitFor(() => assert.ok(text().includes('02 / 03')));
    dom.fireEvent.keyDown(dom.screen.getByLabelText(/Certification carousel/), { key: 'ArrowRight' });
    await dom.waitFor(() => assert.ok(text().includes('03 / 03')));
  });

  test('a card that is not in front comes forward when clicked, and its link is not tabbable', async () => {
    dom.render(e(Carousel, { certifications: [cert(1), cert(2)] }));
    await dom.waitFor(() => assert.ok(text().includes('01 / 02')));
    const cards = Array.from(document.querySelectorAll<HTMLElement>('article.cert-card'));
    assert.ok(cards.length >= 2);
    const hidden = cards.find((c) => c.getAttribute('aria-hidden') === 'true');
    assert.ok(hidden, 'only the front card is exposed to assistive technology');
    assert.equal(hidden?.querySelector('a')?.getAttribute('tabindex'), '-1');
    dom.fireEvent.click(hidden!);
    await dom.waitFor(() => assert.ok(text().includes('02 / 02')));
    dom.fireEvent.click(document.querySelector('article.cert-card[aria-hidden="false"]')!);
    assert.ok(text().includes('02 / 02'), 'clicking the front card changes nothing');
  });

  test('image previews swap their placeholder for the image once it loads, or for an error notice', async () => {
    dom.render(e(Carousel, { certifications: [cert(1)] }));
    await dom.waitFor(() => assert.ok(document.querySelector('img')));
    const img = document.querySelector('img') as HTMLImageElement;
    assert.ok(dom.screen.getByTestId('certificate-fallback').textContent?.includes('Loading certificate preview'));
    dom.fireEvent.load(img);
    await dom.waitFor(() => assert.ok(document.querySelector('[data-testid=certificate-fallback]') === null));
    dom.fireEvent.error(img);
    await dom.waitFor(() => assert.ok(text().includes('Certificate preview unavailable')));
  });
});
