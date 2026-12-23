# Accessibility

The single source of truth for accessibility on DW-Professional: requirements, how they are implemented, how they are
tested, the evidence so far, open issues and the rules every change must follow. [AGENTS.md](AGENTS.md) makes reading
it mandatory before touching UI. Last reviewed against the code on **2026-12-13** (branch
`feat/catalogue-services-project`, uncommitted working tree).

> **Conformance status: not claimed.** The target is WCAG 2.2 Level AA. Automated axe-core checks find only a subset of
> issues, and no screen-reader, voice-control, switch-access, 400 % zoom or user testing has been recorded. No statement
> in this repository may say the site "conforms" or "is compliant" until the evidence in
> [Success criteria tracking](#9-wcag-22-success-criteria-tracking) supports it. Describe the work as "targeting WCAG 2.2 AA".

## Contents

1. [Commitment and objectives](#1-commitment-and-objectives)
2. [Standards and principles](#2-standards-and-principles-wcag-22-a-and-aa-pour)
3. [Who this is for](#3-who-this-is-for)
4. [Global accessibility preferences](#4-global-accessibility-preferences)
5. [Implementation standards](#5-implementation-standards)
6. [Screen readers and keyboard](#6-screen-readers-and-keyboard)
7. [Responsive accessibility](#7-responsive-accessibility)
8. [Testing](#8-testing)
9. [WCAG 2.2 success criteria tracking](#9-wcag-22-success-criteria-tracking)
10. [Known issues](#10-known-issues)
11. [Remediation plan](#11-remediation-plan)
12. [Regression prevention and mandatory rules](#12-regression-prevention-and-mandatory-development-rules)
13. [Accessibility changelog](#13-accessibility-changelog)
14. [References](#14-official-references)
15. [Accessible Video Previews and Multimedia](#15-accessible-video-previews-and-multimedia)
16. [Special Accessibility Video Demonstration](#16-special-accessibility-video-demonstration)

## 1. Commitment and objectives

Every visitor, including people using screen readers, keyboards only, voice control, switch devices, magnification,
high-contrast settings, reduced motion, or who find dense text or motion hard to process, should be able to read the
portfolio, see the work, and contact its owner.

Objectives:

- Target WCAG 2.2 Level A and AA across all public pages, the contact flow and the admin area.
- Give visitors their own controls (see section 4) in addition to, never instead of, browser and system settings.
- Make accessibility a release criterion: a change that breaks it does not ship.
- Record what is verified and what is not. Do not overstate.

Feedback route: the contact form on the home page. The visitor-facing statement is at `/accessibility`
(`src/views/legal/AccessibilityView.tsx`); keep it consistent with this file.

## 2. Standards and principles (WCAG 2.2 A and AA, POUR)

WCAG 2.2 organises its success criteria (SC) under four principles. How each is applied here:

| Principle | Meaning | Applied as |
|---|---|---|
| **Perceivable** | Content can be perceived by some sense | Text alternatives for informative images; decorative layers `aria-hidden`; contrast tokens tested; text resizes and reflows; spacing overrides survive (SC 1.4.12); nothing relies on colour alone |
| **Operable** | Every control works by keyboard, pointer and touch | Skip link; logical focus order; visible focus; no keyboard traps; 24 px minimum targets (SC 2.5.8), 44 px with "Larger targets"; motion can be reduced or removed |
| **Understandable** | Content and behaviour are predictable | `lang="en-GB"`; labelled form fields; errors identified in text and associated with fields; consistent navigation |
| **Robust** | Works with current and future assistive technology | Native elements first (`<dialog>`, `<button>`, `<label>`); ARIA only where HTML has no equivalent; live regions for status |

### Needs it serves

| Need | What helps |
|---|---|
| **Visual** (low vision, blindness, colour blindness) | Light, dark and black-and-yellow high-contrast themes; text size to 200 %; spacing controls; magnifier; enhanced focus; highlighted links; screen-reader semantics |
| **Auditory** | The site carries no informational audio or video, so there are no captions to provide (re-check when media is added). "Sound effects off" mutes all media |
| **Physical / motor** | Full keyboard operation; larger targets; on-screen keyboard; no time limits or path-based gestures; drag has a click alternative |
| **Cognitive** | Simplified reading mode, reading guide, uppercase and dyslexia-friendly options, consistent layout, plain error messages, no distracting auto-moving content beyond the user's control |
| **Neurological** (vestibular, seizure, attention) | Reduce motion / animations off; no flashing above three per second; decoration (snow, orbs, globe) removed in reduced-motion, reading and contrast modes |

## 3. Who this is for

Developers and agents: sections 5, 8 and 12. Reviewers: sections 9, 10 and 13. Visitors: the statement at
`/accessibility` and the panel described next.

## 4. Global accessibility preferences

An **Accessibility** button is fixed to the page edge (`.a11y-open`). It opens a native modal `<dialog>`: focus is
trapped, Escape closes it, focus returns to the button. Changes apply at once and persist on the device, so there is no
separate Apply step; **Done** closes the panel. Source: `src/components/accessibility/` (see the file map below), state in
`src/hooks/use-accessibility-preferences.ts`, logic in `src/lib/accessibility.ts`, styles in
`src/styles/accessibility.css`. Plain CSS over the existing tokens; no Tailwind, no new dependencies.

### Visual reference

![Accessibility statement page in the black-and-yellow high-contrast theme with the Accessibility preferences panel open on the right. The panel has a bold yellow title and a Close button with a double outline in its header, then the intro text and the Colour theme, Text size and Text spacing groups with yellow radio buttons and sliders. A "More settings below" cue sits above the footer, which holds Reset all preferences, the Accessibility statement link and a Done button.](docs/accessibility/accessibility-preferences-desktop.webp)

*Original screenshot, `docs/accessibility/accessibility-preferences-desktop.webp`, captured on desktop with high contrast on. It is the design reference: `#000000` background, `#FFFF00` text, borders and focus rings, a right-hand drawer, a fixed header and footer around one scrolling body.*

Acceptance checks against it: the header (title, Close) and footer (Reset, statement link, Done) stay visible while the body scrolls; the cue appears only while content remains below and disappears at the bottom; the last setting can be scrolled fully clear of the cue (`scroll-padding-block-end: 56px`); Escape, Close and Done dismiss the panel with no save step.

### File map

| File | Responsibility |
|---|---|
| `src/components/accessibility/accessibility-provider.tsx` | Mounted once in the root layout: the settings panel plus whichever optional tools are switched on |
| `accessibility-settings.tsx` | The button and modal dialog, its three regions, scroll lock and footer; the Display, Interaction and Reading checkboxes |
| `high-contrast-toggle.tsx` | Light, dark and black-and-yellow theme radio group |
| `typography-controls.tsx` | Text size and the four spacing sliders |
| `reduced-motion-toggle.tsx` | Follow device, reduce, or turn animations off |
| `virtual-keyboard.tsx`, `magnification-lens.tsx`, `reading-guide.tsx`, `text-to-speech.tsx`, `sound-guard.tsx` | The optional tools |
| `skip-to-content.tsx`, `live-announcer.tsx` | Skip link; polite live region (`announce()`) |
| `src/hooks/use-accessibility-preferences.ts`, `src/lib/accessibility.ts`, `src/styles/accessibility.css` | Store, validation and mapping onto `<html>`, styles |
| `tests/accessibility/` | Playwright specs: `accessibility.spec.ts` (axe on pages), `keyboard-navigation.spec.ts`, `preferences.spec.ts`, shared `helpers.ts` |

File names are kebab-case here, by owner request, although AGENTS.md otherwise asks for PascalCase component files.

### Layout

Three regions: a fixed **header** (title, Close), **one scrolling body** (`overflow-y:auto`, `min-height:0` in a flex
column, `100dvh`, `overscroll-behavior:contain`, no horizontal scroll) and a fixed **footer** (Reset all preferences,
Accessibility statement, Done). A "More settings below" cue shows while content remains below. While open,
`<html data-a11y-panel="open">` stops the page behind scrolling. Header and footer sit outside the scroller, so they
cannot cover a focused control. Details per viewport are in [RESPONSIVE.md](RESPONSIVE.md).

### Preferences

Stored in `localStorage` key `portfolio-a11y` (light/dark stays in `portfolio-theme`). A small inline script in `<head>`
applies the first-paint attributes before hydration so there is no flash.

| Group | Preference | Mechanism |
|---|---|---|
| Display | Light / dark | `data-theme` on `<html>`, existing theme storage |
| Display | **Black and yellow high contrast** | `data-a11y-contrast="high"`: `#FFFF00` on `#000000` (19.6:1) by overriding the colour tokens and forcing colours on all elements; images and gradients dropped; links underlined; focus rings doubled. Selecting light or dark clears it |
| Display | Text size 100 / 125 / 150 / 200 % | CSS `zoom` on `<body>` (the site sizes text in px, so `rem` scaling would not reach it) |
| Display | Letter, word, line and paragraph spacing | Custom properties; the lowest step equals the SC 1.4.12 minimums |
| Display | **Uppercase paragraph mode** (optional, off by default) | `data-a11y-uppercase="on"` applies `text-transform:uppercase` to paragraph-level text. CSS only: the underlying text, what screen readers announce and copy/paste are unchanged. Uppercase can slow reading for some people, hence optional |
| Display | Dyslexia-friendly typography | Open, wide system font stack (Atkinson Hyperlegible, Lexend, OpenDyslexic, Verdana…) if installed, with looser spacing; no webfont is downloaded |
| Display | Highlight links | Underline, thicker line, bold |
| Interaction | Enhanced focus indicators | 4 px outline plus halo |
| Interaction | Larger interactive targets | Minimum 44 × 44 px for buttons, inputs, nav and footer links |
| Interaction | **On-screen keyboard** | See below |
| Interaction | Motion: follow device / reduce / off | `data-a11y-motion`; see "Animate UI and Motion" |
| Interaction | **Sound effects off** | `sound-guard.tsx` mutes every `<audio>` and `<video>`, including ones added later, and restores them when switched off |
| Reading | Simplified reading mode | Removes decoration, narrows the text column to 68ch |
| Reading | Reading guide | A highlighted band that follows the pointer or keyboard focus; decorative, `aria-hidden`, no pointer events |
| Reading | **Magnifier** | See below |
| Reading | Read-aloud | Browser speech synthesis in short chunks, with play, pause and stop; announces state |
| Management | Reset all preferences | Clears storage, removes every `data-a11y-*` attribute and returns the theme to the default |
| Management | Persistence | Per device, across pages and sessions; follows changes made in another tab |

### Aceternity virtual keyboard

`virtual-keyboard.tsx` is an accessible on-screen keyboard inspired by the Aceternity UI keyboard. It is **not installed
from the registry**: it is written in React with scoped plain CSS (`.a11y-vk*`). Requirements it must keep:

- A labelled group (`role="group"`, name "On-screen keyboard") with real `<button>` keys, each with an accessible name
  (Shift and the symbols toggle use `aria-pressed`).
- Types into the text field last focused, at the caret, through the field's native value setter so React controlled
  inputs update.
- Never steals focus from the field (keys prevent the default on pointer and mouse down), and has its own "Close keyboard" button.
- The page reserves space under it (`html[data-a11y-vk]` padding) so the focused field is not obscured (SC 2.4.11).
- Silent. Keys are at least 44 px high.

### Aceternity image and text magnification

`magnification-lens.tsx` follows the Aceternity Lens idea but is a re-implementation: a labelled "Magnifier" region
showing the text block or image under the pointer **or keyboard focus** (never hover alone) at 1.5×, 2×, 3× or 4×.
Requirements: Zoom in, Zoom out, Reset and Close are real buttons with names; the level is announced politely; the
magnified copy is `aria-hidden` so screen readers read the page itself rather than a duplicate; the panel never traps
focus. The level can also be set from the preferences panel.

### Animate UI and Motion accessibility requirements

The site animates with the `motion` library and hand-ported Animate UI components (`src/components/animate-ui/`).
Requirements for any animation:

- Animate only `opacity` and `transform`; never layout properties.
- Honour `prefers-reduced-motion`. Where reduced motion changes the **markup**, use `useReducedMotionSafe`
  (`src/hooks/use-reduced-motion-safe.ts`): its first client render matches the server HTML, avoiding hydration error
  #418, which also discards `<html data-theme>`.
- Honour the panel: `data-a11y-motion="reduced"` stops looping animations and hides snow and orbs; `"off"` also removes
  transitions, stops scroll-reveal arming (`reveal=off`) so all content shows, and starts the background video paused.
- Nothing may flash more than three times per second (SC 2.3.1). Auto-moving content over five seconds needs a pause
  control (SC 2.2.2).
- Canvas effects that read `prefers-reduced-motion` themselves follow the system setting only (see known issues).

## 5. Implementation standards

### Semantic HTML and WAI-ARIA

- One `<h1>` per page; headings in order. Landmarks: header/`banner`, `nav`, `main#main-content`, `footer`.
- A skip link is the first Tab stop and moves focus to `main#main-content`.
- Use native elements before ARIA (`<button>`, `<a>`, `<label>`, `<dialog>`, `<fieldset>`/`<legend>`). First rule of ARIA:
  do not use ARIA if a native element does the job.
- Accessible names must contain the visible label (SC 2.5.3). Icon-only controls get an `aria-label`.
- Decorative graphics: `aria-hidden="true"` (hero watermark, reading guide, glow layers). Informative images: real `alt`.
- Status messages use `role="status"` / `aria-live="polite"` (`live-announcer.tsx`, form status); blocking errors
  `role="alert"`.
- External links opening a new tab carry `rel="noopener noreferrer"` and say so in the name.
- Carousels and tabs follow the APG patterns; group semantics belong on the inner item, not on a `<ul>`'s children.

### Accessible authentication and form validation

- Forms: every field has a visible `<label>`; `autocomplete` is set where the purpose is known (admin login uses
  `username` and `current-password`); required state is announced.
- Validation runs on the server as well as the client. Errors name the field and the fix in text, are tied to the field
  with `aria-invalid` + `aria-describedby`, and focus moves to the first invalid field on submit (`ContactForm`).
- Status after submit is announced in a polite live region; the form is `aria-busy` while sending.
- Accessible authentication (SC 3.3.8): the admin login is email plus password with no puzzle, memory or transcription
  test, and does not block paste or password managers. Keep it that way: any future CAPTCHA, MFA or bot check must offer
  a non-cognitive alternative.
- Redundant entry (SC 3.3.7): do not ask for the same information twice in one flow.
- Help (SC 3.2.6): contact routes appear consistently.

### Colour and contrast

Colour, radius, motion and z-index come from `src/styles/base.css` tokens. `tests/design-tokens-contrast.test.ts`
checks token pairs in light and dark. Text needs 4.5:1 (3:1 for large text and UI components, SC 1.4.11). Never carry
meaning in colour alone.

### Focus

Focus is always visible and never hidden behind sticky UI (SC 2.4.7, 2.4.11, 2.4.12). Do not remove outlines without
replacement. Modal dialogs use `<dialog>`/`showModal()` for trapping and restoration.

## 6. Screen readers and keyboard

### Keyboard standards

| Key | Behaviour |
|---|---|
| Tab / Shift+Tab | Logical, visual order; no keyboard traps (the panel test tabs 60 times and checks focus never leaves the dialog) |
| Enter, Space | Activate buttons and links; Space toggles checkboxes |
| Arrow keys | Radio groups and sliders; widget patterns per APG |
| Escape | Closes the preferences dialog and other dialogs; focus returns to the trigger |

### Screen reader compatibility

Intended: NVDA and JAWS on Windows, VoiceOver on macOS and iOS, TalkBack on Android, Narrator. **Status: none of these
has been tested and recorded.** The manual procedure is in [section 8](#manual-testing).

## 7. Responsive accessibility

- No horizontal scrolling at 320 CSS px (SC 1.4.10) except for content that needs two dimensions.
- Text can be resized to 200 % without loss (SC 1.4.4); spacing overrides do not hide content (SC 1.4.12).
- Orientation is not locked (SC 1.3.4). Pointer targets meet SC 2.5.8; gestures have single-pointer alternatives.
- Safe-area insets and `dvh` are used for fixed UI. See [RESPONSIVE.md](RESPONSIVE.md) for the panel's
  per-viewport behaviour and tests.

## 8. Testing

### Automated

| Suite | Covers | Command |
|---|---|---|
| `tests/accessibility-preferences.test.ts` | Preference validation, defaults, mapping to `<html>`, the pre-paint script, speech chunking, sound flag | `npm run test:unit` |
| `tests/components-accessibility.test.ts` | Panel regions, every setting inside the scrolling body, scroll lock, Done, reset, persistence, tools mounting, sound muting, keyboard typing, lens, announcer | `npm run test:component` |
| `tests/accessibility/accessibility.spec.ts` | axe (rule tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`) on `/en-gb`, `/privacy`, `/terms`, `/cookies`, `/accessibility` in light and dark, desktop and phone, reduced motion; first Tab stop visible; `rel` on `_blank` links; SC 2.5.8 target size | `npm run test:a11y` |
| `tests/accessibility/keyboard-navigation.spec.ts` | Skip link, dialog Tab trap, Escape and focus return, on-screen keyboard in the contact form, panel scrolling and reachability at six viewports, 200 % text size | `npm run test:accessibility` |
| `tests/accessibility/preferences.spec.ts` | Persistence and reset, CSS-only uppercase, motion off before first paint, SC 1.4.12 overflow, axe with modes on and for the open panel, forced colours | `npm run test:accessibility` |
| `tests/design-tokens-contrast.test.ts` | Token contrast | `npm run test:unit` |
| `tests/video-preview.test.ts` | Cloudinary delivery URLs, role binding and transcript data | `npm run test:unit` |
| `tests/media-player.test.ts` | Player behaviour in jsdom (play, pause, replay, seek, speed popover with Escape and outside press, tooltips and Escape, transcript disclosure, ended, error and retry, mute and volume, captions toggle, full screen and focus return) | `npm run test:component` |
| `tests/accessibility/video-*.spec.ts` | Names and 44 px targets, axe (default, high contrast, dark), keyboard operation, reduced motion and Disable animations, silence and no caption track, error state, real Cloudinary playback | `npm run test:accessibility` |
| `tests/e2e/video-preview.spec.ts` | No horizontal scroll, no clipped or overlapping controls, aspect ratio, 200 % text, lazy loading, at 320 to 1440 px and on every device project | `npx playwright test tests/e2e/video-preview.spec.ts` |

`accessibility.yml` runs the axe suite weekly against production; `ci.yml` runs it against each pull request's build.
The Playwright suites need a build (`npm run build`); CI uses `next start`.

### Manual testing

Do this for every release that changes UI and record the result in the pull request.

**VoiceOver (macOS Safari)**, `Cmd+F5`: landmarks (`VO+U`) show banner, navigation, main, footer; one `h1`, headings in
order; Engineering cards read number, title, description, status and link; the theme toggle states the current theme;
dialogs move focus in and restore it; the preferences panel reads each group and each hint.

**VoiceOver (iOS)**: swipe through the page, check touch targets and the rotor headings.

**TalkBack (Android)**: swipe through, use Reading controls → Headings, confirm external links announce "opens in a new
tab".

**NVDA / JAWS (Windows)**: forms mode in the contact form, error announcement, dialog.

**Other**: keyboard only; 200 % zoom and 400 % reflow at 320 px width; Windows High Contrast / forced colours; OS "Reduce
motion" on and off; voice control (Dragon, Voice Control) using visible labels; each preference in the panel on phone,
tablet and desktop.

### Evidence log

| Date | Evidence | Result |
|---|---|---|
| 2026-11-28 | axe suite and fixes listed in section 13 | Findings fixed; see changelog |
| 2026-12-13 | `tsc --noEmit`, eslint on touched files; unit and component accessibility suites (22 tests) | Passed locally |
| 2026-12-20 | Media Streaming Data Platform entry, production `npm run build` (exit 0) served with `next start`: `tsc --noEmit` clean; eslint 0 errors (40 existing warnings); `npm run test:unit` 730 passed; `npm run test:component` 474 passed; `tests/e2e/projects-gallery.spec.ts` 34 passed (Chromium and Pixel 7, widths 320 to 1920 px); `tests/e2e/featured-projects.spec.ts` 8 passed; new axe checks of the project dialog in light and dark, 4 passed (a11y and a11y-mobile); full `a11y` and `a11y-mobile` projects 107 passed, 4 skipped, 1 flaky (`video-keyboard.spec.ts` focus-visible, passed on retry, unrelated to this change) | Passed locally; Chromium only; not run: Firefox, WebKit, physical devices, screen readers |
| 2026-12-13 | `npm run test:accessibility` (projects `a11y` and `a11y-mobile`) against the local dev server, not a production build: 32 passed, 1 skipped (desktop); 30 passed, 3 skipped (Pixel 7). The run found two defects in the new panel, fixed in the same change (see section 13) | Passed after fixes; dev server, Chromium only |
| 2026-12-13 | Responsive audit (see [RESPONSIVE.md](RESPONSIVE.md)): `a11y` and `a11y-mobile` re-run after target-size fixes: 61 passed, 4 skipped, 1 intermittent axe `color-contrast` on `.cookie-accept` (passed 3 of 3 on re-run) | Dev server, Chromium only |
| 2026-12-13 | Video preview (section 15), dev server on :3000, not a production build: `tsc --noEmit` clean; eslint clean on the new files; `tests/video-preview.test.ts` 9 passed; `a11y` project 20 passed (video-player 9, video-keyboard 7, video-reduced-motion 2, video-captions 2); `tests/e2e/video-preview.spec.ts` 7 tests on each of chromium, mobile (Pixel 7), tablet-ipad, mobile-safari, firefox, webkit, tablet-ipad-landscape and mobile-galaxy: 56 passed | Passed. The run found and fixed two defects (section 15) |
| 2026-12-13 | `npm run build` with the video preview | Succeeded (exit 0) |
| 2026-12-23 | Media player redesign (`Media*` components, `media-player.css`), dev server on :3000, not a production build: `tsc --noEmit` clean; eslint 0 errors (40 existing warnings); `npm run test:unit` 745 passed (at the time of the run); `npm run test:component` 498 passed; `tests/accessibility/video-*.spec.ts` 46 passed on `a11y` and `a11y-mobile` (axe in default, high contrast and dark, with the transcript and speed popover open); `tests/e2e/video-preview.spec.ts` 72 passed across chromium, Pixel 7, iPhone 14, iPad Pro 11 portrait and landscape, Galaxy S24, Firefox and WebKit. The runs found and fixed: a hovered tooltip inside a button broke label-in-name (tooltip is now a sibling), an open speed popover covered other controls (it now anchors above the control panel), and the volume slider did not fit in the 417 px player (it is now a floating pill) | Passed locally; not run: a production build, screen readers, physical devices |
| 2026-12-13 | Special Accessibility Video Demonstration (section 16), dev server on :3000 and a production `npm run build` (exit 0): `tsc --noEmit` clean; eslint 0 errors (40 existing warnings); `npm run test:unit` 727 passed, 0 failed; `a11y` project 54 passed, 1 skipped, plus 1 intermittent axe `color-contrast` on `#cookie-consent-title` (on /en-gb dark in one run, /terms light in another; each passed on re-run; unrelated to the video); `tests/e2e/video-preview.spec.ts` 36 passed on Pixel 7, WebKit, Firefox and iPad Pro 11, 9 passed on Chromium; `responsive` project 53 passed with the video spec | Passed locally |
| 2026-12-22 | COVID-19 UK dashboard (experience timeline), `feat/covid-19-uk-timeline`, production `npm run build` (exit 0) served with `next start`: `tsc --noEmit` clean; eslint 0 errors (40 existing warnings, none new); `npm run test:unit` 752 passed; `npm run test:component` 485 passed; `npm run test:coverage` 1257 passed, statements 85.58 %, branches 89.73 %, functions 86.52 %, lines 85.58 %. `a11y` and `a11y-mobile` (Chromium desktop and Pixel 7 emulation): axe over the dashboard for each measure, the yearly view, the empty state and the open data table in light and dark, a keyboard and focus-outline test, and the full `/en-gb` axe scan: 10 passed. Chart colours are computed at 3:1 or better against the card in both themes by `tests/covid-uk.test.ts` | Passed locally, Chromium only |
| not done | Screen readers, voice control, switch access, 400 % zoom, usability testing, WAVE, Lighthouse for the panel | **Not tested** |

## 9. WCAG 2.2 success criteria tracking

Status key: **Auto** = covered by an automated test in this repository; **Impl** = implemented, not independently
verified; **Open** = known gap; **N/A** = not applicable to this site. "Auto" is not a conformance claim.

| SC | Level | Topic | Status | Evidence / note |
|---|---|---|---|---|
| 1.1.1 | A | Non-text content | Impl + axe | `image-alt` rule in axe; decorative `aria-hidden` |
| 1.2.x | A/AA | Time-based media | Impl (see section 15) | One informational video (silent): descriptive transcript supplied; achievements background video is decorative |
| 1.3.1 | A | Info and relationships | Auto (axe) | Semantic structure; manual review pending |
| 1.3.2 | A | Meaningful sequence | Impl | DOM order matches visual order |
| 1.3.4 | AA | Orientation | Auto | Tablet landscape and portrait specs |
| 1.3.5 | AA | Identify input purpose | Impl | `autocomplete` on login and contact; audit rest |
| 1.4.1 | A | Use of colour | Open | High contrast flattens colour-only chart info (see issues) |
| 1.4.3 | AA | Contrast (minimum) | Auto | Token tests, axe `color-contrast` |
| 1.4.4 | AA | Resize text | Auto (panel) / Open (site) | Panel 200 % spec passes on dev server (Chromium); site-wide 200 % not audited |
| 1.4.5 | AA | Images of text | Impl | Text is text |
| 1.4.10 | AA | Reflow | Open | 320 px matrix exists; 400 % zoom unverified |
| 1.4.11 | AA | Non-text contrast | Impl | Token tests; focus rings checked in axe |
| 1.4.12 | AA | Text spacing | Auto | Overflow spec on `/accessibility` |
| 1.4.13 | AA | Content on hover or focus | Open | Audit tooltips and the lens |
| 2.1.1 | A | Keyboard | Auto (panel) | Dialog spec; full-site sweep pending |
| 2.1.2 | A | No keyboard trap | Auto (panel) | 60-Tab test |
| 2.1.4 | A | Character key shortcuts | N/A | None defined |
| 2.2.2 | A | Pause, stop, hide | Impl | Motion off/reduced; video paused when reduced |
| 2.3.1 | A | Three flashes | Impl | No flashing content |
| 2.4.1 | A | Bypass blocks | Auto | Skip link spec |
| 2.4.2 | A | Page titled | Impl | Per-route metadata |
| 2.4.3 | A | Focus order | Impl | Manual check pending |
| 2.4.4 | A | Link purpose | Impl | Label-in-name fixes (2026-11-28) |
| 2.4.6 | AA | Headings and labels | Impl | |
| 2.4.7 | AA | Focus visible | Auto | First-Tab-stop test, enhanced focus option |
| 2.4.11 | AA | Focus not obscured (min.) | Impl | Panel header/footer outside the scroller (pinned header only at 150 % and above); keyboard reserve; panel specs pass on dev server (Chromium) |
| 2.5.1 | A | Pointer gestures | Impl | No path-based gestures |
| 2.5.2 | A | Pointer cancellation | Impl | Native controls |
| 2.5.3 | A | Label in name | Auto (axe) | Fixes 2026-11-28 |
| 2.5.4 | A | Motion actuation | N/A | None |
| 2.5.7 | AA | Dragging movements | Impl | Single-pointer alternatives; audit marquee and carousels |
| 2.5.8 | AA | Target size (minimum) | Auto | `a11y` mobile target-size test; one documented exception |
| 3.1.1 | A | Language of page | Impl | `lang="en-GB"` |
| 3.2.1–3.2.2 | A | On focus / on input | Impl | No automatic context change |
| 3.2.3–3.2.4 | AA | Consistent navigation / identification | Impl | Shared layout |
| 3.2.6 | A | Consistent help | Impl | Contact route consistent |
| 3.3.1–3.3.2 | A | Error identification / labels | Impl | Contact and login forms |
| 3.3.3 | AA | Error suggestion | Impl | Field-level messages |
| 3.3.4 | AA | Error prevention | N/A | No legal or financial submissions |
| 3.3.7 | A | Redundant entry | Impl | Audit multi-step flows |
| 3.3.8 | AA | Accessible authentication (min.) | Impl | Login allows paste and password managers |
| 4.1.2 | A | Name, role, value | Auto (axe) | |
| 4.1.3 | AA | Status messages | Impl | `live-announcer.tsx`, form status regions |

Removed in WCAG 2.2: 4.1.1 Parsing is no longer assessed.

## 10. Known issues

| # | Issue | Impact | Status |
|---|---|---|---|
| A-01 | GitHub contribution grid cells (`.gh-cell`, 17 × 17 px) are below 24 px | SC 2.5.8; the target-size test lists this one selector as an exception | Open |
| A-02 | Canvas effects (hero background, confetti, clock) read `prefers-reduced-motion` only, not the panel's reduce-motion | SC 2.2.2 / user choice not honoured | Open |
| A-03 | Text size uses CSS `zoom`, so it can cause sideways scrolling at 200 % on a 320 px screen | SC 1.4.4 / 1.4.10 | Open |
| A-04 | High contrast flattens colour-only information in charts and the contribution calendar | SC 1.4.1 | Open |
| A-05 | 64 ESLint warnings remain (breakdown in [docs/TESTING.md](docs/TESTING.md)); none is a jsx-a11y error | Hygiene | Open |
| A-06 | Not yet automated: screen-reader announcement quality, 400 % reflow, the admin area | Coverage | Open |
| A-14 | The video's English captions are burned into the picture (open captions): they cannot be turned off, restyled, or resized by the text-size and high-contrast preferences. There is no separate WebVTT track and no spoken audio-description track; the descriptive transcript is the media alternative. The audio track was not independently transcribed (no speech-to-text tool was available), so the transcript reproduces the on-screen captions and the visuals | SC 1.2.2 and 1.2.5 rest on the open captions and the transcript; wording differences between spoken audio and captions would not be caught | Open: owner to listen to the audio and confirm it matches the captions; decide whether a spoken description is required |
| A-15 | At 150 % and 200 % text size on a 320 to 390 px phone the layout width is only 160 to 195 CSS px; the video and controls stack and wrap but the card is narrow. 400 % browser zoom not tested | Cramped but no horizontal scroll was found at 320 px | Open |
| A-16 | The fixed cookie banner could cover a keyboard-focused control (found 2026-12-14: the video's "Full screen" button on a Pixel 7 viewport; `video-keyboard.spec.ts` failed deterministically in Dependabot PR #63 and locally, and was flaky on master). Fixed: while the banner is shown, `html[data-cookie-banner]` sets `scroll-padding-bottom` to the banner height plus 40 px, and a control already focused when the banner appears is scrolled clear (SC 2.4.11) | The same spec still failed once in about six local runs, passing on retry; the cause is believed to be the test's separate evaluate calls straddling the banner mounting, not confirmed | Mitigated; keep watching the flake rate |
| A-07 | Sound setting mutes media elements; the hero voice's `AudioContext` path has not been verified silent (avatar is currently off) | Preference may not apply to that path | Unverified |
| A-08 | Panel specs ran only in Chromium (Desktop Chrome, Pixel 7 emulation) against the dev server, not a production build, Firefox, WebKit or physical devices | Evidence | Open |
| A-10 | The video preview's content is a London commute film. It does not show the project's interfaces, design-system components or accessibility features, and the description says so | Content fit with the role bullet it sits under; owner to decide | Open |
| A-11 | Cloudinary strict transformations block HLS (`sp_auto`), poster frames, resized variants and `.vtt` derivations, so delivery is one MP4 (6.5 MB optimised) with a local poster | Performance on slow connections; no adaptive bitrate | Open |
| A-12 | The preview was not tested with a screen reader, voice control, physical touch devices or iPhone full screen (native player takes over there); Escape leaving full screen was not exercised by the automated run | Coverage | **Not tested** |
| A-13 | Flash check for SC 2.3.1 was a crude luma-delta script (at most 3 large brightness changes in any second; 17 in 52 s, all scene cuts), not the Harding/PEAT test | Evidence | Open |
| A-17 | The project dialog's case study (about 15 bullet points in four lists) was checked with axe, keyboard and viewport tests but not with a screen reader. The linked live applications, including Media Streaming Data Platform, are separate sites; this document does not assess their accessibility, and the tests here only check the links to them | Evidence | Open |
| A-18 | COVID-19 UK dashboard: not tested with VoiceOver, NVDA, TalkBack or voice control. The Recharts chart surface is a focusable `role="application"` region that reads values through its own tooltip live region; how well that is announced is unverified, and the labelled description and data table are the reliable route. The high-contrast theme draws every series in one yellow, so the three vaccination lines are told apart by dash pattern only. Only Chromium was run, against a production build served locally | SC 1.3.1, 4.1.3, 1.4.1 / Evidence | Open |
| A-09 | CSP is report-only (not an accessibility item, listed so it is not described as enforced) | n/a | Info |

## 11. Remediation plan

Priority order; update the status here when an item changes.

1. **A-08**: run `npm run test:accessibility` against a production build and in Firefox and WebKit; add a real-device check; record the result in the evidence log.
2. **A-06 / screen readers**: run the manual procedure with VoiceOver and NVDA; log findings as new issues.
3. **A-03 / 400 % reflow**: replace `zoom` with a token-driven font scale if testing confirms overflow.
4. **A-02**: route canvas effects through the shared motion preference.
5. **A-01**: enlarge the hit area of grid cells or offer a list alternative.
6. **A-04**: add non-colour cues (patterns, labels) to chart data.
7. **A-07**: verify or extend `sound-guard.tsx` for Web Audio.
8. **A-10 / A-12 / A-13**: owner to confirm the video fits the role (or supply a screen recording of the real interfaces, which then needs a new transcript); test the preview with VoiceOver, NVDA and TalkBack, and on a physical iPhone and Android phone; run PEAT on the final video.
9. **A-11**: if adaptive streaming or a derived poster is wanted, relax Cloudinary strict transformations for this asset (owner's account setting), then reconsider `cloudinary-video-player`.

## 12. Regression prevention and mandatory development rules

Before creating, modifying, refactoring or removing **any** component, page, layout, interaction or feature:

1. Read this file.
2. Follow every applicable requirement above.
3. Preserve existing accessibility functionality: skip link, panel, preferences, focus handling, live regions, labels.
4. Implement and test the relevant accessibility improvements with the change.
5. Update this file and the evidence log in the same change.
6. Record unresolved issues in section 10 with an ID.
7. Do not let a confirmed accessibility regression reach production.

Controls that enforce this:

- `npm run lint` runs `eslint-plugin-jsx-a11y`; `npm run typecheck`.
- axe suites on pull requests (`ci.yml`) and weekly on production (`accessibility.yml`).
- Unit and component suites for the panel; a test fails if a setting leaves the scrolling body.
- Never weaken or skip an accessibility test, raise a threshold or exclude a rule to pass. Do not update visual baselines
  to hide a failure.
- Accessibility is an acceptance criterion for every feature, pull request, release and deployment: the pull request
  states what was checked, and unchecked items are listed as not run.
- Do not describe the site as WCAG 2.2 AA conformant without the evidence in section 9 and a recorded manual audit.

## 13. Accessibility changelog

| Date | Change |
|---|---|
| 2026-12-22 | COVID-19 UK timeline entry and dashboard (branch `feat/covid-19-uk-timeline`): measure tabs (`role="tab"`, arrow, Home and End keys), year and view filters (`aria-pressed`, 44 px), focusable chart with a name and an off-screen description, an always-available data table, notes on missing data and reporting changes, and animation that stops under `prefers-reduced-motion` or the panel's reduce-motion setting. Axe and keyboard specs added to `tests/accessibility/accessibility.spec.ts`; see A-18 |
| 2026-12-20 | Media Streaming Data Platform project (branch `feat/media-streaming-data-platform-project`): the project dialog gains a "Case study" section (heading level 4 with four level-5 subheadings, each a list, labelled by its heading), decorative technology logos inside the existing tag list (`aria-hidden`; the text label still names each technology) and a second link, "Source Code", beside "Live Demo" (both 44 px or taller, new tab, `rel="noopener noreferrer"`, accessible name states that it opens in a new tab). The featured-project gallery gains a fourth card with real captures. No focus-trap, Escape or focus-return behaviour changed |
| 2026-12-13 | Special Accessibility Video Demonstration (section 16): new Cloudinary video with audible sound and burned-in captions under the WCAG 2.1 AA bullet; mute and volume shown; "Sound effects off" no longer mutes video that carries meaningful audio; timeline single-column at 150 % and 200 % text; direct MP4 link |
| 2026-12-13 | Accessible video preview (section 15): reusable player over a native `<video>` with Cloudinary delivery, descriptive transcript, 44 px controls, high-contrast styling and no autoplay. Fixed while testing: a `<source>` error bubbled to the video's `onError` and showed the error before the fallback source was tried; a server component imported a helper from a `'use client'` file (500 on the home page) |
| 2026-12-13 | Added the panel's visual reference screenshot, alt text and acceptance checks (section 4); scroll padding at the end of the panel body so keyboard focus never lands under the "More settings below" cue; spec added for the cue and Escape (2 panel specs passed in Chromium against the dev server on 2026-12-13; other browsers, devices and screen readers not tested) |
| 2026-12-13 | Components reorganised into the owner's file layout (provider, settings, high-contrast, typography, reduced-motion, kebab-case); Playwright accessibility specs moved to `tests/accessibility/` and split; `a11y` projects use that folder |
| 2026-12-13 | Fixed while running the specs: (1) at 150 % and 200 % text size the panel's fixed footer fell off-screen because the dialog sits inside the zoomed body; the panel now fits the screen and scrolls as one at those sizes and on screens under 420 px high; (2) removed a stale hint saying the site has no sound setting |
| 2026-12-13 | Root `ACCESSIBILITY.md` created as the single source of truth; `docs/ACCESSIBILITY.md` now points here |
| 2026-12-13 | Preferences panel: fixed header and footer around one scrolling body, scroll cue, page scroll lock, safe-area padding, Done button; added "Sound effects off" (reverses the earlier "no sound setting" decision, because the site contains media). Specs written, not run |
| 2026-12-13 | Hero watermark text hidden from assistive technology (`aria-hidden`), flagged by axe |
| 2026-12-13 | Global preferences panel, black-and-yellow high contrast, uppercase mode, text size and spacing, dyslexia typography, focus, targets, reading tools, on-screen keyboard, magnifier, read-aloud, skip link, live announcer |
| 2026-11-28 | Hydration error #418 for reduced-motion visitors fixed (`useReducedMotionSafe`) |
| 2026-11-28 | Contrast raised on the legal eyebrow, section tag "08" and Live badge |
| 2026-11-28 | Label in Name (SC 2.5.3) fixed on brand button, project links, platform CTA, achievement panels, Developer ID card |
| 2026-11-28 | Testimonial carousel group semantics moved to the inner article; pagination dots given a 24 px hit area; internal link opened in a new tab given `rel` |

## 14. Official references

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [What's new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/)
- [How to Meet WCAG (Quick Reference)](https://www.w3.org/WAI/WCAG22/quickref/)
- [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/)
- [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/) and [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [WAI-ARIA authoring: first rule of ARIA use](https://www.w3.org/TR/using-aria/)
- [MDN: `<dialog>`](https://developer.mozilla.org/docs/Web/HTML/Element/dialog) and [`prefers-reduced-motion`](https://developer.mozilla.org/docs/Web/CSS/@media/prefers-reduced-motion)
- [axe-core rules](https://dequeuniversity.com/rules/axe/)
- [Aceternity UI](https://ui.aceternity.com/) (keyboard and lens inspiration), [Animate UI](https://animate-ui.com/) and [Motion](https://motion.dev/docs/react-accessibility)
- [GOV.UK accessibility statement guidance](https://www.gov.uk/guidance/make-your-website-or-app-accessible-and-publish-an-accessibility-statement)

## 15. Accessible Video Previews and Multimedia

> **Updated 2026-12-13.** The player described here is unchanged, but the video shown is now the one documented in [section 16](#16-special-accessibility-video-demonstration). The London commute film (`london-walking_jer4pf`) named in the tables below was a silent film and has been removed from the site; its details are kept as the record of how the player was first verified. Where this section says "silent", "no captions" or "18 entries", read section 16 for the current video.

### Cloudinary video integration

| Item | Value |
|---|---|
| Cloud name | `dkkuwmr42` (already used by the site's images and achievements video) |
| Public ID / version | `london-walking_jer4pf`, version `1791742538` |
| Console asset ID | `e031876856d14cba0e54839de3b9fd3d` (an internal console identifier, not a delivery path; not used for playback) |
| Format, size | MP4, H.264, 1280 × 676, 52.24 s; original 17.7 MB, `q_auto,f_auto` delivery 6.5 MB |
| Audio | An AAC track exists but is digital silence (mean and maximum −91 dB, silent for the full 52.24 s). The video is silent |
| Delivery URLs | `…/video/upload/q_auto,f_auto/v1791742538/london-walking_jer4pf.mp4`, with the original upload as the fallback `<source>` (built in `src/lib/cloudinary.ts`) |
| Poster | `public/media/london-walking-poster.jpg`, a frame taken at 2 s with ffmpeg. Cloudinary cannot derive one (below) |
| Credentials | None. Only public delivery URLs are used; no API key, secret or console URL is in the code |
| Where it appears | Under the Frontend Developer role (Lloyds Banking Group, 09/2018 to 01/2020) that carries the "Improved accessibility through WCAG 2.1 AA interfaces…" bullet, bound by `videoForRole` in `src/data/project-videos.ts` |

**Strict transformations.** The account rejects (HTTP 401) every delivery form except the original and `q_auto,f_auto`: HLS (`sp_auto`), `so_N` poster frames, resized variants and `.vtt` derivations were all tried on 2026-12-13. That removes what the Cloudinary Video Player would add here (adaptive bitrate, derived posters, Cloudinary-hosted caption tracks).

**Decision: native `<video>`, not `cloudinary-video-player`.** The package was not installed. It is 22 MB unpacked, would add a dependency (AGENTS.md requires owner approval), and its controls would still need to be rebuilt to meet the black-and-yellow, 44 px and label requirements. A native element needs no third-party DOM rewriting, so there is no cleanup or hydration risk. Revisit if A-11 is resolved.

**What the footage shows.** The video is a cinematic London commute film (skyline, a man in a suit walking to work, a river boat, an office, hands on a laptop, a night montage ending on Big Ben at sunset). It does not show screens, interfaces or design-system components. The description and transcript describe only what is on screen, frame by frame (reviewed second by second on 2026-12-13) and say so. See A-10.

### Player architecture

| File | Role |
|---|---|
| `src/lib/cloudinary.ts` | Delivery URLs; documents the allowed forms |
| `src/lib/video-time.ts` | `formatClock` (pure, usable from server components) |
| `src/data/project-videos.ts` | Video definition, summary, transcript, role binding |
| `src/hooks/use-video-player.ts` | State and actions for one `<video>`: status, time, rate, mute, volume, full screen with focus return |
| `src/components/media/MediaPlayer.tsx` | The player: stage, error state, big play button, control bar, transcript and direct link; mute, volume and caption controls appear only when the video has sound or tracks |
| `src/components/media/MediaControls.tsx`, `MediaProgress.tsx`, `MediaVolume.tsx`, `MediaSettings.tsx`, `MediaCaptions.tsx`, `MediaButton.tsx` | Control bar, seek bar, volume pill, speed popover, WebVTT captions toggle, and the icon button every control uses (accessible name plus a tooltip that repeats it) |
| `src/components/media/MediaTranscript.tsx` | Descriptive transcript: a disclosure button controlling an `inert` region while collapsed |
| `src/components/media/ProjectVideoPreview.tsx` | Frame reused by any role with a video |
| `src/styles/media-player.css` | Styling (plain CSS, scoped `.mp-*`), high contrast, targets, full screen, reduced motion |

React owns the `<video>` element, so unmounting needs no manual teardown and there is only one instance per preview. `preload="none"` plus a local poster means the 6.5 MB file is not requested until Play (tested). Status changes (Playing, Paused, Video ended, load failure) go to the shared live region through `announce()`.

### Keyboard controls

Tab and Shift+Tab move through: Seek, Play, Replay, Mute, Volume, Playback speed, Full screen, then the transcript button (and Closed captions, before Playback speed, when a video has a WebVTT track). Enter or Space activates buttons and the transcript button. The Seek slider takes Arrow keys, Home and End (one-second steps), and its value text reads "0:12 of 0:49", so nothing depends on dragging (SC 2.5.7). The volume slider is a floating pill that opens on hover and whenever the mute button or the slider has focus; it is always in the tab order. Playback speed opens a native radio group (arrow keys move between speeds); Escape closes it and returns focus to its button. Tooltips show on hover and keyboard focus, repeat the accessible name and are hidden from assistive technology; Escape dismisses one (SC 1.4.13). Escape also leaves full screen (browser behaviour) and focus returns to the Full screen button. There are **no character-key shortcuts** (SC 2.1.4). The controls sit below the picture, never over it, and are visible without hovering; only the speed popover and volume pill overlay the picture, while open.

### High-contrast player styling

With the black-and-yellow preference on: background `#000000`, text, borders and slider `#FFFF00`; active (hover, pressed) controls `#FFFF00` with `#000000` text; focus ring 3 px `#FFFF00`. The footage is never recoloured (a test checks `filter` is `none`). Standard theme controls use 2 px or 3 px solid focus outlines and 44 px minimum size (48 px with Larger targets).

### Captions, audio description and the transcript

- **Captions (SC 1.2.2):** not applicable. The audio is digital silence, so there is no speech, music or sound effect to caption, and no WebVTT file was generated. The text beside the video says it has no sound. `video-captions.spec.ts` fails if a track or an audio control is ever added without captions being supplied; the player already renders a `<track kind="captions">` for any entry in `captions`.
- **Descriptive transcript (SC 1.2.1, 1.2.3):** 18 timestamped entries written from the footage, in a disclosure under the player, plus a short summary that is also the video's `aria-describedby`. This is the media alternative for video-only content.
- **Audio description (SC 1.2.5):** applies to synchronised media. With a silent track there is nothing to synchronise, so no spoken audio-description track was produced and a text transcript is the alternative. This is a judgement, not a tested result: if the owner or an auditor reads the silent track as synchronised media, a spoken description is needed (A-12).
- Times in the transcript are accurate to about a second.

### Reduced motion and autoplay

Nothing autoplays, loops or plays on hover, with or without `prefers-reduced-motion` and the panel's Disable animations setting. The poster stays until the visitor presses Play, and reduced-motion visitors can still play it. Controls have no transitions under either setting. A crude flash check found at most 3 large brightness changes in any second (scene cuts, not flashing); see A-13.

### Desktop, tablet and mobile

The picture keeps its 1280 : 676 ratio with `object-fit: contain`, controls wrap (the seek bar takes its own row under 560 px), and full screen uses the frame (picture and controls) with safe-area padding. See [RESPONSIVE.md](RESPONSIVE.md). On iPhone, the Fullscreen API on elements is unavailable and the native video full screen is used instead (not tested on a device).

### WCAG 2.2 success criteria

| SC | Result | Evidence |
|---|---|---|
| 1.1.1 Non-text content | Impl, axe | Accessible name and description on the video; transcript is the text alternative |
| 1.2.1 Video-only (prerecorded) | Impl | Descriptive transcript |
| 1.2.2 Captions | N/A | Silent video, checked 2026-12-13; guarded by `video-captions.spec.ts` |
| 1.2.3 / 1.2.5 Audio description or media alternative | Impl; 1.2.5 judged N/A | See above |
| 1.4.2 Audio control | N/A | No audio; nothing autoplays |
| 1.4.3 / 1.4.11 Contrast | Auto (axe in default, dark and high contrast), manual high-contrast values | `video-player.spec.ts` |
| 1.4.4 Resize text / 1.4.10 Reflow | Auto | 200 % text and 320 px specs pass; 400 % not tested (A-03) |
| 2.1.1 Keyboard / 2.1.2 No trap | Auto | `video-keyboard.spec.ts`; full screen exit by Escape is manual |
| 2.1.4 Character key shortcuts | Impl | None exist |
| 2.2.2 Pause, stop, hide | Auto | Pause button; no autoplay or loop |
| 2.3.1 Three flashes | Partial | Crude script only (A-13) |
| 2.4.3 / 2.4.7 / 2.4.11 Focus | Auto | Order, visible outline of at least 2 px, not covered (hit test) |
| 2.5.3 Label in name | Impl | Visible text equals the accessible name on every button |
| 2.5.7 Dragging | Auto | Seek by keys; volume as a stepped range |
| 2.5.8 Target size | Auto | All controls at least 44 px high; width 44 px or more |
| 4.1.2 Name, role, value | Auto (axe) | Native button, range, select and details elements |
| 4.1.3 Status messages | Impl | `announce()` live region; not verified with a screen reader |

### Test results and what is not covered

See the evidence log in section 8 for dated counts. Manual checks **not done**: VoiceOver, NVDA, TalkBack, voice control, physical touch devices, iPhone full screen, Escape in full screen, Lighthouse for this component, and a PEAT flash test. Passing automated tests is not a conformance claim.

## 16. Special Accessibility Video Demonstration

### Special Accessibility Video Demonstration

| Item | Value |
|---|---|
| Video source URL | `https://res.cloudinary.com/dkkuwmr42/video/upload/v1791742187/lbg-dw_1_zmh5gs.mp4` (HTTPS, HTTP 200 and `accept-ranges: bytes` checked 2026-12-13) |
| Cloudinary configuration | Cloud `dkkuwmr42`; public ID `lbg-dw_1_zmh5gs`; resource type video; MP4 (H.264 and AAC); version `1791742187`; 1280 × 676, 49.88 s, 42 MB. No API key or secret is used |
| Delivery forms | Only the original URL. `q_auto,f_auto` returns 401 (`Transformation q_auto,f_mp4,vc_h264 is not allowed`), so the data sets `optimised: false` and no failing request is made |
| Poster | `public/media/lbg-dw-poster.jpg`, frame at 0.4 s (no caption in it), made with ffmpeg |
| Placement | In `src/data/project-videos.ts` (`accessibilityDemo`, bound by `videoForRole` to `Lloyds Banking Group|Frontend Developer`), rendered by `ExperienceSection` after that role's bullet list, so it sits beneath the unchanged "Improved accessibility through WCAG 2.1 AA interfaces and reduced duplicated development effort using reusable design-system components." bullet. The bullet text is untouched |
| Section content | Heading "Accessibility Demonstration" (`h5` inside the `h4` role), the introduction, a text summary (the video's `aria-describedby`), the player, a direct MP4 link and a descriptive transcript |

**What the footage shows (reviewed frame by frame on 2026-12-13).** A film about Signly, software that pops up British Sign Language translations when a visitor hovers over website text, at Lloyds Bank. A presenter signs in an open-plan office, a close-up shows the Lloyds Bank website menu, and she talks with a colleague about whether it works on phones. English captions are part of the picture. The frames show no code and no design-system components, so the summary says so; the film is a demonstration of accessibility at the bank, not a recording of the owner's own interfaces. The owner should confirm that is the intended video.

**Player.** The reusable native-`<video>` player from section 15: Play and Pause, Replay, Seek (also a keyboard slider), current time and duration, Mute, Volume, Speed (0.5× to 2×), Full screen, a retryable error message and live-region announcements. No autoplay, no loop, `preload="none"`, `playsinline`, aspect ratio 1280 : 676 with `object-fit: contain` (nothing cropped). `cloudinary-video-player` was not installed (A-11; it would also need owner approval to add a dependency).

**Global preferences.** The player's CSS reads the existing `data-a11y-*` attributes: light and dark through the site tokens; black-and-yellow high contrast (`#000` background, `#FFFF00` text, borders and sliders, active controls yellow with black text, 3 px yellow focus ring; the footage is not filtered); text size 100 to 200 % (the body zoom; the timeline switches to one column at 150 % and 200 % so the card keeps its width); uppercase and dyslexia typography do not touch the numeric displays; larger targets give 48 px; reduced motion and Disable animations remove transitions (there are none to remove); enhanced focus uses the ring above. **Sound:** "Turn sound effects off" used to mute every media element. The video carries `data-meaningful-audio`, which `SoundGuard` now skips, so meaningful video sound is not silenced by that setting; the visitor still has the Mute button. Other media are still muted.

**Keyboard.** Tab order: big Play button (until started), Play or Pause, Replay, Seek, Mute, Volume, Speed, Full screen, direct link, transcript summary. Enter and Space activate; Seek and Volume take Arrow keys, Home and End; Escape leaves full screen and focus returns to the Full screen button. No character-key shortcuts and no keyboard trap (tested).

**Screen readers.** Native buttons, range inputs, select and `details`; each control has a name; the group is labelled by the section heading; the video has an accessible name and description; Playing, Paused, Ended and error go to the live region. **Not tested with any screen reader** (A-14 and the list below).

**Captions, transcript, audio description.** The captions are open captions in the picture. A separate WebVTT track was deliberately not made: it would show each line twice, and timings could not be verified. The transcript (14 timestamped entries) reproduces every caption line and describes the visuals, including that the speakers sign in BSL; it is a media alternative (SC 1.2.3). No spoken audio-description track exists (SC 1.2.5): the visual information that matters (who is on screen, the website menu, the BSL signing) is in the transcript, and a spoken track is an open decision (A-14). Speakers are described, not named, because the footage names nobody.

**Reduced motion.** Nothing moves without a press of Play; the poster stays; no hover playback; no transitions. A flash check was not run on this video (SC 2.3.1 unverified).

**Desktop, tablet, mobile.** One column with the controls wrapping below the picture; seek bar on its own row under 560 px; touch tap tested; full screen uses the frame with safe-area padding. See [RESPONSIVE.md](RESPONSIVE.md).

**WCAG 2.2 AA assessment (this video).**

| SC | Result | Basis |
|---|---|---|
| 1.1.1 | Meets (impl, axe) | Name, description, transcript, poster |
| 1.2.1 | N/A | The video has audio |
| 1.2.2 Captions | Meets, with A-14 | Open captions; transcript repeats them; audio not independently transcribed |
| 1.2.3 | Meets | Descriptive transcript |
| 1.2.5 | Partial | No spoken description; transcript only (A-14) |
| 1.4.3, 1.4.11 | Auto | axe in default, dark, high contrast: no violations |
| 1.4.4, 1.4.10 | Partial | 200 % text and 320 px: no horizontal scroll; 400 % zoom and phone at 200 % text not fully tested (A-15) |
| 2.1.1, 2.1.2 | Auto | `video-keyboard.spec.ts` |
| 2.2.2 | Auto | Pause button, no autoplay or loop |
| 2.3.1 | Not tested | No flash analysis of this video |
| 2.4.7, 2.4.11 | Auto | Visible 3 px focus; not obscured |
| 2.5.7 | Auto | No dragging needed |
| 2.5.8 | Auto | Controls at least 44 px (48 px with Larger targets) |
| 4.1.2 | Auto | Native elements with names |

**Testing evidence (2026-12-13, local; see the evidence log).** Automated: unit (`tests/video-preview.test.ts`), `tests/accessibility/video-*.spec.ts` (names and 44 px targets, axe x3 modes, high-contrast colours, network failure with retry, real Cloudinary playback and duration, keyboard, reduced motion, sound-off preference, direct link), `tests/e2e/video-preview.spec.ts` (five widths, 200 % text, touch, lazy loading). Network failure was tested by aborting the Cloudinary request. **Not done:** screen readers (VoiceOver, NVDA, TalkBack), voice control, physical touch devices and iPhone full screen, Lighthouse on this section, 400 % browser zoom, a flash test, listening to the audio. The task asked for these as mandatory manual checks; they are outstanding.

**Known limitations:** A-14 and A-15 above.

**Accessibility changelog:** see section 13, entry of 2026-12-13.
