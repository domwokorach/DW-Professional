/**
 * Accessible video previews attached to experience roles. Platform-neutral data (no DOM or React).
 * Every description below was written from the footage itself (frames reviewed second by second on 2026-12-13);
 * nothing is inferred from the role it is attached to.
 */
import type { CloudinaryVideoRef } from '@/lib/cloudinary';

export interface TranscriptEntry { /** Seconds from the start; times are approximate to within a second. */ at: number; text: string }
export interface VideoCaptionTrack { src: string; srclang: string; label: string }

export interface ProjectVideo {
  id: string;
  title: string;
  cloudinary: CloudinaryVideoRef;
  width: number;
  height: number;
  durationSeconds: number;
  /** Local still (Cloudinary will not derive one under strict transformations). */
  poster: { src: string };
  /** False when the audio track carries no audible sound: volume and mute controls are then omitted. */
  audible: boolean;
  /** WebVTT tracks. Empty for a silent video: captions would have nothing to caption. */
  captions: VideoCaptionTrack[];
  /** Short text always shown with the video; also its accessible description. */
  summary: string;
  transcript: TranscriptEntry[];
}

export const londonWalking: ProjectVideo = {
  id: 'london-walking',
  title: 'A walk to work in London',
  cloudinary: { publicId: 'london-walking_jer4pf', version: 1791742538 },
  width: 1280,
  height: 676,
  durationSeconds: 52.24,
  poster: { src: '/media/london-walking-poster.jpg' },
  audible: false,
  captions: [],
  summary:
    'A 52-second silent film of a walk to work through London: a man in a suit crosses the city on foot and by the river, enters an office, and hands type on a laptop, before a closing montage of the city at dusk. There is no speech, music or sound. It does not show screens or interfaces.',
  transcript: [
    { at: 0, text: 'Daylight on a glass-sided footbridge. Pedestrians walk towards a domed building in the distance.' },
    { at: 1, text: 'Looking up between two modern glass office buildings towards the Shard. A crowd walks along the street below.' },
    { at: 7, text: 'Close-up from behind of a man in a navy suit, his head turned as he looks out into a pale sky.' },
    { at: 10, text: 'Low to the ground, feet and legs of commuters stride quickly across a grey walkway, in trainers and brown leather shoes.' },
    { at: 14, text: 'Under an old brick railway arch, a street musician sits playing an acoustic guitar. The man in the suit, in a white shirt and dark tie and carrying a black bag, walks past him towards the camera.' },
    { at: 23, text: 'Out of focus, the man walks along a riverside path beneath a bridge.' },
    { at: 25, text: 'On the river, a small green and white boat speeds towards the camera, throwing up white wash.' },
    { at: 29, text: 'The man, now in a blue suit and earphones, walks along a riverside path towards the camera. Other commuters pass behind him.' },
    { at: 33, text: 'From behind, he walks up to a building with dark glass doors. The screen cuts to black.' },
    { at: 37, text: 'Inside a bright office, the man, now in a white shirt with a lanyard, walks past a grey-haired man working at a desk.' },
    { at: 39, text: 'Close-up, with a shallow focus, of fingers typing on a laptop keyboard.' },
    { at: 44, text: 'A small orange helicopter flies across a pale grey sky.' },
    { at: 46, text: 'Night. A red double-decker bus with lit windows passes. Its orange advert begins with the words “You can”, and the rest is out of frame.' },
    { at: 47, text: 'A lamp-lit stone arcade, with a few people walking in the distance.' },
    { at: 48, text: 'A crowd crosses a busy city street at night.' },
    { at: 49, text: 'Tower Bridge and the Shard, seen past a dark sculpture of a figure.' },
    { at: 50, text: 'Looking up at an ornate Gothic stone tower, a lamp post and bare tree branches against a pale sky.' },
    { at: 51, text: 'The silhouette of the Big Ben clock tower against a bright orange sunset. The video ends.' },
  ],
};

/** Which video belongs to which approved role, keyed like `previewForRole` (`${organisation or employer}|${title}`). */
export const videoForRole: Record<string, ProjectVideo> = {
  'Lloyds Banking Group|Frontend Developer': londonWalking,
};
