# Responsive behaviour

Viewport matrix for the site is in `tests/e2e/responsive.spec.ts` (`npm run test:responsive`). This page records the
responsive rules of components that need more than that matrix.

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
