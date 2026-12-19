<!--
title: "dx(ci): lint e Biome estão quebrados e não existe pipeline de CI"
labels: dx, ci, testing, priority:p2
milestone: v0.4 — Qualidade & DX
-->

## Contexto

Hoje **não existe análise estática funcional**: `pnpm lint` falha, `biome check` falha na leitura do próprio config, não há `.github/workflows` e não há um único teste. O PR template exige "CI checks pass", mas nenhum check roda.

## Evidências

- `package.json:10` — `"lint": "next lint"`; no Next 16 o comando foi removido (`node_modules/next/dist/cli/next-lint.js` não existe). Execução real: `Invalid project directory provided, no such directory: .../lint`.
- `eslint.config.js:44-56` — `globalIgnores` inclui `**/*.ts`, `**/*.tsx`, `**/*.js` → lint ignora todo o código.
- `eslint.config.js:9-11` — requer `globals`, `eslint-plugin-react`, `@eslint/js`, que não estão em `devDependencies`.
- `biome.json:2` — schema `1.9.4`, CLI instalada `2.5.12` (`package.json:65`); falha real: "configuration schema version does not match".
- `biome.json:10` — chave `ignore` removida no Biome 2.
- `biome.json:16` — `organizeImports` removido no Biome 2.
- `.github/workflows` inexistente.
- `vitest.config.ts:12-35` — único projeto é Storybook; nenhum `*.test.ts` no repositório.
- `package.json:17` — script `playwright` sem `playwright.config.ts` nem `e2e/`.
- `.github/PULL_REQUEST_TEMPLATE.md:20` — exige CI que não existe.

## Impacto

- Erros de tipo, imports mortos e regressões entram em `main` sem barreira.
- Formatação divergente entre arquivos (tabs vs spaces, aspas) sem enforcement.
- Nenhuma garantia de que `next build` passa antes do deploy.
- "Testado manualmente" é o único critério de qualidade hoje.

## Proposta

1. Corrigir tooling:
   - `"lint": "eslint ."`, `"format": "biome check --write ."`, `"typecheck": "tsc --noEmit"`;
   - flat config com `typescript-eslint` + `eslint-config-next` (sem ignorar `*.ts/tsx`);
   - `biome migrate` e atualizar `$schema`, removendo `ignore`/`organizeImports`.
2. CI no GitHub Actions com jobs paralelos: `install (cache pnpm) → lint → typecheck → test → build`.
3. Testes: Vitest com dois projetos (`unit` em jsdom e `storybook`), Playwright com `webServer` configurado para smoke E2E (`/`, `/projetos`, `/contato/proposta`).
4. Proteção de branch: checks obrigatórios, `main` sem push direto, PR template alinhado.
5. `pnpm audit`/Dependabot como job não bloqueante no início.

## Tarefas

- [ ] Corrigir scripts e configs de lint/Biome; rodar `--write` em PR separado
- [ ] Adicionar `typescript-eslint` e remover ignores indevidos
- [ ] Criar `.github/workflows/ci.yml` com cache de pnpm e `NODE_VERSION` fixa
- [ ] Criar `playwright.config.ts` + `e2e/smoke.spec.ts`
- [ ] Configurar Vitest com projeto `unit` e meta de cobertura inicial (≥60% em `src/lib`)
- [ ] Ativar branch protection e checks obrigatórios
- [ ] Atualizar `CONTRIBUTING.md` e o PR template

## Critérios de aceite

- [ ] `pnpm lint && pnpm typecheck && pnpm biome check` passam localmente e no CI
- [ ] Pipeline roda em < 10 min e bloqueia merge em falha
- [ ] Existe pelo menos 1 teste unitário e 1 E2E rodando no CI
- [ ] `pnpm test` não tenta abrir browser sem Playwright instalado
- [ ] Documentação de setup reflete os comandos reais

## Fora de escopo

- Cobertura de 100% ou testes de contrato visual (Chromatic)
- Migração para monorepo/Turborepo

## Riscos e rollback

Ligar `--max-warnings=0` de imediato gera centenas de erros. Entregar em duas etapas: (1) configs e formatação automática, (2) regras estritas com baseline.
