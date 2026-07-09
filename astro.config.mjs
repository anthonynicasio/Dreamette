// @ts-check
import { defineConfig } from 'astro/config';

import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  // Placeholder domain: update when the real domain is purchased.
  site: 'https://dreamettedinsmore.example.com',
  trailingSlash: 'ignore',
  integrations: [sitemap(), icon()],
});
