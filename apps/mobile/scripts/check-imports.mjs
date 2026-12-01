// Static guard for the Expo app, run in CI before bundling. Fails when:
//   1. a relative or aliased (@/, ~/) import — including CSS — points at a file that does not exist, or whose
//      casing differs from the file on disk (macOS resolves it, Linux CI and EAS builds do not);
//   2. a platform-specific route (app/x.web.tsx, x.ios.tsx, x.android.tsx) has no default app/x.tsx, which
//      Expo Router requires on the other platforms.
// Usage: node apps/mobile/scripts/check-imports.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.resolve(root, '../../src');
const DIRS = ['app', 'components', 'constants', 'hooks', 'lib', 'theme', 'web'];
const CODE = /\.(m?[jt]sx?)$/;
const EXTS = ['', '.tsx', '.ts', '.jsx', '.js', '.mjs', '.json'];
const PLATFORMS = ['', '.web', '.native', '.ios', '.android'];
const SPEC = /(?:\bfrom\s*|\bimport\s*\(?\s*|\brequire\s*\(\s*)['"]([^'"]+)['"]/g;

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? (e.name === 'node_modules' ? [] : walk(p)) : CODE.test(e.name) ? [p] : [];
  });

// True only if every path segment below `base` exists with exactly this casing.
const exactCase = (file, base) =>
  path.relative(base, file).split(path.sep).every((seg, i, segs) => {
    const parent = path.join(base, ...segs.slice(0, i));
    return seg === '..' || readdirSync(parent).includes(seg);
  });

const resolveFile = (target) => {
  const candidates = [];
  for (const p of PLATFORMS) for (const e of EXTS) if (p === '' || e !== '') candidates.push(target + p + e);
  for (const p of PLATFORMS) for (const e of EXTS.slice(1)) candidates.push(path.join(target, `index${p}${e}`));
  return candidates.find((c) => existsSync(c) && statSync(c).isFile());
};

const errors = [];
for (const file of DIRS.filter((d) => existsSync(path.join(root, d))).flatMap((d) => walk(path.join(root, d)))) {
  const code = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\/|^\s*\/\/.*$/gm, '');
  for (const [, spec] of code.matchAll(SPEC)) {
    let target;
    if (spec.startsWith('.')) target = path.resolve(path.dirname(file), spec);
    else if (spec.startsWith('@/')) target = path.join(src, spec.slice(2));
    else if (spec.startsWith('~/')) target = path.join(root, spec.slice(2));
    else continue; // package import: covered by npm ci / expo install --check
    const hit = resolveFile(target);
    const where = path.relative(root, file);
    if (!hit) errors.push(`${where}: cannot resolve "${spec}"`);
    else if (!exactCase(hit, path.dirname(src))) errors.push(`${where}: "${spec}" differs in case from the file on disk`);
  }
}

const routes = walk(path.join(root, 'app')).map((f) => path.relative(path.join(root, 'app'), f));
for (const r of routes) {
  const m = r.match(/^(.*)\.(web|ios|android|native)\.(tsx?|jsx?)$/);
  if (m && !routes.some((o) => new RegExp(`^${m[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\.(tsx?|jsx?)$`).test(o)))
    errors.push(`app/${r}: platform route has no default app/${m[1]}.tsx (Expo Router needs one for the other platforms)`);
}

if (errors.length) {
  console.error(`Expo import check failed (${errors.length}):\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log('Expo import check passed: every local import resolves and every platform route has a default.');
