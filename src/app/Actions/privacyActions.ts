"use server";

import { resend } from "@/lib/resend";
import { logAuditEvent } from "@/lib/security/audit";
import { assertHuman, checkRateLimit, getClientIpFromHeaders } from "@/lib/security/rate-limit";
import { headers } from "next/headers";
import { z } from "zod";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const CONTACT_EMAIL = process.env.CONTACT_EMAIL || "thiagodossantos315@gmail.com";

const dsarSchema = z.object({
  name: z.string().min(1).max(200),
  email: z.string().email().max(255),
  requestType: z.enum([
    "confirmacao",
    "acesso",
    "correcao",
    "anonimizacao_bloqueio_eliminacao",
    "portabilidade",
    "eliminacao_consentimento",
    "informacao_compartilhamento",
    "revogacao_consentimento",
    "revisao_decisao_automatizada",
    "outro",
  ]),
  details: z.string().min(10).max(5000),
  privacyConsent: z.boolean().refine((v) => v === true, { message: "É necessário confirmar a veracidade e aceitar a Política de Privacidade." }),
  website: z.string().max(0).optional(),
});

export async function submitDsarRequest(formData: FormData) {
  const h = await headers();
  const ip = getClientIpFromHeaders(h);
  const rl = checkRateLimit({ key: `dsar:${ip}`, limit: 3, windowMs: 30 * 60 * 1000 });
  if (!rl.ok) {
    logAuditEvent({ action: "dsar.submit", actor: ip, outcome: "blocked", metadata: { reason: "rate_limit" } });
    return { success: false, error: "Muitas tentativas. Tente novamente mais tarde." };
  }

  const raw = Object.fromEntries(formData.entries());
  const parsed = dsarSchema.safeParse({
    ...raw,
    privacyConsent: raw.privacyConsent === "true" ? true : raw.privacyConsent,
  });
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message || "Dados inválidos." };
  }

  const { name, email, requestType, details, website } = parsed.data;
  try {
    assertHuman(website);
  } catch {
    logAuditEvent({ action: "dsar.submit", actor: ip, outcome: "blocked", metadata: { reason: "honeypot" } });
    return { success: true };
  }

  const labelMap: Record<string, string> = {
    confirmacao: "Confirmação de tratamento",
    acesso: "Acesso aos dados",
    correcao: "Correção de dados",
    anonimizacao_bloqueio_eliminacao: "Anonimização/bloqueio/eliminação",
    portabilidade: "Portabilidade",
    eliminacao_consentimento: "Eliminação de dados tratados com consentimento",
    informacao_compartilhamento: "Informação sobre compartilhamento",
    revogacao_consentimento: "Revogação de consentimento",
    revisao_decisao_automatizada: "Revisão de decisão automatizada",
    outro: "Outro",
  };

  try {
    const { error } = await resend.emails.send({
      from: "Portfólio <onboarding@resend.dev>",
      to: [CONTACT_EMAIL],
      replyTo: email,
      subject: `[LGPD/DSAR] ${labelMap[requestType] || requestType}`,
      html: `
        <div style="font-family: sans-serif; max-width: 700px; margin: 0 auto;">
          <h2>Solicitação de titular (LGPD - Art. 18)</h2>
          <p><strong>Tipo:</strong> ${escapeHtml(labelMap[requestType] || requestType)}</p>
          <p><strong>Nome:</strong> ${escapeHtml(name)}</p>
          <p><strong>E-mail:</strong> ${escapeHtml(email)}</p>
          <p><strong>Detalhes:</strong></p>
          <pre style="white-space:pre-wrap;background:#f6f6f6;padding:12px;border-radius:8px;">${escapeHtml(details)}</pre>
          <p style="color:#666;font-size:12px;">Registrar atendimento, verificação de identidade e prazo (ANPD: até 15 dias para resposta completa quando aplicável). Não responder com dados sensíveis desnecessários.</p>
        </div>
      `,
    });

    if (error) {
      logAuditEvent({ action: "dsar.submit", actor: ip, outcome: "failure", metadata: { reason: "provider_error", requestType } });
      return { success: false, error: "Não foi possível registrar sua solicitação. Tente por e-mail." };
    }

    logAuditEvent({ action: "dsar.submit", actor: ip, outcome: "success", metadata: { requestType } });
    return { success: true };
  } catch {
    logAuditEvent({ action: "dsar.submit", actor: ip, outcome: "failure", metadata: { reason: "internal_error", requestType } });
    return { success: false, error: "Erro interno. Tente por e-mail." };
  }
}

