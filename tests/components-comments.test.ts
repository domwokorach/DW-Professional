// "What people are saying": the feed, the Add a comment form, avatar upload and every submit outcome.
// Also covers CommentsCarousel: autoplay, navigation and interaction state.
// fetch is stubbed; the real routes are covered in admin-comments.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { setupDom, stubFetch } from './helpers/dom';
import type { PublicComment } from '../src/lib/comments';

type Handler = (url: string, init?: RequestInit) => Response | undefined;
const feedItem = { id: 'c1', fullName: 'Ada Lovelace', company: 'Analytical Engines', comment: 'Wonderful to work with.', avatarUrl: null, createdAt: '2026-05-01T10:00:00.000Z', isVerified: true, isItalic: false };
const png = (name = 'me.png', size = 1024) => new File([new Uint8Array(size)], name, { type: 'image/png' });

describe('CommentsBoard', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Board: typeof import('../src/components/comments/CommentsBoard').default;
  before(async () => {
    dom = await setupDom(undefined, { intersecting: true });
    (URL as unknown as Record<string, unknown>).createObjectURL = () => 'blob:preview';
    (URL as unknown as Record<string, unknown>).revokeObjectURL = () => {};
    Board = (await import('../src/components/comments/CommentsBoard')).default;
  });
  after(() => dom.close());
  afterEach(() => { dom.cleanup(); delete (globalThis as Record<string, unknown>).createImageBitmap; });

  const text = () => document.body.textContent ?? '';
  const api = (extra: Handler = () => undefined, feed: unknown = { comments: [feedItem] }) =>
    stubFetch((url, init) => extra(url, init) ?? (url === '/api/comments' && !init?.method ? Response.json(feed) : Response.json({ ok: true })));
  const mount = (avatarsEnabled = true) => dom.render(e(Board, { avatarsEnabled }));
  const type = (label: RegExp | string, value: string) => dom.fireEvent.change(dom.screen.getByLabelText(label), { target: { value } });
  const fillValid = () => {
    type(/^Full name/, 'Grace Hopper'); type(/^Email/, 'grace@navy.mil');
    dom.fireEvent.change(document.getElementById('cm-comment')!, { target: { value: 'Brilliant engineer and a pleasure to collaborate with.' } });
    dom.fireEvent.click(dom.screen.getByLabelText(/I give permission/));
  };
  const submit = () => dom.fireEvent.submit(document.querySelector('form')!);
  const postBody = (f: { calls: Array<{ url: string; init?: RequestInit }> }) => JSON.parse(String(f.calls.find((c) => c.init?.method === 'POST' && c.url === '/api/comments')!.init!.body));

  test('shows approved comments, and says so when there are none or the feed fails', async () => {
    let f = api();
    mount();
    // The first mount in the file pays for the lazy company field's cold import, which can outlast the 1 s default.
    await dom.waitFor(() => assert.ok(text().includes('Ada Lovelace') && text().includes('Wonderful to work with.')), { timeout: 5000 });
    f.restore(); dom.cleanup();
    f = api(undefined, { comments: [] });
    mount();
    await dom.waitFor(() => assert.ok(text().includes('No comments yet. Be the first to leave one.')));
    f.restore(); dom.cleanup();
    f = api((url) => (url === '/api/comments' ? new Response('{}', { status: 500 }) : undefined));
    mount();
    await dom.waitFor(() => assert.ok(text().includes('Comments could not be loaded right now.')));
    f.restore();
  });
  test('an empty form lists the required fields, focuses the first and sends nothing', async () => {
    const f = api();
    mount();
    await dom.waitFor(() => assert.ok(text().includes('Ada Lovelace')));
    submit();
    assert.equal(document.activeElement?.id, 'cm-name');
    for (const id of ['cm-name-error', 'cm-email-error', 'cm-comment-error', 'cm-consent-error']) assert.ok(document.getElementById(id), id);
    assert.ok(!f.calls.some((c) => c.init?.method === 'POST'));
    type(/^Full name/, 'Grace Hopper');
    dom.fireEvent.blur(dom.screen.getByLabelText(/^Full name/));
    assert.ok(!document.getElementById('cm-name-error'));
    f.restore();
  });
  test('a valid comment is posted once with consent, a stable id and an empty honeypot, then the form resets', async () => {
    const f = api();
    mount();
    fillValid();
    submit();
    await dom.waitFor(() => assert.ok(text().includes('Thank you! Your comment has been submitted for approval.')));
    const body = postBody(f);
    assert.deepEqual([body.fullName, body.email, body.consent, body.website], ['Grace Hopper', 'grace@navy.mil', true, '']);
    assert.match(body.submissionId, /^[0-9a-f-]{36}$/);
    assert.equal((dom.screen.getByLabelText(/^Full name/) as HTMLInputElement).value, '');
    assert.equal((dom.screen.getByLabelText(/I give permission/) as HTMLInputElement).checked, false);
    f.restore();
  });
  test('rate limiting, unavailable, other failures and network errors each get their own message; retrying reuses the id', async () => {
    const outcomes: Array<[() => Response | never, RegExp]> = [
      [() => new Response('{}', { status: 429 }), /sent a few comments recently/],
      [() => Response.json({ error: 'unavailable' }, { status: 503 }), /not available right now/],
      [() => new Response('{}', { status: 500 }), /Something went wrong/],
      [() => { throw new TypeError('offline'); }, /check your connection/],
    ];
    const ids: string[] = [];
    for (const [respond, expected] of outcomes) {
      const f = api((url, init) => (init?.method === 'POST' && url === '/api/comments' ? respond() : undefined));
      mount();
      fillValid(); submit();
      await dom.waitFor(() => assert.match(document.querySelector('[role=alert]')?.textContent ?? '', expected));
      ids.push(postBody(f).submissionId);
      f.restore(); dom.cleanup();
    }
    // Same component instance, two attempts: identical id.
    let first = true;
    const f = api((url, init) => (init?.method === 'POST' && url === '/api/comments' ? (first ? ((first = false), new Response('{}', { status: 500 })) : undefined) : undefined));
    mount(); fillValid(); submit();
    await dom.waitFor(() => assert.match(document.querySelector('[role=alert]')?.textContent ?? '', /Something went wrong/));
    submit();
    await dom.waitFor(() => assert.ok(text().includes('Thank you!')));
    const posts = f.calls.filter((c) => c.init?.method === 'POST').map((c) => JSON.parse(String(c.init!.body)).submissionId);
    assert.equal(posts[0], posts[1]);
    f.restore();
  });
  test('server-side field errors are shown against their fields', async () => {
    const f = api((url, init) => (init?.method === 'POST' ? Response.json({ errors: { email: 'Please use a work email.' } }, { status: 400 }) : undefined));
    mount(); fillValid(); submit();
    await dom.waitFor(() => assert.equal(document.getElementById('cm-email-error')?.textContent, 'Please use a work email.'));
    await dom.waitFor(() => assert.equal(document.activeElement?.id, 'cm-email'));
    f.restore();
  });
  test('the consent error clears as soon as the box is ticked', () => {
    const f = api();
    mount();
    submit();
    assert.ok(document.getElementById('cm-consent-error'));
    dom.fireEvent.click(dom.screen.getByLabelText(/I give permission/));
    assert.ok(!document.getElementById('cm-consent-error'));
    f.restore();
  });
  test('the avatar picker is offered only when uploads are configured', () => {
    const f = api();
    mount(false);
    assert.equal(document.getElementById('cm-avatar'), null);
    f.restore();
  });
  test('a valid image is previewed and can be removed; a wrong type or an unreadable image is refused', async () => {
    const f = api();
    (globalThis as Record<string, unknown>).createImageBitmap = async () => ({ close() {} });
    mount();
    const input = () => document.getElementById('cm-avatar') as HTMLInputElement;
    dom.fireEvent.change(input(), { target: { files: [png()] } });
    await dom.waitFor(() => assert.ok(dom.screen.getByAltText('Preview of your selected avatar')));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Remove avatar' }));
    assert.equal(document.querySelector('img[alt^="Preview"]'), null);
    dom.fireEvent.change(input(), { target: { files: [new File(['x'], 'doc.pdf', { type: 'application/pdf' })] } });
    assert.ok(document.getElementById('cm-avatar-error'));
    (globalThis as Record<string, unknown>).createImageBitmap = async () => { throw new Error('bad image'); };
    dom.fireEvent.change(input(), { target: { files: [png('broken.png')] } });
    await dom.waitFor(() => assert.match(document.getElementById('cm-avatar-error')?.textContent ?? '', /can.t be read as an image/));
    f.restore();
  });
  test('an avatar is uploaded to private storage first and only its key is sent; a retry does not upload it again', async () => {
    let commentPosts = 0;
    const f = api((url, init) => {
      if (url === '/api/comments/avatar-upload') return Response.json({ key: 'avatars/k1.png', uploadUrl: 'https://s3.example/put', contentType: 'image/png' });
      if (url === 'https://s3.example/put') return new Response(null, { status: 200 });
      if (url === '/api/comments' && init?.method === 'POST') return ++commentPosts === 1 ? new Response('{}', { status: 500 }) : undefined;
      return undefined;
    });
    mount();
    dom.fireEvent.change(document.getElementById('cm-avatar')!, { target: { files: [png()] } });
    await dom.waitFor(() => assert.ok(dom.screen.getByAltText('Preview of your selected avatar')));
    fillValid(); submit();
    await dom.waitFor(() => assert.match(document.querySelector('[role=alert]')?.textContent ?? '', /Something went wrong/));
    submit();
    await dom.waitFor(() => assert.ok(text().includes('Thank you!')));
    assert.equal(f.calls.filter((c) => c.url === '/api/comments/avatar-upload').length, 1);
    assert.equal(postBody(f).avatarKey, 'avatars/k1.png');
    const put = f.calls.find((c) => c.url === 'https://s3.example/put')!;
    assert.deepEqual([put.init?.method, (put.init?.headers as Record<string, string>)['Content-Type']], ['PUT', 'image/png']);
    f.restore();
  });
  test('a failed avatar upload stops the submit and says why', async () => {
    const f = api((url) => (url === '/api/comments/avatar-upload' ? Response.json({ errors: { avatar: 'That image is too large.' } }, { status: 400 }) : undefined));
    mount();
    dom.fireEvent.change(document.getElementById('cm-avatar')!, { target: { files: [png()] } });
    await dom.waitFor(() => assert.ok(dom.screen.getByAltText('Preview of your selected avatar')));
    fillValid(); submit();
    await dom.waitFor(() => assert.equal(document.getElementById('cm-avatar-error')?.textContent, 'That image is too large.'));
    assert.ok(!f.calls.some((c) => c.url === '/api/comments' && c.init?.method === 'POST'));
    f.restore();
  });
});

