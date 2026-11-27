// Gera os PDFs do currículo a partir das páginas /cv/ e /en/cv/ do build.
// Roda no fim do `npm run build`. Saída: dist/igor-beduin-curriculo.pdf e dist/igor-beduin-resume.pdf.
import { chromium } from '@playwright/test';
import { serve } from './serve.ts';

const PORT = 8791;
const server = await serve('dist', PORT);
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  for (const [path, out] of [
    ['/cv/', 'dist/igor-beduin-curriculo.pdf'],
    ['/en/cv/', 'dist/igor-beduin-resume.pdf'],
  ] as const) {
    await page.goto(`http://127.0.0.1:${PORT}${path}`, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
    console.log(`pdf: ${out}`);
  }
} finally {
  await browser.close();
  server.close();
}
