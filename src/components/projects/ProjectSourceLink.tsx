import TechIcon from '@/components/ui/TechIcon';
import type { Project } from '@/types';

/** The project's public source repository, opened in a new tab. Renders nothing for projects without one. */
export default function ProjectSourceLink({ project: p, className = 'xp-link xp-link--secondary' }: { project: Project; className?: string }) {
  if (!p.sourceUrl) return null;
  return (
    <a
      className={className}
      href={p.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Source Code: ${p.title} on GitHub (opens in a new tab)`}
    >
      <TechIcon icon="simple-icons:github" fallback="GH" className="xp-link__icon" />
      Source Code
    </a>
  );
}
