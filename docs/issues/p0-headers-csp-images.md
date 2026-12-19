<!--
title: "security: hardening de headers (CSP/HSTS) e allowlist do otimizador de imagens"
labels: security, performance, priority:p0
milestone: v0.2 — Segurança & Confiabilidade
-->

## Contexto

A aplicação não define nenhum header de segurança e libera **qualquer host HTTP/HTTPS** no `next/image`. O otimizador embutido passa a funcionar como proxy de imagem para URLs arbitrárias — inclusive vindas de conteúdo do banco (`FeaturedProject.imageUrl`).

## Evidências

- `next.config.ts:4-37` — `remotePatterns` com `hostname: "**"` para `https` **e** `http`; sem `headers()`.
- `next.config.ts:38-40` — `experimental: {}` vazio (sem `poweredByHeader: false`).
- `src/app/layout.tsx:53` — `dangerouslySetInnerHTML` com CSS de tema (origem confiável, mas exige CSP coerente).
- `src/app/agendar/page.tsx:4` — embed do Cal.com injeta script/iframe de terceiro.
- `src/app/projetos/page.tsx:90-104` — `imageUrl` do banco é usada quase crua após normalização.

## Impacto

- SSRF parcial e abuso do otimizador (`/_next/image?url=...`) para consumir banda/cota e mascarar tráfego.
- Sem CSP/XFO, qualquer XSS futuro (ou dependência comprometida) fica sem contenção.
- Sem HSTS/`nosniff`/`Referrer-Policy`, o navegador fica exposto a downgrade e vazamento de referrer.
- `X-Powered-By: Next.js` facilita fingerprinting.

## Proposta

1. `headers()` em `next.config.ts` (ou middleware com nonce) cobrindo:
   - `Content-Security-Policy` com `script-src`/`frame-src` para Cal.com, `style-src 'unsafe-inline'` só se necessário;
   - `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`;
   - `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` mínima;
   - `X-Frame-Options: DENY` + `frame-ancestors 'none'`.
2. `poweredByHeader: false`.
3. `images.remotePatterns` com allowlist explícita (`avatars.githubusercontent.com`, `raw.githubusercontent.com`, host do storage/CDN) e `dangerouslyAllowSVG: false`.
4. Validar no servidor que `imageUrl` pertence à allowlist antes de renderizar; cair em fallback local quando não pertencer.

## Tarefas

- [ ] Implementar CSP (start em `Content-Security-Policy-Report-Only`, coletar violações, depois enforce)
- [ ] Adicionar os demais headers e desabilitar `X-Powered-By`
- [ ] Restringir `remotePatterns` e validar `imageUrl` na origem
- [ ] Teste de integração: host não listado retorna 400 no otimizador
- [ ] Documentar a política em `docs/security.md`

## Critérios de aceite

- [ ] `curl -I` mostra CSP, HSTS, `nosniff`, `Referrer-Policy` e `X-Frame-Options`
- [ ] `/_next/image?url=https://example.com/x.png` responde `400`
- [ ] Cal.com e imagens legítimas continuam funcionando sem violação de CSP
- [ ] Security headers scanner (securityheaders.com ou similar) ≥ A

## Fora de escopo

- WAF/CDN dedicado
- Revisão de dependências (pode virar Dependabot + `pnpm audit` no CI)

## Riscos e rollback

CSP mal calibrada quebra Cal.com, fontes e estilos inline. Entregar em Report-Only com coleta por uma semana e rollback imediato via config.
