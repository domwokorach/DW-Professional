/**
 * Visitor accessibility preferences: the shape, the defaults, validation of whatever was stored, and the
 * mapping onto attributes / custom properties on <html>. Pure and framework-free so it can be unit tested
 * and inlined into the pre-paint script (see ACCESSIBILITY_INIT_SCRIPT).
 *
 * Light/dark stays with `lib/theme.ts` (its own storage key and toggle); this module adds the black-and-yellow
 * high-contrast theme on top, as `data-a11y-contrast="high"`, which overrides the colour tokens in
 * `styles/accessibility.css`.
 */
export const A11Y_KEY = 'portfolio-a11y';

export type MotionPreference = 'system' | 'reduced' | 'off';

export interface AccessibilityPreferences {
  /** Black-and-yellow high-contrast theme. */
  highContrast: boolean;
  /** Page zoom in percent: 100, 125, 150 or 200. */
  textSize: number;
  /** 0–3 steps of extra spacing. */
  letterSpacing: number;
  wordSpacing: number;
  lineHeight: number;
  paragraphSpacing: number;
  /** UPPERCASE paragraph mode, applied with CSS only (the underlying text is unchanged). */
  uppercase: boolean;
  dyslexiaFont: boolean;
  highlightLinks: boolean;
  enhancedFocus: boolean;
  largerTargets: boolean;
  /** 'system' follows prefers-reduced-motion; 'reduced' and 'off' are chosen by the visitor. */
  motion: MotionPreference;
  readingMode: boolean;
  readingGuide: boolean;
  /** Magnifier: shows the text or image under the pointer or keyboard focus, enlarged. */
  lens: boolean;
  lensLevel: number;
  virtualKeyboard: boolean;
  /** Mutes every <audio> and <video> on the page. */
  soundOff: boolean;
  speech: boolean;
}

export const DEFAULT_PREFERENCES: AccessibilityPreferences = {
  highContrast: false,
  textSize: 100,
  letterSpacing: 0,
  wordSpacing: 0,
  lineHeight: 0,
  paragraphSpacing: 0,
  uppercase: false,
  dyslexiaFont: false,
  highlightLinks: false,
  enhancedFocus: false,
  largerTargets: false,
  motion: 'system',
  readingMode: false,
  readingGuide: false,
  lens: false,
  lensLevel: 2,
  virtualKeyboard: false,
  soundOff: false,
  speech: false,
};

export const TEXT_SIZES = [100, 125, 150, 200] as const;
export const LENS_LEVELS = [1.5, 2, 3, 4] as const;
export const SPACING_MAX = 3;

const clampInt = (v: unknown, min: number, max: number, fallback: number) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, Math.round(v))) : fallback;
const bool = (v: unknown, fallback: boolean) => (typeof v === 'boolean' ? v : fallback);

/** Turns anything read from storage into a valid preferences object; unknown or malformed values fall back to the defaults. */
export function sanitisePreferences(input: unknown): AccessibilityPreferences {
  const d = DEFAULT_PREFERENCES;
  const o = (typeof input === 'object' && input !== null ? input : {}) as Record<string, unknown>;
  const textSize = TEXT_SIZES.includes(o.textSize as (typeof TEXT_SIZES)[number]) ? (o.textSize as number) : d.textSize;
  const lensLevel = LENS_LEVELS.includes(o.lensLevel as (typeof LENS_LEVELS)[number]) ? (o.lensLevel as number) : d.lensLevel;
  const motion: MotionPreference = o.motion === 'reduced' || o.motion === 'off' || o.motion === 'system' ? o.motion : d.motion;
  return {
    highContrast: bool(o.highContrast, d.highContrast),
    textSize,
    letterSpacing: clampInt(o.letterSpacing, 0, SPACING_MAX, d.letterSpacing),
    wordSpacing: clampInt(o.wordSpacing, 0, SPACING_MAX, d.wordSpacing),
    lineHeight: clampInt(o.lineHeight, 0, SPACING_MAX, d.lineHeight),
    paragraphSpacing: clampInt(o.paragraphSpacing, 0, SPACING_MAX, d.paragraphSpacing),
    uppercase: bool(o.uppercase, d.uppercase),
    dyslexiaFont: bool(o.dyslexiaFont, d.dyslexiaFont),
    highlightLinks: bool(o.highlightLinks, d.highlightLinks),
    enhancedFocus: bool(o.enhancedFocus, d.enhancedFocus),
    largerTargets: bool(o.largerTargets, d.largerTargets),
    motion,
    readingMode: bool(o.readingMode, d.readingMode),
    readingGuide: bool(o.readingGuide, d.readingGuide),
    lens: bool(o.lens, d.lens),
    lensLevel,
    virtualKeyboard: bool(o.virtualKeyboard, d.virtualKeyboard),
    soundOff: bool(o.soundOff, d.soundOff),
    speech: bool(o.speech, d.speech),
  };
}

