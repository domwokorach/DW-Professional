import Link from 'next/link';
import LegalPage from './LegalPage';
import { HOME } from '@/config';

const FEATURES = [
  {
    title: 'Accessibility preferences panel',
    text: 'The “Accessibility” button, fixed to the corner of every page, opens a panel where you can choose a black-and-yellow high-contrast theme, text size up to 200%, letter, word, line and paragraph spacing, uppercase paragraphs, a dyslexia-friendly font stack, link highlighting, stronger focus indicators, larger buttons and links, reduced motion or no animation, a simplified reading mode, a reading guide, a magnifier, read-aloud controls and an on-screen keyboard. Choices apply immediately, are saved on your device only, and can be reset in one step.',
  },
  {
    title: 'Skip link',
    text: 'The first Tab stop on every page is “Skip to main content”, which moves past the header straight to the page content.',
  },
  {
    title: 'Keyboard navigation',
    text: 'Key interactive elements — navigation, the Developer ID card, the project gallery, the contact form, the file upload and the privacy pop-up — can be reached and operated with a keyboard (Tab, Shift + Tab, Enter and Space; the project gallery also supports the arrow keys).',
  },
  {
    title: 'Visible focus',
    text: 'Interactive controls show a visible focus outline, so keyboard users can see where they are on the page.',
  },
  {
    title: 'Colour and contrast',
    text: 'Text, controls and important interface elements are designed with readable contrast, and meaning is not communicated by colour alone — for example, form errors are always written out in words beneath the field.',
  },
  {
    title: 'Reduced motion',
    text: 'Where animations are used, the site respects your device’s reduced-motion setting: the heading effects, card drop-in, scrolling logo strip, timeline animations and pop-up movement are switched off or simplified.',
  },
  {
    title: 'Responsive design',
    text: 'Content is designed to stay readable and usable on desktop, tablet and mobile screens, without horizontal scrolling. Form inputs use a 16px text size so phones don’t zoom unexpectedly.',
  },
  {
    title: 'Semantic structure',
    text: 'Pages use headings, landmarks, lists, links, buttons and form elements for their intended purpose, to help with navigation by screen readers and other assistive technologies. Animated headings expose their full text once, and the live London clock is not announced every second.',
  },
  {
    title: 'Forms',
    text: 'Every contact-form field has a visible label, clear validation messages linked to the field they describe, and an accessible focus state. The file upload works by keyboard as well as by drag and drop.',
  },
  {
    title: 'Images',
    text: 'Meaningful images have alternative text. Decorative images and icons are hidden from assistive technologies so they don’t add noise.',
  },
];

export default function AccessibilityView() {
  return (
    <LegalPage eyebrow="Legal" title={<>Accessibility and <em>disability</em></>}>
      <div className="a11y-page">
      <p className="accessibility-intro">
        I aim to make this portfolio accessible and usable for as many people as possible, including people with disabilities. The site is designed with clear navigation, readable content, keyboard accessibility, visible focus states, responsive layouts, appropriate colour contrast, reduced-motion support, and consideration for assistive technologies.
      </p>
      <p>
        People visit with many different needs — visual, hearing, mobility or motor, cognitive or learning, and neurological disabilities, as well as temporary impairments and situational needs such as a bright screen or a single free hand. Two people with the same disability may need different things, so the aim is to keep the site flexible rather than assume one way of using it. The site does not rely on sound to convey information.
      </p>

      <section aria-labelledby="a11y-features">
        <h2 id="a11y-features" className="legal-label">Accessibility features</h2>
        <ul className="legal-features">
          {FEATURES.map((feature) => (
            <li key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </li>
          ))}
        </ul>
        <p className="legal-note">
          The site has not yet been formally audited against the Web Content Accessibility Guidelines (WCAG), so full conformance is not claimed.
        </p>
      </section>

      <section aria-labelledby="a11y-status">
        <h2 id="a11y-status" className="legal-label">Standard and conformance status</h2>
        <p>
          The target is WCAG 2.2 Level AA. Status: <strong>not yet verified</strong>. Automated checks with axe-core run on the home page and the legal pages, in light and dark themes, on desktop and a phone-sized screen. Automated tools find only part of the possible problems, so they do not show conformance. A manual review with screen readers and an independent audit have not yet been carried out. Date of the most recent review: 13 December 2026 (automated checks and code review only).
        </p>
      </section>

      <section aria-labelledby="a11y-tech">
        <h2 id="a11y-tech" className="legal-label">Assistive technologies</h2>
        <p>
          The pages are built with standard HTML, headings, landmarks and form controls, so they are intended to work with VoiceOver, NVDA, JAWS, TalkBack and Narrator, with voice control and with switch access. Testing so far was done in desktop Chromium, Firefox and WebKit through automated browser tests; testing with screen readers and voice control is planned, not completed.
        </p>
      </section>

      <section aria-labelledby="a11y-limits">
        <h2 id="a11y-limits" className="legal-label">Known limitations</h2>
        <ul>
          <li>Some decorative canvas effects (the hero background, the confetti burst, the clock) keep animating when you choose “Reduce motion” in the panel; they do follow your device’s reduced-motion setting.</li>
          <li>The text-size setting works like browser zoom. At 200% on a narrow phone it can force sideways scrolling; use your browser’s own zoom instead if that happens.</li>
          <li>The high-contrast theme replaces all colours, including colours used in charts and the contribution calendar, so some information shown by colour alone there is reduced to shape and position.</li>
          <li>The magnifier shows text and images you point at or focus; it has no full-screen image viewer.</li>
          <li>The contribution calendar cells are smaller than 24 × 24 pixels.</li>
          <li>The only video is a muted, decorative looping background in the Achievements section. It carries no information, so it has no captions or transcript; it has a Pause button and starts paused if you chose reduced motion before the page loaded. The site plays no sound by default; if a spoken introduction is added, it will come with a transcript.</li>
        </ul>
      </section>

      <section aria-labelledby="a11y-planned">
        <h2 id="a11y-planned" className="legal-label">Planned improvements</h2>
        <p>
          Manual testing with VoiceOver, NVDA and TalkBack; a keyboard-accessible alternative for the contribution calendar; testing of text spacing and reflow across every section; and an independent accessibility audit.
        </p>
      </section>

      <section aria-labelledby="a11y-feedback">
        <h2 id="a11y-feedback" className="legal-label">Accessibility feedback</h2>
        <p>
          If you experience an accessibility barrier while using this portfolio, please get in touch and describe the problem, the page you were using, and the assistive technology or browser involved if relevant. I will use that information to help investigate and improve the experience.
        </p>
        <Link href={`${HOME}#contact`} className="legal-cta">
          Contact me about an accessibility issue <span aria-hidden="true">→</span>
        </Link>
      </section>
      </div>
    </LegalPage>
  );
}
