import type { Env } from "../types/env.js";

export interface CallerContext {
  authenticated: boolean;
  sub: string;
  tier: "public" | "contributor" | "internal_agent";
  citizenId?: string;
}

export async function verifyEdgeCaller(
  request: Request,
  env: Env,
  plane: "public" | "dev"
): Promise<{ authorized: boolean; status: number; reason?: string; caller: CallerContext }> {
  const authHeader = request.headers.get("Authorization") ?? "";
  const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const citizenHeader = request.headers.get("X-MetaRang-Citizen-ID")?.trim();

  if (plane === "dev") {
    if (env.MCP_DEV_TOKEN) {
      if (!bearer || bearer !== env.MCP_DEV_TOKEN) {
        return {
          authorized: false,
          status: 401,
          reason: "Unauthorized: valid Bearer MCP_DEV_TOKEN or Time-Tunnel engineering token required for /mcp/dev",
          caller: { authenticated: false, sub: "anonymous", tier: "public" },
        };
      }
      return {
        authorized: true,
        status: 200,
        caller: {
          authenticated: true,
          sub: citizenHeader || "metarang-dev-agent",
          tier: "internal_agent",
          citizenId: citizenHeader,
        },
      };
    }

    return {
      authorized: true,
      status: 200,
      caller: {
        authenticated: Boolean(bearer),
        sub: citizenHeader || "oss-contributor",
        tier: bearer ? "internal_agent" : "contributor",
        citizenId: citizenHeader,
      },
    };
  }

  return {
    authorized: true,
    status: 200,
    caller: {
      authenticated: Boolean(bearer),
      sub: citizenHeader || (bearer ? "authenticated-citizen" : "public-citizen"),
      tier: bearer ? "contributor" : "public",
      citizenId: citizenHeader,
    },
  };
}
