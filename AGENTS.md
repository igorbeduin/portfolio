# portfolio (igorbeduin.com)

Portfólio pessoal do Igor Beduin, engenheiro de front-end. Site **100% estático** (Astro),
servido por um Worker só com Static Assets em `https://igorbeduin.com`.

## Onde ficam as coisas

| O quê                                                           | Onde                                                               |
| --------------------------------------------------------------- | ------------------------------------------------------------------ |
| Rastreador de tarefas, decisões, referências, perfil com fontes | Notion "Portfólio dev — igorbeduin.com" (não usamos GitHub Issues) |
| Skill de contexto do projeto                                    | `portfolio-igor` (hub Sundo)                                       |
| Todo o texto do site (pt-BR e en)                               | `src/content.ts`                                                   |
| Prints dos trabalhos e seus `alt`                               | `src/assets/work/`, `src/data/work-images.ts`                      |
| Design (tokens, modo, decisões visuais)                         | `DESIGN.md`                                                        |
| Decisões de arquitetura                                         | `docs/architecture/`                                               |
| Deploy, domínio, headers                                        | `docs/deploy/README.md`, `wrangler.jsonc`, `public/_headers`       |

## Comandos

```bash
npm run build          # astro build + PDFs do currículo (scripts/cv-pdf.ts)
npm run check          # biome + astro check + contraste
npm run lighthouse     # gate: 100 nas 4 categorias, mobile e desktop, mediana de 5 (rodar depois do build)
NODE_OPTIONS=--dns-result-order=ipv4first node_modules/.bin/wrangler deploy   # só com OK do dono
```

Julgue cada comando pelo `; echo "exit=$?"`, nunca pela saída vazia. Nunca use `npx`; use
`node_modules/.bin/<ferramenta>`. `biome check --write --unsafe` só em arquivo recém-escrito.

## Regras

1. **Estático sempre.** Sem adapter, sem SSR, sem backend. Se algo parecer exigir backend,
   pare e leve a proposta ao dono antes (ADR 001).
2. **Lighthouse 100 x4 é gate.** Mudança que derruba qualquer categoria abaixo de 100 no
   celular ou no desktop não está pronta. Meça, não suponha. A imagem do LCP nunca é
   `loading=lazy`; o LCP hoje é texto (o nome no topo).
3. **Nenhum fato inventado.** Todo fato sobre o Igor (empresas, datas, números, projetos) tem
   fonte registrada no Notion. Números de empregos fechados: só os que já são públicos no
   LinkedIn dele. Texto novo sobre trabalho passa pelo OK do dono.
4. **pt-BR e en com o mesmo conteúdo.** Toda mudança de texto vale para as duas línguas.
   hreflang recíproco e `x-default` em `Base.astro`.
5. **Zero JavaScript no cliente por padrão.** Interação nova pede justificativa no `DESIGN.md`
   e respeita `prefers-reduced-motion`.
6. **Sem scripts ou fontes de terceiros.** Tudo servido do próprio domínio (CSP em `_headers`).
7. **Deploy só com OK explícito do dono no chat.**

## Commits

Português, imperativo, curto. Uma mudança por commit.
