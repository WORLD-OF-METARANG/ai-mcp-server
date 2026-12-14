const windowCounters = new Map<string, { count: number; resetAt: number }>();

export interface RateLimitVerdict {
  allowed: boolean;
  remaining: number;
  resetAtUnixMs: number;
}

export function evaluateEdgeRateLimit(
  request: Request,
  plane: "public" | "dev",
  maxPerMinute: number
): RateLimitVerdict {
  const clientIp =
    request.headers.get("CF-Connecting-IP") ??
    request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ??
    "anonymous-edge";
  const bucketKey = `${plane}:${clientIp}`;
  const now = Date.now();
  const windowMs = 60_000;

  const existing = windowCounters.get(bucketKey);
  if (!existing || existing.resetAt <= now) {
    const resetAt = now + windowMs;
    windowCounters.set(bucketKey, { count: 1, resetAt });
    return { allowed: true, remaining: Math.max(0, maxPerMinute - 1), resetAtUnixMs: resetAt };
  }

  existing.count += 1;
  if (existing.count > maxPerMinute) {
    return { allowed: false, remaining: 0, resetAtUnixMs: existing.resetAt };
  }

  return {
    allowed: true,
    remaining: Math.max(0, maxPerMinute - existing.count),
    resetAtUnixMs: existing.resetAt,
  };
}
