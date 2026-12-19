import { MetadataSetter } from "@/components/MetadataSetter";
import Link from "next/link";
import { Mail, ShieldCheck } from "lucide-react";

export default function PrivacyPolicy() {
  const lastUpdated = "2026-05-13";
  const controllerEmail = "thiagodossantos315@gmail.com";
  const dpoEmail = "thiagodossantos315@gmail.com";

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto px-4">
      <MetadataSetter title="Política de Privacidade" />

      <h1 className="text-4xl font-bold mb-2">Política de Privacidade</h1>
      <p className="text-sm text-muted-foreground mb-8">Última atualização: {lastUpdated}</p>

      <div className="border-l-4 border-primary bg-primary/5 p-4 rounded-md mb-8">
        <p className="text-sm text-muted-foreground">
          <strong>Resumo:</strong> este site é um portfólio profissional. Coletamos apenas dados
          necessários para responder contatos, processar inscrições na newsletter e organizar
          contratos/serviços solicitados pelo titular. Não vendemos dados pessoais. Você pode
          exercer seus direitos LGPD pelo canal de privacidade.
        </p>
      </div>

      <div className="space-y-8 text-sm">
        <section>
          <h2 className="text-2xl font-bold mb-4">1. Controlador e Encarregado (DPO)</h2>
          <p className="text-muted-foreground leading-relaxed">
            <strong>Controlador:</strong> Thiago dos Santos (IamThiago), responsável por este
            portfólio/site.
          </p>
          <p className="text-muted-foreground leading-relaxed mt-2">
            <strong>Encarregado (DPO - Art. 41 da LGPD):</strong> Thiago dos Santos.
          </p>
          <p className="text-muted-foreground leading-relaxed mt-2">
            <strong>Contato de privacidade:</strong>{" "}
            <a className="underline underline-offset-2" href={`mailto:${dpoEmail}`}>{dpoEmail}</a>
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">2. Dados pessoais tratados</h2>
          <div className="space-y-4 text-muted-foreground">
            <div>
              <h3 className="font-semibold text-foreground mb-2">Contato/proposta comercial</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Nome, e-mail, assunto, mensagem.</li>
                <li>Campos opcionais: tipo de projeto e orçamento.</li>
                <li>Metadados técnicos mínimos de segurança (ex.: IP/data/hora em logs de auditoria e rate limit).</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Newsletter</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>E-mail informado pelo titular.</li>
                <li>Registro do consentimento/solicitação e logs técnicos mínimos de segurança.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Contratos (quando aplicável)</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Nome, CPF/CNPJ, e-mail, telefone (opcional), dados do projeto/contrato e datas.</li>
                <li>Tratados apenas quando necessário para proposta, formalização e execução contratual.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Cookies/armazenamento local</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Cookie de preferência de tema/visual (<code>theme-id</code>) para lembrar sua escolha.</li>
                <li>Não usamos cookies de publicidade. Ferramentas de analytics, quando habilitadas na implantação, devem ser configuradas com minimização.</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">3. Finalidades e bases legais (LGPD)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b">
                  <th className="py-2 pr-3 font-semibold">Fluxo</th>
                  <th className="py-2 pr-3 font-semibold">Finalidade</th>
                  <th className="py-2 font-semibold">Base legal (Art. 7º)</th>
                </tr>
              </thead>
              <tbody className="text-muted-foreground">
                <tr className="border-b align-top">
                  <td className="py-2 pr-3">Contato/proposta</td>
                  <td className="py-2 pr-3">Responder solicitação, avaliar projeto e comunicar retorno.</td>
                  <td className="py-2">Procedimentos preliminares a contrato (V) e/ou legítimo interesse (IX), com minimização.</td>
                </tr>
                <tr className="border-b align-top">
                  <td className="py-2 pr-3">Newsletter</td>
                  <td className="py-2 pr-3">Enviar comunicações solicitadas pelo titular.</td>
                  <td className="py-2">Consentimento (I), com revogação a qualquer momento.</td>
                </tr>
                <tr className="border-b align-top">
                  <td className="py-2 pr-3">Contratos</td>
                  <td className="py-2 pr-3">Formalizar, executar e cumprir obrigações contratuais/legais.</td>
                  <td className="py-2">Execução de contrato/procedimentos preliminares (V) e obrigação legal/regulatória (II), quando aplicável.</td>
                </tr>
                <tr className="border-b align-top">
                  <td className="py-2 pr-3">Segurança</td>
                  <td className="py-2 pr-3">Prevenir abuso, fraude, spam e incidentes; manter rastreabilidade mínima.</td>
                  <td className="py-2">Legítimo interesse (IX) e prevenção/fraude (Art. 11, II, g, quando aplicável).</td>
                </tr>
                <tr className="align-top">
                  <td className="py-2 pr-3">Solicitações do titular</td>
                  <td className="py-2 pr-3">Atender direitos LGPD e obrigações de accountability.</td>
                  <td className="py-2">Obrigação legal/regulatória (II) e cumprimento de direitos do titular.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">4. Compartilhamento e operadores</h2>
          <p className="text-muted-foreground leading-relaxed mb-3">
            Não vendemos dados pessoais. Compartilhamos apenas com operadores necessários para operar o site:
          </p>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Vercel</strong> — hospedagem/aplicação.</li>
            <li><strong>Neon/PostgreSQL</strong> — banco de dados (quando dados são persistidos).</li>
            <li><strong>Resend</strong> — envio de e-mails transacionais/de contato.</li>
            <li><strong>GitHub</strong> — consulta de dados públicos de projetos (quando exibidos no portfólio).</li>
          </ul>
          <p className="text-muted-foreground leading-relaxed mt-3">
            Operadores devem tratar dados conforme instruções, com medidas de segurança e confidencialidade (Art. 39 e 46).
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">5. Transferências internacionais</h2>
          <p className="text-muted-foreground leading-relaxed">
            Alguns operadores podem processar dados fora do Brasil (por exemplo, infraestrutura/serviços em nuvem).
            Nesses casos, o controlador adota mecanismos previstos na LGPD (Art. 33-36), como cláusulas contratuais
            padrão/apropriadas, medidas técnicas complementares e avaliação do fornecedor. Quando houver decisão de
            adequação aplicável, ela será observada. Detalhes operacionais estão documentados no inventário interno de
            operadores/transferências.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">6. Segurança</h2>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>HTTPS/TLS na implantação.</li>
            <li>Validação de entrada (Zod) e minimização de dados retornados.</li>
            <li>Rate limiting e honeypot em formulários públicos para reduzir abuso/spam.</li>
            <li>Headers de segurança (CSP, X-Frame-Options, etc.).</li>
            <li>Logs de auditoria sem registrar conteúdo sensível/PII desnecessária.</li>
            <li>Controles de acesso para operações administrativas de contratos.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">7. Retenção e descarte</h2>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li><strong>Contato/proposta:</strong> até 12 meses após o último contato, ou antes mediante solicitação/eliminação quando aplicável.</li>
            <li><strong>Newsletter:</strong> até revogação do consentimento/descadastro.</li>
            <li><strong>Contratos:</strong> pelo prazo necessário à execução e obrigações legais/administrativas aplicáveis.</li>
            <li><strong>Logs de segurança/auditoria:</strong> prazo mínimo necessário (recomendado 90-180 dias), com minimização.</li>
          </ul>
          <p className="text-muted-foreground leading-relaxed mt-3">
            Após o prazo, os dados são excluídos ou anonimizados, salvo hipóteses legais de retenção (Art. 16).
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">8. Direitos do titular (Art. 18)</h2>
          <p className="text-muted-foreground leading-relaxed mb-3">Você pode solicitar:</p>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Confirmação de tratamento e acesso.</li>
            <li>Correção de dados incompletos/inexatos.</li>
            <li>Anonimização, bloqueio ou eliminação quando cabível.</li>
            <li>Portabilidade (conforme regulamentação).</li>
            <li>Informação sobre compartilhamento.</li>
            <li>Revogação de consentimento e eliminação de dados tratados com base no consentimento.</li>
            <li>Revisão de decisões automatizadas (quando houver).</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/privacy/request"
              className="inline-flex items-center gap-2 px-4 py-2 border border-primary/30 rounded-lg hover:bg-primary/5 transition-colors text-primary hover:border-primary/60"
            >
              <ShieldCheck className="w-4 h-4" />
              Solicitar atendimento LGPD
            </Link>
            <a
              href={`mailto:${controllerEmail}?subject=${encodeURIComponent("Solicitação LGPD - Titular de dados")}`}
              className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted/40 transition-colors"
            >
              <Mail className="w-4 h-4" />
              {controllerEmail}
            </a>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">9. Incidentes de segurança</h2>
          <p className="text-muted-foreground leading-relaxed">
            Em caso de incidente de segurança com risco ou dano relevante, o controlador seguirá o plano de resposta
            e as obrigações da LGPD/ANPD, incluindo comunicação à ANPD e aos titulares quando aplicável (Art. 48 e
            Res. CD/ANPD nº 15/2024).
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">10. Alterações</h2>
          <p className="text-muted-foreground leading-relaxed">
            Esta política pode ser atualizada para refletir mudanças no site, nos operadores ou na legislação.
            A data da última atualização ficará indicada no topo desta página.
          </p>
        </section>

        <section className="border-t pt-8 mt-8">
          <p className="text-xs text-muted-foreground">© 2026 IamThiago. Todos os direitos reservados.</p>
        </section>
      </div>
    </div>
  );
}
