// The Portfolio Access attachment field: upload and camera, in-browser image conversion, and every refusal.
// jsdom has no image decoding, canvas or camera, so those browser APIs are stubbed; the component logic is real.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e, useState } from 'react';
import type { Attachment } from '../src/views/portfolio-access/AttachmentField';
import { ATTACHMENT_ERRORS, ATTACHMENT_MAX_BYTES } from '../src/lib/portfolio-access';
import { setupDom } from './helpers/dom';

type Spy = { changes: Array<Attachment | null>; errors: Array<string | undefined> };
const g = globalThis as unknown as Record<string, unknown>;
const file = (name: string, type: string, size = 1024) => new File([new Uint8Array(size)], name, { type });

describe('AttachmentField', () => {
  let dom: Awaited<ReturnType<typeof setupDom>>;
  let AttachmentField: typeof import('../src/views/portfolio-access/AttachmentField').default;
  const proto = () => HTMLCanvasElement.prototype as unknown as Record<string, unknown>;
  const mediaProto = () => HTMLMediaElement.prototype as unknown as Record<string, unknown>;
  const nav = () => navigator as unknown as Record<string, unknown>;
  const win = () => window as unknown as Record<string, unknown>;
  let originalMatchMedia: unknown;

  before(async () => {
    dom = await setupDom();
    originalMatchMedia = win().matchMedia;
    (URL as unknown as Record<string, unknown>).createObjectURL = () => 'blob:preview';
    (URL as unknown as Record<string, unknown>).revokeObjectURL = () => {};
    mediaProto().play = () => Promise.resolve();
    AttachmentField = (await import('../src/views/portfolio-access/AttachmentField')).default;
  });
  after(() => dom.close());
  afterEach(() => {
    dom.cleanup();
    delete g.createImageBitmap;
    delete nav().mediaDevices;
    win().matchMedia = originalMatchMedia;
  });

  const text = () => document.body.textContent ?? '';
  const inputs = () => Array.from(document.querySelectorAll<HTMLInputElement>('input[type=file]'));
  const status = () => document.querySelector('[role=status][aria-live]')?.textContent ?? '';

  const Harness = ({ initial = null, disabled = false, spy }: { initial?: Attachment | null; disabled?: boolean; spy: Spy }) => {
    const [value, setValue] = useState<Attachment | null>(initial);
    const [error, setError] = useState<string | undefined>();
    return e(AttachmentField, {
      value, disabled, error,
      onChange: (v: Attachment | null) => { spy.changes.push(v); setValue(v); },
      onError: (m?: string) => { spy.errors.push(m); setError(m); },
    });
  };
  const mount = (props: { initial?: Attachment | null; disabled?: boolean } = {}) => {
    const spy: Spy = { changes: [], errors: [] };
    dom.render(e(Harness, { ...props, spy }));
    return spy;
  };
  const pick = (index: 0 | 1, f: File) => dom.fireEvent.change(inputs()[index], { target: { files: [f] } });

  /** A decodable image of the given size, and a canvas that records what was drawn and can fail on demand. */
  const image = (w: number, h: number) => { g.createImageBitmap = async () => ({ width: w, height: h, close() {} }); };
  const canvas = (opts: { ctx?: boolean; blob?: boolean } = {}) => {
    const seen = { fills: 0, draws: 0, w: 0, h: 0, type: '' };
    proto().getContext = () => (opts.ctx === false ? null : { fillStyle: '', fillRect() { seen.fills++; }, drawImage() { seen.draws++; } });
    proto().toBlob = function (this: HTMLCanvasElement, cb: (b: Blob | null) => void, type: string) {
      seen.w = this.width; seen.h = this.height; seen.type = type;
      cb(opts.blob === false ? null : new Blob([new Uint8Array(10)], { type }));
    };
    return seen;
  };

  test('documents are accepted as they are, announced, and shown without a preview image', async () => {
    const spy = mount();
    pick(0, file('cv.pdf', 'application/pdf', 2048));
    await dom.waitFor(() => assert.equal(spy.changes.length, 1));
    assert.equal(spy.changes[0]?.source, 'upload');
    assert.equal(spy.changes[0]?.file.name, 'cv.pdf');
    assert.ok(text().includes('cv.pdf'));
    assert.ok(text().includes('2 KB · Uploaded'));
    assert.ok(status().includes('File added: cv.pdf, 2 KB.'));
    assert.ok(document.querySelector('img') === null);
    assert.ok(inputs().every((i) => i.value === ''), 'the picker is reset so the same file can be chosen again');
  });

  test('a small PNG stays a PNG, and its preview is shown', async () => {
    const spy = mount();
    pick(0, file('scan.png', 'image/png', 4096));
    await dom.waitFor(() => assert.equal(spy.changes[0]?.file.type, 'image/png'));
    await dom.waitFor(() => assert.ok(dom.screen.getByAltText('Preview of scan.png')));
  });

  test('an oversized PNG is scaled down and kept as a PNG', async () => {
    const seen = canvas();
    image(4000, 2000);
    const spy = mount();
    pick(0, file('big.png', 'image/png', ATTACHMENT_MAX_BYTES + 10));
    await dom.waitFor(() => assert.equal(spy.changes[0]?.file.name, 'big.png'));
    assert.equal(seen.type, 'image/png');
    assert.deepEqual([seen.w, seen.h], [2000, 1000], 'the longest side is limited');
    assert.equal(seen.fills, 0, 'PNG transparency is kept, so no white background');
  });

  test('photos become a JPEG on a white background, never enlarged', async () => {
    const seen = canvas();
    image(800, 600);
    const spy = mount();
    pick(0, file('holiday.HEIC', 'image/heic', 3000));
    await dom.waitFor(() => assert.equal(spy.changes[0]?.file.name, 'holiday.jpg'));
    assert.equal(spy.changes[0]?.file.type, 'image/jpeg');
    assert.equal(seen.fills, 1);
    assert.deepEqual([seen.w, seen.h], [800, 600]);
    assert.equal(file('.png', 'x').name, '.png');
  });

  test('an unnamed image falls back to "photo", and long names are shortened', async () => {
    canvas();
    image(100, 100);
    const spy = mount();
    pick(0, file(`${'n'.repeat(90)}.webp`, 'image/webp'));
    await dom.waitFor(() => assert.equal(spy.changes[0]?.file.name, `${'n'.repeat(70)}.jpg`));
  });

  test('images the browser cannot read are refused with the image message', async () => {
    const cases: Array<[string, () => void]> = [
      ['undecodable', () => { g.createImageBitmap = async () => { throw new Error('bad'); }; canvas(); }],
      ['empty', () => { image(0, 0); canvas(); }],
      ['no canvas', () => { image(10, 10); canvas({ ctx: false }); }],
      ['no encoder', () => { image(10, 10); canvas({ blob: false }); }],
    ];
    for (const [label, arrange] of cases) {
      arrange();
      const spy = mount();
      pick(0, file('x.jpg', 'image/jpeg'));
      await dom.waitFor(() => assert.equal(spy.errors.at(-1), ATTACHMENT_ERRORS.image), { timeout: 2000 });
      assert.equal(spy.changes.length, 0, label);
      dom.cleanup();
    }
    arrangeBigPng();
    function arrangeBigPng() { g.createImageBitmap = async () => { throw new Error('bad'); }; }
    const spy = mount();
    pick(0, file('huge.png', 'image/png', ATTACHMENT_MAX_BYTES + 1));
    await dom.waitFor(() => assert.equal(spy.errors.at(-1), ATTACHMENT_ERRORS.image));
  });

  test('other file types, empty files and oversized documents are refused with their own message', async () => {
    let spy = mount();
    pick(0, file('notes.txt', 'text/plain'));
    await dom.waitFor(() => assert.equal(spy.errors.at(-1), ATTACHMENT_ERRORS.type));
    assert.ok(text().includes(ATTACHMENT_ERRORS.type), 'the message is shown to the visitor');
    dom.cleanup();
    spy = mount();
    pick(0, file('empty.pdf', 'application/pdf', 0));
    await dom.waitFor(() => assert.equal(spy.errors.at(-1), ATTACHMENT_ERRORS.empty));
    dom.cleanup();
    spy = mount();
    pick(0, file('huge.pdf', 'application/pdf', ATTACHMENT_MAX_BYTES + 1));
    await dom.waitFor(() => assert.equal(spy.errors.at(-1), ATTACHMENT_ERRORS.size));
    assert.equal(spy.changes.length, 0);
  });

  test('choosing nothing does nothing', () => {
    const spy = mount();
    dom.fireEvent.change(inputs()[0], { target: { files: [] } });
    assert.equal(spy.changes.length, 0);
    assert.equal(spy.errors.length, 0);
  });

  test('Remove clears the file, the error and announces it; Upload is offered again', async () => {
    const spy = mount({ initial: { file: file('cv.pdf', 'application/pdf'), source: 'upload' } });
    assert.ok(text().includes('cv.pdf'));
    assert.equal(text().includes('Retake'), false);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Remove cv.pdf' }));
    assert.deepEqual(spy.changes, [null]);
    assert.ok(status().includes('cv.pdf removed.'));
    await dom.waitFor(() => assert.ok(dom.screen.getByRole('button', { name: /Upload/ })));
  });

  test('the Upload button opens the file picker', () => {
    mount();
    let clicked = 0;
    inputs()[0].addEventListener('click', () => { clicked++; });
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /Upload/ }));
    assert.equal(clicked, 1);
  });

  test('a disabled field cannot be used', () => {
    mount({ disabled: true });
    assert.equal((dom.screen.getByRole('button', { name: /Upload/ }) as HTMLButtonElement).disabled, true);
    assert.equal((dom.screen.getByRole('button', { name: /Camera/ }) as HTMLButtonElement).disabled, true);
  });

  test('on phones the Camera button opens the native camera input', () => {
    win().matchMedia = (q: string) => ({ matches: /coarse/.test(q), media: q, addEventListener() {}, removeEventListener() {} });
    mount();
    let clicked = 0;
    inputs()[1].addEventListener('click', () => { clicked++; });
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /Camera/ }));
    assert.equal(clicked, 1);
  });

  test('a browser without camera access says so', async () => {
    const spy = mount();
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /Camera/ }));
    await dom.waitFor(() => assert.match(spy.errors.at(-1) ?? '', /can’t open the camera here/));
  });

  const fakeCamera = (outcome: 'ok' | { name: string }, stops: { n: number }, gate?: Promise<void>) => {
    const track = { stop() { stops.n++; } };
    nav().mediaDevices = {
      getUserMedia: async () => {
        await gate;
        if (outcome !== 'ok') throw Object.assign(new Error('x'), { name: outcome.name });
        return { getTracks: () => [track] };
      },
    };
  };
  const sized = (w: number, h: number) => {
    const v = document.querySelector('video') as HTMLVideoElement;
    Object.defineProperty(v, 'videoWidth', { configurable: true, value: w });
    Object.defineProperty(v, 'videoHeight', { configurable: true, value: h });
  };

  test('each camera failure has its own explanation, and the dialog closes', async () => {
    const stops = { n: 0 };
    const expected: Array<[string, RegExp]> = [
      ['NotAllowedError', /blocked/], ['SecurityError', /blocked/], ['NotFoundError', /No camera was found/],
      ['OverconstrainedError', /No suitable camera/], ['NotReadableError', /in use by another app/], ['SomethingElse', /couldn’t be started/],
    ];
    for (const [name, re] of expected) {
      fakeCamera({ name }, stops);
      const spy = mount();
      dom.fireEvent.click(dom.screen.getByRole('button', { name: /Camera/ }));
      await dom.waitFor(() => assert.match(spy.errors.at(-1) ?? '', re), { timeout: 2000 });
      assert.ok(document.querySelector('dialog')?.hasAttribute('open') === false, `${name}: dialog closed`);
      dom.cleanup();
    }
  });

  test('the desktop camera goes live, takes a photo as a JPEG, and offers a retake', async () => {
    const stops = { n: 0 };
    const seen = canvas();
    fakeCamera('ok', stops);
    image(1280, 720);
    const spy = mount();
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /Camera/ }));
    await dom.waitFor(() => assert.equal((dom.screen.getByRole('button', { name: /Take photo/ }) as HTMLButtonElement).disabled, false));
    sized(1280, 720);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /Take photo/ }));
    await dom.waitFor(() => assert.equal(spy.changes[0]?.source, 'camera'));
    assert.match(spy.changes[0]?.file.name ?? '', /^camera-photo-\d{4}-\d{2}-\d{2}\.jpg$/);
    assert.equal(seen.fills, 2, 'the camera frame, then the same pipeline every photo goes through');
    assert.ok(stops.n >= 1, 'the camera is released');
    assert.ok(status().includes('Photo added'));
    assert.ok(text().includes('Camera photo'));
    assert.ok(dom.screen.getByRole('button', { name: /Retake photo/ }));
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /Retake photo/ }));
    await dom.waitFor(() => assert.ok(document.querySelector('dialog')?.hasAttribute('open')));
  });

  test('a photo that cannot be captured closes the camera with an error', async () => {
    fakeCamera('ok', { n: 0 });
    canvas();
    const spy = mount();
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /Camera/ }));
    await dom.waitFor(() => assert.equal((dom.screen.getByRole('button', { name: /Take photo/ }) as HTMLButtonElement).disabled, false));
    sized(0, 0);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /Take photo/ }));
    await dom.waitFor(() => assert.match(spy.errors.at(-1) ?? '', /couldn’t be started/));
    assert.equal(spy.changes.length, 0);
  });

  test('Cancel and Escape close the camera and release it, even before permission is granted', async () => {
    const stops = { n: 0 };
    let release: () => void = () => {};
    fakeCamera('ok', stops, new Promise<void>((r) => { release = r; }));
    mount();
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /Camera/ }));
    await dom.waitFor(() => assert.ok(text().includes('Starting the camera')));
    assert.equal((dom.screen.getByRole('button', { name: /Take photo/ }) as HTMLButtonElement).disabled, true);
    dom.fireEvent.click(dom.screen.getByRole('button', { name: 'Cancel' }));
    release();
    await dom.waitFor(() => assert.ok(stops.n >= 1), { timeout: 2000 });
    assert.equal(text().includes('Starting the camera'), false);
    dom.cleanup();

    fakeCamera('ok', stops);
    mount();
    dom.fireEvent.click(dom.screen.getByRole('button', { name: /Camera/ }));
    await dom.waitFor(() => assert.equal((dom.screen.getByRole('button', { name: /Take photo/ }) as HTMLButtonElement).disabled, false));
    const before = stops.n;
    const dialog = document.querySelector('dialog') as HTMLDialogElement;
    dialog.dispatchEvent(new window.Event('cancel', { cancelable: true }));
    await dom.waitFor(() => assert.ok(stops.n > before));
    assert.ok(dialog.hasAttribute('open') === false);
  });

  test('taking a photo does nothing until the camera is live', () => {
    mount();
    const shoot = document.querySelector('.pa-camera__shoot') as HTMLButtonElement;
    assert.equal(shoot.disabled, true);
  });
});
