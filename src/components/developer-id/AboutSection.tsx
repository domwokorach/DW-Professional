import { Suspense } from 'react';
import { reveal } from '@/components/animations/Reveal';
import { DownloadIcon } from '@/components/animate-ui/icons/download';
import { LinkIcon } from '@/components/animate-ui/icons/link';
import { IconLink } from '@/components/ui';
import RolexClock from '@/components/rolex-clock/RolexClock';
import { RESUME_CV_PATH, RESUME_VIEW_PATH } from '@/config/resume';
import { profile, quickFacts, socialLinks } from '@/data';
import DeveloperIdCard from './DeveloperIdCard';
import LondonClock from './LondonClock';
import WeatherQuickFact, { WeatherQuickFactSkeleton } from './WeatherQuickFact';

export default function AboutSection() {
  return (
    <section id="about" className="section about">
      <div className="section-tag" {...reveal({ order: 0 })}><span>01</span><i/>ABOUT</div>
      <div className="about-grid">
        <article className="about-copy">
          <h2 {...reveal({ order: 1 })}>Hi, I&apos;m <em>{profile.shortName}.</em></h2>
          {profile.summary.map((paragraph, i) => <p key={paragraph} {...reveal({ order: 2 + i })}>{paragraph}</p>)}
          <div className="button-row" {...reveal({ order: 4 })}>
            <IconLink href={RESUME_VIEW_PATH} target="_blank" rel="noopener noreferrer" icon={LinkIcon} className="primary">View Resume</IconLink>
            <IconLink href={RESUME_CV_PATH} icon={DownloadIcon}>Download CV</IconLink>
            {socialLinks.map(({ label, href }) => <IconLink key={label} href={href} target="_blank" rel="noopener noreferrer" icon={LinkIcon}>{label}</IconLink>)}
          </div>
        </article>

        <DeveloperIdCard />

        <aside className="quick-facts" {...reveal({ variant: 'left', order: 1 })}>
          <div className="mini-title">QUICK FACTS</div>
          <RolexClock />
          <dl>
            <div className="quick-fact quick-fact--time">
              <dt>Time <span className="quick-fact-live" aria-hidden="true">Live</span></dt>
              <dd><LondonClock /></dd>
            </div>
            <Suspense fallback={<WeatherQuickFactSkeleton />}>
              <WeatherQuickFact />
            </Suspense>
            {quickFacts.map(({ label, value }) => (
              <div key={label} className="quick-fact"><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <blockquote>“From the database to the last pixel.”</blockquote>
        </aside>
      </div>
    </section>
  );
}
