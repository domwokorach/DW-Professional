'use client';

import { useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, Play, RotateCw } from 'lucide-react';
import { announce } from '@/components/accessibility/live-announcer';
import { useMotionAllowed } from '@/hooks/use-motion-allowed';
import { useOnScreen } from '@/hooks/use-on-screen';
import { useVideoPlayer } from '@/hooks/use-video-player';
import type { VideoSource } from '@/lib/cloudinary';
import type { TranscriptEntry, VideoCaptionTrack } from '@/data/project-videos';
import MediaButton from './MediaButton';
import { CaptionTracks } from './MediaCaptions';
import MediaControls from './MediaControls';
import MediaTranscript from './MediaTranscript';

export interface MediaPlayerProps {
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
  /** WebVTT tracks; the captions button is rendered only when there are some. */
  captions?: VideoCaptionTrack[];
  /** Descriptive transcript shown in a collapsible region under the player. */
  transcript: TranscriptEntry[];
  /** Text shown if the video cannot be loaded. */
  errorMessage?: string;
}

const LOAD_FAILED = 'The video could not be loaded.';

/**
 * Accessible media player over a native `<video>`: every control is a real button or slider with an accessible name, a
 * tooltip, a 44 px target and no hover-only behaviour. Nothing autoplays or loops, no animation runs while idle, and the
 * poster stays until the visitor presses Play. There are no character-key shortcuts (SC 2.1.4).
 */
export default function MediaPlayer({ title, sources, poster, width, height, durationSeconds, describedBy, audible = false, captions = [], transcript, errorMessage = 'The video could not be loaded. Check your connection and try again. The transcript below describes it in full.' }: MediaPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const fullscreenButtonRef = useRef<HTMLButtonElement>(null);
  const p = useVideoPlayer({ videoRef, frameRef: surfaceRef, fullscreenButtonRef }, durationSeconds);
  const animated = useMotionAllowed();
  // The poster is fetched when the player nears the viewport, not on first load; the stage already reserves its aspect ratio.
  const near = useOnScreen(rootRef, { rootMargin: '1500px 0px', once: true });
  const playing = p.status === 'playing';
  const idle = p.status === 'idle' || p.status === 'ended';
  const lastIndex = sources.length - 1;
  const directHref = sources[lastIndex].src;

  return (
    <div className="mp" ref={rootRef} role="group" aria-label={`Video player: ${title}`}>
      <div className={`mp-surface${p.fullscreen ? ' is-fullscreen' : ''}`} ref={surfaceRef}>
        <div className="mp-stage" style={{ aspectRatio: `${width} / ${height}` }}>
          <video
            ref={videoRef}
            className="mp-video"
            poster={near ? poster : undefined}
            preload="none"
            playsInline
            data-meaningful-audio={audible ? '' : undefined}
            aria-label={title}
            aria-describedby={describedBy}
            width={width}
            height={height}
            {...p.videoHandlers}
            onClick={p.toggle}
            onPlay={() => { p.videoHandlers.onPlay(); announce('Playing'); }}
            onPause={(e) => { p.videoHandlers.onPause(); if (!e.currentTarget.ended) announce('Paused'); }}
            onEnded={() => { p.videoHandlers.onEnded(); announce('Video ended'); }}
            // React bubbles a <source> error up to the video: only the video's own errors (decode failures) count here.
            onError={(e) => { if (e.target !== e.currentTarget) return; p.fail(); announce(LOAD_FAILED); }}
          >
            {sources.map((s, i) => (
              // Source errors do not bubble: the last source failing means every source has failed.
              <source key={s.src} src={s.src} type={s.type} onError={i === lastIndex ? () => { p.fail(); announce(LOAD_FAILED); } : undefined} />
            ))}
            <CaptionTracks captions={captions} />
          </video>
          {p.status === 'error' ? (
            <div className="mp-error" role="alert">
              <p>{errorMessage}</p>
              <MediaButton label="Try again" text="Try again" className="mp-btn--text" onClick={p.retry}><RotateCw size={16} aria-hidden="true" /></MediaButton>
            </div>
          ) : (
            <AnimatePresence>
              {idle && (
                <motion.button
                  key="bigplay"
                  type="button"
                  className="mp-bigplay"
                  onClick={p.play}
                  initial={animated ? { opacity: 0, scale: 0.9 } : false}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={animated ? { opacity: 0, scale: 0.9 } : { opacity: 0 }}
                  transition={{ duration: animated ? 0.18 : 0 }}
                >
                  <Play size={26} aria-hidden="true" />
                  <span className="sr-only">{p.status === 'ended' ? 'Play again' : 'Play video'}: {title}</span>
                </motion.button>
              )}
            </AnimatePresence>
          )}
        </div>
        <MediaControls
          videoRef={videoRef}
          fullscreenButtonRef={fullscreenButtonRef}
          playing={playing}
          time={p.time}
          duration={p.duration}
          rate={p.rate}
          muted={p.muted}
          volume={p.volume}
          fullscreen={p.fullscreen}
          audible={audible}
          captions={captions}
          onToggle={p.toggle}
          onReplay={p.replay}
          onSeek={p.seek}
          onRateChange={p.setRate}
          onMutedChange={p.setMuted}
          onVolumeChange={p.setVolume}
          onToggleFullscreen={p.toggleFullscreen}
        />
      </div>
      <MediaTranscript entries={transcript} silent={!audible && captions.length === 0}>
        <a className="mp-direct" href={directHref} target="_blank" rel="noopener noreferrer">
          <span>Open the video directly</span><ExternalLink size={14} aria-hidden="true" /><span className="sr-only"> (MP4 file, opens in a new tab)</span>
        </a>
      </MediaTranscript>
    </div>
  );
}
