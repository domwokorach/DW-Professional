import { certificationGroups, education } from '@/data';
import Range from '@/components/experience/Range';
import ExperiencePreview from '@/components/experience/previews/ExperiencePreview';
import { reveal } from '@/components/animations/Reveal';

/** Academic qualifications and certification titles from the shared career data (the same source as the résumé). */
export default function EducationSection() {
  return (
    <section id="education" className="section education-section" aria-labelledby="education-heading">
      <div className="section-tag" {...reveal({ order: 0 })}><span>06</span><i/>EDUCATION</div>
      <div className="section-heading"><h2 id="education-heading" {...reveal({ order: 1 })}>Education &amp; <em>qualifications.</em></h2></div>
      <div className="exp-list">
        {education.map((entry) => {
          const id = `edu-${entry.start.iso}`;
          return (
            <article key={id} className="exp-role" aria-labelledby={id} {...reveal()}>
              <p className="exp-dates"><Range start={entry.start} end={entry.end} /></p>
              <div className="exp-body">
                <h3 id={id}>{entry.institution}</h3>
                <ul className="exp-bullets" aria-label="Qualifications">{entry.qualifications.map((q) => <li key={q}>{q}</li>)}</ul>
                {entry === education[0] && <ExperiencePreview kind="education" />}
              </div>
            </article>
          );
        })}
        <article className="exp-role" aria-labelledby="edu-certs" {...reveal()}>
          <p className="exp-dates">Certifications</p>
          <div className="exp-body">
            <h3 id="edu-certs" className="sr-only">Certifications</h3>
            <dl className="exp-cert-groups">
              {certificationGroups.map((g) => <div key={g.issuer}><dt>{g.issuer}</dt><dd>{g.items.join(', ')}</dd></div>)}
            </dl>
          </div>
        </article>
      </div>
    </section>
  );
}
