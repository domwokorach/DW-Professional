import { darkTheme, lightTheme } from '~/theme/colors';

const luminance = (hex: string) => {
  const n = parseInt(hex.replace('#', '').slice(0, 6), 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// WCAG 2.2 AA: 4.5:1 for normal text. Text tokens are checked against the surfaces they are drawn on.
describe.each([['light', lightTheme], ['dark', darkTheme]] as const)('%s theme contrast (WCAG AA)', (_name, t) => {
  it.each([['ink', t.ink], ['text2', t.text2], ['text3', t.text3], ['ink2', t.ink2]])('%s on cream', (_k, fg) => {
    expect(contrast(fg, t.cream)).toBeGreaterThanOrEqual(4.5);
  });
  it('ink on card', () => expect(contrast(t.ink, t.card)).toBeGreaterThanOrEqual(4.5));
  it('text2 on card', () => expect(contrast(t.text2, t.card)).toBeGreaterThanOrEqual(4.5));
});
