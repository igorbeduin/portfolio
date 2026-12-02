// Lighthouse local no build estático (dist/), mobile e desktop, em cada página de PAGES. Orçamento: 100 em Desempenho,
// Acessibilidade, Boas práticas e SEO; qualquer nota abaixo disso sai com código 1.
// Como no Lighthouse CI, cada formato roda RUNS vezes e vale a rodada mediana (por nota de
// desempenho): uma tarefa longa do próprio Chrome numa rodada isolada não reprova.
// Serve o dist/ sozinho (porta 8790) e usa o Chromium do Playwright. Rode depois do build.
// Uso: npm run lighthouse   (relatórios em lighthouse-reports/)

import { mkdirSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import { serve } from './serve.ts';

const PORT = 8790;
const base = `http://127.0.0.1:${PORT}`;
const CATEGORIES = ['performance', 'accessibility', 'best-practices', 'seo'] as const;
const BUDGET = 1; // 100
const RUNS = 5;

const server = await serve('dist', PORT);
const stopServer = () => server.close();

// Páginas medidas: as duas línguas da home. O resumo da home pt (mobile) vai para o rodapé.
const PAGES = ['/', '/en/', '/projetos/trama/', '/en/projects/trama/'];
const summary: Record<string, unknown> = {};

let failed = false;
try {
  mkdirSync('lighthouse-reports', { recursive: true });
  const chrome = await chromeLauncher.launch({
    chromePath: chromium.executablePath(),
    chromeFlags: ['--headless=new'],
  });
  try {
    // Rodada descartada: a primeira navegação num Chrome recém-aberto paga a inicialização dele.
    await lighthouse(`${base}/`, {
      port: chrome.port,
      logLevel: 'error',
      onlyCategories: ['performance'],
    });
    for (const page of PAGES) {
      const url = `${base}${page}`;
      const slug = page === '/' ? 'pt' : page.replaceAll('/', '');
      for (const [form, config] of [
        ['mobile', undefined],
        ['desktop', desktopConfig],
      ] as const) {
        const name = `${slug}-${form}`;
        const runs = [];
        for (let i = 0; i < RUNS; i++) {
          const r = await lighthouse(
            url,
            {
              port: chrome.port,
              output: ['html', 'json'],
              logLevel: 'error',
              onlyCategories: [...CATEGORIES],
            },
            config
          );
          if (!r) {
            throw new Error('lighthouse sem resultado');
          }
          runs.push(r);
        }
        runs.sort(
          (a, b) =>
            (a.lhr.categories.performance?.score ?? 0) - (b.lhr.categories.performance?.score ?? 0)
        );
        const result = runs[Math.floor(runs.length / 2)];
        if (!result) {
          throw new Error('lighthouse sem resultado');
        }
        console.log(
          `${name}: desempenho por rodada ${runs.map((r) => Math.round((r.lhr.categories.performance?.score ?? 0) * 100)).join(', ')}`
        );
        const [htmlReport, jsonReport] = result.report as string[];
        writeFileSync(`lighthouse-reports/${name}.html`, htmlReport ?? '');
        writeFileSync(`lighthouse-reports/${name}.json`, jsonReport ?? '');
        const scores = CATEGORIES.map((id) => {
          const score = result.lhr.categories[id]?.score ?? 0;
          return { id, score };
        });
        console.log(
          `${name}: ${scores.map((s) => `${s.id} ${Math.round(s.score * 100)}`).join(', ')}`
        );
        summary[name] = Object.fromEntries(scores.map((s) => [s.id, Math.round(s.score * 100)]));
        for (const s of scores.filter((x) => x.score < BUDGET)) {
          failed = true;
          const audits = result.lhr.categories[s.id]?.auditRefs ?? [];
          for (const ref of audits) {
            const audit = result.lhr.audits[ref.id];
            if (ref.weight > 0 && audit && audit.score !== null && audit.score < 1) {
              console.log(`  ${s.id}: ${audit.id} (${audit.score}) ${audit.title}`);
            }
          }
        }
      }
    }
  } finally {
    chrome.kill();
  }
} finally {
  stopServer();
}

// Grava a medição da home pt (mobile) para o rodapé do site, só quando tudo passou.
if (!failed && summary['pt-mobile']) {
  writeFileSync(
    'src/data/lighthouse.json',
    `${JSON.stringify({ result: { measuredAt: new Date().toISOString(), scores: summary['pt-mobile'] }, all: summary }, null, 2)}\n`
  );
}

console.log(
  failed ? 'FALHA: abaixo de 100 (ver lighthouse-reports/)' : 'ok: 100 em todas as categorias'
);
process.exit(failed ? 1 : 0);