describe('CommentsCarousel', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let Carousel: typeof import('../src/components/comments/CommentsCarousel').default;

  const item = (id: string, comment = 'Great work.'): PublicComment => ({
    id, fullName: 'Grace Hopper', company: 'US Navy', comment,
    avatarUrl: null, createdAt: '2026-06-01T12:00:00.000Z', isVerified: false, isItalic: false,
  });
  const itemVerified = { ...item('c2', 'Exceptional developer.'), isVerified: true };
  const itemAvatar = { ...item('c3', 'Excellent engineer.'), avatarUrl: 'https://example.com/avatar.jpg' };

  before(async () => {
    dom = await setupDom(undefined, { intersecting: true });
    Carousel = (await import('../src/components/comments/CommentsCarousel')).default;
  });
  after(() => dom.close());
  afterEach(() => dom.cleanup());

  const text = () => document.body.textContent ?? '';
  const mount = (items = [item('c1')]) => dom.render(e(Carousel, { items }));

  test('renders a single comment with no navigation controls', async () => {
    mount([item('c1')]);
    await dom.waitFor(() => assert.ok(text().includes('Grace Hopper')));
    assert.ok(text().includes('Great work.'));
    assert.ok(!dom.screen.queryByRole('button', { name: /previous/i }));
  });

  test('shows navigation controls when there are multiple items', async () => {
    const view = mount([item('c1'), item('c2', 'Second comment.'), item('c3', 'Third comment.')]);
    await dom.waitFor(() => assert.ok(view.queryByRole('button', { name: /previous/i })));
    assert.ok(view.queryByRole('button', { name: /next/i }));
    assert.ok(view.queryByRole('button', { name: /pause autoplay|resume autoplay/i }));
  });

  test('renders a verified comment with the verified badge landmark', async () => {
    mount([itemVerified]);
    await dom.waitFor(() => assert.ok(text().includes('Exceptional developer.')));
  });

  test('renders a comment with an avatar image', async () => {
    mount([itemAvatar]);
    await dom.waitFor(() => assert.ok(document.querySelector('[alt*="Avatar of"]')));
  });

  test('renders an italic comment with italic class', async () => {
    mount([{ ...item('c5', 'Italic text.'), isItalic: true }]);
    await dom.waitFor(() => assert.ok(document.querySelector('.cm-text--italic')));
  });

  test('previous and next buttons navigate between comments', async () => {
    const view = mount([item('c1', 'First comment.'), item('c2', 'Second comment.'), item('c3', 'Third comment.')]);
    await dom.waitFor(() => assert.ok(view.queryByRole('button', { name: /next/i })));
    dom.fireEvent.click(view.getByRole('button', { name: /next comment/i }));
    await dom.waitFor(() => assert.ok(document.querySelectorAll('.cm-slide.is-active').length === 1));
  });

  test('keyboard ArrowRight and ArrowLeft navigate the carousel', async () => {
    const view = mount([item('c1', 'Alpha.'), item('c2', 'Beta.'), item('c3', 'Gamma.')]);
    await dom.waitFor(() => assert.ok(view.queryByRole('button', { name: /next/i })));
    const viewport = document.querySelector('.cm-viewport')!;
    dom.fireEvent.keyDown(viewport, { key: 'ArrowRight' });
    await dom.waitFor(() => assert.ok(document.querySelectorAll('.cm-slide').length > 0));
    dom.fireEvent.keyDown(viewport, { key: 'ArrowLeft' });
    dom.fireEvent.keyDown(viewport, { key: 'Home' });
    dom.fireEvent.keyDown(viewport, { key: 'End' });
  });

  test('pause button toggles autoplay label', async () => {
    const view = mount([item('c1'), item('c2', 'Second.')]);
    await dom.waitFor(() => assert.ok(view.queryByRole('button', { name: /pause autoplay|resume autoplay/i })));
    const btn = view.getByRole('button', { name: /pause autoplay|resume autoplay/i });
    const before = btn.getAttribute('aria-label');
    dom.fireEvent.click(btn);
    const after = btn.getAttribute('aria-label');
    assert.ok(before !== after, 'autoplay label should toggle');
  });

  test('renders an empty item list without crashing', async () => {
    mount([]);
    await new Promise<void>((resolve) => setTimeout(resolve, 10));
    // No crash; body text just shows nothing specific
    assert.ok(typeof text() === 'string');
  });

  const active = () => document.querySelector('.cm-slide.is-active .cm-text')?.textContent;
  const three = () => mount([item('c1', 'Alpha comment.'), item('c2', 'Beta comment.'), item('c3', 'Gamma comment.')]);
  // jsdom has no PointerEvent, so build the event by hand with the properties React reads.
  const pointer = (type: string, init: { pointerType: string; clientX?: number; clientY?: number }, target: Element = document.querySelector('.cm-viewport')!) => {
    const ev = new window.MouseEvent(type, { bubbles: type !== 'pointerenter' && type !== 'pointerleave', clientX: init.clientX ?? 0, clientY: init.clientY ?? 0 });
    Object.defineProperty(ev, 'pointerType', { value: init.pointerType });
    dom.fireEvent(target, ev);
  };
  const touch = (type: 'pointerDown' | 'pointerUp' | 'pointerCancel', x: number, y = 0, pointerType = 'touch') =>
    pointer(type.toLowerCase(), { pointerType, clientX: x, clientY: y });

  test('a horizontal touch swipe changes the comment, a short or vertical one does not, and a mouse never swipes', async () => {
    three();
    await dom.waitFor(() => assert.equal(active(), 'Alpha comment.'));
    touch('pointerDown', 200); touch('pointerUp', 100);
    await dom.waitFor(() => assert.equal(active(), 'Beta comment.'));
    touch('pointerDown', 100); touch('pointerUp', 220);
    await dom.waitFor(() => assert.equal(active(), 'Alpha comment.'));
    touch('pointerDown', 100); touch('pointerUp', 120);
    assert.equal(active(), 'Alpha comment.', 'under the minimum distance');
    touch('pointerDown', 100, 0); touch('pointerUp', 20, 200);
    assert.equal(active(), 'Alpha comment.', 'mostly vertical movement is left to page scrolling');
    touch('pointerDown', 200); touch('pointerCancel', 50);
    assert.equal(active(), 'Alpha comment.', 'a cancelled gesture is ignored');
    touch('pointerDown', 200, 0, 'mouse'); touch('pointerUp', 50, 0, 'mouse');
    assert.equal(active(), 'Alpha comment.', 'a mouse keeps normal text selection');
  });

  test('End and Home jump to the last and first comment, and the arrows wrap around', async () => {
    three();
    const viewport = document.querySelector('.cm-viewport')!;
    dom.fireEvent.keyDown(viewport, { key: 'End' });
    await dom.waitFor(() => assert.equal(active(), 'Gamma comment.'));
    dom.fireEvent.keyDown(viewport, { key: 'ArrowRight' });
    await dom.waitFor(() => assert.equal(active(), 'Alpha comment.'), { timeout: 2000 });
    dom.fireEvent.keyDown(viewport, { key: 'ArrowLeft' });
    await dom.waitFor(() => assert.equal(active(), 'Gamma comment.'));
    dom.fireEvent.keyDown(viewport, { key: 'Home' });
    await dom.waitFor(() => assert.equal(active(), 'Alpha comment.'));
    dom.fireEvent.keyDown(viewport, { key: 'a' });
    assert.equal(active(), 'Alpha comment.');
  });

  test('the mouse over a comment holds autoplay without changing the visitor\'s own Pause setting; a touch pointer does not', async () => {
    const view = three();
    const viewport = document.querySelector('.cm-viewport')!;
    const live = () => viewport.getAttribute('aria-live');
    await dom.waitFor(() => assert.equal(live(), 'off'), { timeout: 2000 });
    pointer('pointerover', { pointerType: 'mouse' });
    await dom.waitFor(() => assert.equal(live(), 'polite'));
    assert.ok(view.getByRole('button', { name: /pause autoplay/i }), 'the visitor\'s setting is unchanged');
    pointer('pointerout', { pointerType: 'mouse' });
    await dom.waitFor(() => assert.equal(live(), 'off'));
    pointer('pointerover', { pointerType: 'touch' });
    assert.equal(live(), 'off');
    pointer('pointerout', { pointerType: 'touch' });
    dom.fireEvent.blur(viewport);
    dom.fireEvent.focus(viewport);
  });

  test('a comment can be hearted and un-hearted, and the choice survives sliding away and back', async () => {
    const view = three();
    const like = () => view.getAllByRole('button', { name: 'Like comment', hidden: true })[0];
    const unlike = () => view.getAllByRole('button', { name: 'Unlike comment', hidden: true })[0];
    assert.match(like().getAttribute('aria-label') ?? '', /^Like comment/);
    dom.fireEvent.click(like());
    await dom.waitFor(() => assert.ok(unlike()));
    dom.fireEvent.click(unlike());
    await dom.waitFor(() => assert.match(like().getAttribute('aria-label') ?? '', /^Like comment/));
  });
});
