# Mapa de Dados Pessoais (LGPD)

> Última revisão: 2026-05-13
> Base: revisão do código-fonte do repositório `IamThiago-IT/me` (Next.js).

## Inventário por fluxo

| Fluxo | Dados pessoais | Titular | Finalidade | Base legal (Art. 7º) | Coleta | Armazenamento | Compartilhamento/Operador | Transferência internacional | Retenção | Canal do titular |
|---|---|---|---|---|---|---|---|---|---|---|
| Contato / proposta (`/contato/proposta`, `/api/send-proposal`) | Nome, e-mail, assunto, mensagem; opcional: tipo de projeto, orçamento; IP/data/hora em log de segurança | Visitante/cliente potencial | Responder solicitação comercial e avaliar projeto | Art. 7º, V (procedimentos preliminares) e/ou IX (legítimo interesse), com minimização | Formulário web | E-mail no provedor (Resend/caixa do controlador); logs técnicos minimizados | Resend (envio), Vercel (hospedagem) | Possível (infra de nuvem). Exigir SCCs/medidas contratuais quando fora do Brasil/sem adequação | 12 meses após último contato, salvo obrigação/legal ou defesa | `/privacy/request` ou e-mail do DPO |
| Newsletter (`/newsletter`, `subscribeNewsletter`) | E-mail; IP/data/hora em log de segurança; evidência de consentimento | Visitante | Enviar comunicações solicitadas | Art. 7º, I (consentimento) | Formulário web | Provedor de e-mail/controle do controlador; sem logar e-mail em texto puro | Resend, Vercel | Possível | Até revogação/descadastro | `/privacy/request` |
| Contratos (`/contratos`, actions Prisma) | Nome, CPF/CNPJ, e-mail, telefone (opcional), dados do projeto, valores, datas, status | Cliente/contratante | Formalizar e executar contrato | Art. 7º, V e II (quando obrigação legal aplicável) | Formulário administrativo | PostgreSQL (Neon/Prisma) | Neon/PostgreSQL, Vercel | Possível | Vigência + prazos legais/administrativos aplicáveis | `/privacy/request` |
| Solicitação LGPD/DSAR (`/privacy/request`) | Nome, e-mail, tipo de solicitação, detalhes | Titular | Atender direitos do titular e accountability | Art. 7º, II e VI; dever de atendimento | Formulário web | E-mail do controlador + registro interno de atendimento | Resend, Vercel | Possível | 5 anos (evidência de atendimento), com minimização | Mesmo canal |
| Preferência de tema | Identificador de tema (`theme-id`) | Visitante | Lembrar preferência visual | Legítimo interesse (IX) / estritamente necessário à funcionalidade | Cookie/local de navegação | Navegador do usuário | N/A | N/A | Até limpeza pelo usuário | Limpar cookies/navegador |
| Logs técnicos/auditoria | IP, timestamp, ação, resultado; sem payload de PII | Visitante/usuário | Segurança, prevenção a abuso, rastreabilidade | Art. 7º, IX | Automático | Logs da plataforma | Vercel/infra de logs | Possível | 90-180 dias (recomendado) | `/privacy/request` |

## Dados sensíveis (Art. 11)

- Não há coleta intencional de dados sensíveis por padrão.
- CPF/CNPJ é dado pessoal (não sensível por categoria do Art. 5º, II, mas de alto risco). Deve receber minimização, acesso restrito e mascaramento quando exibido.
- Se mensagens livres conterem dados sensíveis acidentalmente, aplicar minimização e acesso restrito.

## Menores

- O site não é direcionado a crianças/adolescentes. Se houver tratamento relevante, aplicar Art. 14 (melhor interesse; consentimento parental para crianças quando aplicável).

## Decisões automatizadas

- Não há decisão automatizada com efeito jurídico/relevante sobre titulares.
