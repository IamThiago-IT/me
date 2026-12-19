<!--
title: "security(email): server action de e-mail é relay aberto e formulários não têm rate limit"
labels: security, priority:p0
milestone: v0.2 — Segurança & Confiabilidade
-->

## Contexto

Existem três caminhos públicos para disparar e-mail: `sendEmail`, `sendProposalEmail` e `POST /api/send-proposal`. Nenhum tem autenticação, rate limit, captcha ou sanitização de cabeçalho. `sendEmail` aceita destinatário arbitrário, o que transforma o projeto em um **relay de e-mail** em nome do domínio.

## Evidências

- `src/app/Actions/emailActions.ts:35-54` — `sendEmail(to, subject, body)` exportada de arquivo `"use server"`, sem auth; `to` é 100% controlado pelo chamador.
- `src/app/Actions/newsletterActions.ts:9-18` — repassa o e-mail do formulário para `sendEmail`.
- `src/app/Actions/emailActions.ts:56-108` — `sendProposalEmail` pública, sem rate limit.
- `src/app/api/send-proposal/route.ts:25-115` — endpoint REST público, sem rate limit/captcha.
- `src/app/Actions/emailActions.ts:20` e `route.ts:19` — `subject` aceita `\n` (risco de injeção de cabeçalho).
- `src/app/Actions/emailActions.ts:69` e `route.ts:43` — `escapeHtml` é aplicado no **assunto**, gerando entidades (`&amp;`) no header.
- `src/lib/resend.ts:3-7` — sem chave, cai silenciosamente em `"re_dummy_key_for_build"`.

## Impacto

- Spam/phishing enviados a partir do domínio verificado → reputação e entregabilidade destruídas.
- Consumo da quota/cota do Resend (custo e indisponibilidade do formulário legítimo).
- Possível injeção de cabeçalhos dependendo do saneamento da API do provedor.
- Automação trivial: nenhum obstáculo entre um script e N requisições.

## Proposta

1. **Fechar o relay**: remover `to` da API pública. Expor apenas `sendInternalNotification({ template, payload })` com destinatário fixo vindo de env.
2. **Rate limit** por IP e por janela (Upstash Redis, Vercel KV ou tabela Postgres) em `/api/send-proposal`, newsletter e contato — retorno `429` com `Retry-After`.
3. **Anti-bot**: Cloudflare Turnstile ou honeypot + tempo mínimo de preenchimento.
4. **Validação**: `z.string().trim().regex(/^[^\r\n]+$/)` em `subject`/`name`; assunto não deve passar por `escapeHtml`; escapar apenas no HTML.
5. **Falha explícita**: sem `RESEND_API_KEY`/`CONTACT_EMAIL`, erro de configuração no boot (não chave dummy).
6. **Idempotência** opcional (`Idempotency-Key`) para evitar duplo envio em retry de rede.

## Tarefas

- [ ] Refatorar `emailActions.ts` para templates internos sem destinatário arbitrário
- [ ] Adicionar limiter compartilhado (server-only) e aplicar nas 3 entradas
- [ ] Turnstile/honeypot no formulário de proposta e newsletter
- [ ] Ajustar schemas Zod (sem CRLF, limites, trim)
- [ ] Remover `escapeHtml` do assunto; manter no corpo HTML
- [ ] Testes: relay bloqueado, 429 após N requisições, CRLF rejeitado, falta de env falha no boot
- [ ] Documentar limites e comportamento de erro no README

## Critérios de aceite

- [ ] Não existe mais nenhuma action/endpoint público que aceite destinatário arbitrário
- [ ] Após o limite configurado, a resposta é `429` e nenhum e-mail é enviado
- [ ] `subject` com `\r`/`\n` é rejeitado com `400`
- [ ] Sem `RESEND_API_KEY`, o processo falha de forma clara (ou o endpoint responde `503`), nunca envia com chave dummy
- [ ] Testes automatizados cobrindo os quatro pontos acima

## Fora de escopo

- Provedor transacional alternativo
- Double opt-in da newsletter (pode virar issue separada)

## Riscos e rollback

Rate limit pode bloquear usuários legítimos atrás de NAT; configurar limites generosos por janela e monitorar `429`. Rollback = feature flag desligando o limiter.
