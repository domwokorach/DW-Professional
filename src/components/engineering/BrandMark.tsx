'use client';

import { useRef } from 'react';
import type { LucideIcon } from 'lucide-react';
import { brandIcons, type BrandName } from '@/data/brand-icons';
import { useStackIcons } from '@/hooks/use-stack-icons';

/**
 * Official monochrome brand mark for a delivery system, from the generated offline icon set (fetched when the mark nears
 * the viewport). The paths draw in currentColor, so the mark inherits the surrounding icon colour and themes correctly.
 * Decorative: the card heading beside it names the system. Shows the given Lucide glyph until the set arrives, and if the
 * mark is not in the set.
 */
export default function BrandMark({ name, fallback: Fallback, size = 18 }: { name: BrandName; fallback: LucideIcon; size?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const icons = useStackIcons(ref);
  const data = icons?.[brandIcons[name]];
  if (!data) return <Fallback ref={ref} size={size} strokeWidth={1.6} aria-hidden="true" focusable="false" />;
  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox={data.viewBox}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: data.body }}
    />
  );
}
