# Trilha de Auditoria (LGPD Accountability)

> Última revisão: 2026-05-13

## Objetivo

Registrar ações relevantes de privacidade/segurança sem armazenar PII desnecessária.

## Eventos mínimos

| Evento | Quando | Campos | Retenção |
|---|---|---|---|
| `contact.submit` | Envio de contato/proposta | timestamp, IP/ator, resultado, motivo bloqueio | 90-180 dias |
| `newsletter.subscribe` | Inscrição newsletter | timestamp, IP/ator, resultado | 90-180 dias |
| `dsar.submit` | Solicitação do titular | timestamp, IP/ator, tipo, resultado | 90-180 dias no log técnico; registro DSAR 5 anos |
| `contracts.list` | Listagem de contratos | timestamp, IP/ator, minimizado=true | 90-180 dias |
| `contracts.create` | Criação de contrato | timestamp, IP/ator, contractId (não PII) | 90-180 dias |
| `security.rate_limit` | Bloqueio por limite | timestamp, IP/ator, endpoint | 90-180 dias |

## Implementação atual

- Código: `src/lib/security/audit.ts` (`logAuditEvent`) emite JSON estruturado via `console.info`.
- Destino: logs da plataforma de hospedagem (configurar retenção e acesso restrito).
- Redação: campos sensíveis são mascarados (`[REDACTED]`).

## Melhorias recomendadas

- Enviar logs para destino central (SIEM/log storage) com retenção configurada.
- Adicionar tabela `AuditLog` no banco para eventos críticos (sem PII), com acesso admin.
- Alertas para picos de rate limit, falhas de envio e acessos administrativos.
- Revisão mensal por amostragem.
