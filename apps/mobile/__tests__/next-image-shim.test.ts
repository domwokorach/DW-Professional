import { resolveSrc } from '../web/shims/next-image';

const BASE = 'https://res.cloudinary.com/dkkuwmr42/image/upload';

// Regression: browsers asking Cloudinary directly for f_auto get HTTP 401 (strict transformations), which broke 14 images on Expo Web.
describe('next/image web shim: resolveSrc', () => {
  it('requests the original instead of the f_auto,q_auto derivative', () => {
    expect(resolveSrc(`${BASE}/f_auto,q_auto/v1/a.jpg`)).toBe(`${BASE}/v1/a.jpg`);
  });

  it.each([
    `${BASE}/f_jpg,q_auto/v1/a.heic`,
    `${BASE}/v1/a.jpg`,
    '/projects/piggy-bank.webp',
    'https://example.com/image/upload/f_auto,q_auto/a.jpg',
  ])('leaves %s unchanged', (url) => {
    expect(resolveSrc(url)).toBe(url);
  });
});
