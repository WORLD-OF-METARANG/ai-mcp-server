import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().default(3000),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(60000),
  RATE_LIMIT_MAX: z.coerce.number().default(60),
  TIME_TUNNEL_ISSUER: z.string().url().default("https://accounts.irpsc.com"),
  METARANG_WEB_URL: z.string().url().default("https://metarang.com"),
  METARANG_API_URL: z.string().url().default("https://api.metarang.com"),
  FAQHUB_URL: z.string().url().default("https://faqhub.ir"),
  MAP_URL: z.string().url().default("https://map.metarang.com"),
  MODEL3D_URL: z.string().url().default("https://model3d.ir"),
  GITHUB_ORG: z.string().default("iranpsc"),
});

export const config = envSchema.parse(process.env);
