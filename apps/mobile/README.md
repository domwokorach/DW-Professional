# DW-Professional — mobile (Expo)

React Native / Expo Router app for iOS and Android, with a web build. It opens straight into one scrolling portfolio page; there is no platform selector.

Portfolio content is **not duplicated**: `lib/data.ts` imports the website's data modules from `../../src/data` (experience, projects, achievements, contact, social, quick facts, testimonials, core tech, stack icons, certifications). Edit the data once and both apps update. Only images are copied (`assets/images`, from `public/`) because Metro needs them bundled. Hero settings (`HERO_LOOK_ZONES`, `HERO_LOOK_FADE`) are shared from `src/config/hero.ts`.

## Run

```bash
npm install            # from the repository root (npm workspaces)
cd apps/mobile
npx expo start         # scan the QR code with Expo Go (iOS: Camera app, Android: Expo Go)
npx expo start --ios | --android
npm run web            # syncs the website's public/ into apps/mobile/public, then starts the web build
npm run export:web     # same sync, then a static web export
npm run typecheck
```

`npx expo start --ios` needs an iOS simulator runtime installed in Xcode (Settings → Components). Without one, scan the QR code with Expo Go on a physical iPhone instead.

## Structure

| Path | Purpose |
|---|---|
| `app/` | Routes: `index.tsx` (native page), `index.web.tsx` and `_layout.web.tsx` (web), `settings.tsx`, `design-system.tsx`. |
| `components/portfolio/` | App shell, section navigation and scroll-to-section helpers. |
| `components/sections/` | Home, About, Experience, Projects and Contact sections. |
| `components/hero/` | Hero text, actions and the head-following character. |
| `components/developer-id/` | Flip-card Developer ID. |
| `components/retro/`, `components/liquid-glass/`, `components/ui/` | Shared UI primitives. |
| `theme/` | Colours, typography, motion and appearance settings. |
| `web/` | Web-only shims and overrides that let the website's components run in the browser. |
| `scripts/` | `sync-web-public.mjs` (copy `public/` for web) and `bake-hero-heads.mjs` (see below). |

## Testing

```bash
npm run test:mobile            # from the repo root: jest-expo + React Native Testing Library, writes reports/junit/mobile.xml
npm run check:mobile-imports   # missing imports (incl. CSS), filename casing, platform routes without a default
npm run doctor:mobile          # expo-doctor
```

Tests live in `apps/mobile/__tests__`. Reanimated and Worklets need a native runtime that does not exist under jest, so
`jest.setup.js` swaps them for test doubles (`test-support/reanimated-mock.js`): component behaviour, accessibility
and data are covered, **animation timing is not**. Native end-to-end (Maestro) and device tests are not automated yet.

## Versions (installed, 2026-12-01)

Declared in `apps/mobile/package.json`; installed versions read from `node_modules`.

| Package | Declared | Installed |
|---|---|---|
| Expo SDK | `~58.1.0` | 58.1.0 |
| Expo Router | `~58.0.33` | 58.0.33 |
| React Native | `0.88.1` | 0.88.1 |
| React / React DOM | `19.3.0` | 19.3.0 |
| React Native Reanimated | `4.7.1` | 4.7.1 |
| React Native Worklets | `0.13.0` | 0.13.0 |
| jest-expo | `~58.0.16` | 58.0.16 |
| TypeScript (this workspace) | `~6.0.3` | 6.0.3 (the website uses 5.9.3) |

