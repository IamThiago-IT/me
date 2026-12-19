# Issues propostas — análise do sistema (Nov/2026)

Rascunhos prontos para publicação via `scripts/create-issues.ps1`.
Cada arquivo tem um cabeçalho HTML com `title`, `labels` e `milestone`; o script lê esses campos e cria a issue.

| Arquivo | Título | Prioridade | Labels |
|---|---|---|---|
| `p0-contratos-pii.md` | PII de clientes exposta e escrita sem autenticação | P0 | security, lgpd, data |
| `p0-email-relay-rate-limit.md` | Server action de e-mail é relay aberto; formulários sem rate limit | P0 | security |
| `p0-headers-csp-images.md` | Hardening de headers (CSP/HSTS) e allowlist do otimizador de imagens | P0 | security, performance |
| `p1-renderizacao-rsc-cache-seo.md` | Páginas client-side + `cookies()` anulam cache, RSC e SEO | P1 | performance, seo |
| `p2-tooling-ci.md` | Lint/Biome quebrados e ausência de CI | P2 | dx, ci, testing |

O restante do diagnóstico está em [`BACKLOG.md`](./BACKLOG.md).

## Publicar

```powershell
# Prévia, sem criar nada
pwsh ./scripts/create-issues.ps1 -DryRun

# Publicar tudo (cria labels e milestones que faltarem)
pwsh ./scripts/create-issues.ps1

# Publicar apenas um arquivo
pwsh ./scripts/create-issues.ps1 -Only p0-contratos-pii
```

O script é idempotente: issues com o mesmo título já aberto/fechado são ignoradas.

## Convenções

- **Prioridade:** `priority:p0` (agora), `priority:p1` (próximo ciclo), `priority:p2` (backlog).
- **Milestones:** `v0.2 — Segurança & Confiabilidade`, `v0.3 — Performance & SEO`, `v0.4 — Qualidade & DX`.
- **Template:** Contexto → Evidências → Impacto → Proposta → Tarefas → Critérios de aceite → Fora de escopo → Riscos e rollback.
