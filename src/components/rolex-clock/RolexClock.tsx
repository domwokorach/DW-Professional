'use client';

import { useRef, type CSSProperties } from 'react';
import { useOnScreen } from '@/hooks/use-on-screen';
import { useRealTimeClock } from './useRealTimeClock';
import styles from './rolex-clock.module.css';

const ASSETS = '/images/rolex-submariner';
// The dial is drawn at most 260 CSS px wide (see rolex-clock.module.css), so the browser picks the smallest file that is still sharp.
const DIAL_SRCSET = `${ASSETS}/dial-360.webp 360w, ${ASSETS}/dial-520.webp 520w, ${ASSETS}/dial-720.webp 720w, ${ASSETS}/dial.webp 1000w`;
// A 1x1 transparent GIF stands in for each image until the clock is near, so the markup stays valid and nothing is requested.
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAACAkQBADs=';
const DIAL_SIZES = '(max-width: 520px) 62vw, (max-width: 1050px) 260px, 238px';

// Geometry of each hand layer as a percentage of the dial image; every hand rotates about the dial's pivot.
const hand = (left: number, top: number, width: number, height: number, originX: number, originY: number): CSSProperties => ({
  left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%`, transformOrigin: `${originX}% ${originY}%`,
});
const HOUR = hand(45.8533, 27.193, 8.2137, 22.5678, 49.806, 99.223);
const MINUTE = hand(47.9266, 17.5439, 4.067, 32.2169, 49.608, 99.455);
const SECOND = hand(47.9266, 19.059, 4.067, 30.7018, 49.608, 99.429);

export default function RolexClock() {
  const figureRef = useRef<HTMLElement>(null);
  const clock = useRealTimeClock(figureRef);
  // The dial and hands (about 75 kB) are fetched when the clock is within a screen of the viewport, not with the page.
  const near = useOnScreen(figureRef, { rootMargin: '400px 0px', once: true });

  return (
    <figure ref={figureRef} className={`${styles.figure} ${clock.ready ? styles.ready : ''}`} aria-label={clock.label}>
      <div className={styles.watch} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={styles.dial} src={near ? `${ASSETS}/dial-520.webp` : BLANK} srcSet={near ? DIAL_SRCSET : undefined} sizes={DIAL_SIZES} alt="" width={1000} height={1000} loading="lazy" decoding="async" fetchPriority="low" draggable={false} />
        <svg className={`${styles.live} ${styles.date}`} viewBox="0 0 1254 1254" focusable="false">
          <text ref={clock.dateRef} x="916" y="660" textAnchor="middle" textLength="112" lengthAdjust="spacingAndGlyphs" />
        </svg>
        <div className={`${styles.live} ${styles.hands}`}>
          {/* The shadow sits on a non-rotating wrapper so it keeps one light direction while the hand turns inside it. */}
          {/* eslint-disable @next/next/no-img-element */}
          <div className={`${styles.layer} ${styles.shadowHour}`}><img ref={clock.hourRef} className={styles.hand} style={HOUR} src={near ? `${ASSETS}/hour-hand.webp` : BLANK} alt="" loading="lazy" decoding="async" draggable={false} /></div>
          <div className={`${styles.layer} ${styles.shadowMinute}`}><img ref={clock.minuteRef} className={styles.hand} style={MINUTE} src={near ? `${ASSETS}/minute-hand.webp` : BLANK} alt="" loading="lazy" decoding="async" draggable={false} /></div>
          <div className={`${styles.layer} ${styles.shadowSecond}`}><img ref={clock.secondRef} className={`${styles.hand} ${styles.second}`} style={SECOND} src={near ? `${ASSETS}/second-hand.webp` : BLANK} alt="" loading="lazy" decoding="async" draggable={false} /></div>
          {/* eslint-enable @next/next/no-img-element */}
        </div>
      </div>
      <figcaption className={styles.caption}>
        <span className="sr-only">{clock.label}. Blue and gold dive-watch style analogue clock.</span>
        <span className={styles.month} ref={clock.monthRef} aria-hidden="true">{' '}</span>
      </figcaption>
    </figure>
  );
}
