# Backlog — issues ainda não detalhadas

Itens identificados na análise do sistema que ainda **não** foram escritos em formato completo.
Cada linha já traz evidência suficiente para virar uma issue. Prioridade entre parênteses.

## Domínio e dados

1. **(P1) Contratos: numeração, assinatura e UI incompleta**
   `src/lib/db/queries.ts:65-66` gera `contractNumber` com `count()+1` (corrida + violação de `@unique`);
   `src/components/SignaturePad.tsx` nunca persiste a assinatura; `src/app/contratos/page.tsx:651` exibe `***`
   enquanto o valor real vaza pela action; botões "Ver contrato"/"Baixar PDF" (`:664-669`) são mortos;
   mobile só mostra aviso (`:144-153`) e duplica o formulário (`:689-792`).
   *Aceite:* sequência atômica, assinatura + hash + timestamp salvos, PDF real ou botão removido,
   uma única árvore responsiva.
   `labels: bug, data, priority:p1`

2. **(P1) Modelagem: tipos, índices e clients duplicados**
   Datas/valores como `String` e listas como JSON serializado (`prisma/schema/schema.prisma:48-62`, `99`, `210-219`);
   sem índice em `order`/`date`; `rating` sem constraint 0–5 (`:82`); `User`/`Post` mortos (`:11-29`);
   dois `PrismaClient`/pools para o mesmo banco (`src/lib/db/index.ts` e `src/lib/db/services-index.ts`);
   seed não idempotente (`prisma/seed.ts` sem `deleteMany`/`upsert`).
   *Aceite:* `DateTime`/`Decimal`/`Json`, índices, client único multi-schema, seed reexecutável.
   `labels: data, priority:p1`

3. **(P2) Migrações: nome enganoso e histórico**
   `prisma/migrations/20260617180000_add_certificates/migration.sql` cria 13 tabelas, não só certificados;
   migrações futuras perdem rastreabilidade. *Aceite:* migração documentada no README e convenção de nomes.
   `labels: data, dx, priority:p2`

## Interface, i18n e acessibilidade

4. **(P1) i18n: bundle, paridade e datas**
   8 locales importados eagerly no bundle client (`src/lib/i18n/index.tsx:4-11,38-47`, ~3.200 linhas);
   `as unknown as Translations` esconde chaves faltantes; `formatDate` fixo em `pt-BR` (`src/lib/utils.ts:10`);
   textos pt hardcoded em `Navbar.tsx:136-200`, `newsletter/page.tsx:53`, `contratos/page.tsx`,
   `privacy/page.tsx`; sem rota por locale/`hreflang`.
   *Aceite:* carregar só o locale ativo, teste de paridade de chaves, datas por locale, `lang`/`hreflang` corretos.
   `labels: i18n, performance, priority:p1`

5. **(P2) Navbar e command palette**
   `src/components/Navbar.tsx:62-64` retorna `null` até o mount (CLS + nav ausente no HTML);
   menu mobile sem `aria-controls`, sem focus trap, sem fechar com `Esc`;
   `src/components/CommandDialogDemo.tsx:56` usa `Ctrl+J` enquanto README e UI anunciam `Ctrl+K`.
   *Aceite:* nav estável no SSR, acessível por teclado, atalho documentado = implementado.
   `labels: a11y, bug, priority:p2`

6. **(P2) Acessibilidade de formulários e animações**
   Sem `aria-live`/`aria-describedby` nos erros (`contatos/proposta/page.tsx:260-272`); `img` cru e canvas sem
   alternativa por teclado (`SignaturePad.tsx:46`); animações sem `prefers-reduced-motion` (`globals.css:159-211`);
   contraste dos temas sazonais não validado (`src/lib/themes/registry.ts`).
   *Aceite:* axe sem violações críticas nas rotas principais, motion reduzido respeitado.
   `labels: a11y, priority:p2`

7. **(P2) Conteúdo quebrado ou fictício**
   `/cv` aponta para PDFs inexistentes em `public/` e mostra instrução de dev na UI (`src/app/cv/page.tsx:31`);
   `/papers` vazio (`src/app/papers/page.tsx:25-39`); `/event/convide-me` "envia" com `setTimeout`
   (`:55`) e exibe toast de sucesso falso; `/privacy` em inglês prometendo conta/assinatura/cobrança
   inexistentes; `/design`, `/setup` e `/pagamentos` possivelmente indexáveis sem intenção.
   *Aceite:* nenhum placeholder visível em produção; remover ou implementar; política coerente com o que é coletado.
   `labels: content, bug, priority:p2`

## Operação, segurança e documentação

8. **(P1) Observabilidade ausente**
   Sem Sentry/OTel; 31 `console.*`; `window.gtag?.()` é chamado em 6 pontos mas **não existe script do GA**
   (busca por `googletagmanager` retorna zero) → eventos de conversão são descartados silenciosamente.
   *Aceite:* analytics inicializado (GA4/Plausible/Vercel) ou chamadas removidas; captura de erro client/server.
   `labels: dx, priority:p1`

9. **(P2) Higiene do repositório**
   `.gitignore` ignora `/src/generated/prisma`, mas o output real é `prisma/generated` → **36 arquivos** do client
   versionados; `bun.lock` **e** `pnpm-lock.yaml`; sem `engines`/`.nvmrc`; `@calcom/embed-react` e
   `react-syntax-highlighter` (usados em produção) em `devDependencies`; `@polar-sh/nextjs` e `sqlite3` sem uso;
   `src/database/sqlite.db` binário versionado; `.agents/skills/**` (55 arquivos), `.codex`, `.cursor`, `.gemini`,
   `.vscode`, `.zed`, `opencode.json`, `skills-lock.json`, `config/mcporter.json` e `index.json` versionados.
   *Aceite:* caminho corrigido, gerados fora do índice, um gerenciador só, deps corretas, configs de agente fora do repo.
   `labels: dx, priority:p2`

10. **(P2) Deploy e build**
    `package.json:22` executa `prisma migrate deploy` em **todo** build da Vercel (migração quebrada derruba deploy sem rollback);
    `pages:deploy` (`wrangler pages deploy .next`) não funciona para Next 16 SSR; `wrangler.toml` sem adapter;
    `next.config.ts:26-31` já cobre imagens, mas não há estratégia de cache/CDN.
    *Aceite:* migrações em job separado e idempotente, Cloudflare removido ou migrado para OpenNext, envs por ambiente.
    `labels: ci, dx, priority:p2`

11. **(P2) README e onboarding**
    `README.md` descreve Next 15.3.8, React 19.0.0, SQLite "sem ORM", "nenhuma variável de banco em produção",
    `src/interface/` (não existe) e auth ativo (removida). Manda `cp .env.example .env.local`, mas `.env.example`
    não existe. `pnpm lint` está quebrado. *Aceite:* README espelha `package.json`/schema atuais, seção de env completa,
    setup validado do zero em máquina limpa.
    `labels: documentation, dx, priority:p2`

12. **(P3) Testes de contrato visual e regressão de tema**
    Storybook tem 14 stories, mas nenhuma roda no CI; temas sazonais (`natal`, `halloween`, +2) não têm teste
    de snapshot/contraste. *Aceite:* stories obrigatórias no CI com Chromatic ou `vitest` browser mode.
    `labels: testing, a11y, priority:p3`
