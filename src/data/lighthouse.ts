// Última medição do Lighthouse (mobile, mediana) gravada pelo `npm run lighthouse`.
// O rodapé só mostra as notas quando este arquivo tem uma medição real.
import data from './lighthouse.json' with { type: 'json' };

export interface LighthouseSummary {
  measuredAt: string;
  scores: { performance: number; accessibility: number; 'best-practices': number; seo: number };
}

export const lighthouse: LighthouseSummary | null = (data as { result: LighthouseSummary | null })
  .result;
