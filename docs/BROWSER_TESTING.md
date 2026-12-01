# Browser testing

Playwright is the end-to-end framework (`playwright.config.ts`, specs in `tests/e2e`). Jenkins runs everything below; GitHub Actions keeps its existing workflows (`ci.yml`, `accessibility.yml`, `deployment-verification.yml`) and Jenkins does not replace them.

## Environments

| Target | URL | How it is served |
| --- | --- | --- |
| Next.js web | http://localhost:3000 (dev) / :3100 (CI) | `next dev` / `next start` after one production build |
| Expo Web | http://localhost:8081 | `expo start --web` locally; the static `expo export` output in CI |
| Jenkins | http://localhost:8080 | brew `jenkins-lts` |
| Production | https://www.dominicwokorach.me | `PLAYWRIGHT_BASE_URL=… npm run test:e2e` or `--project=smoke` |

Point any project at a running server with `PLAYWRIGHT_BASE_URL`; Playwright then starts nothing. `EXPO_WEB_URL` enables the `expo-web` project (it skips itself when unset).

## Browser matrix

| Project | Engine | Notes |
| --- | --- | --- |
| `chromium` | Playwright Chromium | default, installed by `playwright install` |
| `chrome` | Google Chrome (channel) | needs Chrome installed; Jenkins parameter `BRANDED_BROWSERS` |
| `msedge` | Microsoft Edge (channel) | needs Edge installed (`npx playwright install msedge`, may need admin rights) |
| `firefox` | Playwright Firefox | |
| `webkit` | Playwright WebKit | Safari-compatible engine, **not** Safari itself |
| `mobile` | Chromium, Pixel 7 emulation | emulation only |
| `mobile-safari` | WebKit, iPhone 14 emulation | emulation only |

Emulation is not native testing. **Expo Go on iOS and Android is manual**: it needs a device or simulator/emulator and cannot run on this Jenkins agent. Use `npm run start --workspace @domwokorach/dw-professional-mobile` and follow `apps/mobile/README.md`.

## Commands

```
npm run test:e2e:cross      # chromium, firefox, webkit, Pixel 7, iPhone 14
npm run test:responsive     # 10 widths, 375px to 2560px
npm run test:a11y           # axe-core, WCAG 2.0/2.1/2.2 A and AA, both themes
npm run test:visual         # screenshot comparison, per engine
npm run test:expo-web       # needs EXPO_WEB_URL
npm run test:lighthouse     # LCP, CLS, TBT, FCP and category scores (budgets via LH_* env vars)
```

## Visual baselines

Baselines are committed under `tests/e2e/visual.spec.ts-snapshots/` (named per project and OS, so Jenkins on macOS needs macOS baselines). CI never updates them, and a missing baseline fails the test. To change one on purpose:

1. `npm run test:visual:update` locally.
2. Review every changed image in the pull request diff.
3. Commit only the intentional ones.

Failures save the actual, expected and diff images, a trace and a video in `test-results/<group>/`; Jenkins archives them even when the build fails.

## Not covered by automation

Screen-reader behaviour (VoiceOver/TalkBack), native Expo Go, real Safari and real devices, and the Security items that need a live HTTPS host (TLS configuration) are manual or covered by `--project=smoke` against production.

## Known findings

- `GET /hero-rig/manifest.json` returns 404 on every home-page load (Chromium, Firefox and WebKit). `HeroPortrait` treats the manifest as optional and falls back to the static hero, so nothing breaks, but the probe adds a console error. `health.spec.ts` allow-lists this one URL; remove the entry when the manifest ships or the probe is made silent.
