import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { mcpRateLimiter } from "../middleware/rateLimit.js";
import { timeTunnelAuthMiddleware } from "../middleware/auth.js";
import { registerAllTools } from "../tools/index.js";
import { registerAllResources } from "../resources/index.js";
import { registerAllPrompts } from "../prompts/index.js";

export function createMcpInstance(): McpServer {
  const server = new McpServer({
    name: "metaverse-rang-mcp",
    version: "1.0.0",
  });

  registerAllTools(server);
  registerAllResources(server);
  registerAllPrompts(server);

  return server;
}

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.status(200).json({
      status: "ok",
      service: "metaverse-rang-mcp",
      version: "1.0.0",
      mode: "read-only",
    });
  });

  app.post("/mcp", mcpRateLimiter, timeTunnelAuthMiddleware, async (req, res) => {
    const server = createMcpInstance();
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  });

  return app;
}
