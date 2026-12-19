<!--
title: "security(contratos): PII de clientes exposta e escrita sem autenticação"
labels: security, lgpd, data, priority:p0
milestone: v0.2 — Segurança & Confiabilidade
-->

## Contexto

A página `/contratos` é pública e hoje funciona como um CRUD acidental de contratos: lê e grava diretamente no Postgres. `src/lib/db/actions.ts` é um arquivo `"use server"`, então **cada export vira um endpoint público** invocável por qualquer cliente que saiba o ID da action. Não há sessão, middleware, rate limit ou checagem de papel.

## Evidências

| Local | O que mostra |
|---|---|
| `src/lib/db/actions.ts:29` | `export const fetchContracts = async () => getContracts();` |
| `src/lib/db/actions.ts:40-42` | `createContractAction` repassa o payload cru para o banco |
| `src/lib/db/queries.ts:47-49` | `getContracts()` retorna **todos** os registros |
| `src/lib/db/queries.ts:51-76` | `createContract` grava sem validação de schema |
| `src/app/contratos/page.tsx:37` | a página pública chama `fetchContracts()` |
| `src/app/contratos/page.tsx:515` | a página pública chama `createContractAction(...)` |
| `prisma/schema/schema.prisma:144-164` | modelo expõe `clientDocument`, `clientEmail`, `clientPhone`, `value` |
| `src/lib/auth.ts:2-4` | auth removida; nada protege a rota |

## Impacto

- Qualquer visitante recebe **nome, CPF/CNPJ, e-mail, telefone e valor** de todos os contratos.
- Qualquer visitante pode inserir registros arbitrários (e derrubar a numeração, ver issue de domínio de contratos).
- Exposição de dado pessoal sem base legal/controle de acesso: **LGPD Art. 6º e 46**.
- Como o repositório é público, o caminho da action e o formato do payload também são públicos.

## Proposta

1. Tirar leitura/escrita de contrato de `lib/db/actions.ts` e mover para um módulo `server-only` (`import "server-only";`) usado apenas por RSC/route handlers.
2. Exigir sessão para `/contratos` e para qualquer action de contrato (gate no middleware + checagem na action — defesa em profundidade).
3. Validar entrada com Zod no servidor (`createContractInputSchema`), com limites de tamanho e formato de documento.
4. Mascarar PII na listagem (`***.***.***-**`, `t***@dominio.com`) e nunca devolver documento completo no payload.
5. Registrar auditoria mínima (quem criou, quando) e avaliar rotação/comunicação, já que os dados podem ter sido coletados enquanto a rota estava aberta.

## Tarefas

- [ ] Criar `src/lib/db/contracts.server.ts` com `import "server-only"` e as queries de contrato
- [ ] Remover `fetchContracts` e `createContractAction` de `src/lib/db/actions.ts`
- [ ] Converter `/contratos` em RSC (dados no servidor) + componentes client só para o formulário
- [ ] Adicionar guard de autenticação (middleware/proxy + checagem na action)
- [ ] Schema Zod + testes unitários de validação/mascaramento
- [ ] Teste e2e: acesso anônimo a `/contratos` e invocação direta da action
- [ ] Documentar no README o requisito de auth para a área de contratos

## Critérios de aceite

- [ ] Sem sessão, `/contratos` redireciona para login/404 e não renderiza dados
- [ ] Invocação direta da action sem sessão retorna erro de autorização
- [ ] Payload da listagem não contém CPF/CNPJ nem e-mail completo
- [ ] Build falha se alguém importar `contracts.server.ts` em client component
- [ ] Cobertura de teste para o caminho não autorizado

## Fora de escopo

- Assinatura digital persistida (issue própria)
- UI administrativa completa (listar/editar/cancelar com RBAC)

## Riscos e rollback

- A migração pode quebrar a página atual; entregar atrás de feature flag e manter a rota antiga desativada até validar.
- Dados já expostos devem ser tratados como vazados: avaliar notificação e revisão de retenção.
