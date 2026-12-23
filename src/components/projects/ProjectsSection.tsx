import { TextType } from '@/components/animations';
import { projects } from '@/data/projects';
import ProjectCarousel from './ProjectCarousel';
import { reveal } from '@/components/animations/Reveal';

/** First project with a screenshot, so the carousel opens on real imagery rather than a placeholder. */
const initialIndex = Math.max(0, projects.findIndex((p) => p.image));

/** Spelled out for the subheading; the count itself always comes from the data. */
const countWords = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];
const projectCountWord = countWords[projects.length] ?? String(projects.length);

export default function ProjectsSection() {
  return (
    <section id="projects" className="section work-section" aria-labelledby="projects-heading">
      {/* Keeps old #work links (bookmarks, shared URLs) landing here; the section's own id is the only one the menu observes. */}
      <span id="work" aria-hidden="true" />
      <div className="section-tag" {...reveal({ order: 0 })}><span>03</span><i/>PROJECTS</div>
      <div className="section-heading"><TextType id="projects-heading" prefix="My" emphasis="Projects." duration={0.8} /><p {...reveal({ order: 1 })}>{projectCountWord} projects across telecom, fintech, banking, digital transformation, enterprise design systems, monitoring, DevOps, backend engineering and media data analytics.</p></div>
      <ProjectCarousel projects={projects} initialIndex={initialIndex} />
    </section>
  );
}
