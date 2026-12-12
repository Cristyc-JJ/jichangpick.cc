import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const NOINDEX_PATHS = [
  '/404',
  '/brands/guangnianti/',
  '/brands/sujie/',
  '/brands/kexinyun/',
];

export default defineConfig({
  site: 'https://jichangpick.cc',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      lastmod: new Date(),
      filter: (page) => !NOINDEX_PATHS.some((excluded) => page.includes(excluded)),
    }),
  ],
  build: {
    format: 'directory',
  },
});
