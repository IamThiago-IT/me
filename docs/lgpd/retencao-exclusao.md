# Política de Retenção e Exclusão

> Última revisão: 2026-05-13
> Responsável: Thiago dos Santos (Controlador/DPO)

## Regras por categoria

| Categoria | Dados | Retenção | Ação ao fim | Base |
|---|---|---|---|---|
| Contato/proposta | Nome, e-mail, mensagem, campos opcionais | 12 meses após último contato | Excluir/anonimizar e-mails/registros locais | Art. 15/16; minimização |
| Newsletter | E-mail + evidência de consentimento | Até revogação/descadastro | Remover da lista de envio; manter evidência mínima de revogação se necessário | Art. 7º I; Art. 8º §5º; Art. 18 |
| Contratos | Dados de contratante e contrato | Vigência contratual + 5 anos (ou prazo legal aplicável) | Excluir ou anonimizar após prazo; restringir acesso | Art. 7º II/V; Art. 16 |
| Solicitações DSAR | Nome, e-mail, tipo, detalhes, registro de atendimento | 5 anos | Arquivar com acesso restrito; minimizar anexos | Accountability/defesa; Art. 6º X |
| Logs de segurança/auditoria | IP, ação, timestamp, resultado | 90-180 dias | Rotacionar/excluir automaticamente | Art. 46; minimização |
| Backups | Dados persistidos no banco | Conforme política do provedor (máx. 30-90 dias recomendado) | Expurgo automático pelo ciclo de backup | Art. 16 |

## Rotina

- **Mensal:** revisar caixa de e-mails de contato/DSAR e excluir mensagens fora do prazo.
- **Mensal:** revisar lista de newsletter e processar descadastros/revogações.
- **Trimestral:** revisar contratos armazenados para anonimização/exclusão quando permitido.
- **Trimestral:** revisar logs e retenção da plataforma.
- **Semestral:** revisar RoPA e esta política.

## Procedimento de exclusão

1. Confirmar identidade do solicitante (quando DSAR).
2. Localizar dados (DB, e-mail, backups relevantes).
3. Excluir/anonimizar onde não houver obrigação legal de retenção.
4. Registrar evidência interna (ticket DSAR, data, responsável).
5. Responder ao titular.
