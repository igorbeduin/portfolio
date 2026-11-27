# Deploy

- Worker `portfolio` (só Static Assets), conta `370d5c101aea1e534bbffe2ef0c7850c`.
- Domínio `igorbeduin.com` (zona `1cab3800a04b82cd2fc99b0969053c7f`), ligado por
  `routes[].custom_domain` no `wrangler.jsonc`. O primeiro deploy cria o Custom Domain.
- Headers e cache em `public/_headers`. 404 em `src/pages/404.astro`.

## Como publicar (só com OK do dono)

```bash
npm run build ; echo "exit=$?"
npm run lighthouse ; echo "exit=$?"
NODE_OPTIONS=--dns-result-order=ipv4first node_modules/.bin/wrangler deploy ; echo "exit=$?"
```

Sem GitHub Actions por enquanto. O Node desta máquina dá timeout em IPv6; por isso o
`ipv4first`. Depois do deploy, medir o Lighthouse no ar e registrar no Notion.
