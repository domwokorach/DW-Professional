# RESPONSIVE.md

Responsive design and cross-device rules for DW-Professional. Read this and [ACCESSIBILITY.md](ACCESSIBILITY.md) before changing any component; update both in the same change. Last verified: 2026-12-13 (feature branch `feat/catalogue-services-project`, uncommitted; not master, not production).

## 1. Architecture

- **Plain CSS per section** over the tokens in `src/styles/base.css`. Tailwind is **not installed**, so the brief's "Tailwind breakpoints" are expressed as the plain `@media` thresholds below. Do not add Tailwind (see [AGENTS.md](AGENTS.md)).
- Mobile and desktop share one component tree; layout changes come from CSS, not separate implementations.
- Fluid type uses `clamp()` (headings in `base.css`); body text stays 14-20 px (tested).
- Fixed UI uses `dvh` and `env(safe-area-inset-*)`. Pinch-zoom is never disabled (tested: no `user-scalable=no` or `maximum-scale=1`).
- Motion respects `prefers-reduced-motion` and the preferences panel ([ACCESSIBILITY.md](ACCESSIBILITY.md) section 4).

## 2. Breakpoints

The stylesheets use content-driven thresholds, not device classes. Counts are `@media` rules in `src/styles` on 2026-12-13.

| Threshold | Rules | Typical effect |
|---|---:|---|
| `max-width:1180px` / `1050px` | 2 / 12 | Multi-column grids collapse to two columns, side layouts stack |
| `max-width:900px`-`980px` | 5 | Tablet portrait layout |
| `max-width:720px` | 24 | Phone layout: single column, section padding 20 px, navigation behind the menu button |
| `max-width:560px`-`640px` | 12 | Large-phone refinements |
| `max-width:480px` and below (`420`, `380`, `360`, `329`) | 11 | Small phones; 320 px is the supported minimum |
| `(hover:hover)`, `(pointer:coarse)` | 24, 6 | Hover effects only where hover exists; touch sizing |
| `horizontal-viewport-segments:2` | 4 | Foldables in spanned mode |

**Known gap:** there is no dedicated `3xl` (1920 px+) breakpoint. Wide screens are handled by content max-widths; see section 8 (R-03).

## 3. Desktop, tablet and mobile requirements

| Class | Requirements |
|---|---|
| Desktop (1280 px+) | Multi-column sections, horizontal primary navigation, keyboard operation of everything, capped paragraph measure (about 75 characters) |
| Tablet (640-1024 px) | One or two columns in either orientation, navigation behind the menu button where it does not fit, touch, stylus, mouse and keyboard all work |
| Mobile (320-639 px) | Single column, no sideways page scroll, controls at least 24 px (44 px preferred), safe-area padding, reachable navigation menu |
| Ultrawide (2560 px+) | Content stays centred and bounded; paragraphs do not stretch (tested at 3440 px) |

## 4. Component behaviour

## Accessibility preferences panel

| Viewport | Layout |
|---|---|
| Phone, up to 600 px wide | Full-width, full-height sheet (`100dvh`) |
| Tablet and desktop | Side panel, `min(440px, 100%)` wide, either orientation |
| Short landscape (up to 480 px high) | Compact header and footer so the body keeps most of the height |

- Header and footer are fixed regions; only `.a11y-dialog__body` scrolls, and never sideways.
- Safe-area insets (`env(safe-area-inset-*)`) pad the header, footer and body, and the opening button.
- `dvh` follows the browser toolbar and, where the browser resizes the viewport, the on-screen keyboard.
- At 200 % text size (page zoom) the panel scrolls as one and every control, including Done, stays reachable; long labels wrap (`overflow-wrap:anywhere`).
- Scroll behaviour is instant under reduced motion.

Tests: `tests/accessibility/keyboard-navigation.spec.ts` (320x568, 390x844, 844x390, 768x1024, 1024x768, 1280x800, plus 200 % text size)
and `tests/components-accessibility.test.ts` (region structure, scroll lock, every setting inside the scrolling body).
Status 2026-12-13: component, unit and Playwright (`a11y`, `a11y-mobile`; Chromium against the dev server) pass. Not
run: production build, Firefox, WebKit, physical devices, 400 % browser zoom.

At 150 % and 200 % text size, and on screens under 420 px high, a fixed header and footer would leave almost no room for
the settings, so the whole panel scrolls with only the header pinned.

## Video preview

**Update 2026-12-13:** the video is now `lbg-dw_1_zmh5gs` (same 1280 : 676 ratio) with a heading, introduction and direct link above and below the player. At text size 150 % and 200 % the experience timeline uses its single-column layout so the card keeps its width (the 1280 px desktop case went from a 255 px to a 744 px video). Added a touch-tap test and a 200 %-on-desktop width test. Re-run on 2026-12-13 against the dev server: `video-preview.spec.ts` 9 passed on Chromium and 36 passed on Pixel 7, WebKit, Firefox and iPad Pro 11; `responsive` project 53 passed. The other device projects (iPhone, Galaxy phone and tablet, iPad landscape) were started but the run was stopped unfinished, so they were **not** re-verified. Phone at 200 % text is narrow (ACCESSIBILITY.md A-15).

