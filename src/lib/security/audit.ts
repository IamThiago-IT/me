export type AuditEvent = {
  action: string;
  actor: string;
  target?: string;
  outcome: "success" | "failure" | "blocked";
  metadata?: Record<string, unknown>;
};

function sanitizeMetadata(metadata?: Record<string, unknown>) {
  if (!metadata) return undefined;
  const redactedKeys = new Set([
    "email",
    "name",
    "phone",
    "document",
    "cpf",
    "cnpj",
    "message",
    "clientEmail",
    "clientName",
    "clientPhone",
    "clientDocument",
  ]);
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(metadata)) {
    if (redactedKeys.has(key)) {
      out[key] = "[REDACTED]";
    } else {
      out[key] = value;
    }
  }
  return out;
}

export function logAuditEvent(event: AuditEvent) {
  const payload = {
    type: "audit",
    ts: new Date().toISOString(),
    action: event.action,
    actor: event.actor,
    target: event.target ?? null,
    outcome: event.outcome,
    metadata: sanitizeMetadata(event.metadata) ?? null,
  };
  // Structured log for hosting/provider log pipeline. Avoid PII.
  console.info(JSON.stringify(payload));
}
