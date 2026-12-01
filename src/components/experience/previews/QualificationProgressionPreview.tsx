'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { educationFrame, educationStages, type QualificationStage } from '@/data/experience-previews';
import type { Player } from './use-preview-player';

const SPRING = { type: 'spring', stiffness: 220, damping: 24 } as const;

/** Generic certificate artwork: the frame unfolds from its top edge with the card's reveal. It carries no text from any real certificate. */
function Certificate({ progress }: { progress: number }) {
  return (
    <svg className="pv-edu__cert" viewBox="0 0 120 80" aria-hidden="true" focusable="false">
      <g style={{ transformOrigin: '60px 0', transform: `scaleY(${0.15 + 0.85 * progress})`, opacity: 0.25 + 0.75 * progress }}>
        <rect x="2" y="2" width="116" height="76" rx="4" className="pv-edu__paper" />
        <rect x="8" y="8" width="104" height="64" rx="2" className="pv-edu__inner" />
        <path d="M26 26h68M34 36h52M42 46h36" className="pv-edu__lines" />
        <circle cx="94" cy="58" r="8" className="pv-edu__seal" />
      </g>
    </svg>
  );
}

/** Mortarboard that tips into place as the badge lands. */
function Mortarboard({ progress }: { progress: number }) {
  return (
    <svg className="pv-edu__cap" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" style={{ transform: `rotate(${(1 - progress) * -24}deg) scale(${0.6 + 0.4 * progress})`, opacity: progress }}>
      <path d="M2 9l10-5 10 5-10 5z" fill="currentColor" opacity=".9" />
      <path d="M6 12v4c0 1.4 2.7 3 6 3s6-1.6 6-3v-4l-6 3z" fill="currentColor" opacity=".55" />
      <path d="M22 9v6" stroke="currentColor" strokeWidth="1.4" fill="none" />
    </svg>
  );
}

function Card({ stage, card, badge, reduced, tilt }: { stage: QualificationStage; card: number; badge: number; reduced: boolean; tilt: boolean }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const rx = useSpring(useMotionValue(0), SPRING);
  const ry = useSpring(useMotionValue(0), SPRING);
  const words = stage.title.split(' ');
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!tilt || reduced || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  };
  const rest = () => { rx.set(0); ry.set(0); };
  return (
    <li className="pv-edu__item" style={{ opacity: card, transform: `translateY(${(1 - card) * 14}px)` }}>
      <span className={`pv-edu__dot${card > 0.5 ? ' is-on' : ''}`} aria-hidden="true">{stage.step + 1}</span>
      <motion.div className={`pv-edu__card${open ? ' is-open' : ''}`} style={tilt && !reduced ? { rotateX: rx, rotateY: ry } : undefined} whileHover={reduced ? undefined : { y: -3 }} whileTap={reduced ? undefined : { scale: 0.98 }} transition={SPRING} onPointerMove={onMove} onPointerLeave={rest}>
        <button type="button" className="pv-edu__toggle" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <Certificate progress={card} />
          <span className="pv-edu__title">
            {words.map((w, i) => <span key={i} className="pv-edu__word" style={{ opacity: unit(card * 2 - i * 0.25), transform: `translateY(${(1 - unit(card * 2 - i * 0.25)) * 8}px)` }}>{w} </span>)}
          </span>
          <span className="pv-edu__badge" style={{ opacity: badge, transform: `scale(${0.7 + 0.3 * badge})` }}><Mortarboard progress={badge} />{stage.grade} ({stage.code})</span>
          <span className="pv-edu__chev" aria-hidden="true">{open ? '–' : '+'}</span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div id={id} className="pv-edu__more" initial={reduced ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }} transition={reduced ? { duration: 0 } : SPRING}>
              <p>{stage.institution}, {stage.years}.</p>
              <p>Grade: {stage.grade}.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </li>
  );
}

const unit = (n: number) => Math.max(0, Math.min(1, n));

/**
 * Education preview: a connector line draws, then each qualification (GNVQ, BTEC First, BTEC National) reveals with its
 * grade. Every title and grade comes from the education record via `educationStages`; the whole scene is a function of
 * the player's tick, so Replay is tick 0 and reduced motion shows the finished state.
 */
export default function QualificationProgressionPreview({ player }: { player: Player }) {
  const frame = educationFrame(player.tick);
  const tilt = typeof window !== 'undefined' && window.matchMedia('(hover:hover) and (min-width:721px)').matches;
  return (
    <div className="pv-edu">
      <div className="pv-edu__track">
        <svg className="pv-edu__line pv-edu__line--h" viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 2H100" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: 1 - frame.line }} /></svg>
        <svg className="pv-edu__line pv-edu__line--v" viewBox="0 0 4 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M2 0V100" pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: 1 - frame.line }} /></svg>
        <ol className="pv-edu__list" aria-label="Qualifications in order of progression">
          {educationStages.map((s, i) => <Card key={s.id} stage={s} card={frame.stages[i].card} badge={frame.stages[i].badge} reduced={player.reduced} tilt={tilt} />)}
        </ol>
      </div>
    </div>
  );
}
