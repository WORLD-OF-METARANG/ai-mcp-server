export interface McpResourceDescriptor {
  uri: string;
  name: string;
  description: string;
  mimeType: string;
}

export const PUBLIC_RESOURCES: McpResourceDescriptor[] = [
  {
    uri: "metarang://docs/overview",
    name: "metarang-overview",
    description: "Official Metaverse Rang 7-language 3D world & WORLD-OF-METARANG 39-repo overview",
    mimeType: "text/markdown",
  },
  {
    uri: "metarang://contracts/shared-index",
    name: "metarang-shared-contracts",
    description: "Canonical Arbitrum One Smart Contract ABI & Protobuf bridge reference",
    mimeType: "application/json",
  },
  {
    uri: "metarang://cli/gemini-config",
    name: "metarang-gemini-cli-mcp-config",
    description: "Standard Gemini CLI (.gemini/settings.json) configuration for WORLD-OF-METARANG /mcp and /mcp/dev endpoints",
    mimeType: "application/json",
  },
];

export function readMcpResource(uri: string) {
  if (uri === "metarang://docs/overview") {
    return {
      contents: [
        {
          uri,
          mimeType: "text/markdown",
          text: "# Metaverse Rang (MetaRang)\n\nOfficial browser-first 3D digital world localized in 7 languages (fa, en, ar, zh, ja, ru, tr). Explore at https://metarang.com and https://github.com/WORLD-OF-METARANG.",
        },
      ],
    };
  }
  if (uri === "metarang://contracts/shared-index") {
    return {
      contents: [
        {
          uri,
          mimeType: "application/json",
          text: JSON.stringify(
            {
              chainId: 42161,
              network: "arbitrum-one",
              totalCanonicalContracts: 11,
              supportedLocales: ["fa", "en", "ar", "ru", "zh", "tr", "ja"],
              contractsRepository: "https://github.com/WORLD-OF-METARANG/shared-contracts",
              sdkPackage: "@world-of-metarang/shared-sdk",
              web3Standard: "viem + wagmi v2 (Browser Wallet)",
            },
            null,
            2
          ),
        },
      ],
    };
  }
  if (uri === "metarang://cli/gemini-config") {
    return {
      contents: [
        {
          uri,
          mimeType: "application/json",
          text: JSON.stringify(
            {
              mcpServers: {
                "metarang-dev": {
                  httpUrl: "https://mcp.metarang.com/mcp/dev",
                  headers: {
                    Authorization: "Bearer ${MCP_DEV_TOKEN}",
                    "X-MetaRang-Citizen-ID": "${CITIZEN_ID}",
                  },
                },
                "metarang-public": {
                  httpUrl: "https://mcp.metarang.com/mcp",
                },
              },
            },
            null,
            2
          ),
        },
      ],
    };
  }
  throw new Error(`Resource not found: ${uri}`);
}
