'use client';

import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';
import type { Project } from '@/types';
import ActiveProjectInformation from './ActiveProjectInformation';
import ExpandableProjectDetails from './ExpandableProjectDetails';
import ProjectCarouselControls from './ProjectCarouselControls';
import ProjectCarouselPagination from './ProjectCarouselPagination';
import ThreeDMarquee from './ThreeDMarquee';
import { reveal } from '@/components/animations/Reveal';

/**
 * Projects gallery: a 3D marquee of real screenshots with the selected project's details beneath it.
 * Selection is by dots, arrows or keyboard only; the marquee's motion never changes it.
 */
export default function ProjectCarousel({ projects, initialIndex = 0 }: { projects: Project[]; initialIndex?: number }) {
  const count = projects.length;
  const [index, setIndex] = useState(initialIndex);
  const [openId, setOpenId] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotionSafe();

  const goTo = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const step = useCallback((by: number) => setIndex((i) => (((i + by) % count) + count) % count), [count]);
  const prev = useCallback(() => step(-1), [step]);
  const next = useCallback(() => step(1), [step]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
    else if (e.key === 'Home') { e.preventDefault(); goTo(0); }
    else if (e.key === 'End') { e.preventDefault(); goTo(count - 1); }
  };

  const closeDetails = useCallback(() => {
    setOpenId(null);
    // Return focus to the View details button, which stays mounted while the dialog is open.
    requestAnimationFrame(() => document.querySelector<HTMLElement>('[data-pcr-open]')?.focus({ preventScroll: true }));
  }, []);

  const active = projects[index];
  const open = projects.find((p) => p.id === openId) ?? null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="pcr" {...reveal({ variant: 'fade', order: 2, exit: false })}>
        <div className="pcr__carousel" role="region" aria-label="Projects" tabIndex={0} onKeyDown={onKeyDown}>
          <div {...reveal({ order: 3 })}>
            <ThreeDMarquee projects={projects} activeId={active.id} paused={paused} />
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">Project {index + 1} of {count}: {active.title}</p>
          <div {...reveal({ order: 5, exit: false })}>
            <ProjectCarouselControls onPrev={prev} onNext={next} paused={paused} onTogglePause={() => setPaused((v) => !v)}>
              <ProjectCarouselPagination projects={projects} active={index} onSelect={goTo} />
            </ProjectCarouselControls>
          </div>
        </div>
        <div {...reveal({ order: 4, exit: false })}>
          <ActiveProjectInformation project={active} index={index} total={count} reduced={reduced} onOpen={() => setOpenId(active.id)} />
        </div>
      </div>
      <ExpandableProjectDetails project={open} onClose={closeDetails} />
    </MotionConfig>
  );
}
