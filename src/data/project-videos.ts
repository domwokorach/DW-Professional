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
  /** Optional section heading and one-line introduction shown above the player. */
  heading?: string;
  intro?: string;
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

export const accessibilityDemo: ProjectVideo = {
  id: 'lbg-accessibility-demo',
  title: 'BSL translation software at Lloyds Bank',
  heading: 'Accessibility Demonstration',
  intro: 'Explore the accessibility improvements and reusable design-system components demonstrated in this project.',
  // q_auto,f_auto is refused for this asset (401, verified 2026-12-13), so the exact original URL is the only source.
  cloudinary: { publicId: 'lbg-dw_1_zmh5gs', version: 1791742187, optimised: false },
  width: 1280,
  height: 676,
  durationSeconds: 49.88,
  poster: { src: '/media/lbg-dw-poster.jpg' },
  audible: true,
  // The English captions are burned into the picture (open captions), so there is no separate WebVTT track: a second
  // track would show every line twice. See ACCESSIBILITY.md section 16 for the decision and its limits.
  captions: [],
  summary:
    'A 50-second film about accessibility at Lloyds Bank. A presenter signing in British Sign Language (BSL) explains Signly, software that pops up BSL translations when a visitor hovers over website text, then talks to a colleague about it. English captions are part of the picture. The frames reviewed show no code and no design-system components.',
  transcript: [
    { at: 0, text: 'A bright open-plan office with rows of desks and monitors. A woman with dark curly hair, in a blue blouse, signs in British Sign Language straight to the camera. English captions are burned into the bottom of the picture throughout.' },
    { at: 2, text: 'Caption: “All businesses are obliged to follow the Equality Act”' },
    { at: 4, text: 'Caption: “but some want to go beyond to make their website fully accessible.”' },
    { at: 8, text: 'Caption: “How can they do this?” She raises her eyebrows and signs the question.' },
    { at: 10, text: 'Caption: “Well, Signly have created new software that enables BSL translations to pop up when you hover over website text.”' },
    { at: 18, text: 'Caption: “I’m here at Lloyds Bank who are the first company to use the software.”' },
    { at: 24, text: 'Caption: “I’m going to meet Lloyds’ employees to find out more!” She turns and walks away across the office.' },
    { at: 26, text: 'Close-up of a computer screen showing the Lloyds Bank website, which has a green header and the Lloyds Bank logo. A mouse pointer opens the “Products and services” menu, which lists Current accounts, Credit cards, Savings accounts, Loans, Car finance, Insurance and more, with an “Our products” panel beside it. There are no captions.' },
    { at: 32, text: 'A seated conversation in a meeting area. A man in a light-coloured shirt and tie sits in an orange armchair and the woman in blue sits on a blue sofa. A laptop between them shows the Lloyds Bank website with a small video of a BSL signer on the page. They sign to each other.' },
    { at: 34, text: 'Caption: “which is brilliant.”' },
    { at: 36, text: 'The woman signs a question. Caption: “Can you download the software onto tablets and phones?”' },
    { at: 38, text: 'The camera moves to the man, who signs his answer. Caption: “Not at the moment.”' },
    { at: 40, text: 'Caption: “The software only works on desktops but an expansion to smartphones and tablets is a possibility in the near future.”' },
    { at: 44, text: 'Caption: “It is important for Deaf customers to give feedback that we can develop it in the near future, hopefully!” The video ends shortly after.' },
  ],
};

/** Which video belongs to which approved role, keyed like `previewForRole` (`${organisation or employer}|${title}`). */
export const videoForRole: Record<string, ProjectVideo> = {
  'Lloyds Banking Group|Frontend Developer': accessibilityDemo,
};
