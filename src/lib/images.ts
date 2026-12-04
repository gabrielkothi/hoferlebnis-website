/**
 * Responsive variants for images uploaded through the admin (public/uploads).
 *
 * The `upload-images` integration writes a manifest of all uploads (size and
 * content hash) before each build and generates the variant files after it.
 * This module only reads the manifest, so it also works in the Cloudflare
 * Worker that re-renders islands for the visual editor.
 */

import type { UploadImageInfo, UploadImageManifest } from './image-variants';

export * from './image-variants';

const manifests = import.meta.glob<UploadImageManifest>('/src/generated/upload-images.json', {
  eager: true,
  import: 'default',
});

/** Size and hash of an uploaded image, or undefined if unknown (e.g. new upload in dev). */
export function getUploadImageInfo(src: string): UploadImageInfo | undefined {
  const manifest = Object.values(manifests)[0];
  return manifest?.[src];
}
