import type { SocialLink } from '@/types';

// Literal URLs (not imported from profile.ts): scripts/generate-stack-icons.mts loads this file in bare Node, where
// extensionless relative imports do not resolve. tests/profile-data.test.ts keeps these equal to profile.links.
export const socialLinks: SocialLink[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dominic-w-3673523b/', icon: 'simple-icons:linkedin' },
  { label: 'GitHub', href: 'https://github.com/domwokorach', icon: 'simple-icons:github' },
];
