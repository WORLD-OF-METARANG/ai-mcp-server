import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

export function registerAllResources(server: McpServer): void {
  // Base resource (expanded in Sub-Issue #5)
  server.resource(
    "metarang-overview",
    "metarang://docs/overview",
    { mimeType: "text/markdown" },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          text: "# Metaverse Rang (MetaRang)\n\nOfficial browser-first 3D digital world localized in 7 languages. Explore at https://metarang.com and https://github.com/iranpsc.",
        },
      ],
    })
  );
}
