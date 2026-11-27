# ADR 001: site 100% estático em Astro, servido por Worker com Static Assets

## Contexto

O dono mantém o site sozinho e quer Lighthouse 100 nas quatro categorias. Diferente do
gabi.archive (mídia dinâmica, admin, R2), aqui o conteúdo muda pouco e vive no repositório.

## Decisão

Astro com `output: 'static'`, sem adapter. O build gera `dist/`, servido por um Worker só com
`assets` em `igorbeduin.com` (`custom_domain`), `workers_dev` e `preview_urls` desligados.
Conteúdo em `src/content.ts`; imagens otimizadas no build (AVIF e WebP). Currículo em PDF
gerado no build a partir de `/cv/`.

## Consequências

- Sem servidor para manter nem segredo para guardar. Deploy é subir arquivos.
- Qualquer página dinâmica (formulário, busca, painel) exige nova decisão com o dono antes.

## Estado da implementação

- 2026-11-27: v0 com home pt/en, currículo, gate de Lighthouse local.
