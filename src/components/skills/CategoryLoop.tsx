'use client';

import { useRef, type CSSProperties } from 'react';
import LogoLoop, { type LogoItem } from '@/components/ui/LogoLoop';
import { media } from '@/config';
import { useMediaQuery } from '@/hooks';
import { useStackIcons } from '@/hooks/use-stack-icons';
import type { StackIcons } from '@/lib/stack-icons-client';
import type { CoreTech } from '@/types';

/** A loop entry: the name and the id of its icon. The icon's SVG is fetched when the row nears the viewport (see useStackIcons). */
export type CategoryItem = Pick<CoreTech, 'name' | 'icon' | 'color' | 'colorDark'>;

/** Decorative tech logo from the offline icon set, as TechIcon draws it. Until the set arrives, an empty box of the same size holds its place. */
function Icon({ t, icons }: { t: CategoryItem; icons: StackIcons | null }) {
  if (!icons) return <span className="core-tech__icon" aria-hidden="true" />;
  const data = icons[t.icon];
  if (!data) return <i className="core-tech__icon tech-icon--fallback" aria-hidden="true">{t.name.slice(0, 2)}</i>;
  return <svg className={`core-tech__icon${t.color ? ' tech-colored' : ''}`} style={t.color ? ({ '--tech-c': t.color, '--tech-c-dark': t.colorDark ?? t.color } as CSSProperties) : undefined} viewBox={data.viewBox} aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: data.body }} />;
}

const item = (t: CategoryItem, icons: StackIcons | null) => (
  <span className="core-tech__item">
    <Icon t={t} icons={icons} />
    <span className="core-tech__name">{t.name}</span>
  </span>
);

/**
 * One category's technologies as a LogoLoop (the React Bits original of Vue Bits' LogoLoop).
 * LogoLoop exposes only the first copy of the list to assistive tech, so each name is read once.
 * Under reduced motion the same items render as a static wrapped list instead.
 */
export default function CategoryLoop({ items, label, direction }: { items: CategoryItem[]; label: string; direction: 'left' | 'right' }) {
  const reduced = useMediaQuery(media.reducedMotion);
  const ref = useRef<HTMLDivElement>(null);
  const icons = useStackIcons(ref);

  if (reduced) {
    return (
      <div ref={ref}>
        <ul className="core-tech__static" aria-label={label}>
          {items.map((t) => <li key={t.name}>{item(t, icons)}</li>)}
        </ul>
      </div>
    );
  }

  const logos: LogoItem[] = items.map((t) => ({ node: item(t, icons), title: t.name }));
  return (
    <div ref={ref}>
      <LogoLoop
        logos={logos}
        speed={100}
        direction={direction}
        logoHeight={26}
        gap={0}
        pauseOnHover
        ariaLabel={label}
        className="core-tech__loop"
      />
    </div>
  );
}
