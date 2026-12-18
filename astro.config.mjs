import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.greensquare.ai',
  integrations: [react(), mdx(), sitemap({ filter: (page) => !page.includes('/frame-storyboard/') })],
  redirects: {
    '/decision-frame': '/free',
    '/evidence': '/examples',
    /* The research page was cut on 18 December 2026; page 6 of the Frame Free PDF links to it. */
    '/research': '/examples',
    '/pricing': '/pro',
    '/product': '/free',
  },
});
