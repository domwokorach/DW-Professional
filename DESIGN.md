# DOMINIC Design System

This document records the visual and interaction rules already implemented by the portfolio. The source of truth is the CSS in `src/styles`; this guide explains how to extend it without introducing a second design language.

## Design principles

1. **Editorial clarity.** Large expressive headings are balanced by compact monospace metadata and restrained body copy.
2. **Content first.** Animation, gradients and depth support hierarchy without delaying or obscuring information.
3. **Quiet consistency.** Borders, radii and shadows repeat across features instead of changing for each component.
4. **Inclusive by default.** Keyboard access, readable contrast, semantic markup and reduced-motion behaviour are part of the component definition.
5. **Responsive composition.** Layouts reflow around content rather than shrinking desktop arrangements beyond readability.

## Source of truth and shared tokens

`src/styles/base.css` is the source of truth. `packages/design-tokens` (`@domwokorach/dw-professional-design-tokens`, built by `npm run package:build` into `dist/tokens.css`) packages its colour, motion, radius and z-index tokens for reuse. Styling is **plain CSS per section**; there is no Tailwind.

Mode-independent tokens (all in `base.css`):

| Group | Tokens |
|---|---|
| Accent | `--gold` `#C6A667` (fills, rules, borders), `--gold-ink` `#7a5f1e` (gold text, AA on `--cream`), `--on-gold`. Dark mode: `#D8BA80` for both |
| Radius | `--radius-sm` 8px, `--radius-md` 14px, `--radius-lg` 18px, `--radius-pill` 999px |
| Motion | `--dur-micro` 140ms, `--dur-control` 200ms, `--dur-base` 280ms, `--dur-reveal` 480ms, `--dur-cinematic` 800ms; `--ease-out` `cubic-bezier(.22,1,.36,1)`, `--ease-in-out` `cubic-bezier(.65,0,.35,1)` |
| Layers | `--z-nav` 50, `--z-overlay` 100, `--z-modal` 200 |
| Focus | `--focus-ring: 2px solid var(--ink)` |
| Other colour | `--muted`, `--band`, `--glass`, `--badge`, `--footer-bg`, `--footer-fg`, `--orb-*` |

Brand: the portfolio is titled **DOMINIC**, with ink-navy and cream surfaces, champagne-gold accents and a monospace metadata voice.

## Typography

- Primary UI and body text uses the system sans-serif stack: `Arial, Helvetica, sans-serif`.
- Editorial emphasis uses `Georgia, serif`, normally for italic words or testimonial copy.
- Labels, dates, counters and technical metadata use `--font-mono`: `ui-monospace`, SFMono-Regular, Menlo, Consolas and compatible fallbacks.
- Section headings use fluid `clamp()` sizes and tight negative tracking. New headings should follow the nearest existing section rather than introduce a new global scale.
- Body copy generally uses `1.5–1.75` line height; small metadata must retain enough contrast and line spacing to remain readable.

## Colour system

Global tokens are defined in `src/styles/base.css`.

| Token | Light value | Purpose |
|---|---|---|
| `--ink` | `#25233f` | Primary text and strong surfaces. |
| `--ink2` | `#383653` | Secondary dark emphasis. |
| `--cream` | `#f1eedf` | Page background. |
| `--cream2` | `#f8f5e9` | Raised/hover background. |
| `--sand` | `#e6e0ce` | Muted surfaces. |
| `--white` | `#fffdf7` | Card surface. |
| `--line` | `rgba(var(--ink-rgb), .16)` | Shared border colour. |
| `--text-2` to `--text-4` | Contextual neutrals | Secondary readable text. |
| `--live` | `#2a7048` | Live/current/success-adjacent status. |
| `--on-ink` | `#fff` | Text on `--ink` surfaces. |

Dark mode redefines the same tokens on `:root[data-theme="dark"]`; components must consume tokens rather than branch on hard-coded theme colours. The Contact section has its own mapped `--contact-*` tokens because it intentionally uses a distinct neutral system in both themes.

Do not add a literal colour when an existing semantic token expresses the same role. Feature-specific literals belong in one token block with a dark-theme counterpart.

## Spacing and layout

- Page sections use `.section` with `110px 7vw` desktop padding and `90px 20px` below `720px`.
- Section content generally caps at `1200px` and centres with `margin-inline: auto`.
- Use `clamp()` for large responsive gaps and typography.
- Internal component gaps commonly range from `8px` for compact metadata to `24–32px` for card structure.
- Avoid fixed heights for text content. Reserve dimensions only for media, controls and skeletons where layout stability requires it.
- Prevent page-level overflow with `min-width: 0`, wrapping and component-local overflow where needed.

