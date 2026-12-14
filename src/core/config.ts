import type { Env } from "../types/env.js";

export interface ResolvedGatewayConfig {
  organization: string;
  serviceVersion: string;
  timeTunnelIssuer: string;
  metarangWebUrl: string;
  metarangApiUrl: string;
  faqhubUrl: string;
  mapUrl: string;
  model3dUrl: string;
  publicCacheTtlSeconds: number;
  publicRateLimitPerMin: number;
  devRateLimitPerMin: number;
}

export function resolveConfig(env: Env = {}): ResolvedGatewayConfig {
  return {
    organization: env.ORGANIZATION ?? "WORLD-OF-METARANG",
    serviceVersion: env.SERVICE_VERSION ?? "2.0.0",
    timeTunnelIssuer: env.TIME_TUNNEL_ISSUER ?? "https://accounts.irpsc.com",
    metarangWebUrl: env.METARANG_WEB_URL ?? "https://metarang.com",
    metarangApiUrl: env.METARANG_API_URL ?? "https://api.metarang.com",
    faqhubUrl: env.FAQHUB_URL ?? "https://faqhub.ir",
    mapUrl: env.MAP_URL ?? "https://map.metarang.com",
    model3dUrl: env.MODEL3D_URL ?? "https://model3d.ir",
    publicCacheTtlSeconds: Math.max(15, Number(env.PUBLIC_CACHE_TTL_SECONDS ?? "300") || 300),
    publicRateLimitPerMin: Math.max(10, Number(env.PUBLIC_RATE_LIMIT_PER_MIN ?? "240") || 240),
    devRateLimitPerMin: Math.max(10, Number(env.DEV_RATE_LIMIT_PER_MIN ?? "120") || 120),
  };
}
