import Image from 'next/image';
import { LinkIcon } from '@/components/animate-ui/icons/link';
import IconLink from '@/components/ui/IconLink';
import ProjectTechnologyList from './ProjectTechnologyList';
import type { Project } from '@/types';
import { LockKeyhole } from 'lucide-react';

export default function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  const n = String(index + 1).padStart(2, '0');
  const titleId = `project-${p.id}`;

  return (
    <article className={`pc${p.url ? ' pc--live' : ''}`} aria-labelledby={titleId}>
      {p.image && (
        <div className="pc-shot">
          <Image src={p.image.src} width={p.image.width} height={p.image.height} alt="" sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw" />
        </div>
      )}
      {(!p.hideLabel || p.url) && (
        <p className="pc-kicker">
          {p.hideLabel ? <span className="sr-only">Category: {p.category}</span> : (
            <>
              <span className="pc-num" aria-hidden="true">{n}</span>
              <span className="pc-kicker__sep" aria-hidden="true">/</span>
              <span className="sr-only">Category: </span>{p.category}
            </>
          )}
          {p.url && <span className="pc-live"><span className="pc-live__dot" aria-hidden="true" />Live</span>}
        </p>
      )}
      <h3 id={titleId}>{p.title}</h3>
      {p.headline && <p className="pc-headline">{p.headline}</p>}
      <div className="pc-desc">
        {p.description.map((para) => <p key={para}>{para}</p>)}
      </div>

      <div className="pc-foot">
        <h4 className="sr-only">Focus areas</h4>
        <p className="pc-focus">
          {p.focus.map((f, i) => (
            <span key={f}>{i > 0 && <span className="pc-focus__sep" aria-hidden="true"> · </span>}{f}</span>
          ))}
        </p>
        <h4 className="sr-only">Technologies and skills</h4>
        <ProjectTechnologyList tech={p.tech} icons={p.techIcons} label="Technologies and skills" />
        {p.placeholder && <p className="project-status">Details coming soon</p>}
        {p.confidential && (
          <p className="project-status project-status--confidential">
            <LockKeyhole aria-hidden="true" size={14} strokeWidth={1.8} />
            <span>Internal Project · Confidential</span>
          </p>
        )}
        {p.url && (
          <IconLink
            className="pc-link"
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${p.linkLabel ?? 'View project'}: ${p.title} live project (opens in a new tab)`}
            icon={LinkIcon}
            iconSize={14}
          >
            {p.linkLabel ?? 'View project'}
          </IconLink>
        )}
      </div>
    </article>
  );
}
