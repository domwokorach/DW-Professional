/**
 * Cloudinary delivery URLs for portfolio videos. Delivery URLs only: no API key or secret is used or needed, and the
 * management-console URL is never a playback source.
 *
 * The account uses strict transformations, so only two delivery forms are allowed for these assets: the original file
 * and `q_auto,f_auto`. Anything else (HLS `sp_auto`, `so_N` poster frames, resized variants, `.vtt` derivations) returns
 * 401, so none is built here. Verified against the live account on 2026-12-13.
 */
export const CLOUDINARY_CLOUD_NAME = 'dkkuwmr42';

export interface CloudinaryVideoRef {
  publicId: string;
  /** Asset version (`v123…`). Versioned URLs are immutable, so an optimised copy never goes stale. */
  version: number;
  /** False when the account refuses `q_auto,f_auto` for this asset (401 "Transformation … is not allowed"): only the original is served. */
  optimised?: boolean;
}

export interface VideoSource { src: string; type: string }

const base = `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/video/upload`;

/** Optimised MP4 (`q_auto,f_auto`) first, then the original upload as a fallback; the original alone when `optimised` is false. */
export function cloudinaryVideoSources({ publicId, version, optimised = true }: CloudinaryVideoRef): VideoSource[] {
  const original = { src: `${base}/v${version}/${publicId}.mp4`, type: 'video/mp4' };
  return optimised ? [{ src: `${base}/q_auto,f_auto/v${version}/${publicId}.mp4`, type: 'video/mp4' }, original] : [original];
}
