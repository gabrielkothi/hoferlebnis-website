import { defineConfig } from 'tinacms';

import { albums } from './collections/albums';
import { events } from './collections/events';
import { offers } from './collections/offers';
import { pages } from './collections/pages';
import { settings } from './collections/settings';

// Branch the admin saves to. On Cloudflare Workers Builds the branch is WORKERS_CI_BRANCH.
const branch =
  process.env.TINA_BRANCH || process.env.WORKERS_CI_BRANCH || process.env.GITHUB_BRANCH || 'main';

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
