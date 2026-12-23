'use client';

import { useState, type RefObject } from 'react';
import { Captions, CaptionsOff } from 'lucide-react';
import { announce } from '@/components/accessibility/live-announcer';
import type { VideoCaptionTrack } from '@/data/project-videos';
import MediaButton from './MediaButton';

/** WebVTT `<track>` elements; they must be children of the `<video>`. Hidden until the visitor turns captions on. */
export function CaptionTracks({ captions }: { captions: VideoCaptionTrack[] }) {
  return captions.map((c) => <track key={c.src} kind="captions" src={c.src} srcLang={c.srclang} label={c.label} />);
}

function showCaptions(video: HTMLVideoElement | null, showing: boolean) {
  if (!video) return;
  for (const track of Array.from(video.textTracks ?? [])) if (track.kind === 'captions') track.mode = showing ? 'showing' : 'hidden';
}

/** Closed-captions toggle. Renders nothing for a video with no WebVTT track (captions burned into the picture cannot be switched). */
export default function MediaCaptions({ videoRef, captions }: { videoRef: RefObject<HTMLVideoElement | null>; captions: VideoCaptionTrack[] }) {
  const [on, setOn] = useState(false);
  if (captions.length === 0) return null;
  const toggle = () => {
    const next = !on;
    showCaptions(videoRef.current, next);
    setOn(next);
    announce(next ? 'Captions on' : 'Captions off');
  };
  const Icon = on ? Captions : CaptionsOff;
  return (
    <MediaButton label="Closed captions" aria-pressed={on} onClick={toggle}>
      <Icon size={20} aria-hidden="true" />
    </MediaButton>
  );
}
