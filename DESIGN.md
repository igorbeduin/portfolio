# Design

## Product and audience

- What it is: portfólio pessoal do Igor Beduin, engenheiro de front-end.
- Who uses it: clientes de sites sob medida (artistas, estúdios, galerias, projetos culturais,
  inclusive em Portugal), recrutadores e quem a Gabi indica. Celular e desktop.
- Primary job: provar, em poucos segundos, que o Igor constrói com rigor e sabe criar, mesmo
  sem poder mostrar o código dos empregos.

## Mode

- Expressive (portfólio). O currículo (`/cv`) é restrained, feito para imprimir.

## Content sources

- `src/content.ts`, com fontes no Notion. Prints reais em `src/assets/work`.
- Estudo de caso do trama (`/projetos/trama`, `/en/projects/trama`): texto em `caseTrama` no
  `content.ts`, com fonte nos ADRs do repositório privado; vídeo e prints em `src/assets/trama`,
  feitos só da demo pública de dados fictícios (originais em `assets-src/trama-demo/` do projeto).
- Missing: prints de trama e alfred (privados), vídeo de navegação do gabi.archive, foto do
  Igor (não decidida).

## Concept

- **Ficha técnica de galeria.** A página é a parede; cada trabalho ganha uma etiqueta branca
  como as de museu: título em itálico, ano, o que é, "Técnica" (stack e materiais) e notas.
  Fala a língua de quem trabalha com arte e transforma engenharia em "materiais e técnica".
- Um único elemento ousado: o nome enorme na abertura, com a ficha do próprio Igor ao lado.
- A página de case repete a abertura (título grande e ficha técnica ao lado), depois um vídeo
  nativo (`<video controls preload="none">`, nada baixa antes do clique, nada toca sozinho) e
  o texto em blocos. Os diagramas são listas ordenadas em HTML com setas em CSS, sem imagem.

## Tokens

- Color: wall `#eceeea`, paper `#ffffff`, ink `#16264a`, muted `#4b5567`, accent `#2343b8`,
  rule `#c9cdc6`. Pares conferidos por `npm run check:contrast` (todos ≥ 6.4:1).
- Type: Schibsted Grotesk Variable (self-hosted, latin preload), uma família só. Escala fluida
  `--step--1` a `--step-2` e `--step-hero`; corpo 1.55.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (`--s-1` a `--s-10`).
- Radius and shadow: sem raio. Sombra das etiquetas em três camadas, luz de cima à esquerda,
  tingida com o verde-cinza da parede.
- Motion: só view transitions nativas entre páginas (zero JS), desligadas em reduced motion.

## Rejected

- Mundo 3D/WebGL na home: custa o Lighthouse 100 e não serve o cliente (fica para um /lab).
- Cards arredondados, eyebrows em caixa alta, numeração 01/02/03 sem sequência real.

## Decision log

| Date       | Decision                                  | Why                                             |
| ---------- | ----------------------------------------- | ----------------------------------------------- |
| 2026-11-27 | Conceito "ficha técnica de galeria" na v0 | Público imediato é uma galeria (A Leste, Porto) |
| 2026-11-27 | Uma família tipográfica, sem raio         | Menos bytes, mais personalidade na tipografia   |
| 2026-12-02 | Case do trama como página avulsa no v0    | URL logo, para o link da demo (PORT-25)         |
| 2026-12-02 | Vídeo só em MP4                           | O WebM saiu maior (711 kB contra 513 kB)        |
