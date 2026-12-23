'use client';

import type { RefObject } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Maximize2, Minimize2, Pause, Play, RotateCcw } from 'lucide-react';
import { useMotionAllowed } from '@/hooks/use-motion-allowed';
import { formatClock } from '@/lib/video-time';
import type { VideoCaptionTrack } from '@/data/project-videos';
import MediaButton from './MediaButton';
import MediaCaptions from './MediaCaptions';
import MediaProgress from './MediaProgress';
import MediaSettings from './MediaSettings';
import MediaVolume from './MediaVolume';

export interface MediaControlsProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  fullscreenButtonRef: RefObject<HTMLButtonElement | null>;
  playing: boolean;
  time: number;
  duration: number;
  rate: number;
  muted: boolean;
  volume: number;
  fullscreen: boolean;
  /** Mute and volume are shown only when the video has audible sound. */
  audible: boolean;
  captions: VideoCaptionTrack[];
  onToggle: () => void;
  onReplay: () => void;
  onSeek: (to: number) => void;
  onRateChange: (rate: number) => void;
  onMutedChange: (muted: boolean) => void;
  onVolumeChange: (volume: number) => void;
  onToggleFullscreen: () => void;
}

/** The control bar: progress on its own row, then transport and volume on the left, captions, speed and full screen on the right. Always visible. */
export default function MediaControls({ videoRef, fullscreenButtonRef, playing, time, duration, rate, muted, volume, fullscreen, audible, captions, onToggle, onReplay, onSeek, onRateChange, onMutedChange, onVolumeChange, onToggleFullscreen }: MediaControlsProps) {
  const animated = useMotionAllowed();
  const PlayIcon = playing ? Pause : Play;
  return (
    <div className="mp-controls" role="group" aria-label="Video controls">
      <MediaProgress time={time} duration={duration} onSeek={onSeek} />
      <div className="mp-bar">
        <div className="mp-bar__group">
          <MediaButton label={playing ? 'Pause' : 'Play'} className="mp-btn--primary" onClick={onToggle}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={playing ? 'pause' : 'play'}
                className="mp-icon"
                initial={animated ? { opacity: 0, scale: 0.7 } : false}
                animate={{ opacity: 1, scale: 1 }}
                exit={animated ? { opacity: 0, scale: 0.7 } : { opacity: 0 }}
                transition={{ duration: animated ? 0.12 : 0 }}
              >
                <PlayIcon size={20} aria-hidden="true" />
              </motion.span>
            </AnimatePresence>
          </MediaButton>
          <MediaButton label="Replay" onClick={onReplay}><RotateCcw size={18} aria-hidden="true" /></MediaButton>
          {audible && <MediaVolume muted={muted} volume={volume} onMutedChange={onMutedChange} onVolumeChange={onVolumeChange} />}
          <span className="mp-time" aria-hidden="true">{formatClock(time)} / {formatClock(duration)}</span>
        </div>
        <div className="mp-bar__group mp-bar__group--end">
          <MediaCaptions videoRef={videoRef} captions={captions} />
          <MediaSettings rate={rate} onRateChange={onRateChange} />
          <MediaButton ref={fullscreenButtonRef} label={fullscreen ? 'Exit full screen' : 'Full screen'} onClick={onToggleFullscreen}>
            {fullscreen ? <Minimize2 size={18} aria-hidden="true" /> : <Maximize2 size={18} aria-hidden="true" />}
          </MediaButton>
        </div>
      </div>
    </div>
  );
}
