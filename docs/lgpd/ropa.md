# RoPA — Registro das Operações de Tratamento (LGPD Art. 37)

> Controlador: Thiago dos Santos (IamThiago)
> Encarregado (DPO): thiagodossantos315@gmail.com
> Última revisão: 2026-05-13
> Versão: 1.0

## Instruções

- Revisar este registro a cada 6 meses ou quando houver nova feature/operador.
- Manter evidências (tickets, PRs, contratos com operadores, logs de DSAR).
- Não incluir PII desnecessária neste documento.

## Registro

| ID | Operação | Categoria de titular | Dados | Finalidade | Base legal | Origem | Compartilhamento/operadores | Transferência internacional | Retenção | Medidas de segurança |
|---|---|---|---|---|---|---|---|---|---|---|
| ROPA-001 | Receber proposta/contato | Visitante/lead | Nome, e-mail, assunto, mensagem, tipo de projeto, orçamento | Responder solicitação e avaliar proposta | Art. 7º V e/ou IX | Formulário `/contato/proposta` | Resend, Vercel | Possível (nuvem) — SCCs/medidas contratuais | 12 meses após último contato | Validação Zod, consentimento, rate limit, honeypot, headers, logs sem PII |
| ROPA-002 | Inscrição newsletter | Visitante | E-mail, evidência de consentimento | Envio de comunicações solicitadas | Art. 7º I | Formulário `/newsletter` | Resend, Vercel | Possível | Até revogação | Consentimento explícito, rate limit, honeypot, opt-out por canal DSAR |
| ROPA-003 | Gestão de contratos | Cliente | Nome, CPF/CNPJ, e-mail, telefone, dados do projeto/valor/datas | Execução contratual e gestão administrativa | Art. 7º V e II | Formulário `/contratos` (acesso administrativo) | Neon/PostgreSQL, Vercel | Possível | Vigência + obrigações legais | Acesso restrito por token admin, minimização no retorno, validação Zod, logs de auditoria |
| ROPA-004 | Atendimento de direitos do titular | Titular | Nome, e-mail, tipo de pedido, detalhes | Atender Art. 18 LGPD | Art. 7º II/VI | `/privacy/request` | Resend, Vercel | Possível | 5 anos (evidência) | Rate limit, honeypot, verificação de identidade, trilha de atendimento |
| ROPA-005 | Segurança e auditoria | Visitante/usuário | IP, timestamp, ação, resultado | Prevenir abuso e investigar incidentes | Art. 7º IX | Automático | Vercel/logs | Possível | 90-180 dias | Minimização, sem payload sensível, acesso restrito |

## Suboperadores

Ver `docs/lgpd/operadores-transferencias.md`.

## Revisões

| Data | Responsável | Alteração |
|---|---|---|
| 2026-05-13 | Thiago dos Santos | Criação inicial |
