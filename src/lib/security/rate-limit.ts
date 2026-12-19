type Bucket = {
  count: number;
  resetAt: number;
};

type RateLimitOptions = {
  key: string;
  limit: number;
  windowMs: number;
};

export type RateLimitResult = {
  ok: boolean;
  remaining: number;
  resetAt: number;
};

const store = new Map<string, Bucket>();

function now() {
  return Date.now();
}

function cleanupIfNeeded() {
  if (store.size < 5000) return;
  const t = now();
  for (const [k, v] of store.entries()) {
    if (v.resetAt <= t) store.delete(k);
  }
}

export function checkRateLimit(options: RateLimitOptions): RateLimitResult {
  const t = now();
  const current = store.get(options.key);

  if (!current || current.resetAt <= t) {
    const resetAt = t + options.windowMs;
    store.set(options.key, { count: 1, resetAt });
    cleanupIfNeeded();
    return { ok: true, remaining: Math.max(0, options.limit - 1), resetAt };
  }

  if (current.count >= options.limit) {
    return { ok: false, remaining: 0, resetAt: current.resetAt };
  }

  current.count += 1;
  store.set(options.key, current);
  return {
    ok: true,
    remaining: Math.max(0, options.limit - current.count),
    resetAt: current.resetAt,
  };
}

export function getClientIpFromHeaders(headers: Headers): string {
  const xff = headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

export function assertHuman(honeypotValue: unknown) {
  // Honeypot field must be empty. Bots often fill hidden fields.
  if (typeof honeypotValue === "string" && honeypotValue.trim().length > 0) {
    throw new Error("INVALID_SUBMISSION");
  }
}
