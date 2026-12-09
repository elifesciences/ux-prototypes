import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { fileURLToPath } from 'node:url';
import { DS_MODE } from './ds.config.mjs';

const dsPath = fileURLToPath(
  new URL(DS_MODE === 'frozen' ? './_ds/' : '../journal-design-system/', import.meta.url)
);

export default defineConfig({
  site: 'https://elifesciences.github.io',
  base: '/ux-prototypes/about-pages-2026-v3',
  integrations: [react()],
  server: { port: 4323 },
  devToolbar: { enabled: false },
  vite: {
    resolve: {
      alias: { '@ds': dsPath },
      // DS files live outside this project; resolve React from here.
      dedupe: ['react', 'react-dom'],
    },
    server: { fs: { allow: ['.', dsPath] } },
  },
});
