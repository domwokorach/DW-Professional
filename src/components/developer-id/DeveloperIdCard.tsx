'use client';

import Image from 'next/image';
import { encode } from 'uqr';
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';
import { DEVELOPER_ID_SCAN_URL, PORTFOLIO_ACCESS_URL } from '@/config';
import { useOnScreen } from '@/hooks/use-on-screen';
import DeveloperIdEvervault, { useEvervaultPointer } from './DeveloperIdEvervault';
import FloatingCard from './FloatingCard';
import FlipCaption from './FlipCaption';

const HERO_TEXT_SETTLED_MS = 1500;

const SKILLS = ['React', 'Next.js', 'Vue', 'TypeScript', 'Node.js', 'Python', 'AI', 'Data'];

// Small seeded PRNG so the barcode and QR pattern render identically on server and client.
function seeded(seed: string) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

function Barcode({ value }: { value: string }) {
  const { bars, width } = useMemo(() => {
    const rand = seeded(value);
    const out: { x: number; w: number }[] = [];
    // Guard bars, a run of variable-width data bars, guard bars.
    let x = 0;
    const push = (w: number, gap: number) => { out.push({ x, w }); x += w + gap; };
    push(1, 1); push(1, 1);
    for (let i = 0; i < 46; i++) push(1 + Math.floor(rand() * 3), 1 + Math.floor(rand() * 2));
    push(1, 1); push(1, 0);
    return { bars: out, width: x };
  }, [value]);

  return (
    <div className="dev-id__barcode">
      <svg viewBox={`0 0 ${width} 10`} preserveAspectRatio="none" aria-hidden="true">
        {bars.map((b, i) => <rect key={i} x={b.x} y={0} width={b.w} height={10} />)}
      </svg>
      <span>*{value.replace(/-/g, '')}*</span>
    </div>
  );
}

// Dark modules as one SVG path, a horizontal run of neighbours per sub-path: a few hundred path segments instead of
// one element (or one segment) per module, which keeps the SVG cheap to parse, style and paint.
function modulesToPath(data: boolean[][]) {
  let d = '';
  data.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (!row[c]) continue;
      let end = c;
      while (row[end + 1]) end++;
      const run = end - c + 1;
      d += `M${c} ${r}h${run}v1h-${run}z`;
      c = end;
    }
  });
  return d;
}

// A real, scannable QR code (not a decorative pattern): it opens the Portfolio Access page, which
// hands the visitor the CV. Deterministic, so server and client render the same SVG.
function QrBlock({ value }: { value: string }) {
  const { size, d } = useMemo(() => {
    const { size, data } = encode(value, { ecc: 'L', boostEcc: false });
    return { size, d: modulesToPath(data) };
  }, [value]);

  // Four modules of quiet zone around the code, as the QR spec asks, so cameras lock on reliably.
  const q = 4;
  return (
    <svg className="dev-id__qr" viewBox={`${-q} ${-q} ${size + q * 2} ${size + q * 2}`} shapeRendering="crispEdges" role="img" aria-label="QR code that opens DOMINIC's portfolio access page">
      <rect x={-q} y={-q} width={size + q * 2} height={size + q * 2} className="dev-id__qr-bg" />
      <path d={d} />
    </svg>
  );
}

// Destination of the front-of-card QR code: the scan-confirmation page (which offers the "Email Dominic" button).
// Every mask pattern encodes exactly this string.
const MAIL_QR_VALUE = DEVELOPER_ID_SCAN_URL;
const MAIL_QR_MASKS = [0, 1, 2, 3, 4, 5, 6, 7];
const MAIL_QR_CYCLE_MS = 5000;
const MAIL_QR_FADE_MS = 300;

