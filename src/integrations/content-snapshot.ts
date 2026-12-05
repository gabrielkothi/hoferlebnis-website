/**
 * Astro integration: runs the queries of all editable regions (single documents and
 * the offer, event and album lists) at build time and writes the results to
 * src/generated/content-snapshot.json (see lib/content-snapshot.ts).
 */
import { mkdir, readdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import type { AstroIntegration } from 'astro';

import client from '../../tina/__generated__/client';
import {
  type ContentSnapshot,
  type QueryResult,
  snapshotKey,
  snapshotPath,
} from '../lib/content-snapshot';

async function listMarkdown(root: string, folder: string): Promise<string[]> {
  const entries = await readdir(join(root, folder));
  return entries.filter((file) => file.endsWith('.md'));
}

/** Keeps only what the island route needs (drops e.g. the `errors` field). */
const pick = ({ data, query, variables }: QueryResult): QueryResult => ({ data, query, variables });

async function buildSnapshot(root: string): Promise<ContentSnapshot> {
  const snapshot: ContentSnapshot = {};
  for (const relativePath of await listMarkdown(root, 'content/pages')) {
    snapshot[snapshotKey('page', relativePath)] = pick(await client.queries.page({ relativePath }));
  }
  for (const relativePath of await listMarkdown(root, 'content/offers')) {
    snapshot[snapshotKey('offer', relativePath)] = pick(
      await client.queries.offer({ relativePath }),
    );
  }
  const relativePath = 'settings.json';
  snapshot[snapshotKey('settings', relativePath)] = pick(
    await client.queries.settings({ relativePath }),
  );
  snapshot[snapshotKey('offers', 'all')] = pick(
    await client.queries.offerConnection({ first: 100 }),
  );
  snapshot[snapshotKey('events', 'all')] = pick(
    await client.queries.eventConnection({ first: 200 }),
  );
  snapshot[snapshotKey('albums', 'all')] = pick(
    await client.queries.albumConnection({ first: 100 }),
  );
  return snapshot;
}

export default function contentSnapshot(): AstroIntegration {
  return {
    name: 'content-snapshot',
    hooks: {
      'astro:config:setup': async ({ command, config, logger }) => {
        // Only needed for the deployed Worker; `astro dev` queries Tina directly.
        if (command !== 'build') return;
        const root = fileURLToPath(config.root);
        const snapshot = await buildSnapshot(root);
        const target = join(root, snapshotPath);
        await mkdir(dirname(target), { recursive: true });
        await writeFile(target, `${JSON.stringify(snapshot)}\n`);
        logger.info(`${Object.keys(snapshot).length} Inhalte für den visuellen Editor gesichert`);
      },
    },
  };
}
