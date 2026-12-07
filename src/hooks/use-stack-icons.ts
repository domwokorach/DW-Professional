'use client';

import { useEffect, useState, type RefObject } from 'react';
import { loadStackIcons, loadedStackIcons, type StackIcons } from '@/lib/stack-icons-client';
import { useOnScreen } from './use-on-screen';

/** The icon set, fetched when `ref`'s element comes within a screen of the viewport. Null until then. */
export function useStackIcons(ref: RefObject<Element | null>): StackIcons | null {
  const near = useOnScreen(ref, { rootMargin: '800px 0px', once: true });
  const [icons, setIcons] = useState<StackIcons | null>(loadedStackIcons);
  useEffect(() => {
    if (!near || icons) return;
    let cancelled = false;
    void loadStackIcons().then((set) => { if (!cancelled) setIcons(set); });
    return () => { cancelled = true; };
  }, [near, icons]);
  return icons;
}
