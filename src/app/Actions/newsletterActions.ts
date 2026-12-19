"use server";
import { sendEmail } from "./emailActions";
import { logAuditEvent } from "@/lib/security/audit";
import { assertHuman, checkRateLimit, getClientIpFromHeaders } from "@/lib/security/rate-limit";
import { headers } from "next/headers";
import { z } from "zod";

const subscribeNewsletterSchema = z.object({
  email: z.string().email(),
  privacyConsent: z.preprocess((v) => v === "true" || v === true, z.boolean()).refine((v) => v === true, {
    message: "É necessário aceitar a Política de Privacidade.",
  }),
  website: z.string().max(0).optional(), // honeypot
});

export async function subscribeNewsletter(data: FormData): Promise<void> {
  const h = await headers();
  const ip = getClientIpFromHeaders(h);
  const rl = checkRateLimit({ key: `newsletter:${ip}`, limit: 5, windowMs: 10 * 60 * 1000 });
  if (!rl.ok) {
    logAuditEvent({ action: "newsletter.subscribe", actor: ip, outcome: "blocked", metadata: { reason: "rate_limit" } });
    throw new Error("RATE_LIMITED");
  }

  const formObj = Object.fromEntries(data.entries());
  const parsed = subscribeNewsletterSchema.safeParse(formObj);
  if (!parsed.success) {
    logAuditEvent({ action: "newsletter.subscribe", actor: ip, outcome: "failure", metadata: { reason: "validation" } });
    throw new Error(parsed.error.issues[0]?.message || "INVALID_INPUT");
  }

  const { email, website } = parsed.data;
  try {
    assertHuman(website);
  } catch {
    logAuditEvent({ action: "newsletter.subscribe", actor: ip, outcome: "blocked", metadata: { reason: "honeypot" } });
    return;
  }

  // Não registrar PII em logs. Persistência de newsletter deve ser implementada com minimização/retenção.
  const result = await sendEmail(email, "Confirmação de Inscrição", "Obrigado por se inscrever na nossa newsletter!");
  if (!result.success) {
    logAuditEvent({ action: "newsletter.subscribe", actor: ip, outcome: "failure", metadata: { reason: "provider_error" } });
    throw new Error("EMAIL_FAILED");
  }

  logAuditEvent({ action: "newsletter.subscribe", actor: ip, outcome: "success" });
}

