import TechIcon from '@/components/ui/TechIcon';

/**
 * Technologies and skills as a labelled list of tags. A tag with an entry in `icons` shows its logo from the offline
 * icon set (decorative: the label always carries the name); tags without one stay text-only.
 */
export default function ProjectTechnologyList({ tech, icons, label = 'Technologies and skills' }: { tech: string[]; icons?: Record<string, string>; label?: string }) {
  return (
    <ul className="pc-tags" aria-label={label}>
      {tech.map((t) => {
        const icon = icons?.[t];
        return (
          <li key={t}>
            {icon && <TechIcon icon={icon} fallback={t} className="pc-tag__icon" />}
            {t}
          </li>
        );
      })}
    </ul>
  );
}
