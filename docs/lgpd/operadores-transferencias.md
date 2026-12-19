# Operadores, Contratos e Transferências Internacionais (LGPD)

> Última revisão: 2026-05-13
> Responsável: Thiago dos Santos (Controlador/DPO)

## Inventário de operadores

| Operador | Função | Dados tratados | Localização provável | Base contratual necessária | Status |
|---|---|---|---|---|---|
| Vercel Inc. | Hospedagem/app/serverless | Requests, logs, metadados técnicos, conteúdo de formulários em trânsito | EUA/global | DPA + cláusulas de transferência + medidas de segurança | **Pendente assinatura/revisão** |
| Neon (PostgreSQL) | Banco de dados | Dados persistidos (contratos, conteúdo do site) | Conforme região do projeto | DPA + SCCs/cláusulas ANPD quando aplicável | **Pendente assinatura/revisão** |
| Resend | Envio de e-mail | Nome, e-mail, conteúdo da mensagem/solicitação | EUA/global | DPA + cláusulas de transferência + avaliação de suboperadores | **Pendente assinatura/revisão** |
| GitHub | API pública de projetos/portfolio | Dados públicos de repositórios (não dados pessoais de titulares do site) | EUA/global | Termos de serviço/API; avaliar se houver dados pessoais | N/A / avaliar |

## Mecanismo de transferência (Art. 33-36)

Para operadores fora do Brasil ou sem adequação reconhecida pela ANPD:

1. **Mapear fluxo** (quais dados, quais países, quais suboperadores).
2. **Assinar DPA** com cláusulas de confidencialidade, instruções documentadas, segurança, suboperadores, notificação de incidente e retorno/exclusão.
3. **Usar cláusulas contratuais** compatíveis com a LGPD (Res. CD/ANPD nº 19/2024 quando aplicável) para transferências a países não adequados.
4. **Avaliar adequação**: se o destino tiver decisão de adequação da ANPD (ex.: UE/EEE reconhecida em 2026), documentar e dispensar SCC/BCR para esse fluxo específico, observando exceções.
5. **Aplicar medidas suplementares** quando necessário (minimização, criptografia em trânsito, controle de acesso, retenção curta).
6. **Atualizar a Política de Privacidade** e a RoPA.

## Checklist de due diligence

- [ ] DPA assinado com cada operador.
- [ ] Lista de suboperadores revisada.
- [ ] Região de processamento/dados confirmada.
- [ ] Criptografia em trânsito/repouso confirmada.
- [ ] Política de retenção/exclusão confirmada.
- [ ] Processo de notificação de incidente (SLA) acordado.
- [ ] Mecanismo de transferência documentado.
- [ ] Contato do operador para privacidade registrado.

## Observação

Este documento é um controle interno. A efetiva conformidade depende da assinatura/revisão dos contratos reais com os fornecedores.
