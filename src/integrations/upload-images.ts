/**
 * Astro integration: responsive images for files in public/uploads.
 *
 * - astro:config:setup → writes src/generated/upload-images.json (size + hash of every upload)
 * - astro:build:done   → writes AVIF/WebP variants, a fallback and a share image to <client>/_img/
 */
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import type { AstroIntegration } from 'astro';
import sharp from 'sharp';

import {
  manifestPath,
  type UploadImageInfo,
  type UploadImageManifest,
  variantDirectory,
  variantFormats,
  shareImageSize,
  shareImageUrl,
  variantUrl,
  widthsFor,
} from '../lib/image-variants';

const uploadsDirectory = 'public/uploads';
const supportedExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif']);

async function listUploads(root: string): Promise<string[]> {
  try {
    const entries = await readdir(join(root, uploadsDirectory), { recursive: true });
    return entries.filter((file) => supportedExtensions.has(extname(file).toLowerCase()));
  } catch {
    return [];
  }
}

async function readInfo(file: Buffer, extension: string): Promise<UploadImageInfo> {
  const metadata = await sharp(file).rotate().metadata();
  const fallbackFormat = extension === '.png' ? 'png' : extension === '.webp' ? 'webp' : 'jpeg';
  return {
    // autoOrient: width/height as displayed, after applying EXIF rotation from phone photos
    width: metadata.autoOrient?.width ?? metadata.width ?? 0,
    height: metadata.autoOrient?.height ?? metadata.height ?? 0,
    hash: createHash('sha256').update(file).digest('hex').slice(0, 8),
    fallbackFormat,
  };
}

async function buildManifest(root: string): Promise<UploadImageManifest> {
  const manifest: UploadImageManifest = {};
  for (const relativePath of await listUploads(root)) {
    const file = await readFile(join(root, uploadsDirectory, relativePath));
    const src = `/uploads/${relativePath.split('\\').join('/')}`;
    manifest[src] = await readInfo(file, extname(relativePath).toLowerCase());
  }
  return manifest;
}

export default function uploadImages(): AstroIntegration {
  let root = '';
  let clientDirectory: URL | undefined;
  let manifest: UploadImageManifest = {};

  return {
    name: 'upload-images',
    hooks: {
      'astro:config:setup': async ({ config, logger }) => {
        root = fileURLToPath(config.root);
        manifest = await buildManifest(root);
        const target = join(root, manifestPath);
        await mkdir(dirname(target), { recursive: true });
        await writeFile(target, `${JSON.stringify(manifest, null, 2)}\n`);
        logger.info(`${Object.keys(manifest).length} hochgeladene Bilder erfasst`);
      },
      'astro:config:done': ({ config }) => {
        clientDirectory = config.build.client;
      },
      'astro:build:done': async ({ logger }) => {
        if (!clientDirectory) return;
        const outputRoot = fileURLToPath(clientDirectory);
        await mkdir(join(outputRoot, variantDirectory), { recursive: true });
        let count = 0;
        for (const [src, info] of Object.entries(manifest)) {
          const original = await readFile(join(root, 'public', src));
          const widths = widthsFor(info.width);
          for (const width of widths) {
            const resized = sharp(original).rotate().resize({ width, withoutEnlargement: true });
            for (const format of variantFormats) {
              const output = join(outputRoot, variantUrl(src, info, width, format));
              await resized
                .clone()
                .toFormat(format, { quality: format === 'avif' ? 55 : 75 })
                .toFile(output);
              count++;
            }
          }
          const largest = widths[widths.length - 1];
          const fallback = join(outputRoot, variantUrl(src, info, largest, info.fallbackFormat));
          await sharp(original)
            .rotate()
            .resize({ width: largest, withoutEnlargement: true })
            .toFormat(info.fallbackFormat, { quality: 80 })
            .toFile(fallback);
          // Cropped 1.91:1 preview for Facebook, WhatsApp & co.
          const share = shareImageSize(info);
          await sharp(original)
            .rotate()
            .resize({ ...share, fit: 'cover' })
            .jpeg({ quality: 80 })
            .toFile(join(outputRoot, shareImageUrl(src, info)));
          count += 2;
        }
        logger.info(`${count} Bildvarianten erzeugt`);
      },
    },
  };
}
