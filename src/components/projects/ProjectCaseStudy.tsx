import type { ProjectCaseStudy as CaseStudy } from '@/types';

const PARTS: { key: keyof CaseStudy; heading: string }[] = [
  { key: 'objectives', heading: 'Objectives' },
  { key: 'architecture', heading: 'Architecture' },
  { key: 'implementation', heading: 'Implementation' },
  { key: 'challenges', heading: 'Technical challenges' },
];

/** Written case study: four labelled lists under one heading, so a screen reader can move by heading level. */
export default function ProjectCaseStudy({ study, labelId }: { study: CaseStudy; labelId: string }) {
  return (
    <section className="xp-section xp-case" aria-labelledby={labelId}>
      <h4 id={labelId}>Case study</h4>
      {PARTS.map(({ key, heading }) => (
        <div key={key} className="xp-case__part">
          <h5>{heading}</h5>
          <ul>{study[key].map((point) => <li key={point}>{point}</li>)}</ul>
        </div>
      ))}
    </section>
  );
}