## Border radius

Prefer the radius tokens above. Existing features use:

- Feature cards use approximately `18px` (`--radius-lg`).
- Large form surfaces use `20–24px`.
- Inputs use `12px`; smaller internal controls use `6–10px`.
- Pills and circular controls use `999px` or `50%`.

Reuse the owning feature's radius variable, such as `--cm-radius`, when one exists.

## Borders and shadows

- Default cards use `1px solid var(--line)`.
- Shadows are restrained and use `rgba(var(--shadow-rgb), …)` so they adapt to theme.
- Resting cards normally have either no shadow or a one-pixel lift. Larger shadows are reserved for transient popups, menus and focused hover states.
- Avoid blur-heavy glow effects. Status icons and verification marks should stay crisp.

## Responsive breakpoints

The CSS is content-led, with recurring breakpoints rather than a framework scale:

- `1050px`: reduce wide desktop columns and timeline measurements.
- `900px` / `860px`: collapse two-column feature layouts.
- `768px` / `720px`: switch navigation, timeline and page sections to mobile composition.
- `620px` / `560px` / `480px`: refine dense cards, forms and narrow-phone spacing.

Add a breakpoint only when content demonstrates a layout failure. Prefer extending the closest existing breakpoint.

## Buttons

- Primary actions use the dark semantic surface (`--ink` or `--contact-dark`) with the corresponding on-colour.
- Minimum control height is normally `44px`; primary submit actions use `52px`.
- Focus uses a visible two- or three-pixel outline with offset.
- Loading buttons preserve their resting dimensions, set `disabled` and `aria-busy`, and expose a readable loading label.
- Hover movement must be subtle and removed under reduced motion.

## Forms

- Labels are visible, compact and associated with controls.
- Required state, optional state, hints, counts and errors must not rely on placeholder text.
- Controls use a minimum `16px` input font size to prevent unwanted mobile zoom.
- Client validation improves usability; every public API repeats validation server-side.
- Errors use `aria-invalid` and `aria-describedby`. Submission results use live regions.
- Disabled and uploading states must prevent duplicate actions without erasing entered content on failure.

## Cards

- Cards use existing surfaces, borders and radii with generous internal whitespace.
- Information hierarchy should be title → key content → metadata/actions.
- Media dimensions are reserved before loading; images use `object-fit` appropriate to their composition.
- Repeated visual clones used for marquees must be hidden from assistive technology.

## Dialogs, menus and popups

- Use modal dialogs only when interaction must block the page. Non-blocking confirmations should use a status alert or toast without an overlay.
- Popups use a clear surface, subtle border, restrained shadow and visible close control.
- Focus must remain visible. Modal implementations must additionally manage focus entry, containment and return.
- Entrances may fade and move a few pixels; reduced motion shows the final state immediately.

## Navigation

- Navigation labels map to stable section IDs.
- The active section is visually indicated and tracked with `IntersectionObserver`.
- Mobile navigation preserves semantic links, touch targets and keyboard behaviour.
- Smooth scrolling is disabled when the visitor requests reduced motion.

## Animation and motion

Verified library use (2026-12-01): **Motion** (`motion` 14, imported in dozens of web components) for entrance, scroll-triggered, slide-in/slide-out and spring transitions; `@react-spring/web` in two files; **Base UI** (`@base-ui/react`) in the combobox and progress primitives; `three` with `@react-three/fiber` for 3D scenes; plain CSS and SVG animation elsewhere. Aceternity UI, Animate UI, Magic UI, shadcn/ui and similar sources are adapted by hand, not installed as packages.

Timing follows the motion tokens: micro 140ms, control 200ms, base 280ms, reveal 480ms, cinematic 800ms. Spring transitions are reserved for interactive elements (cards, toggles, the hero head). Scroll-triggered reveals run once. Career-timeline entries slide in and out in the direction of scroll, with shorter travel at tablet widths. The COVID-19 UK dashboard colours its series with `--cv-c1` to `--cv-c5` (`src/styles/covid.css`, checked at 3:1 against the card in light and dark by a test); series also differ by dash pattern, and the charts animate only when neither `prefers-reduced-motion` nor the site's motion preference asks for less. SVG animation (pipeline graph, coverage chart, stage icons) components reference reduced-motion handling (the engineering charts, pipeline graph and status cards each do).

- Prefer opacity and transform because they avoid layout recalculation.
- Entrance motion should run once, settle completely and never cause layout shift.
- Continuous animation must have a reason, remain slow and offer a pause mechanism where it moves content.
- Pause moving content on hover, focus and direct touch interaction when appropriate.
- `prefers-reduced-motion: reduce` must remove non-essential translation, autoplay and repeated animation.
- Avoid aggressive bounce, large scale changes, heavy blur and decorative infinite motion.

