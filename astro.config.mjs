// @ts-check
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';
import tina from '@tinacms/astro/integration';
import { defineConfig } from 'astro/config';

// Seiten werden statisch gebaut. Nur die Bearbeiten-Route /tina-island/[name]
// läuft auf Anfrage (Cloudflare Worker), damit das visuelle Bearbeiten im Admin funktioniert.
export default defineConfig({
  site: 'https://www.hoferlebnis.at',
  output: 'static',
  adapter: cloudflare({
    // Statische Seiten holen ihre Inhalte beim Build über den Tina-Client.
    // Das läuft in Node zuverlässiger als in workerd.
    prerenderEnvironment: 'node',
    imageService: 'compile',
  }),
  integrations: [tina()],
  vite: {
    plugins: [tailwindcss()],
    ssr: {
      noExternal: ['@tinacms/astro', '@tinacms/bridge'],
    },
    build: {
      rollupOptions: {
        onwarn(warning, warn) {
          // Bekannte, harmlose Warnung aus den von Tina erzeugten Dateien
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
