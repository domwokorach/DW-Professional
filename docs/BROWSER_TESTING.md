# Browser testing

Playwright tests the Next.js website and its HTTP APIs (`playwright.config.ts`, specs in `tests/e2e`). GitHub Actions and Jenkins run the applicable browser suites; neither deploys the site.

## Environments

| Target | URL | How it is served |
| --- | --- | --- |
| Next.js development | http://localhost:3000 | `npm run dev` |
| Next.js CI | http://localhost:3100 | `next start` after the production build |
| Jenkins | http://localhost:8080 | brew `jenkins-lts` |
| Production | https://www.dominicwokorach.me | `PLAYWRIGHT_BASE_URL=…` or the read-only `smoke` project |

Set `PLAYWRIGHT_BASE_URL` to point Playwright at an already running server.

## Browser matrix

| Project | Engine | Notes |
| --- | --- | --- |
| `chromium` | Playwright Chromium | default browser |
| `chrome` | Google Chrome (channel) | optional; Jenkins parameter `BRANDED_BROWSERS` |
| `msedge` | Microsoft Edge (channel) | optional branded-browser run |
| `firefox` | Playwright Firefox | |
| `webkit` | Playwright WebKit | Safari-compatible engine, not Safari itself |
| `mobile` | Chromium, Pixel 7 emulation | Website browser emulation |
| `mobile-safari` | WebKit, iPhone 14 emulation | Website browser emulation |
| `tablet-*` | Chromium / WebKit tablet profiles | Website browser emulation |

These emulated profiles exercise responsive website behaviour; they do not represent real-device results.

## Commands

```
npm run test:e2e:cross      # chromium, firefox, webkit and phone browser emulation
npm run test:responsive     # configured viewport widths
npm run test:a11y           # axe-core, WCAG 2.0/2.1/2.2 A and AA, both themes
npm run test:visual         # screenshot comparison, per engine
npm run test:api            # public API route checks
npm run test:lighthouse     # LCP, CLS, TBT, FCP and category scores (budgets in scripts/ci/lighthouse-budgets.mjs, tunable via LH_* env vars)
```

## Visual baselines

Baselines are committed under `tests/e2e/visual.spec.ts-snapshots/` (named per project and OS). CI never updates them, and a missing baseline fails the test. To change one on purpose:

1. `npm run test:visual:update` locally.
2. Review every changed image in the pull request diff.
3. Commit only the intentional ones.

Failures save the actual, expected and diff images, a trace and a video in `test-results/<group>/`; Jenkins archives them even when the build fails.

## Not covered by automation

Screen-reader behaviour (VoiceOver/TalkBack), real Safari and real devices, and security checks that require a live HTTPS host (such as TLS configuration) are manual or covered by the read-only `smoke` project against production.

## Known findings

- `GET /hero-rig/manifest.json` returns 404 on home-page loads (Chromium, Firefox and WebKit). `HeroPortrait` treats the manifest as optional and falls back to the static hero. `health.spec.ts` allow-lists this URL; remove the entry when the manifest ships or the probe is made silent.
