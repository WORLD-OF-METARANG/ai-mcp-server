import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";

export function registerAllPrompts(server: McpServer): void {
  // Base prompt (expanded in Sub-Issue #5)
  server.prompt(
    "getting-started-metarang",
    "Step-by-step onboarding guide for new users exploring Metaverse Rang",
    async () => ({
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: "Explain how a new user or developer can get started with Metaverse Rang (metarang.com), explore the 3D world, and inspect the open-source repositories on github.com/iranpsc.",
          },
        },
      ],
    })
  );
}
