import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import tokenomicsData from "../data/tokenomics.json" with { type: "json" };

export function registerAllTools(server: McpServer): void {
  // Base verified tool (expanded in Sub-Issues #3 and #4)
  server.tool(
    "get_tokenomics_info",
    "Get verified Metaverse Rang tokenomics (PSC, PSD, and 13-level citizenship structure)",
    {
      section: z
        .enum(["all", "PSC", "PSD", "citizenship"])
        .default("all")
        .describe("Specific tokenomics section to retrieve"),
    },
    async ({ section }) => {
      const payload =
        section === "all"
          ? tokenomicsData
          : section === "citizenship"
          ? tokenomicsData.citizenshipLevels
          : tokenomicsData.tokens[section];

      return {
        content: [
          {
            type: "text",
            text: JSON.stringify(payload, null, 2),
          },
        ],
      };
    }
  );
}
