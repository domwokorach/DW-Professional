'use client';

import { useId, useRef } from 'react';
import { Maximize2, Minimize2, Pause, Play, RotateCw, Volume2, VolumeX } from 'lucide-react';
import { announce } from '@/components/accessibility/live-announcer';
import { useVideoPlayer, VIDEO_SPEEDS } from '@/hooks/use-video-player';
import { useOnScreen } from '@/hooks/use-on-screen';
import { formatClock } from '@/lib/video-time';
import type { VideoSource } from '@/lib/cloudinary';
import type { VideoCaptionTrack } from '@/data/project-videos';

export interface AccessibleVideoPlayerProps {
  title: string;
  sources: VideoSource[];
  poster: string;
  width: number;
  height: number;
  durationSeconds: number;
  /** Id of the element holding the text description, so assistive technology reads it with the video. */
  describedBy: string;
  /** Mute and volume controls are rendered only when the video has audible sound. */
  audible?: boolean;
  /** WebVTT tracks; a captions button is rendered only when there are some. */
  captions?: VideoCaptionTrack[];
  /** Text shown if the video cannot be loaded. */
  errorMessage?: string;
}

/**
 * Accessible player over a native `<video>`: every control is a real button, slider or select with a visible label,
 * 44 px targets and no hover-only behaviour. Nothing autoplays or loops, and the poster stays until the visitor presses
 * Play, so reduced-motion preferences need no special case. There are no character-key shortcuts (SC 2.1.4).
 */
export default function AccessibleVideoPlayer({ title, sources, poster, width, height, durationSeconds, describedBy, audible = false, captions = [], errorMessage = 'The video could not be loaded. Check your connection and try again. The transcript below describes it in full.' }: AccessibleVideoPlayerProps) {
  const id = useId();
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const fullscreenButtonRef = useRef<HTMLButtonElement>(null);
  const p = useVideoPlayer({ videoRef, frameRef, fullscreenButtonRef }, durationSeconds);
  // The poster is fetched when the player nears the viewport, not on first load; the stage already reserves its aspect ratio.
  const near = useOnScreen(frameRef, { rootMargin: '1500px 0px', once: true });
  const playing = p.status === 'playing';
  const idle = p.status === 'idle' || p.status === 'ended';
  const end = Math.max(1, Math.floor(p.duration));

  const act = (fn: () => void, message?: string) => () => { fn(); if (message) announce(message); };
  const lastIndex = sources.length - 1;

  return (
    <div className={`vp-player${p.fullscreen ? ' is-fullscreen' : ''}`} ref={frameRef} role="group" aria-label={`Video player: ${title}`}>
      <div className="vp-stage" style={{ aspectRatio: `${width} / ${height}` }}>
        <video
          ref={videoRef}
          className="vp-video"
          poster={near ? poster : undefined}
          preload="none"
          playsInline
          data-meaningful-audio={audible ? '' : undefined}
          aria-label={title}
          aria-describedby={describedBy}
          width={width}
          height={height}
          {...p.videoHandlers}
          onPlay={() => { p.videoHandlers.onPlay(); announce('Playing'); }}
          onPause={(e) => { p.videoHandlers.onPause(); if (!e.currentTarget.ended) announce('Paused'); }}
          onEnded={() => { p.videoHandlers.onEnded(); announce('Video ended'); }}
          // React bubbles a <source> error up to the video: only the video's own errors (decode failures) count here.
          onError={(e) => { if (e.target !== e.currentTarget) return; p.fail(); announce('The video could not be loaded.'); }}
        >
          {sources.map((s, i) => (
            // Source errors do not bubble: the last source failing means every source has failed.
            <source key={s.src} src={s.src} type={s.type} onError={i === lastIndex ? () => { p.fail(); announce('The video could not be loaded.'); } : undefined} />
          ))}
          {captions.map((c) => <track key={c.src} kind="captions" src={c.src} srcLang={c.srclang} label={c.label} />)}
        </video>
        {p.status === 'error' ? (
          <div className="vp-error" role="alert">
            <p>{errorMessage}</p>
            <button type="button" className="vp-btn" onClick={p.retry}><RotateCw size={16} aria-hidden="true" /><span>Try again</span></button>
          </div>
        ) : idle && (
          <button type="button" className="vp-bigplay" onClick={p.play}>
            <Play size={28} aria-hidden="true" />
            <span className="sr-only">{p.status === 'ended' ? 'Play again' : 'Play video'}: {title}</span>
          </button>
        )}
      </div>

      <div className="vp-controls" role="group" aria-label="Video controls">
        <button type="button" className="vp-btn vp-btn--play" onClick={p.toggle} aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}<span>{playing ? 'Pause' : 'Play'}</span>
        </button>
        <button type="button" className="vp-btn" onClick={act(p.replay)} aria-label="Replay"><RotateCw size={18} aria-hidden="true" /><span>Replay</span></button>

        <label className="vp-seek" htmlFor={`${id}-seek`}>
          <span className="sr-only">Seek</span>
          <input
            id={`${id}-seek`}
            type="range"
            min={0}
            max={end}
            step={1}
            value={Math.min(end, Math.floor(p.time))}
            onChange={(e) => p.seek(Number(e.target.value))}
            aria-valuetext={`${formatClock(p.time)} of ${formatClock(p.duration)}`}
          />
        </label>
        <span className="vp-time" aria-hidden="true">{formatClock(p.time)} / {formatClock(p.duration)}</span>

        {audible && (
          <>
            <button type="button" className="vp-btn" aria-pressed={p.muted} onClick={() => p.setMuted(!p.muted)} aria-label="Mute">
              {p.muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}<span>Mute</span>
            </button>
            <label className="vp-vol" htmlFor={`${id}-vol`}>
              <span className="sr-only">Volume</span>
              <input id={`${id}-vol`} type="range" min={0} max={100} step={5} value={Math.round((p.muted ? 0 : p.volume) * 100)} onChange={(e) => p.setVolume(Number(e.target.value) / 100)} aria-valuetext={`${Math.round((p.muted ? 0 : p.volume) * 100)}%`} />
            </label>
          </>
        )}

        <div className="vp-speed">
          <label htmlFor={`${id}-speed`}>Speed</label>
          <select id={`${id}-speed`} value={p.rate} onChange={(e) => p.setRate(Number(e.target.value))}>
            {VIDEO_SPEEDS.map((s) => <option key={s} value={s}>{s}×</option>)}
          </select>
        </div>

        <button type="button" className="vp-btn" ref={fullscreenButtonRef} onClick={p.toggleFullscreen} aria-label={p.fullscreen ? 'Exit full screen' : 'Full screen'}>
          {p.fullscreen ? <Minimize2 size={18} aria-hidden="true" /> : <Maximize2 size={18} aria-hidden="true" />}<span>{p.fullscreen ? 'Exit full screen' : 'Full screen'}</span>
        </button>
      </div>
    </div>
  );
}
