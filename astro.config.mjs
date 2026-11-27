// @ts-check
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Site 100% estático (ADR 001): nenhum adapter, nenhum SSR. O build gera HTML em dist/ e o
// Worker só serve esses arquivos como Static Assets.
export default defineConfig({
  site: 'https://igorbeduin.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // CSS inline: nenhuma folha de estilo bloqueando a primeira pintura.
    inlineStylesheets: 'always',
    format: 'directory',
  },
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/cv'),
      i18n: { defaultLocale: 'pt', locales: { pt: 'pt-BR', en: 'en' } },
    }),
  ],
  devToolbar: { enabled: false },
});
