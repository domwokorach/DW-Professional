// Server-side pieces that need no browser: the weather client and icon mapping, the moderation email (escaping, links,
// secrets) and the legal pages rendered to HTML.
import assert from 'node:assert/strict';
import { after, afterEach, before, describe, test } from 'node:test';
import { createElement as e } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { getWeatherIcon, weatherIconUrl } from '../src/lib/weather/icon';
import { textLinksTo } from './helpers/url';

const realFetch = globalThis.fetch;
const env = { key: process.env.OPENWEATHER };

describe('weather', () => {
  let getWeather: typeof import('../src/lib/weather/get-weather.server').getWeather;
  const warn = console.warn;
  before(async () => { getWeather = (await import('../src/lib/weather/get-weather.server')).getWeather; console.warn = () => {}; });
  after(() => { console.warn = warn; globalThis.fetch = realFetch; if (env.key === undefined) delete process.env.OPENWEATHER; else process.env.OPENWEATHER = env.key; });
  afterEach(() => { globalThis.fetch = realFetch; });

  const current = (over: Record<string, unknown> = {}) => ({ weather: [{ id: 500, description: 'light rain', icon: '10d' }], main: { temp: 12.6, feels_like: 10.4 }, dt: 1000, sys: { sunrise: 500, sunset: 2000 }, ...over });
  const stub = (api: () => Response, icon: () => Response = () => new Response('<svg xmlns="x"><circle/><animate attributeName="a" dur="1s"/><animateTransform type="rotate"></animateTransform><set to="1"/></svg>')) => {
    const urls: string[] = [];
    globalThis.fetch = (async (url: string | URL) => { urls.push(String(url)); return String(url).includes('openweathermap') ? api() : icon(); }) as typeof fetch;
    return urls;
  };

  test('without a key nothing is requested', async () => {
    delete process.env.OPENWEATHER;
    const urls = stub(() => Response.json(current()));
    assert.equal(await getWeather(), null);
    assert.equal(urls.length, 0);
  });
  test('returns rounded temperatures, a sentence-case condition, the London label and a still icon', async () => {
    process.env.OPENWEATHER = 'secret-key';
    const urls = stub(() => Response.json(current()));
    const w = (await getWeather())!;
    assert.deepEqual([w.temperature, w.feelsLike, w.condition, w.location], [13, 10, 'Light rain', 'London, UK']);
    assert.equal(w.iconSrc, 'https://cdn.meteocons.com/3.0.0-next.10/svg/line/rain.svg');
    const svg = decodeURIComponent(w.staticIconSrc!.replace('data:image/svg+xml,', ''));
    assert.ok(svg.startsWith('<svg') && svg.includes('<circle/>'));
    assert.ok(!/animate|<set/.test(svg), 'animations are stripped');
    assert.ok(urls[0].includes('units=metric') && urls[0].includes('appid=secret-key') && urls[0].includes('lat=51.5072'));
  });
  test('API errors, odd payloads and network failures give null and never leak the key into a log', async () => {
    process.env.OPENWEATHER = 'secret-key';
    const logged: string[] = [];
    console.warn = (...a: unknown[]) => { logged.push(a.join(' ')); };
    for (const respond of [() => new Response('{}', { status: 401 }), () => Response.json({}), () => Response.json({ weather: [{ id: 'x' }], main: {} }), () => Response.json(null)]) {
      stub(respond);
      assert.equal(await getWeather(), null);
    }
    globalThis.fetch = (async () => { throw new Error('offline secret-key'); }) as typeof fetch;
    assert.equal(await getWeather(), null);
    assert.ok(logged.length >= 5 && logged.every((l) => !l.includes('secret-key')));
    console.warn = () => {};
  });
  test('a failed or non-SVG icon download still returns the weather, just without the still icon', async () => {
    process.env.OPENWEATHER = 'k';
    stub(() => Response.json(current()), () => new Response('nope', { status: 404 }));
    assert.equal((await getWeather())!.staticIconSrc, undefined);
    stub(() => Response.json(current()), () => new Response('<html>not an svg</html>'));
    assert.equal((await getWeather())!.staticIconSrc, undefined);
    globalThis.fetch = (async (url: string | URL) => { if (String(url).includes('openweathermap')) return Response.json(current()); throw new Error('cdn down'); }) as typeof fetch;
    assert.equal((await getWeather())!.staticIconSrc, undefined);
  });
  test('day or night comes from the icon code, falling back to sunrise and sunset, then to day', async () => {
    process.env.OPENWEATHER = 'k';
    const icon = async (over: Record<string, unknown>) => { stub(() => Response.json(current({ weather: [{ id: 800, description: 'clear sky', ...over }] }))); return (await getWeather())!.iconSrc.split('/svg/')[1]; };
    assert.equal(await icon({ icon: '01n' }), 'line/clear-night.svg');
    assert.equal(await icon({ icon: '01d' }), 'line/clear-day.svg');
    assert.equal(await icon({}), 'line/clear-day.svg', 'dt is between sunrise and sunset');
    stub(() => Response.json(current({ weather: [{ id: 800, description: 'clear' }], dt: 5000 })));
    assert.equal((await getWeather())!.iconSrc.split('/svg/')[1], 'line/clear-night.svg');
    stub(() => Response.json(current({ weather: [{ id: 800, description: 'clear' }], sys: undefined })));
    assert.equal((await getWeather())!.iconSrc.split('/svg/')[1], 'line/clear-day.svg');
  });

  describe('getWeatherIcon', () => {
    const cases: Array<[number, boolean, string]> = [
      [200, true, 'line/thunderstorms'], [232, true, 'line/thunderstorms-drizzle'], [301, true, 'line/drizzle'], [500, true, 'line/rain'], [503, true, 'line/extreme-rain'],
      [511, true, 'line/sleet'], [600, true, 'line/snow'], [602, true, 'line/extreme-snow'], [622, true, 'line/extreme-snow'], [613, true, 'line/sleet'],
      [701, true, 'line/mist'], [711, true, 'line/extreme-smoke'], [721, true, 'line/fog-day'], [721, false, 'line/haze-night'], [741, true, 'line/fog-day'], [741, false, 'line/fog-night'],
      [731, true, 'line/extreme-haze'], [762, true, 'line/extreme-smoke'], [781, true, 'flat/extreme'], [800, true, 'line/clear-day'], [800, false, 'line/clear-night'],
      [801, true, 'line/mostly-clear-day'], [802, false, 'line/cloudy'], [804, true, 'line/cloudy'], [906, true, 'line/hail'], [799, true, 'line/fog'], [950, true, 'flat/extreme'], [42, true, 'line/cloudy'],
    ];
    for (const [id, day, expected] of cases) test(`${id} ${day ? 'day' : 'night'} → ${expected}`, () => assert.equal(getWeatherIcon(id, day), expected));
    test('icon URLs point at the pinned Meteocons version', () => assert.equal(weatherIconUrl('line/rain'), 'https://cdn.meteocons.com/3.0.0-next.10/svg/line/rain.svg'));
  });
});

