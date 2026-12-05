// @ts-check
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import tina from '@tinacms/astro/integration';
import { defineConfig } from 'astro/config';

import contentSnapshot from './src/integrations/content-snapshot.ts';
import uploadImages from './src/integrations/upload-images.ts';

// Pages are prerendered. Only /tina-island/[name] runs on demand in the
// Cloudflare Worker, so visual editing works in the admin.
export default defineConfig({
  site: 'https://www.hoferlebnis.at',
  output: 'static',
  // The site uses no sessions. Without this, the Cloudflare adapter adds a KV binding
  // that preview builds cannot provision ("must have a namespace_id").
  session: false,
  adapter: cloudflare({
    // Prerendered pages load their content through the Tina client at build time,
    // which is more reliable in Node than in workerd.
    prerenderEnvironment: 'node',
    imageService: 'compile',
  }),
  integrations: [
    tina(),
    contentSnapshot(),
    uploadImages(),
    sitemap({
      filter: (page) => !page.includes('/kontakt/danke') && !page.includes('/tina-island'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    ssr: {
      noExternal: ['@tinacms/astro', '@tinacms/bridge'],
    },
    build: {
      rollupOptions: {
        onwarn(warning, warn) {
          // Known, harmless warning from Tina's generated files
          if (
            warning.code === 'UNUSED_EXTERNAL_IMPORT' &&
            warning.exporter === 'tinacms/dist/client'
          ) {
            return;
          }
          warn(warning);
        },
      },
    },
  },
});
