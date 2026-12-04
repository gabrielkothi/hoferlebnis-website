import { defineConfig } from 'tinacms';

import { Angebote } from './collections/angebote';
import { Einstellungen } from './collections/einstellungen';
import { Fotoalben } from './collections/fotoalben';
import { Seiten } from './collections/seiten';
import { Termine } from './collections/termine';

// Branch, auf den der Admin speichert. Lokal und auf Cloudflare normalerweise "main".
const branch =
  process.env.TINA_BRANCH || process.env.WORKERS_CI_BRANCH || process.env.GITHUB_BRANCH || 'main';

export default defineConfig({
  branch,
  // Kommen erst mit Tina Cloud (Phase 4). Lokal läuft Tina ohne diese Werte.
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
  },
  schema: {
    collections: [Seiten, Angebote, Termine, Fotoalben, Einstellungen],
  },
});
