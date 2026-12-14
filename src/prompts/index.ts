export interface McpPromptDescriptor {
  name: string;
  description: string;
}

export const PUBLIC_PROMPTS: McpPromptDescriptor[] = [
  {
    name: "getting-started-metarang",
    description: "Step-by-step onboarding guide for citizens & developers exploring Metaverse Rang",
  },
  {
    name: "multi-repo-atomic-refactor",
    description: "Pre-merge atomic refactoring workflow across WORLD-OF-METARANG using /mcp/dev, task-hub and code-graph",
  },
];

export function getMcpPrompt(name: string) {
  if (name === "getting-started-metarang") {
    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: "Explain how a new citizen or open-source developer can get started with Metaverse Rang (https://metarang.com), authenticate via Time-Tunnel (https://accounts.irpsc.com), and contribute to the 39 public repositories on https://github.com/WORLD-OF-METARANG.",
          },
        },
      ],
    };
  }
  if (name === "multi-repo-atomic-refactor") {
    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: "Query /mcp/dev tools (dev_get_repo_topology_dna, dev_get_blast_radius, and dev_get_task_hub_ledger) to plan a zero-regression multi-repository refactor across WORLD-OF-METARANG honoring depends_on locks.",
          },
        },
      ],
    };
  }
  throw new Error(`Prompt not found: ${name}`);
}
