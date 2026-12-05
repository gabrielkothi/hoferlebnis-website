/**
 * Naming and sizing rules for responsive upload variants.
 * Shared by the build integration (Node) and the <Picture> component (any runtime),
 * so this file must stay free of Node and Vite specific APIs.
 */

/** Widths in pixels; larger originals are scaled down, smaller ones never up. */
export const variantWidths = [480, 960, 1600] as const;
export const variantFormats = ['avif', 'webp'] as const;
export const variantDirectory = '_img';
export const manifestPath = 'src/generated/upload-images.json';

export interface UploadImageInfo {
  width: number;
  height: number;
  /** Short content hash, part of the variant file names (cache busting) */
  hash: string;
  /** Format of the fallback <img> (same family as the original) */
  fallbackFormat: 'jpeg' | 'png' | 'webp';
}

export type UploadImageManifest = Record<string, UploadImageInfo>;

/** Widths to generate for an original of the given width. */
export function widthsFor(originalWidth: number): number[] {
  const widths = variantWidths.filter((width) => width < originalWidth) as number[];
  widths.push(Math.min(originalWidth, variantWidths[variantWidths.length - 1]));
  return [...new Set(widths)].sort((a, b) => a - b);
}

/** Preview image for social media (Open Graph): 1.91:1, at most 1200 × 630. */
export const shareImageMaxWidth = 1200;
const shareImageRatio = 1200 / 630;

/** Size of the share image for an original; never larger than the original. */
export function shareImageSize(info: UploadImageInfo): { width: number; height: number } {
  const width = Math.min(shareImageMaxWidth, info.width, Math.floor(info.height * shareImageRatio));
  return { width, height: Math.round(width / shareImageRatio) };
}

/** Public URL of the share image, e.g. /_img/hasen-1a2b3c4d-share.jpg */
export const shareImageUrl = (src: string, info: UploadImageInfo) =>
  variantUrl(src, info, 0, 'jpeg').replace(/-0\.jpg$/, '-share.jpg');

/** Public URL of one variant, e.g. /_img/hasen-1a2b3c4d-960.webp */
export function variantUrl(src: string, info: UploadImageInfo, width: number, format: string) {
  const baseName = src
    .split('/')
    .pop()!
    .replace(/\.[^.]+$/, '');
  const extension = format === 'jpeg' ? 'jpg' : format;
  return `/${variantDirectory}/${baseName}-${info.hash}-${width}.${extension}`;
}
