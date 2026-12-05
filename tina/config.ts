import { defineConfig } from 'tinacms';

import { albums } from './collections/albums';
import { events } from './collections/events';
import { offers } from './collections/offers';
import { pages } from './collections/pages';
import { settings } from './collections/settings';

// Branch the admin reads from and saves to. Always main: editors change the live site,
// previews of other branches are built from their own files (see scripts/build.mjs).
const branch = process.env.TINA_BRANCH || 'main';

export default defineConfig({
  branch,
  // Only needed with Tina Cloud (phase 4). Local mode works without them.
  clientId: process.env.TINA_CLIENT_ID || null,
  token: process.env.TINA_TOKEN || null,
  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
  },
  media: {
    tina: {
      mediaRoot: 'uploads',
      publicFolder: 'public',
    },
    // Only photos; no SVG (can contain scripts) and no other file types.
    accept: ['jpg', 'jpeg', 'png', 'webp', 'avif'],
  },
  schema: {
    collections: [pages, offers, events, albums, settings],
  },
});