`.vp` and `.mp` (experience timeline, `src/styles/media-player.css`): the picture keeps its 1280 : 676 ratio with `object-fit: contain` and is never cropped. The player sits in a narrow timeline column (about 417 px at 1440 px wide, about 220 px on a phone), so the control bar is two groups that wrap rather than overlap: progress on its own row, then transport and volume at the start, captions, speed and full screen at the end. Controls are 44 px minimum. The volume slider and speed popover float over the picture and never move other controls. Full screen uses the player surface (picture and controls) with safe-area padding. Tested by `tests/e2e/video-preview.spec.ts` at 320, 390, 768, 1024 and 1440 px (no horizontal scroll, no clipped or overlapping controls, ratio, `contain`) and at 200 % text size, on chromium, Pixel 7, iPad portrait and landscape, Galaxy phone, iPhone 14, Firefox and WebKit: 72 passed on 2026-12-23 against the dev server. Not tested on physical devices; iPhone uses the native video full screen.

## 5. Browser support

| Browser | Status |
|---|---|
| Chromium (Desktop Chrome) | Tested for sections 7 evidence |
| Firefox, WebKit (Playwright engines) | Responsive spec passes, see section 7 |
| Edge, Chrome (branded), iOS Safari, Android Chrome, Samsung Internet | Playwright projects exist (`test:browser:branded`, `test:browser:mobile`); **not run for this change** |
| Physical devices, BrowserStack | **Not run** |

## 6. WCAG 2.2 AA cross-device

Requirements and status live in [ACCESSIBILITY.md](ACCESSIBILITY.md) (success-criteria table, known issues A-01..A-09). Responsive-specific checks automated here: reflow without sideways scroll (1.4.10) from 320 px, zoom not disabled (1.4.4), target size 24 px (2.5.8), orientation not locked (1.3.4).

## 7. Testing evidence

Run: `PLAYWRIGHT_BASE_URL=http://localhost:3000 npx playwright test --project=responsive` against the existing `next dev` server, Chromium by default; add `--project=responsive-firefox --project=responsive-webkit` for the other engines.

| Date | Check | Result |
|---|---|---|
| 2026-12-13 | `tests/e2e/responsive.spec.ts` extended to 15 portrait widths (320-3840 px), 3 landscape sizes, zoom meta, 24 px targets (phone, desktop), 3440 px reading measure, 200 % root text at 320 px | First run found 3 defects (R-01, R-02, R-04, fixed); final run **46 passed** |
| 2026-12-13 | `responsive-firefox` and `responsive-webkit` projects added to `playwright.config.ts`; same 46 tests each, dev server | Firefox 46 passed. WebKit 42 passed on the first run (4 workers); the 4 failures (3440 and 3840 px, "browser has been closed") passed on re-run with 1 worker, so the crash is a WebKit resource limit under parallel load, not a layout fault. Run WebKit with `PW_WORKERS=1` at ultrawide sizes |
| 2026-12-13 | Each width: no horizontal overflow, CLS < 0.1 (dev server, load only), primary navigation reachable | Passed |
| 2026-12-13 | `npm run test:accessibility` (`a11y`, `a11y-mobile`) | 61 passed, 4 skipped, 1 failed once: axe `color-contrast` on `.cookie-accept` in the mobile statement-page test; **passed 3 of 3 on immediate re-run** (probably sampled mid-transition; unresolved, see R-05) |
| 2026-12-13 | `eslint` on the spec, `tsc --noEmit` | Clean |
| **Not done** | Production build, real devices, screen readers, Lighthouse/INP/LCP measurement, visual baselines for the new widths, 400 % zoom, virtual-keyboard behaviour, touch gesture alternatives audit, admin pages | **Not tested** |

## 8. Known issues and remediation

| ID | Issue | Status |
|---|---|---|
| R-01 | `.contact-link` ("View work") was 16 px high | Fixed 2026-12-13 (`min-height:44px`) |
| R-02 | Comment-consent checkbox was 20 x 20 px | Fixed (24 x 24) |
| R-03 | No 3xl breakpoint; only the paragraph measure is tested at ultrawide, other layouts at 2560-3840 px were checked for overflow, not for visual quality | Open; needs a screenshot review |
| R-04 | `.eng-live__source` ran about 168 characters wide on ultrawide | Fixed (`max-width:75ch`) |
| R-05 | `.cookie-accept` contrast flagged once by axe with preferences on mobile | Open, intermittent; investigate transition timing |
| R-06 | The panel's text-size setting uses CSS `zoom`; the 200 % test here uses root `font-size`, so A-03 (sideways scroll at 320 px with the panel at 200 %) is **not** covered | Open (A-03) |
| R-07 | Only landing page `/en-gb` is covered by the width matrix; other routes and the admin area are not | Open |
| R-08 | Tablet drawer, bottom navigation, bottom sheets, date pickers and data-table reflow were not audited per component | Open |

## 9. Changelog

| Date | Change |
|---|---|
| 2026-12-13 | Created this document (replaces `docs/RESPONSIVE.md`). Extended the Playwright responsive spec; fixed R-01, R-02, R-04 |
