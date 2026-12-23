import { resolveConfig } from "./config.js";
import { verifyEdgeCaller, type CallerContext } from "../middleware/auth.js";
import { evaluateEdgeRateLimit } from "../middleware/rateLimit.js";
import { PUBLIC_PROMPTS, getMcpPrompt } from "../prompts/index.js";
import { PUBLIC_RESOURCES, readMcpResource } from "../resources/index.js";
import {
  DEV_MCP_TOOLS,
  PUBLIC_MCP_TOOLS,
  executeDevTool,
  executePublicTool,
} from "../tools/index.js";
import type { Env, JsonRpcRequest, JsonRpcResponse } from "../types/env.js";

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, Accept, Mcp-Session-Id, X-MetaRang-Citizen-ID",
};

function jsonResponse(body: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  });
}

/** Maximum number of JSON-RPC requests accepted in a single batch array (SEC-MCP-04). */
export const MAX_RPC_BATCH_SIZE = 10;

function unauthorizedResponse(reason: string | undefined, status = 401): Response {
  return jsonResponse({ error: reason ?? "Unauthorized" }, status, {
    "WWW-Authenticate": 'Bearer realm="metarang-mcp-dev"',
  });
}

async function dispatchJsonRpc(
  rpc: JsonRpcRequest,
  plane: "public" | "dev",
  env: Env,
  caller: CallerContext
): Promise<JsonRpcResponse | null> {
  if (rpc === null || typeof rpc !== "object" || typeof rpc.method !== "string") {
    return { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request" } };
  }
  const id = rpc.id ?? null;

  if (rpc.id === undefined && rpc.method.startsWith("notifications/")) {
    return null;
  }

  try {
    switch (rpc.method) {
      case "initialize":
        return {
          jsonrpc: "2.0",
          id,
          result: {
            protocolVersion: "2025-03-26",
            capabilities: {
              tools: { listChanged: false },
              resources: { listChanged: false },
              prompts: { listChanged: false },
            },
            serverInfo: {
              name: plane === "dev" ? "metaverse-rang-mcp-dev" : "metaverse-rang-mcp",
              version: resolveConfig(env).serviceVersion,
            },
          },
        };

      case "ping":
        return { jsonrpc: "2.0", id, result: {} };

      case "tools/list":
        return {
          jsonrpc: "2.0",
          id,
          result: {
            tools: plane === "dev" ? [...PUBLIC_MCP_TOOLS, ...DEV_MCP_TOOLS] : PUBLIC_MCP_TOOLS,
          },
        };

      case "tools/call": {
        const params = (rpc.params ?? {}) as { name?: string; arguments?: Record<string, unknown> };
        const toolName = String(params.name ?? "");
        const toolArgs = (params.arguments ?? {}) as Record<string, unknown>;

        if (plane === "public" && DEV_MCP_TOOLS.some((t) => t.name === toolName)) {
          return {
            jsonrpc: "2.0",
            id,
            error: {
              code: -32601,
              message: `Tool '${toolName}' is restricted to the internal engineering endpoint (/mcp/dev).`,
            },
          };
        }

        const isPublicTool = PUBLIC_MCP_TOOLS.some((t) => t.name === toolName);
        if (plane === "public" && !isPublicTool) {
          return {
            jsonrpc: "2.0",
            id,
            error: { code: -32601, message: `Unknown public tool: ${toolName}` },
          };
        }
        const result = isPublicTool
          ? await executePublicTool(toolName, toolArgs, env)
          : await executeDevTool(toolName, toolArgs, env, caller);

        return { jsonrpc: "2.0", id, result };
      }

      case "resources/list":
        return { jsonrpc: "2.0", id, result: { resources: PUBLIC_RESOURCES } };

      case "resources/read": {
        const uri = String((rpc.params ?? {}).uri ?? "");
        return { jsonrpc: "2.0", id, result: readMcpResource(uri) };
      }

      case "prompts/list":
        return { jsonrpc: "2.0", id, result: { prompts: PUBLIC_PROMPTS } };

      case "prompts/get": {
        const name = String((rpc.params ?? {}).name ?? "");
        return { jsonrpc: "2.0", id, result: getMcpPrompt(name) };
      }

      default:
        return {
          jsonrpc: "2.0",
          id,
          error: { code: -32601, message: `Method not found: ${rpc.method}` },
        };
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal MCP execution error";
    return {
      jsonrpc: "2.0",
      id,
      error: { code: -32603, message },
    };
  }
}

export async function handleEdgeRequest(request: Request, env: Env = {}): Promise<Response> {
  const cfg = resolveConfig(env);
  const url = new URL(request.url);
  const pathname = url.pathname.replace(/\/+$/, "") || "/";

  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  if (request.method === "GET" && (pathname === "/health" || pathname === "/")) {
    return jsonResponse(
      {
        status: "ok",
        service: "metaverse-rang-mcp",
        version: cfg.serviceVersion,
        runtime: "cloudflare-workers-edge",
        organization: cfg.organization,
        endpoints: {
          public: "/mcp",
          engineering: "/mcp/dev",
        },
        mode: "dual-endpoint-hyperscale",
      },
      200,
      { "Cache-Control": "public, max-age=30" }
    );
  }

  if (pathname === "/mcp" || pathname === "/mcp/dev") {
    const plane: "public" | "dev" = pathname === "/mcp/dev" ? "dev" : "public";

    if (request.method === "GET") {
      if (plane === "dev") {
        const getAuth = await verifyEdgeCaller(request, env, plane);
        if (!getAuth.authorized) {
          return unauthorizedResponse(getAuth.reason, getAuth.status);
        }
      }
      return jsonResponse({
        endpoint: pathname,
        plane,
        transport: "MCP Streamable HTTP (JSON-RPC 2.0 POST)",
        toolsCount: plane === "dev" ? PUBLIC_MCP_TOOLS.length + DEV_MCP_TOOLS.length : PUBLIC_MCP_TOOLS.length,
      });
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method Not Allowed; use POST with JSON-RPC 2.0 payload" }, 405);
    }

    const limitMax = plane === "dev" ? cfg.devRateLimitPerMin : cfg.publicRateLimitPerMin;
    const rl = evaluateEdgeRateLimit(request, plane, limitMax);
    if (!rl.allowed) {
      return jsonResponse(
        { error: "Rate limit exceeded" },
        429,
        { "Retry-After": "60", "X-RateLimit-Remaining": "0" }
      );
    }

    const auth = await verifyEdgeCaller(request, env, plane);
    if (!auth.authorized) {
      return unauthorizedResponse(auth.reason, auth.status);
    }

    let payload: unknown;
    try {
      payload = await request.json();
    } catch {
      return jsonResponse(
        { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error: invalid JSON" } },
        400
      );
    }

    const rateHeaders = {
      "X-RateLimit-Remaining": String(rl.remaining),
      "X-MCP-Plane": plane,
    };

    if (Array.isArray(payload)) {
      // Reject oversized and empty batches before any dispatch (SEC-MCP-04).
      if (payload.length > MAX_RPC_BATCH_SIZE) {
        return jsonResponse(
          {
            jsonrpc: "2.0",
            id: null,
            error: {
              code: -32600,
              message: `Invalid Request: batch size exceeds MAX_RPC_BATCH_SIZE (${MAX_RPC_BATCH_SIZE})`,
            },
          },
          413,
          rateHeaders
        );
      }
      if (payload.length === 0) {
        return jsonResponse(
          { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request: empty batch" } },
          400,
          rateHeaders
        );
      }
      const responses = (
        await Promise.all(
          payload.map((item) => dispatchJsonRpc(item as JsonRpcRequest, plane, env, auth.caller))
        )
      ).filter((r): r is JsonRpcResponse => r !== null);
      if (responses.length === 0) {
        return new Response(null, { status: 202, headers: { ...CORS_HEADERS, ...rateHeaders } });
      }
      return jsonResponse(responses, 200, rateHeaders);
    }

    const singleResp = await dispatchJsonRpc(payload as JsonRpcRequest, plane, env, auth.caller);
    if (singleResp === null) {
      return new Response(null, { status: 202, headers: { ...CORS_HEADERS, ...rateHeaders } });
    }
    return jsonResponse(singleResp, 200, rateHeaders);
  }

  return jsonResponse({ error: "Not Found", availableEndpoints: ["/health", "/mcp", "/mcp/dev"] }, 404);
}
