// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import preact from '@astrojs/preact';
import netlify from '@astrojs/netlify';

import sitemap from '@astrojs/sitemap';

export default defineConfig({
    site: 'https://tejiendosue-os.netlify.app',
  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [preact(), sitemap()],

adapter: netlify({
  devFeatures: {
    environmentVariables: false,
    images: false,
    edgeFunctions: false
  }
})
});