/** True when nothing differs from the defaults, so there is nothing to reset. */
export function isDefault(p: AccessibilityPreferences): boolean {
  return (Object.keys(DEFAULT_PREFERENCES) as (keyof AccessibilityPreferences)[]).every((k) => p[k] === DEFAULT_PREFERENCES[k]);
}

/** The attributes and custom properties set on <html> for a set of preferences. `null` removes the attribute. */
export function toRootState(p: AccessibilityPreferences): { attrs: Record<string, string | null>; vars: Record<string, string> } {
  const flag = (on: boolean) => (on ? 'on' : null);
  return {
    attrs: {
      'data-a11y-contrast': p.highContrast ? 'high' : null,
      'data-a11y-text': p.textSize === 100 ? null : String(p.textSize),
      'data-a11y-uppercase': flag(p.uppercase),
      'data-a11y-dyslexia': flag(p.dyslexiaFont),
      'data-a11y-links': flag(p.highlightLinks),
      'data-a11y-focus': flag(p.enhancedFocus),
      'data-a11y-targets': flag(p.largerTargets),
      'data-a11y-motion': p.motion === 'system' ? null : p.motion,
      'data-a11y-sound': p.soundOff ? 'off' : null,
      'data-a11y-reading': flag(p.readingMode),
      'data-a11y-spacing': p.letterSpacing || p.wordSpacing || p.lineHeight || p.paragraphSpacing ? 'on' : null,
    },
    vars: {
      '--a11y-zoom': String(p.textSize / 100),
      '--a11y-letter': `${p.letterSpacing * 0.04}em`,
      '--a11y-word': `${p.wordSpacing * 0.08}em`,
      // WCAG 1.4.12 minimums are 1.5 line height, 2× paragraph spacing, 0.12em letter and 0.16em word spacing.
      '--a11y-line': String(1.5 + p.lineHeight * 0.25),
      '--a11y-para': `${p.paragraphSpacing * 0.75}em`,
    },
  };
}

export function applyPreferences(root: HTMLElement, p: AccessibilityPreferences): void {
  const { attrs, vars } = toRootState(p);
  for (const [name, value] of Object.entries(attrs)) {
    if (value === null) root.removeAttribute(name);
    else root.setAttribute(name, value);
  }
  for (const [name, value] of Object.entries(vars)) root.style.setProperty(name, value);
  // With animations off, show everything the scroll timeline would otherwise hold back.
  if (p.motion !== 'system' && root.dataset.reveal === 'armed') root.dataset.reveal = 'off';
}

/**
 * Runs in <head> before first paint (and before the reveal script) so the saved preferences apply without a
 * flash, and so scroll-reveal never arms when the visitor turned animations off. Plain ES5 on purpose: it is
 * inlined into the HTML and must never throw. It re-implements `toRootState` for the few attributes that
 * affect first paint; `applyPreferences` then sets the complete state after hydration.
 */
export const ACCESSIBILITY_INIT_SCRIPT = `(function(){try{var s=JSON.parse(localStorage.getItem('${A11Y_KEY}')||'null');if(!s)return;var h=document.documentElement;if(s.highContrast===true)h.setAttribute('data-a11y-contrast','high');if(s.motion==='reduced'||s.motion==='off')h.setAttribute('data-a11y-motion',s.motion);if(s.uppercase===true)h.setAttribute('data-a11y-uppercase','on');if(s.dyslexiaFont===true)h.setAttribute('data-a11y-dyslexia','on');if(s.textSize===125||s.textSize===150||s.textSize===200){h.setAttribute('data-a11y-text',String(s.textSize));h.style.setProperty('--a11y-zoom',String(s.textSize/100))}}catch(e){}})();`;
