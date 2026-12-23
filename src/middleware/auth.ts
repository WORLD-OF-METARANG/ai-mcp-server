import type { Env } from "../types/env.js";
import { timingSafeEqualString } from "./timingSafe.js";

export interface CallerContext {
  authenticated: boolean;
  sub: string;
  tier: "public" | "contributor" | "internal_agent";
  citizenId?: string;
}

export const DEV_UNAUTHORIZED_REASON =
  "Unauthorized: valid Bearer MCP_DEV_TOKEN or Time-Tunnel engineering token required for /mcp/dev";

export async function verifyEdgeCaller(
  request: Request,
  env: Env,
  plane: "public" | "dev"
): Promise<{ authorized: boolean; status: number; reason?: string; caller: CallerContext }> {
  const authHeader = request.headers.get("Authorization") ?? "";
  const bearerMatch = /^Bearer\s+(.+)$/i.exec(authHeader.trim());
  const bearer = bearerMatch ? bearerMatch[1].trim() : "";
  const citizenHeader = request.headers.get("X-MetaRang-Citizen-ID")?.trim();

  if (plane === "dev") {
    // Fail closed (SEC-MCP-01): an unset, empty or whitespace-only MCP_DEV_TOKEN
    // never grants access, and the bearer is compared in constant time.
    const expected = typeof env.MCP_DEV_TOKEN === "string" ? env.MCP_DEV_TOKEN.trim() : "";
    const tokenMatches = expected !== "" && bearer !== "" && (await timingSafeEqualString(bearer, expected));
    if (!tokenMatches) {
      return {
        authorized: false,
        status: 401,
        reason: DEV_UNAUTHORIZED_REASON,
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
      sub: citizenHeader || (bearer ? "authenticated-citizen" : "public-citizen"),
      tier: bearer ? "contributor" : "public",
      citizenId: citizenHeader,
    },
  };
}
