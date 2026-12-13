'use client';

import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

export type VideoStatus = 'idle' | 'playing' | 'paused' | 'ended' | 'error';
export const VIDEO_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;

type FullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };
type FullscreenDoc = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void };
type FullscreenEl = HTMLElement & { webkitRequestFullscreen?: () => void };

/**
 * State and actions for one `<video>`. React owns the element (no third-party player rewrites the DOM), so unmounting
 * needs no manual teardown beyond the listeners here. Nothing autoplays and nothing loops.
 */
export interface VideoPlayerRefs {
  videoRef: RefObject<HTMLVideoElement | null>;
  /** The element that goes full screen: the picture and its controls together. */
  frameRef: RefObject<HTMLDivElement | null>;
  fullscreenButtonRef: RefObject<HTMLButtonElement | null>;
}

export function useVideoPlayer({ videoRef, frameRef, fullscreenButtonRef }: VideoPlayerRefs, fallbackDuration: number) {
  const [status, setStatus] = useState<VideoStatus>('idle');
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(fallbackDuration);
  const [rate, setRateState] = useState(1);
  const [muted, setMutedState] = useState(false);
  const [volume, setVolumeState] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const wasFullscreen = useRef(false);

  const play = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    // A rejected play() (decoder or network failure) is reported through the element's `error` event, not here.
    v.play()?.catch(() => undefined);
  }, [videoRef]);
  const pause = useCallback(() => videoRef.current?.pause(), [videoRef]);
  const toggle = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused || v.ended) play(); else v.pause();
  }, [play, videoRef]);
  const replay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    play();
  }, [play, videoRef]);
  const seek = useCallback((to: number) => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.min(Math.max(0, to), v.duration || fallbackDuration);
    setTime(v.currentTime);
  }, [fallbackDuration, videoRef]);
  const setRate = useCallback((next: number) => {
    if (videoRef.current) videoRef.current.playbackRate = next;
    setRateState(next);
  }, [videoRef]);
  const setMuted = useCallback((next: boolean) => {
    if (videoRef.current) videoRef.current.muted = next;
    setMutedState(next);
  }, [videoRef]);
  const setVolume = useCallback((next: number) => {
    const v = Math.min(1, Math.max(0, next));
    if (videoRef.current) { videoRef.current.volume = v; videoRef.current.muted = v === 0; }
    setVolumeState(v);
    setMutedState(v === 0);
  }, [videoRef]);
  const retry = useCallback(() => {
    setStatus('idle');
    videoRef.current?.load();
  }, [videoRef]);

  const toggleFullscreen = useCallback(() => {
    const doc = document as FullscreenDoc;
    const frame = frameRef.current as FullscreenEl | null;
    if (doc.fullscreenElement || doc.webkitFullscreenElement) {
      (doc.exitFullscreen?.() ?? Promise.resolve(doc.webkitExitFullscreen?.())).catch(() => undefined);
    } else if (frame?.requestFullscreen) {
      frame.requestFullscreen().catch(() => undefined);
    } else if (frame?.webkitRequestFullscreen) {
      frame.webkitRequestFullscreen();
    } else {
      // iPhone Safari only fullscreens the video element itself (the native controls take over there).
      (videoRef.current as FullscreenVideo | null)?.webkitEnterFullscreen?.();
    }
  }, [frameRef, videoRef]);

  useEffect(() => {
    const onChange = () => {
      const doc = document as FullscreenDoc;
      const on = (doc.fullscreenElement ?? doc.webkitFullscreenElement) === frameRef.current && !!frameRef.current;
      setFullscreen(on);
      // Leaving full screen (Escape or the button) puts focus back on the control that opened it.
      if (!on && wasFullscreen.current) fullscreenButtonRef.current?.focus();
      wasFullscreen.current = on;
    };
    document.addEventListener('fullscreenchange', onChange);
    document.addEventListener('webkitfullscreenchange', onChange);
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      document.removeEventListener('webkitfullscreenchange', onChange);
    };
  }, [frameRef, fullscreenButtonRef]);

  /** Spread onto the `<video>`. */
  const videoHandlers = {
    onPlay: () => setStatus('playing'),
    onPlaying: () => setStatus('playing'),
    onPause: () => setStatus((s) => (s === 'ended' || s === 'error' ? s : 'paused')),
    onEnded: () => setStatus('ended'),
    onTimeUpdate: (e: React.SyntheticEvent<HTMLVideoElement>) => setTime(e.currentTarget.currentTime),
    onLoadedMetadata: (e: React.SyntheticEvent<HTMLVideoElement>) => { if (Number.isFinite(e.currentTarget.duration)) setDuration(e.currentTarget.duration); },
    onDurationChange: (e: React.SyntheticEvent<HTMLVideoElement>) => { if (Number.isFinite(e.currentTarget.duration)) setDuration(e.currentTarget.duration); },
  };

  return {
    status, time, duration, rate, muted, volume, fullscreen,
    play, pause, toggle, replay, seek, setRate, setMuted, setVolume, retry, toggleFullscreen,
    fail: () => setStatus('error'), videoHandlers,
  };
}
