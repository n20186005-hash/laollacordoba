import { defineConfig } from 'astro/config';
import { writeFile } from 'node:fs/promises';
import tailwindcss from '@tailwindcss/vite';

const site = 'https://laollacordoba.com';
const sitemap = {
  name: 'la-olla-sitemap',
  hooks: {
    'astro:build:done': async ({ dir, pages }) => {
      const paths = pages.map(({ pathname }) => pathname).filter((path) =>
        /^(es|en|it|zh)\/(?:$|la-cumbrecita\/$|nearby\/[^/]+\/$)/.test(path),
      );
      const entries = paths.sort().map((path) =>
        `  <url><loc>${new URL(path, site).href}</loc></url>`,
      );
      await writeFile(new URL('sitemap.xml', dir), [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...entries,
        '</urlset>',
        '',
      ].join('\n'));
    },
  },
};

export default defineConfig({
  output: 'static',
  site,
  integrations: [sitemap],
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'es',
    locales: ['zh', 'en', 'it', 'es'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
