import type { Env } from "../types/env.js";

const memoryFallbackCache = new Map<string, { value: string; expiresAt: number }>();

async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Multi-tier Cloudflare Edge Cache (Cache API + optional KV + isolate memory fallback)
 * protecting origin APIs for 100M+ concurrent ecosystem requests on /mcp.
 */
export async function withEdgeCache<T>(
  env: Env,
  namespace: string,
  keyPayload: unknown,
  ttlSeconds: number,
  compute: () => Promise<T>
): Promise<{ data: T; cacheHit: boolean }> {
  const hash = await sha256Hex(`${namespace}:${JSON.stringify(keyPayload)}`);
  const syntheticUrl = `https://mcp-cache.metarang.internal/${namespace}/${hash}`;
  const now = Date.now();

  const cfCaches = (globalThis as unknown as { caches?: { default?: Cache } }).caches;
  if (cfCaches?.default) {
    const cachedResp = await cfCaches.default.match(syntheticUrl);
    if (cachedResp) {
      return { data: (await cachedResp.json()) as T, cacheHit: true };
    }
  }

  if (env.MCP_EDGE_CACHE) {
    const kvRaw = await env.MCP_EDGE_CACHE.get(`${namespace}:${hash}`);
    if (kvRaw) {
      return { data: JSON.parse(kvRaw) as T, cacheHit: true };
    }
  }

  const memEntry = memoryFallbackCache.get(syntheticUrl);
  if (memEntry && memEntry.expiresAt > now) {
    return { data: JSON.parse(memEntry.value) as T, cacheHit: true };
  }

  const fresh = await compute();
  const serialized = JSON.stringify(fresh);

  memoryFallbackCache.set(syntheticUrl, {
    value: serialized,
    expiresAt: now + ttlSeconds * 1000,
  });
  if (memoryFallbackCache.size > 500) {
    const oldestKey = memoryFallbackCache.keys().next().value;
    if (oldestKey) memoryFallbackCache.delete(oldestKey);
  }

  if (cfCaches?.default) {
    const respToCache = new Response(serialized, {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": `public, max-age=${ttlSeconds}, s-maxage=${ttlSeconds}, stale-while-revalidate=${ttlSeconds * 2}`,
      },
    });
    await cfCaches.default.put(syntheticUrl, respToCache);
  }

  if (env.MCP_EDGE_CACHE && env.ENABLE_KV_CACHE === "true") {
    await env.MCP_EDGE_CACHE.put(`${namespace}:${hash}`, serialized, { expirationTtl: ttlSeconds });
  }

  return { data: fresh, cacheHit: false };
}
