import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.greensquare.ai',
  integrations: [react(), mdx(), sitemap({ filter: (page) => !/\/(frame-storyboard|confirm|unsubscribe)\//.test(page) })],
  redirects: {
    '/free': '/product',
    '/decision-frame': '/product',
    '/evidence': '/research',
    '/methodology': '/benchmark',
    '/pricing': '/pro',
    '/examples': '/case-studies',
    '/examples/strategy': '/case-studies/strategy',
    '/examples/board-paper': '/case-studies/board-paper',
    '/examples/program-delivery': '/case-studies/program-delivery',
  },
});
