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

/** Public URL of one variant, e.g. /_img/hasen-1a2b3c4d-960.webp */
export function variantUrl(src: string, info: UploadImageInfo, width: number, format: string) {
  const baseName = src
    .split('/')
    .pop()!
    .replace(/\.[^.]+$/, '');
  const extension = format === 'jpeg' ? 'jpg' : format;
  return `/${variantDirectory}/${baseName}-${info.hash}-${width}.${extension}`;
}
