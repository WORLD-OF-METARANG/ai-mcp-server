import { config } from "./core/config.js";
import { createApp } from "./core/server.js";

const app = createApp();

app.listen(config.PORT, () => {
  console.log(`🚀 Metaverse Rang MCP Server running on http://localhost:${config.PORT}/mcp`);
});