Platforms: iOS, Android and web (`react-native-web`). The app has no `babel.config.js` (Expo's defaults apply) and a custom `metro.config.js` that watches the repository's `src/` folder, resolves React from the app first and, on web only, swaps Next.js modules for shims. Bundle identifiers are `me.dominicwokorach.portfolio` for iOS and Android; the URL scheme is `dwprofessional`.

## Environment variables

| Variable | Purpose | Default |
|---|---|---|
| `EXPO_PUBLIC_API_ORIGIN` | Origin of the website API used by the GitHub and Engineering sections. Engineering results are read server-side from GitHub Actions; production deployment evidence remains separate | `https://www.dominicwokorach.me` |
| `EXPO_PUBLIC_SITE_URL` | Base URL the Expo Web link shim (`web/shims/next-link.tsx`) uses for site links | `https://www.dominicwokorach.me` |
| `EXPO_PUBLIC_BISECT` | Launch-crash bisection (below) | unset |

`EXPO_PUBLIC_*` values are compiled into the bundle and are public: never put a secret in one.

**Network connectivity.** On a physical phone, `localhost` and `127.0.0.1` refer to **the phone itself**, not your computer. To reach a local Next.js server from a device, use your computer's LAN address (for example `EXPO_PUBLIC_API_ORIGIN=http://192.168.1.20:3000`), keep both on the same Wi-Fi, start Next.js bound to that interface and allow it through the firewall. The Android emulator reaches the host at `10.0.2.2`; the iOS Simulator shares the host's `localhost`. Without the variable the app talks to production.

## Ways to run it

| Target | Command | Notes |
|---|---|---|
| Physical iPhone / Android with Expo Go | `npx expo start`, then scan the QR code | Everything in `package.json` is in Expo Go's SDK 58 runtime. Phone and computer must share a network |
| iOS Simulator | `npx expo start --ios` | Needs Xcode and an installed simulator runtime |
| Android Emulator | `npx expo start --android` | Needs Android Studio, an AVD and `adb` on the path |
| Expo Web | `npm run web` (http://localhost:8081) | Syncs `public/` first, then starts the web build |
| Static web export | `npm run export:web` | Same sync, then `expo export --platform web` |
| Development build | `npx expo run:ios` / `npx expo run:android` | Generates the git-ignored `ios/` and `android/` native projects; needed only for custom native code |

**EAS Build is not configured** (there is no `eas.json`). Release builds to TestFlight or Google Play have therefore not been set up from this repository. Expo Go passing is not the same as a standalone build passing.

## Test types and what each proves

| Check | Command | Proves | Does not prove |
|---|---|---|---|
| Jest component tests | `npm run test:mobile` | Component behaviour, accessibility props and data, with Reanimated mocked | Animation timing, native rendering |
| Import check | `npm run check:mobile-imports` | Local imports resolve (including CSS), filename casing, platform routes have defaults | Runtime behaviour |
| Expo Doctor | `npm run doctor:mobile` | Dependency and config compatibility | App behaviour |
| Expo export validation | `npx expo export --platform ios\|android\|web` | The bundle compiles for that platform (the Jenkinsfile runs all three) | That the app launches |
| Expo Web browser tests | `npm run test:expo-web` (Playwright, needs port 8081) | The web build works in a browser | Native behaviour |
| Simulator / physical-device tests | manual | Real launch and interaction | Repeatability |
| Native end-to-end | **not implemented** | n/a | n/a |

Last local results (2026-12-01, `25f32b8`): `test:mobile` 56 tests passed in 8 suites; `check:mobile-imports` passed; `typecheck:mobile` exit 0. `doctor:mobile`, the native exports, `test:expo-web` and any device runs were **not** executed for this documentation review.

## Troubleshooting

| Symptom | Fix |
|---|---|
| "No iOS devices available in Simulator.app" | Install a runtime in Xcode → Settings → Components (or Platforms), open Simulator, create a device, then retry `npx expo start --ios`. Otherwise use Expo Go on a physical iPhone |
| Metro bundling fails or shows stale code | Stop Metro and restart with `npx expo start -c`; check that `npm ci` ran at the repository root; run `npm run check:mobile-imports` |
| "Unable to resolve ... .css" or other missing import | Native bundles cannot import CSS. Keep CSS inside web-only files (`.web.tsx`, `web/`); the import check names the offending file |
| Invalid platform-specific import / native bundle includes web code | Do not import `src/views/**`, `web/**` or `*.server.ts` into shared or native files. This caused the Expo Go iOS launch crash fixed in `761b742`; device re-test was pending at the time of writing |
| Expo Go crashes on start | Use the bisect levels below to find the section responsible; read the Metro log |
| App cannot reach a local API | See "Network connectivity": `localhost` on a phone is the phone |
| Incompatible native dependency | Use `npx expo install <package>` so the version matches SDK 58; run `npm run doctor:mobile`. A package needing custom native code will not run in Expo Go |
| Reanimated or Worklets errors in Jest | Expected without the mock; keep `jest.setup.js` and `test-support/reanimated-mock.js` |

## Troubleshooting a launch crash

`EXPO_PUBLIC_BISECT` (read in `lib/bisect.ts`) narrows down what crashes the app at launch by rendering less of it. Restart Metro with `-c` after changing it:

```bash
EXPO_PUBLIC_BISECT=2 npx expo start -c
```

| Level | Renders |
|---|---|
| 0 | A bare screen, no providers |
| 1 | Providers (theme, toasts) only |
| 2 | Home section only, no navigation |
| 3 | Every section, no floating navigation |
| 4 or unset | The full app (default) |

Raise the level until the crash returns; the last part added is the cause.

## Hero character

A static body image (`assets/images/character/body.webp`) with a head box on top. Eight turned head crops plus the body's own forward head are stacked in that box and only their opacity changes, so the body never moves. Dragging a finger anywhere over the character picks one of eight 45° directions (with hysteresis to avoid flicker) and releasing returns to the forward head. With iOS Reduce Motion on, the forward head stays and touches do nothing.

The website's collar and side fade is baked into each head's alpha channel (`assets/images/face/`), so no mask view is needed on native. To regenerate them from the originals in `assets/images/hero/`, run `node scripts/bake-hero-heads.mjs` (needs `sharp`).

This is a set of nine pose images, not a 3D model: it does not blend continuously between angles.

## Web-only features and their mobile equivalents

| Website | Mobile |
|---|---|
| Mouse-follow hero head | Touch-follow head (drag over the character); static forward head with Reduce Motion |
| Résumé verification flow, contact form | Buttons that open the website |
| Developer ID card (QR/NFC, 3D) | Simplified flip card (`components/developer-id`) |
| Live 3D avatar (12 MB GLB) | Not included; the layered 2D character is used |
| Live engineering reporting: web dashboard hides TypeScript, Node.js test-runner and Lighthouse CI tool rows, plus CI and Lighthouse workflow cards | Native list remains unchanged and continues showing the complete tool results with status, published metrics, duration, SHA, branch, timestamp and evidence links; Actions-only coverage; manual and 60-second refresh |
| Light/dark toggle | Follows the system theme (adjustable in `settings.tsx`) |

Expo Go covers everything used here. Anything needing custom native code would require a development build (`npx expo run:ios|android`).

Related: [root README](../../README.md), [CONTRIBUTING.md](../../CONTRIBUTING.md), [DESIGN.md](../../DESIGN.md).
