"use client";

import { MetadataSetter } from "@/components/MetadataSetter";
import { submitDsarRequest } from "@/app/Actions/privacyActions";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import Link from "next/link";
import { useState, useTransition } from "react";

export default function PrivacyRequestPage() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [isPending, startTransition] = useTransition();

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("idle");
    setError("");
    const form = e.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      const result = await submitDsarRequest(formData);
      if (result.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setError(result.error || "Não foi possível enviar.");
      }
    });
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4">
      <MetadataSetter title="Solicitação LGPD" />
      <Link href="/privacy" className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-2">← Voltar para Política de Privacidade</Link>
      <h1 className="text-3xl sm:text-4xl font-bold mt-4 mb-2">Solicitação do Titular (LGPD)</h1>
      <p className="text-sm text-muted-foreground mb-6">
        Use este canal para exercer seus direitos previstos no Art. 18 da LGPD. O controlador poderá solicitar
        informações adicionais para confirmar sua identidade antes de atender a solicitação.
      </p>

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1.5">Nome completo *</label>
          <input id="name" name="name" required maxLength={200} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1.5">E-mail *</label>
          <input id="email" name="email" type="email" required maxLength={255} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" />
        </div>

        <div>
          <label htmlFor="requestType" className="block text-sm font-medium mb-1.5">Tipo de solicitação *</label>
          <select id="requestType" name="requestType" required className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm">
            <option value="confirmacao">Confirmação de tratamento</option>
            <option value="acesso">Acesso aos dados</option>
            <option value="correcao">Correção de dados</option>
            <option value="anonimizacao_bloqueio_eliminacao">Anonimização/bloqueio/eliminação</option>
            <option value="portabilidade">Portabilidade</option>
            <option value="eliminacao_consentimento">Eliminação de dados tratados com consentimento</option>
            <option value="informacao_compartilhamento">Informação sobre compartilhamento</option>
            <option value="revogacao_consentimento">Revogação de consentimento</option>
            <option value="revisao_decisao_automatizada">Revisão de decisão automatizada</option>
            <option value="outro">Outro</option>
          </select>
        </div>

        <div>
          <label htmlFor="details" className="block text-sm font-medium mb-1.5">Detalhes da solicitação *</label>
          <textarea id="details" name="details" required minLength={10} maxLength={5000} rows={6} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm" placeholder="Descreva sua solicitação e, se possível, o contexto (ex.: formulário de contato, newsletter, contrato)." />
        </div>

        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="privacyConsent" value="true" required className="mt-0.5 h-4 w-4 rounded border-input" />
          <span className="text-muted-foreground">
            Confirmo que as informações são verdadeiras e aceito o tratamento necessário para atendimento desta solicitação conforme a <Link href="/privacy" className="underline underline-offset-2">Política de Privacidade</Link>.
          </span>
        </label>

        {status === "success" && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-sm">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <span>Solicitação recebida. Você receberá retorno pelo e-mail informado após verificação de identidade, quando necessária.</span>
          </div>
        )}
        {status === "error" && (
          <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 text-sm">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <button type="submit" disabled={isPending} className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-50">
          {isPending ? <><Loader2 className="w-4 h-4 animate-spin" />Enviando...</> : <><Send className="w-4 h-4" />Enviar solicitação</>}
        </button>
      </form>
    </div>
  );
}
