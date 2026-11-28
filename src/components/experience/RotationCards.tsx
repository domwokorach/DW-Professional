'use client';

import { PanelsTopLeft, Smartphone, UsersRound, Workflow, type LucideIcon } from 'lucide-react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import type { ExperienceProject } from '@/types';
import { useCollapseOpen } from './ExperienceCollapse';

const ICONS: Record<NonNullable<ExperienceProject['icon']>, LucideIcon> = {
  users: UsersRound,
  smartphone: Smartphone,
  panels: PanelsTopLeft,
  workflow: Workflow,
};

/** Departmental rotation cards: four across where there is room, two on tablet, one on a phone. */
export default function RotationCards({ id, label, projects, nested }: { id: string; label: string; projects: ExperienceProject[]; nested?: boolean }) {
  const open = useCollapseOpen();
  const reduced = useReducedMotion();
  const headingId = `${id}-projects`;
  const Label = nested ? 'h5' : 'h4';
  const Name = nested ? 'h6' : 'h5';

  const list: Variants = { hide: {}, show: { transition: { staggerChildren: reduced ? 0 : 0.08, delayChildren: reduced ? 0 : 0.06 } } };
  const card: Variants = {
    hide: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 12 },
    show: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] } },
  };
  const icon: Variants = { rest: { scale: 1 }, hover: { scale: reduced ? 1 : 1.08 } };

  return (
    <section className="xp-projects xp-rot-wrap" aria-labelledby={headingId}>
      <Label className="xp-label" id={headingId}>{label} <span aria-hidden="true">· {String(projects.length).padStart(2, '0')}</span></Label>
      <motion.ol className="xp-rot" variants={list} initial={open ? 'show' : 'hide'} animate={open ? 'show' : 'hide'}>
        {projects.map((proj) => {
          const Icon = proj.icon ? ICONS[proj.icon] : null;
          return (
            <motion.li
              key={proj.name}
              className={`xp-rot__card${proj.featured ? ' xp-rot__card--featured' : ''}`}
              data-tone={proj.icon}
              variants={card}
              whileHover={reduced ? undefined : { y: -3 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            >
              <motion.div initial="rest" whileHover="hover" animate="rest" className="xp-rot__inner">
                {Icon && (
                  <motion.span className="xp-rot__icon" variants={icon} transition={{ type: 'spring', stiffness: 360, damping: 22 }} aria-hidden="true">
                    <Icon size={30} strokeWidth={1.5} />
                  </motion.span>
                )}
                <Name className="xp-rot__title">{proj.name}</Name>
                <p className="xp-rot__desc">{proj.description}</p>
              </motion.div>
            </motion.li>
          );
        })}
      </motion.ol>
    </section>
  );
}
