'use client';

import { useEffect } from 'react';

const MEDIA = 'audio, video';

/**
 * Mutes every audio and video element on the page, including ones added later, while "sound effects off" is on.
 * A video marked `data-meaningful-audio` (speech or sound the visitor chose to play, with its own mute control) is left
 * alone: the preference turns off effects, not content.
 */
export default function SoundGuard() {
  useEffect(() => {
    const muted = new Map<HTMLMediaElement, boolean>();
    const mute = (el: HTMLMediaElement) => {
      if (el.hasAttribute('data-meaningful-audio')) return;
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
