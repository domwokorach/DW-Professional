'use client';

import { AnimatePresence, LayoutGroup, MotionConfig, motion, type PanInfo } from 'motion/react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { featuredProjects } from '@/data/featured-projects';
import { reveal } from '@/components/animations/Reveal';
import BrowserMockup, { type Device } from './BrowserMockup';

const SPRING = { type: 'spring', stiffness: 320, damping: 34, mass: 0.9 } as const;
const SWIPE_PX = 60;
const FOCUSABLE = 'a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])';
const wrap = (i: number) => (i + featuredProjects.length) % featuredProjects.length;

function LiveLink({ url, title, className }: { url: string; title: string; className?: string }) {
  return (
    <a className={className} href={url} target="_blank" rel="noopener noreferrer">
      View Live Project<span className="sr-only"> — {title} (opens in a new tab)</span>
    </a>
  );
}

/** Project previews under the Achievements paragraph: staggered cards that expand, with a shared layout, into a swipeable viewer. */
export default function FeaturedProjects() {
  const [openId, setOpenId] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const close = useCallback(() => { setOpenId(null); opener.current?.focus(); }, []);
  const headingId = useId();

  return (
    <MotionConfig reducedMotion="user" transition={SPRING}>
      <LayoutGroup>
        <section className="fp" aria-labelledby={headingId}>
          <h5 className="fp-heading" id={headingId}>Featured project previews</h5>
          <ul className="fp-grid">
            {featuredProjects.map((p, i) => (
              <li key={p.id} {...reveal({ order: i, variant: i % 2 ? 'left' : 'right' })}>
                <article className="fp-card">
                  <motion.div layoutId={`fp-frame-${p.id}`} className="fp-frame">
                    <BrowserMockup project={p} device="desktop" />
                  </motion.div>
                  <div className="fp-text">
                    <p className="fp-cat">{p.category}</p>
                    <h6 className="fp-title">{p.title}</h6>
                    <p className="fp-desc">{p.description}</p>
                    <div className="fp-actions">
                      <button type="button" className="fp-btn fp-btn--primary" aria-haspopup="dialog" onClick={(e) => { opener.current = e.currentTarget; setOpenId(p.id); }}>
                        Preview<span className="sr-only"> {p.title}</span>
                      </button>
                      <LiveLink className="fp-btn" url={p.url} title={p.title} />
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
          <AnimatePresence>{openId && <Viewer key="viewer" startId={openId} onClose={close} />}</AnimatePresence>
        </section>
      </LayoutGroup>
    </MotionConfig>
  );
}

function Viewer({ startId, onClose }: { startId: string; onClose: () => void }) {
  const startIndex = featuredProjects.findIndex((p) => p.id === startId);
  const [[index, dir], setPage] = useState<[number, number]>([startIndex, 0]);
  const [device, setDevice] = useState<Device>('desktop');
  const dialog = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const project = featuredProjects[index];

  const go = useCallback((step: number) => setPage(([i]) => [wrap(i + step), step]), []);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    return () => { document.body.style.overflow = previous; };
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') { e.stopPropagation(); onClose(); }
    else if (e.key === 'ArrowRight') go(1);
    else if (e.key === 'ArrowLeft') go(-1);
    else if (e.key === 'Tab') {
      const items = [...(dialog.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])];
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };
  const onDragEnd = (_: unknown, { offset, velocity }: PanInfo) => {
    if (Math.abs(offset.x) < SWIPE_PX && Math.abs(velocity.x) < 400) return;
    go(offset.x < 0 ? 1 : -1);
  };

  return (
    <motion.div className="fp-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="fp-dialog" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={dialog} onKeyDown={onKeyDown}>
        <header className="fp-dhead">
          <div>
            <p className="fp-cat">{project.category}</p>
            <h6 className="fp-title" id={titleId}>{project.title}</h6>
          </div>
          <button type="button" className="fp-btn" onClick={onClose} data-autofocus>Close<span className="sr-only"> preview</span></button>
        </header>

        <div className="fp-stage" aria-roledescription="carousel" aria-label="Project previews">
          <AnimatePresence mode="popLayout" custom={dir} initial={false}>
            <motion.div
              key={project.id}
              className="fp-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${featuredProjects.length}: ${project.title}`}
              custom={dir}
              variants={{ enter: (d: number) => ({ x: d * 80, opacity: 0 }), center: { x: 0, opacity: 1 }, exit: (d: number) => ({ x: d * -80, opacity: 0 }) }}
              initial={dir === 0 ? false : 'enter'}
              animate="center"
              exit="exit"
              drag="x"
              dragDirectionLock
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={onDragEnd}
            >
              {/* The first project reuses the card's frame so it grows out of the card. */}
              <motion.div layoutId={dir === 0 ? `fp-frame-${project.id}` : undefined} className="fp-frame fp-frame--open">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={device} initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }}>
                    <BrowserMockup project={project} device={device} priority />
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        <p className="fp-desc">{project.description}</p>

        <footer className="fp-dfoot">
          <div className="fp-seg" role="group" aria-label="Preview device">
            {(['desktop', 'mobile'] as const).map((d) => (
              <button key={d} type="button" className="fp-btn" aria-pressed={device === d} onClick={() => setDevice(d)}>{d === 'desktop' ? 'Desktop' : 'Mobile'}</button>
            ))}
          </div>
          <div className="fp-nav">
            <button type="button" className="fp-btn" onClick={() => go(-1)} aria-label="Previous project">←</button>
            <span className="fp-count" aria-live="polite">{index + 1} / {featuredProjects.length}</span>
            <button type="button" className="fp-btn" onClick={() => go(1)} aria-label="Next project">→</button>
          </div>
          <LiveLink className="fp-btn fp-btn--primary" url={project.url} title={project.title} />
        </footer>
      </div>
    </motion.div>
  );
}
