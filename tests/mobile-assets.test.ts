import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { describe, test } from 'node:test';

// Regression: commit 6b4e5a8 deleted apps/mobile/assets/images/profile/developer-id-portrait.webp while
// DeveloperIdCard still required it, which made `expo export --platform web` (and the Jenkins Expo stage) fail.
const ROOT = 'apps/mobile';
const SKIP = new Set(['node_modules', '.expo', 'dist', 'android', 'ios']);
const ASSET = /\brequire\(\s*['"](\.{1,2}\/[^'"]+\.(?:webp|png|jpe?g|gif|svg|ttf|otf|mp4|mp3|json))['"]\s*\)/g;

function sources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    if (SKIP.has(name)) return [];
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return sources(p);
    return /\.(tsx?|jsx?)$/.test(name) ? [p] : [];
  });
}

describe('Expo app static assets', () => {
  test('every relative require() of an asset resolves to a file on disk', () => {
    const missing: string[] = [];
    let checked = 0;
    for (const file of sources(ROOT)) {
      for (const m of readFileSync(file, 'utf8').matchAll(ASSET)) {
        checked++;
        if (!existsSync(resolve(dirname(file), m[1]))) missing.push(`${file} -> ${m[1]}`);
      }
    }
    assert.ok(checked > 0, 'the scan must find the app\'s asset requires (pattern or path is wrong otherwise)');
    assert.deepEqual(missing, [], `missing assets:\n${missing.join('\n')}`);
  });
});
