import { Suspense } from 'react';
import { AchievementsSection, CertificationsSection, CertificationsSectionSkeleton } from '@/components/learning';
import { BackgroundOrbs, SiteHeader } from '@/components/layout';
import { CommentsSection } from '@/components/comments';
import { ContactSection } from '@/components/contact';
import { AboutSection } from '@/components/developer-id';
import { EngineeringSection } from '@/components/engineering';
import { EducationSection } from '@/components/education';
import { ExperienceSection } from '@/components/experience';
import { GitHubActivitySection } from '@/components/github';
import { HeroSection } from '@/components/hero';
import type { AvatarAssets } from '@/components/hero/avatar/config';
import { ProjectsSection } from '@/components/projects';
import { SkillsSection } from '@/components/skills';

export default function HomeView({ heroAvatar }: { heroAvatar?: AvatarAssets }) {
  return (
    <main id="main-content" tabIndex={-1}>
      <BackgroundOrbs />
      <SiteHeader />
      <HeroSection heroAvatar={heroAvatar} />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <Suspense fallback={<CertificationsSectionSkeleton />}><CertificationsSection /></Suspense>
      <ExperienceSection />
      <EducationSection />
      <AchievementsSection />
      <GitHubActivitySection />
      <EngineeringSection />
      <CommentsSection />
      <ContactSection />
    </main>
  );
}
