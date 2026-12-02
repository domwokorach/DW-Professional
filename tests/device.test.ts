// User-agent and Client Hints parsing: OS, browser, device type and model detection.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { parseDevice, UNKNOWN_MODEL } from '../src/lib/device';

const chrome = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
const firefox = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14.4; rv:124.0) Gecko/20100101 Firefox/124.0';
const safari = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 14_4) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4.1 Safari/605.1.15';
const edge = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36 Edg/120.0.0.0';
const opera = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 OPR/106.0.0.0 Safari/537.36';
const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1';
const ipad = 'Mozilla/5.0 (iPad; CPU OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1';
const androidMobile = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';
const androidTablet = 'Mozilla/5.0 (Linux; Android 14; Nexus 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
const samsung = 'Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/24 Chrome/120.0.0.0 Mobile Safari/537.36';
const googlebot = 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)';
const linux = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
const chromeos = 'Mozilla/5.0 (X11; CrOS x86_64 15236.80.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

describe('OS detection', () => {
  test('detects Windows', () => assert.equal(parseDevice(chrome).os, 'Windows'));
  test('detects macOS', () => assert.equal(parseDevice(safari).os, 'macOS'));
  test('detects iOS from iPhone', () => assert.equal(parseDevice(iphone).os, 'iOS'));
  test('detects iOS from iPad', () => assert.equal(parseDevice(ipad).os, 'iOS'));
  test('detects Android', () => assert.equal(parseDevice(androidMobile).os, 'Android'));
  test('detects ChromeOS', () => assert.equal(parseDevice(chromeos).os, 'ChromeOS'));
  test('detects Linux', () => assert.equal(parseDevice(linux).os, 'Linux'));
  test('falls back to hint platform when UA gives Unknown', () => {
    const d = parseDevice('', { platform: 'Windows' });
    assert.equal(d.os, 'Windows');
  });
  test('returns Unknown OS for empty UA and no hints', () => assert.equal(parseDevice('').os, 'Unknown OS'));
});

describe('browser detection', () => {
  test('detects Chrome', () => assert.equal(parseDevice(chrome).browser, 'Chrome'));
  test('detects Firefox', () => assert.equal(parseDevice(firefox).browser, 'Firefox'));
  test('detects Safari', () => assert.equal(parseDevice(safari).browser, 'Safari'));
  test('detects Edge', () => assert.equal(parseDevice(edge).browser, 'Edge'));
  test('detects Opera', () => assert.equal(parseDevice(opera).browser, 'Opera'));
  test('detects Samsung Internet', () => assert.equal(parseDevice(samsung).browser, 'Samsung Internet'));
  test('falls back to Other browser for unknown UA', () => assert.equal(parseDevice('totally-unknown/1.0').browser, 'Other browser'));
});

describe('device type', () => {
  test('Desktop for Windows Chrome', () => assert.equal(parseDevice(chrome).deviceType, 'Desktop'));
  test('Mobile for iPhone', () => assert.equal(parseDevice(iphone).deviceType, 'Mobile'));
  test('Tablet for iPad', () => assert.equal(parseDevice(ipad).deviceType, 'Tablet'));
  test('Mobile for Android mobile', () => assert.equal(parseDevice(androidMobile).deviceType, 'Mobile'));
  test('Tablet for Android without Mobile token', () => assert.equal(parseDevice(androidTablet).deviceType, 'Tablet'));
  test('Mobile when Client Hint says ?1', () => assert.equal(parseDevice(chrome, { mobile: '?1' }).deviceType, 'Mobile'));
  test('Automated client for Googlebot', () => assert.equal(parseDevice(googlebot).deviceType, 'Automated client'));
  test('Unknown for empty UA and no hints', () => assert.equal(parseDevice('').deviceType, 'Unknown'));
  test('Unknown for null UA', () => assert.equal(parseDevice(null).deviceType, 'Unknown'));
});

describe('device model', () => {
  test('Apple iPhone for iPhone UA', () => assert.equal(parseDevice(iphone).deviceModel, 'Apple iPhone'));
  test('Apple iPad for iPad UA', () => assert.equal(parseDevice(ipad).deviceModel, 'Apple iPad'));
  test('Apple Mac for macOS Safari', () => assert.equal(parseDevice(safari).deviceModel, 'Apple Mac'));
  test('Windows PC for Windows Chrome', () => assert.equal(parseDevice(chrome).deviceModel, 'Windows PC'));
  test('Chromebook for ChromeOS', () => assert.equal(parseDevice(chromeos).deviceModel, 'Chromebook'));
  test('Linux computer for Linux desktop', () => assert.equal(parseDevice(linux).deviceModel, 'Linux computer'));
  test('extracts Google Pixel model from Android UA', () => {
    const d = parseDevice('Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Mobile Safari/537.36');
    assert.match(d.deviceModel, /Pixel/);
  });
  test('extracts Samsung Galaxy model from SM- number', () => assert.match(parseDevice(samsung).deviceModel, /Samsung Galaxy/));
  test('returns unknown model for reduced Android UA ("K")', () => {
    const reduced = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 Mobile Safari/537.36';
    assert.equal(parseDevice(reduced).deviceModel, UNKNOWN_MODEL);
  });
  test('client hint model is preferred over UA model on Android, and Google brand is added for Pixel', () => {
    const d = parseDevice(androidMobile, { model: '"Pixel 8 Pro"' });
    assert.equal(d.deviceModel, 'Google Pixel 8 Pro');
  });
  test('returns unknown model for unrecognised OS', () => {
    assert.equal(parseDevice('').deviceModel, UNKNOWN_MODEL);
  });
});