## Loading, success and error states

- Loading indicators reserve their final space and include text such as “Sending...” or “Uploading...”.
- Success uses `--live` or `--contact-success`, a text message and an accessible status announcement.
- Errors use the appropriate error token, plain-language recovery guidance and preserved user input.
- Colour is always supplemental to an icon, label or message.

## Accessibility requirements

- Use native elements before ARIA: headings, links, buttons, lists, forms, `<blockquote>`, `<cite>` and `<time>`.
- Maintain a logical heading order and meaningful landmark labels.
- Provide useful image alternative text; decorative graphics use empty alt text or `aria-hidden="true"`.
- Ensure keyboard-operable controls, visible focus and practical touch targets.
- Associate field errors and instructions programmatically.
- Test light/dark contrast and 200% zoom layouts.
- Preserve content and functionality with JavaScript-disabled or reduced-motion fallbacks where practical.

## Theme behaviour

An inline script applies the saved theme before React hydrates, preventing a theme flash. Until a visitor explicitly chooses a theme, the site follows the system preference. Components should use global or feature tokens; do not embed separate light/dark component markup.

## Reusable component conventions

- Shared primitives and carefully adapted third-party components belong in `src/components/ui`.
- Site-wide framing belongs in `src/components/layout`.
- Feature-specific components remain in their named folder (`contact`, `comments`, `hero`, and so on).
- Shared interaction hooks live in `src/hooks` and use the `use-*.ts[x]` naming convention.
- Components use PascalCase filenames; plain helpers and data use descriptive kebab-case or established domain names.
- Adapted components should retain a source comment and document meaningful behavioural changes.

## Shadcn/UI and Shadcn Blocks

- The existing `components.json` is authoritative. Do not rerun `shadcn init` or overwrite its aliases.
- This project uses plain CSS; imported demos must be adapted to existing tokens and must not introduce a second global reset or an unnecessary Tailwind layer.
- Review registry output before accepting overwrites. Some registries have previously altered SVG `viewBox` values or code literals.
- Shadcn Blocks Pro components require the owner's API key. Never commit that key. When access is unavailable, a local equivalent may be implemented only if its source and adaptations are documented accurately.
- Registry licences and third-party attribution remain independent of this project's licence.

## Implemented component patterns

Status as of 2026-12-01. "Branch only" means present on `feature/projects-3d-marquee` and not yet on `master`.

| Pattern | Location | Status |
|---|---|---|
| Hero with head-following character | `src/components/hero` | Implemented (mouse and touch input) |
| Developer profile / Developer ID card | `src/components/developer-id` | Implemented; simplified flip card on mobile |
| Professional Journey and Employer History | `src/components/experience` | Implemented |
| Education and qualifications | `src/components/education` | Implemented; qualification-progression preview is branch only |
| Animated course and experience previews | `src/components/experience/previews` | Implemented as **illustrative** animations; they are not live products or recordings. Learning-workspace and qualification previews are branch only |
| Projects gallery | `src/components/projects` (`ThreeDMarquee`, cards, expandable details) | Implemented |
| Skills and technologies | `src/components/skills` | Implemented |
| Engineering dashboard, test charts, Jenkins pipeline graph | `src/components/engineering` | Implemented; testing preview is branch only |
| GitHub contribution calendar | `src/components/github` | Implemented; needs `GITHUB_TOKEN` |
| Company autocomplete (combobox) | `src/components/contact/CompanyField.tsx`, `src/components/ui/motion/combobox.tsx` | Implemented; behaviour update branch only |
| Contact, comment and résumé forms | `src/components/contact`, `comments`, `resume` | Implemented |
| Responsive navigation | `src/components/layout` | Implemented |
| Dialogs and drawers | `ExpandedProjectDialog`, `ResumeDialog`, `ScanConfirmation` | Implemented; no component named or styled as a drawer was found |

## Accessibility and animation evidence

- Automated: Playwright `a11y` project (axe-core) and `responsive` project exist; the Jenkins runs recorded in the README (#23, #24) include them, on the `feat/jenkins-ci-cd` branch. A full local run was **not** repeated for this review.
- Reduced motion is honoured by `useReducedMotionSafe` (27 files reference reduced-motion handling) and by CSS media queries.
- No WCAG conformance claim is made. Automated tests find only part of the issues; keyboard, screen-reader and zoom testing remain manual.
- The visitor-facing accessibility statement is `src/views/legal/AccessibilityView.tsx`.