describe('moderation email', () => {
  let render: typeof import('../src/lib/comment-email.server').renderCommentEmail;
  before(async () => { render = (await import('../src/lib/comment-email.server')).renderCommentEmail; });
  const input = (over = {}) => ({ fullName: 'Jane <b>Smith</b>', email: 'jane@acme.com', company: 'Acme & Sons', comment: 'Great.\n\n<script>alert(1)</script>', hasAvatar: false, device: 'Desktop · macOS', ipAddress: '203.0.113.5', submittedAt: new Date('2026-05-01T10:00:00Z'), siteUrl: 'https://www.dominicwokorach.me', ...over });

  test('every visitor-supplied value is escaped in the HTML', () => {
    const { html } = render(input());
    assert.ok(!html.includes('<script>alert(1)</script>') && !html.includes('<b>Smith</b>'));
    assert.ok(html.includes('&lt;script&gt;') && html.includes('Acme &amp; Sons'));
  });
  test('links only to the sign-in-protected admin page, with no remote images, tokens or forms', () => {
    const { html, text } = render(input());
    assert.ok(textLinksTo(html, 'www.dominicwokorach.me', '/admin/comments') && textLinksTo(text, 'www.dominicwokorach.me', '/admin/comments'));
    assert.ok(!/<img|<form|<script|token|password/i.test(html.replace(/&lt;script&gt;.*?&lt;\/script&gt;/g, '')));
    assert.ok(html.includes('mailto:jane%40acme.com') || html.includes('mailto:jane@acme.com'));
  });
  test('the plain-text version carries the same facts', () => {
    const { text } = render(input({ hasAvatar: true, company: '', device: null }));
    for (const s of ['NEW CANDIDATE COMMENT', 'Uploaded (view it in the dashboard)', 'Company:     —', 'Device:      Unknown', '203.0.113.5', 'Status:      Pending', 'Submitted through dominicwokorach.me']) assert.ok(text.includes(s), s);
  });
});

describe('legal pages', () => {
  const pages: Array<[string, () => Promise<{ default: () => unknown }>, RegExp]> = [];
  let views: typeof import('../src/views/legal');
  before(async () => { views = await import('../src/views/legal'); });
  const html = (name: string) => renderToStaticMarkup(e((views as unknown as Record<string, () => unknown>)[name] as never));
  void pages;

  for (const [name, heading] of [['PrivacyView', /Privacy/i], ['TermsView', /Terms/i], ['CookieView', /Cookie/i], ['AccessibilityView', /Accessibility/i]] as Array<[string, RegExp]>) {
    test(`${name} renders its heading, last-updated line, back link and theme switch`, () => {
      const out = html(name);
      assert.match(out.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '', heading);
      assert.match(out, /Last updated /);
      assert.match(out, /← Back to portfolio/);
      assert.match(out, /<main id="main-content" tabindex="-1" class="legal-page"/);
      assert.ok(!/undefined|\[object Object\]/.test(out));
    });
  }
  test('the cookie page names exactly the two local-storage keys the site really uses', async () => {
    const out = html('CookieView');
    assert.ok(out.includes('portfolio-cookie-consent') && out.includes('portfolio-theme'));
    assert.match(out, /does not use analytics, advertising or tracking cookies/);
    for (const name of ['resume_grant', 'pa_li_oauth', 'pa_li']) assert.ok(out.includes(name), name);
    assert.ok(!/does not set any cookies/.test(out));
  });
  test('unconfirmed operational facts are flagged rather than invented', async () => {
    const { ToConfirm } = await import('../src/views/legal/LegalPage');
    assert.match(renderToStaticMarkup(e(ToConfirm, { value: null, what: 'Registered address' })), /Registered address — to be confirmed/);
    assert.equal(renderToStaticMarkup(e(ToConfirm, { value: '1 High St', what: 'x' })), '1 High St');
  });
});
