import type { ReactNode } from 'react';
import { earlierExperience, experience } from '@/data';
import type { CareerRole } from '@/types';
import Range from './Range';
import TimelineAxis from './TimelineAxis';
import { reveal, type RevealVariant } from '@/components/animations/Reveal';
import { previewForRole, roleKey } from '@/data/experience-previews';
import ExperiencePreview from './previews/ExperiencePreview';
import ProjectVideoPreview from '@/components/media/ProjectVideoPreview';
import { videoForRole } from '@/data/project-videos';
import FeaturedProjects from './featured/FeaturedProjects';
import { FEATURED_ROLE_KEY } from '@/data/featured-projects';
import CovidContext from './covid/CovidContext';

/** Cards on the left travel left-to-right (`right`), cards on the right travel right-to-left (`left`). */
const slideFor = (index: number): RevealVariant => (index % 2 === 0 ? 'right' : 'left');

function Item({ children }: { index: number; children: ReactNode }) {
  return (
    <li className="tl-item">
      <span className="tl-mark" aria-hidden="true" {...reveal({ variant: 'fade' })} />
      {children}
    </li>
  );
}

function Role({ role, id, nested, variant, employer }: { role: CareerRole; id: string; nested?: boolean; variant: RevealVariant; employer?: string }) {
  const preview = previewForRole[roleKey(role, employer)];
  const video = videoForRole[roleKey(role, employer)];
  const Heading = nested ? 'h4' : 'h3';
  const context = role.kind === 'context';
  return (
    <article className={nested ? 'exp-role exp-role--nested' : context ? 'exp-role exp-role--context' : 'exp-role'} aria-labelledby={id} {...reveal({ variant })}>
      <p className="exp-dates"><Range start={role.start} end={role.end} /></p>
      <div className="exp-body">
        <Heading id={id}>{role.title}</Heading>
        <p className="exp-meta">{[context && 'Historical context', role.organisation, role.employmentType, role.location].filter(Boolean).join(' · ')}</p>
        {role.summary && <p className="exp-summary">{role.summary}</p>}
        {role.bullets.length > 0 && <ul className="exp-bullets">{role.bullets.map((line) => <li key={line}>{line}</li>)}</ul>}
        {context && <CovidContext />}
        {role.achievements && <p className="exp-achievements"><strong>Achievements:</strong> {role.achievements}</p>}
        {role.achievements && `${role.organisation ?? employer}|${role.title}` === FEATURED_ROLE_KEY && <FeaturedProjects />}
        {preview && <ExperiencePreview kind={preview} />}
        {video && <ProjectVideoPreview video={video} />}
      </div>
    </article>
  );
}

/** Professional and earlier (volunteer) experience from the shared data, on a centred timeline that slides each card in from its own side. */
export default function ExperienceSection() {
  return (
    <section id="experience" className="section experience-section" aria-labelledby="experience-heading">
      <div className="section-tag" {...reveal({ order: 0 })}><span>05</span><i/>EXPERIENCE</div>
      <div className="section-heading"><h2 id="experience-heading" {...reveal({ order: 1 })}>Professional <em>experience.</em></h2></div>
      <TimelineAxis>
        {experience.map((entry, index) => {
          const variant = slideFor(index);
          if (!('roles' in entry)) return <Item key={`${entry.title}-${entry.start.iso}`} index={index}><Role id={`exp-${entry.start.iso}-${entry.title.length}`} role={entry} variant={variant} /></Item>;
          const id = `exp-${entry.employer.replace(/\W+/g, '-').toLowerCase()}`;
          return (
            <Item key={entry.employer} index={index}>
              <section className="exp-employer" aria-labelledby={id} {...reveal({ variant })}>
                <p className="exp-dates"><Range start={entry.start} end={entry.end} /></p>
                <div className="exp-body">
                  <h3 id={id}>{entry.employer}</h3>
                  <p className="exp-meta">{entry.roles.length} positions</p>
                  <div className="exp-roles">
                    {entry.roles.map((role) => <Role key={role.start.iso} id={`${id}-${role.start.iso}`} role={role} employer={entry.employer} nested variant="fade" />)}
                  </div>
                </div>
              </section>
            </Item>
          );
        })}
      </TimelineAxis>
      <h3 className="exp-subhead" id="earlier-experience-heading" {...reveal()}>Earlier experience</h3>
      <TimelineAxis aria-labelledby="earlier-experience-heading">
        {earlierExperience.map((role, index) => <Item key={role.start.iso} index={index}><Role id={`earlier-${role.start.iso}`} role={role} variant={slideFor(index)} /></Item>)}
      </TimelineAxis>
    </section>
  );
}
