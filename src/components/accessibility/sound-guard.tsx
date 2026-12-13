'use client';

import { useEffect } from 'react';

const MEDIA = 'audio, video';

/** Mutes every audio and video element on the page, including ones added later, while "sound effects off" is on. */
export default function SoundGuard() {
  useEffect(() => {
    const muted = new Map<HTMLMediaElement, boolean>();
    const mute = (el: HTMLMediaElement) => {
      if (!muted.has(el)) muted.set(el, el.muted);
      el.muted = true;
    };
    document.querySelectorAll<HTMLMediaElement>(MEDIA).forEach(mute);
    const observer = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches(MEDIA)) mute(n as HTMLMediaElement);
          n.querySelectorAll<HTMLMediaElement>(MEDIA).forEach(mute);
        });
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      muted.forEach((was, el) => { el.muted = was; });
    };
  }, []);
  return null;
}
