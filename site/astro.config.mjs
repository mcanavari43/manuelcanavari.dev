// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://manuelcanavari.dev',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    locales: ['es', 'it', 'en'],
    defaultLocale: 'es',
    routing: {
      prefixDefaultLocale: true,
      // The root redirect is handled by src/pages/index.astro so it also works
      // on a plain static host (meta refresh + canonical link).
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      // Keep the 404 pages and the root redirect out of the sitemap.
      filter: (page) => !/\/404\/?$/.test(page) && page !== 'https://manuelcanavari.dev/',
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es', it: 'it', en: 'en' },
      },
    }),
  ],
});
