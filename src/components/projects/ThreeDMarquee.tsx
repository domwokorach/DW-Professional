'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Project } from '@/types';
import { useOnScreen } from '@/hooks/use-on-screen';
import { useReducedMotionSafe } from '@/hooks/use-reduced-motion-safe';
import { buildMarqueeColumns, latestIntersecting, marqueeConfig } from './marquee-config';

/** True while the marquee is on screen and the tab is visible; the animation only runs then. */
function useRunning(ref: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      const now = latestIntersecting(entries);
      if (now !== null) setInView(now);
    }, { threshold: 0.05 });
    io.observe(el);
    const onVis = () => setTabVisible(!document.hidden);
    onVis();
    document.addEventListener('visibilitychange', onVis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', onVis); };
  }, [ref]);
  return inView && tabVisible;
}

/**
 * Aceternity UI "3D Marquee", ported to scoped CSS (this site has no Tailwind). Four tilted columns of
 * project screenshots drift in alternating directions. Decorative: the project information, dots and
 * buttons beside it are the accessible way in, and the animation never changes the selection. Under
 * `prefers-reduced-motion` the tilted grid is replaced by a flat, static gallery (see projects.css).
 */
export default function ThreeDMarquee({ projects, activeId, paused }: { projects: Project[]; activeId: string; paused: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const running = useRunning(ref);
  const reduceMotion = useReducedMotionSafe();
  // The 40-tile grid is a heavy 3D layer: it is built the first time the marquee comes within a screen of the viewport, not with the page.
  const near = useOnScreen(ref, { rootMargin: '600px', once: true });
  const columns = buildMarqueeColumns(projects);
  if (!columns.length) return null;
  const unique = columns.flat().filter((t) => t.primary);
  const sizes = '(min-width: 1024px) 406px, (min-width: 640px) 305px, 203px';
  const hasActive = unique.some((t) => t.projectId === activeId);
  const { even, odd } = marqueeConfig.durations;

  return (
    <div
      ref={ref}
      className="mq"
      role="group"
      aria-label="Project screenshots"
      data-paused={paused || !running ? 'true' : 'false'}
      data-has-active={hasActive ? 'true' : undefined}
      style={{ '--mq-rx': `${marqueeConfig.tilt.rotateX}deg`, '--mq-rz': `${marqueeConfig.tilt.rotateZ}deg`, '--mq-rx-m': `${marqueeConfig.tiltMobile.rotateX}deg`, '--mq-rz-m': `${marqueeConfig.tiltMobile.rotateZ}deg`, '--mq-travel': `${marqueeConfig.travelPx}px` } as CSSProperties}
    >
      {near && !reduceMotion && (
      <div className="mq__anim" aria-hidden="true">
        <div className="mq__stage">
          <div className="mq__scale">
            <div className="mq__grid">
              {columns.map((tiles, c) => (
                <div key={c} className="mq__col" style={{ '--mq-dur': `${c % 2 === 0 ? even : odd}s`, '--mq-dir': c % 2 === 0 ? 1 : -1 } as CSSProperties}>
                  <span className="mq__line mq__line--v" />
                  {tiles.map((t) => (
                    <div key={t.key} className="mq__tile" data-active={t.projectId === activeId ? 'true' : undefined}>
                      <span className="mq__line mq__line--h" />
                      <Image src={t.src} width={t.width} height={t.height} alt="" sizes={sizes} loading="lazy" draggable={false} />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      )}
      {/* Static gallery: shown instead of the animated grid when motion is reduced. One image per project. */}
      {reduceMotion && (
      <ul className="mq__static">
        {unique.map((t) => (
          <li key={t.projectId} data-active={t.projectId === activeId ? 'true' : undefined}>
            <Image src={t.src} width={t.width} height={t.height} alt={`${t.title} screenshot`} sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw" loading="lazy" />
          </li>
        ))}
      </ul>
      )}
    </div>
  );
}
