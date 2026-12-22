import type { Metadata } from 'next';
import AppFooter from '@/components/layout/AppFooter';
import SnowfallLayer from '@/components/christmas';
import { CookieConsent } from '@/components/privacy';
import PersonJsonLd from '@/components/layout/PersonJsonLd';
import { site } from '@/config';
import { THEME_INIT_SCRIPT } from '@/lib/theme';
import { REVEAL_INIT_SCRIPT } from '@/lib/reveal-init';
import { ACCESSIBILITY_INIT_SCRIPT } from '@/lib/accessibility';
import { AccessibilityProvider, LiveAnnouncer, SkipToContent } from '@/components/accessibility';
import MotionProvider from '@/components/animations/MotionProvider';
// Section styles, in cascade order (split from the former single globals.css).
import '@/styles/base.css';
import '@/styles/animations.css';
import '@/styles/reveal.css';
import '@/styles/layout.css';
import '@/styles/hero.css';
import '@/styles/developer-id.css';
import '@/styles/skills.css';
import '@/styles/projects.css';
import '@/styles/learning.css';
import '@/styles/experience.css';
import '@/styles/experience-previews.css';
import '@/styles/covid.css';
import '@/styles/video-preview.css';
import '@/styles/experience-featured.css';
import '@/styles/achievements.css';
import '@/styles/comments.css';
import '@/styles/contact.css';
import '@/styles/legal.css';
import '@/styles/privacy.css';
import '@/styles/portfolio-access.css';
import '@/styles/resume.css';
import '@/styles/github.css';
import '@/styles/engineering.css';
import '@/styles/christmas.css';
import '@/styles/accessibility.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Lets browsers style native UI (scrollbars, form controls) for either theme.
  other: { 'color-scheme': 'light dark' },
  title: site.title,
  description: site.description,
  openGraph: { type: 'profile', title: site.title, description: site.description, siteName: site.title, locale: 'en_GB' },
  twitter: { card: 'summary', title: site.title, description: site.description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the inline script sets data-theme on <html> before React hydrates.
    <html lang="en-GB" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: ACCESSIBILITY_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: REVEAL_INIT_SCRIPT }} />
      </head>
      <body>
        <SkipToContent />
        <PersonJsonLd />
        <MotionProvider />
        <SnowfallLayer />
        {children}
        <AppFooter />
        <CookieConsent />
        <LiveAnnouncer />
        <AccessibilityProvider />
      </body>
    </html>
  );
}
