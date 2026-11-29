import type { LucideIcon } from 'lucide-react';
import { brandIcons, type BrandName } from '@/data/brand-icons';
import { stackIcons } from '@/data';

/**
 * Official monochrome brand mark for a delivery system, from the generated offline icon set. The paths draw in
 * currentColor, so the mark inherits the surrounding icon colour and themes correctly. Decorative: the card
 * heading beside it names the system. Falls back to the given Lucide glyph if the mark is not in the set.
 */
export default function BrandMark({ name, fallback: Fallback, size = 18 }: { name: BrandName; fallback: LucideIcon; size?: number }) {
  const data = stackIcons[brandIcons[name]];
  if (!data) return <Fallback size={size} strokeWidth={1.6} aria-hidden="true" focusable="false" />;
  return (
    <svg
      width={size}
      height={size}
      viewBox={data.viewBox}
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: data.body }}
    />
  );
}