// One SVG path per QR mask pattern (ECC level Q: keeps the same module density as before for the longer URL). The mask only changes how the same data is laid out,
// so every pattern decodes to MAIL_QR_VALUE. Deterministic, so the server HTML is already a working QR. Each mask is encoded the first time it is
// shown, not all eight when the module loads: the cycle starts only once the card is on screen.
const mailQrCache = new Map<number, { size: number; d: string }>();
function mailQr(index: number) {
  let qr = mailQrCache.get(index);
  if (!qr) {
    const { size, data } = encode(MAIL_QR_VALUE, { ecc: 'Q', boostEcc: false, maskPattern: MAIL_QR_MASKS[index] });
    qr = { size, d: modulesToPath(data) };
    mailQrCache.set(index, qr);
  }
  return qr;
}

function MailQrSvg({ index, className }: { index: number; className?: string }) {
  const { size, d } = mailQr(index);
  const q = 1; // the cream card around the code supplies the rest of the quiet zone
  return (
    <svg className={className} viewBox={`${-q} ${-q} ${size + q * 2} ${size + q * 2}`} shapeRendering="crispEdges" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

// Front-of-card QR: opens the scan-confirmation page, whose button starts an email to Dominic. A gentle light sweep repeats every 2s (CSS);
// the pattern itself switches to the next mask every 5s with a short crossfade.
function MailQr() {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const current = useRef(0);
  const ref = useRef<HTMLDivElement>(null);
  // The pattern cycle and the CSS sweep run only while the code is on screen and the tab is visible.
  const live = useOnScreen(ref, { whileTabVisible: true });

  useEffect(() => {
    if (!live) return;
    let fade = 0;
    const id = window.setInterval(() => {
      setPrev(current.current);
      current.current = (current.current + 1) % MAIL_QR_MASKS.length;
      setIndex(current.current);
      clearTimeout(fade);
      fade = window.setTimeout(() => setPrev(null), MAIL_QR_FADE_MS);
    }, MAIL_QR_CYCLE_MS);
    return () => { clearInterval(id); clearTimeout(fade); };
  }, [live]);

  return (
    <div ref={ref} className="dev-id__mailqr" data-live={live ? 'true' : undefined} role="img" aria-label="QR code that opens a page with a button to email Dominic">
      {prev !== null && <MailQrSvg key={`p${prev}`} index={prev} />}
      <MailQrSvg key={`c${index}`} index={index} className={prev !== null ? 'is-in' : undefined} />
    </div>
  );
}

type Props = {
  /** Also flip on mouse hover (fine pointers only). Click/tap/keyboard always work. */
  flipOnHover?: boolean;
  /** The card is the main content of the page (above the fold): load the portrait eagerly and drop the card in immediately, without waiting for the homepage hero text. */
  standalone?: boolean;
};

export default function DeveloperIdCard({ flipOnHover = false, standalone = false }: Props) {
  const [flipped, setFlipped] = useState(false);
  const hintId = useId();
  // Counts flips so the caption's text animation replays each time the card turns.
  const [flips, setFlips] = useState(0);
  const evervault = useEvervaultPointer();
  // The hover effect is mounted on the first fine-pointer hover; until then (and on touch screens) it costs nothing.
  const [evervaultOn, setEvervaultOn] = useState(false);
  // idle → pending (hidden, waiting to be seen) → enter (dropping) → idle
  // The standalone page drops the card in straight from the server HTML (pure CSS, no wait for JavaScript, no hide-then-show flicker).
  const [entrance, setEntrance] = useState<'idle' | 'pending' | 'enter'>(standalone ? 'enter' : 'idle');
  const entranceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = entranceRef.current;
    if (!el) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Standalone: the drop-in already runs from the server HTML (reduced motion is handled in CSS), so nothing to start.
    if (standalone) return;
    if (reduced || !('IntersectionObserver' in window)) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hides the card only once the observer is attached; server HTML stays visible without JS
    setEntrance('pending');
    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect(); // play once, never replay on scroll
      // Let the hero's encrypted text (~1.4s) finish before the badge drops.
      const wait = Math.max(0, HERO_TEXT_SETTLED_MS - performance.now());
      timer = window.setTimeout(() => requestAnimationFrame(() => setEntrance('enter')), wait);
    }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, [standalone]);

  const toggle = () => { setFlipped((f) => !f); setFlips((n) => n + 1); };
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
  };
  const hover = (next: boolean) => (e: PointerEvent<HTMLDivElement>) => {
    if (flipOnHover && e.pointerType === 'mouse') { setFlipped(next); setFlips((n) => n + 1); }
  };
  const onPointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'touch') setEvervaultOn(true);
    hover(true)(e);
  };

  return (
    <div className="dev-id-wrap">
      <div
        ref={entranceRef}
        className={`dev-id-entrance${entrance === 'idle' ? '' : ` is-${entrance}`}`}
        onAnimationEnd={(e) => { if (e.target === e.currentTarget) setEntrance('idle'); }}
      >
      <div className="lanyard"><span /></div>
      {/* Presentation layers: a soft surface shadow behind the card, and an elevation wrapper that
          owns only the hover lift (the tilt, flip and drop-in keep their own transform layers). */}
      <div className="dev-id-surface">
      <div className="dev-id-shadow" aria-hidden="true" />
      <div className="dev-id-elevation">
      <FloatingCard className="dev-id-stage">
      <span id={hintId} className="sr-only">{flipped ? 'Back side of the Developer ID card. Activate to show the front.' : 'Front side of the Developer ID card. Activate to show the back.'}</span>
      <div
        className={`dev-id${flipped ? ' is-flipped' : ''}`}
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-describedby={hintId}
        onClick={toggle}
        onKeyDown={onKeyDown}
        onPointerEnter={onPointerEnter}
        onPointerLeave={hover(false)}
        onPointerMove={evervault.onPointerMove}
      >
        <div className="dev-id__inner">
          {/* Front */}
          <div className="dev-id__face dev-id__front" aria-hidden={flipped}>
            {evervaultOn && <DeveloperIdEvervault pointer={evervault} />}
            <header className="dev-id__head dev-id__layer" style={{ '--z': '8px' } as CSSProperties}>
              <b>DO</b>
              <span>DEVELOPER ID<small>Portfolio · 2026</small></span>
              <i className="dev-id__chip" aria-hidden="true" />
            </header>
            <div className="dev-id__photo dev-id__layer" style={{ '--z': '22px' } as CSSProperties}>
              <Image src="/developer-id-portrait.webp" alt="DOMINIC" fill sizes="110px" quality={85} priority={standalone} />
            </div>
            <div className="dev-id__layer" style={{ '--z': '12px' } as CSSProperties}>
              <h3 className="dev-id__name">DOMINIC</h3>
              <p className="dev-id__role">Software Engineer &amp; Frontend Developer.</p>
            </div>
            <dl className="dev-id__details">
              <div><dt>ID NO.</dt><dd>DO-0001</dd></div>
              <div><dt>DEPT.</dt><dd>Engineering</dd></div>
              <div><dt>VALID TILL</dt><dd>2027</dd></div>
            </dl>
            <MailQr />
            <Barcode value="DO-0001-2027" />
          </div>

          {/* Back */}
          <div className="dev-id__face dev-id__back" aria-hidden={!flipped}>
            {evervaultOn && <DeveloperIdEvervault pointer={evervault} mirror />}
            <header className="dev-id__back-head">
              <span>DEVELOPER PROFILE</span>
              <b>DO</b>
            </header>
            <h3 className="dev-id__back-name">DOMINIC</h3>
            <p className="dev-id__back-role">SOFTWARE ENGINEER &amp; FRONTEND DEVELOPER.</p>
            <p className="dev-id__bio">
              I build responsive web applications, interactive digital experiences, and AI-powered platforms.
            </p>
            <ul className="dev-id__skills">
              {SKILLS.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <div className="dev-id__access">
              <dl>
                <dt>PORTFOLIO ACCESS</dt>
                <dd><span className="dev-id__dot" />STATUS: ACTIVE</dd>
                <dd>ID: DO-0001</dd>
              </dl>
              <QrBlock value={PORTFOLIO_ACCESS_URL} />
            </div>
            <p className="dev-id__hint">Tap to return</p>
          </div>
        </div>
      </div>
      </FloatingCard>
      </div>
      </div>
      </div>
      <FlipCaption replay={flips} />
    </div>
  );
}
