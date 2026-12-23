'use client';

import EncryptedText from '@/components/animations/EncryptedText';
import { revealOnLoad } from '@/components/animations/Reveal';
import { DownloadIcon } from '@/components/animate-ui/icons/download';
import { LinkIcon } from '@/components/animate-ui/icons/link';
import { BriefcaseBusinessIcon } from '@/components/ui/briefcase-business';
import { SendIcon } from '@/components/ui/send';
import IconButton from '@/components/ui/IconButton';
import IconLink from '@/components/ui/IconLink';
import { RESUME_CV_PATH, RESUME_VIEW_PATH } from '@/config/resume';
import { scrollToSection } from '@/lib/scroll';
import HeroPortrait from './HeroPortrait';
import type { AvatarAssets } from './avatar/config';

export default function HeroSection({ heroAvatar }: { heroAvatar?: AvatarAssets }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-watermark" aria-hidden="true">DOMINIC</div>
      <div className="hero-copy">
        <div className="kicker" {...revealOnLoad(0)}><EncryptedText text="DOMINIC" duration={1000} /></div>
        <h1 id="hero-title" {...revealOnLoad(1)}>
          <EncryptedText
            text="Software Engineer & Frontend Developer."
            delay={250}
            duration={1150}
            render={(v) => <>{v.slice(0, 8)}<br/>{v.slice(9, 19)}<br/>{v.slice(20, 28)}<br/>{v.slice(29, 38)}<span className="hero-dot">{v.slice(38)}</span></>}
          />
        </h1>
        <p {...revealOnLoad(2)}>Creative developer · AI &amp; web technology</p>
      </div>
      <HeroPortrait avatar={heroAvatar} />
      <div className="hero-actions" {...revealOnLoad(3)}>
        <IconButton className="primary" icon={BriefcaseBusinessIcon} onClick={() => scrollToSection('Projects')}>Explore work</IconButton>
        <IconButton icon={SendIcon} onClick={() => scrollToSection('Contact')}>Let&apos;s talk</IconButton>
        <IconLink href={RESUME_VIEW_PATH} target="_blank" rel="noopener noreferrer" icon={LinkIcon}>View Resume</IconLink>
        <IconLink href={RESUME_CV_PATH} icon={DownloadIcon}>Download CV</IconLink>
      </div>
      <button className="scroll-mark" {...revealOnLoad(4)} onClick={() => scrollToSection('About')} aria-label="Scroll to about">⌄</button>
    </section>
  );
}
