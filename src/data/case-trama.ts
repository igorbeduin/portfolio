// Metadados do estudo de caso do trama: og:image (print do Grafo da demo) e JSON-LD da página.
import { getImage } from 'astro:assets';
import grafoDesktop from '../assets/trama/grafo-1440.png';
import { caseTrama, type Locale, tramaDemo } from '../content.ts';

const fallback = new URL('https://igorbeduin.com');

export async function caseOgImage(site: URL | undefined): Promise<string> {
  const img = await getImage({ src: grafoDesktop, format: 'jpeg', width: 1200, quality: 80 });
  return new URL(img.src, site ?? fallback).href;
}

export function caseJsonLd(locale: Locale, site: URL | undefined): Record<string, unknown> {
  const c = caseTrama[locale];
  const base = site ?? fallback;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: c.meta.title,
    description: c.meta.description,
    url: new URL(c.path, base).href,
    inLanguage: c.lang,
    author: { '@type': 'Person', name: 'Igor Beduin', url: new URL('/', base).href },
    about: {
      '@type': 'SoftwareApplication',
      name: 'trama',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Web',
      url: tramaDemo,
    },
  };
}
