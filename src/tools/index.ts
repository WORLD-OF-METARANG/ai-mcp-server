import tokenomicsData from "../data/tokenomics.json" with { type: "json" };
import { resolveConfig } from "../core/config.js";
import { withEdgeCache } from "../edge/cache.js";
import type { CallerContext } from "../middleware/auth.js";
import type { Env } from "../types/env.js";

export interface McpToolDescriptor {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
}

export const PUBLIC_MCP_TOOLS: McpToolDescriptor[] = [
  {
    name: "get_tokenomics_info",
    description: "Get verified Metaverse Rang tokenomics (PSC, PSD, and 13-level citizenship structure)",
    inputSchema: {
      type: "object",
      properties: {
        section: {
          type: "string",
          enum: ["all", "PSC", "PSD", "citizenship"],
          default: "all",
          description: "Specific tokenomics section to retrieve",
        },
      },
    },
  },
  {
    name: "get_ecosystem_overview",
    description: "Retrieve hyperscale architecture overview, 7-language portals, Browser Web3 standard (viem + wagmi v2) and Time-Tunnel SSO endpoints",
    inputSchema: {
      type: "object",
      properties: {
        locale: {
          type: "string",
          enum: ["fa", "en", "ar", "zh", "ja", "ru", "tr"],
          default: "fa",
        },
      },
    },
  },
  {
    name: "search_metarang_docs",
    description: "Edge-cached documentation & FAQ lookup across MetaRang Knowledge Base (faqhub.ir)",
    inputSchema: {
      type: "object",
      required: ["query"],
      properties: {
        query: { type: "string", description: "Search topic or question" },
        locale: { type: "string", default: "fa" },
      },
    },
  },
  {
    name: "query_spatial_map",
    description: "Edge-cached spatial GIS & virtual land query interface for Ariana Island, Greater Tunb, and Qazvin districts (map.metarang.com)",
    inputSchema: {
      type: "object",
      properties: {
        region: {
          type: "string",
          enum: ["ariana-island", "greater-tunb", "qazvin", "all"],
          default: "all",
        },
      },
    },
  },
  {
    name: "browse_3d_assets_catalog",
    description: "Edge-cached 3D world model & architecture asset catalog summary (model3d.ir / shop-3d-api)",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: ["architecture", "avatars", "vehicles", "foliage", "all"],
          default: "all",
        },
      },
    },
  },
];

export const DEV_MCP_TOOLS: McpToolDescriptor[] = [
  {
    name: "dev_get_blast_radius",
    description: "Compute multi-hop AST blast radius via private Cloudflare Service Binding to code-graph (CodeGraphRPC)",
    inputSchema: {
      type: "object",
      required: ["repo", "symbol_or_file"],
      properties: {
        repo: { type: "string" },
        symbol_or_file: { type: "string" },
        max_hops: { type: "integer", minimum: 1, maximum: 4, default: 2 },
      },
    },
  },
  {
    name: "dev_trace_call_chain",
    description: "Trace upstream/downstream call chain across the 39-repo mesh via CodeGraphRPC",
    inputSchema: {
      type: "object",
      required: ["repo", "symbol"],
      properties: {
        repo: { type: "string" },
        symbol: { type: "string" },
        direction: { type: "string", enum: ["upstream", "downstream"], default: "upstream" },
        max_hops: { type: "integer", minimum: 1, maximum: 4, default: 2 },
      },
    },
  },
  {
    name: "dev_find_symbol_references",
    description: "Locate cross-repository references to a gRPC service, Solidity ABI, or TypeScript/Go symbol via CodeGraphRPC",
    inputSchema: {
      type: "object",
      required: ["symbol"],
      properties: {
        symbol: { type: "string" },
        limit: { type: "integer", minimum: 1, maximum: 50, default: 20 },
      },
    },
  },
  {
    name: "dev_search_code_fts5",
    description: "BM25 full-text symbol search backed by Cloudflare D1 FTS5 in code-graph",
    inputSchema: {
      type: "object",
      required: ["query"],
      properties: {
        query: { type: "string" },
        repo: { type: "string" },
        limit: { type: "integer", minimum: 1, maximum: 50, default: 15 },
      },
    },
  },
  {
    name: "dev_get_task_hub_ledger",
    description: "Read task-hub 39-repo registry, active EP-02 dependency locks (depends_on), and pre-merge readiness",
    inputSchema: {
      type: "object",
      properties: {
        task_uid: { type: "string", description: "Optional Task-UID filter (e.g. EP-02-MCP)" },
      },
    },
  },
  {
    name: "dev_get_repo_topology_dna",
    description: "Fetch machine-readable metarang.dna.json and runtime contract edges from WORLD-OF-METARANG/repo-topology",
    inputSchema: {
      type: "object",
      required: ["repo"],
      properties: {
        repo: { type: "string", description: "Repository slug among the 39 public repos" },
      },
    },
  },
  {
    name: "dev_get_dao_public_decisions",
    description: "Fetch constitutional ADRs/RFCs and dao-governance public architectural & tokenomic decision status",
    inputSchema: {
      type: "object",
      properties: {
        scope: { type: "string", enum: ["all", "architecture", "tokenomics"], default: "all" },
      },
    },
  },
];

function wrapTextResult(payload: unknown, meta?: Record<string, unknown>) {
  return {
    content: [
      {
        type: "text",
        text: JSON.stringify(payload, null, 2),
      },
    ],
    ...(meta ? { _meta: meta } : {}),
  };
}

async function fetchGitHubJson(url: string, env: Env): Promise<unknown> {
  const headers: Record<string, string> = {
    Accept: "application/json",
    "User-Agent": "WORLD-OF-METARANG-MCP-Edge/2.0",
  };
  if (env.GITHUB_READ_TOKEN) {
    headers.Authorization = `Bearer ${env.GITHUB_READ_TOKEN}`;
  }
  const resp = await fetch(url, { headers });
  if (!resp.ok) {
    throw new Error(`Upstream GitHub raw fetch failed (${resp.status}) for ${url}`);
  }
  return resp.json();
}

export async function executePublicTool(
  name: string,
  args: Record<string, unknown>,
  env: Env
): Promise<unknown> {
  const cfg = resolveConfig(env);

  switch (name) {
    case "get_tokenomics_info": {
      const section = String(args.section ?? "all");
      const { data, cacheHit } = await withEdgeCache(env, "pub:tokenomics", { section }, cfg.publicCacheTtlSeconds, async () => {
        if (section === "all") return tokenomicsData;
        if (section === "citizenship") return tokenomicsData.citizenshipLevels;
        if (section === "PSC" || section === "PSD") {
          return (tokenomicsData.tokens as Record<string, unknown>)[section];
        }
        return tokenomicsData;
      });
      return wrapTextResult(data, { cacheHit, plane: "public" });
    }

    case "get_ecosystem_overview": {
      const locale = String(args.locale ?? "fa");
      const { data, cacheHit } = await withEdgeCache(env, "pub:overview", { locale }, cfg.publicCacheTtlSeconds, async () => ({
        organization: cfg.organization,
        publicRepositoriesCount: 39,
        supportedLocales: ["fa", "en", "ar", "zh", "ja", "ru", "tr"],
        requestedLocale: locale,
        portals: {
          web: cfg.metarangWebUrl,
          api: cfg.metarangApiUrl,
          timeTunnelSso: cfg.timeTunnelIssuer,
          faqHub: cfg.faqhubUrl,
          spatialMap: cfg.mapUrl,
          assets3d: cfg.model3dUrl,
          github: `https://github.com/${cfg.organization}`,
        },
        clientStandards: {
          web3: "Browser-native wallet on Arbitrum One (42161) via @world-of-metarang/shared-sdk (viem + wagmi v2 + Multi-RPC Fallback)",
          auth: "OAuth 2.1 + PKCE (S256) via Time-Tunnel (accounts.irpsc.com)",
        },
      }));
      return wrapTextResult(data, { cacheHit, plane: "public" });
    }

    case "search_metarang_docs": {
      const query = String(args.query ?? "").trim();
      const locale = String(args.locale ?? "fa");
      const { data, cacheHit } = await withEdgeCache(env, "pub:docs", { query, locale }, cfg.publicCacheTtlSeconds, async () => ({
        source: cfg.faqhubUrl,
        locale,
        query,
        guidance: `Canonical documentation portal: ${cfg.faqhubUrl} | Open-source specs: https://github.com/${cfg.organization}/executive-specs`,
        quickLinks: [
          `${cfg.faqhubUrl}/?s=${encodeURIComponent(query)}`,
          `${cfg.metarangWebUrl}/${locale}`,
        ],
      }));
      return wrapTextResult(data, { cacheHit, plane: "public" });
    }

    case "query_spatial_map": {
      const region = String(args.region ?? "all");
      const { data, cacheHit } = await withEdgeCache(env, "pub:map", { region }, cfg.publicCacheTtlSeconds, async () => ({
        portal: cfg.mapUrl,
        datasetRepository: `https://github.com/${cfg.organization}/geo-maps`,
        region,
        zones: [
          { slug: "ariana-island", coordinateSystem: "EPSG:4326", format: "GeoJSON / PostGIS 3D Globe" },
          { slug: "greater-tunb", coordinateSystem: "EPSG:4326", format: "GeoJSON / PostGIS 3D Globe" },
          { slug: "qazvin", coordinateSystem: "EPSG:4326", format: "Urban District Polygons" },
        ].filter((z) => region === "all" || z.slug === region),
      }));
      return wrapTextResult(data, { cacheHit, plane: "public" });
    }

    case "browse_3d_assets_catalog": {
      const category = String(args.category ?? "all");
      const { data, cacheHit } = await withEdgeCache(env, "pub:3d", { category }, cfg.publicCacheTtlSeconds, async () => ({
        portal: cfg.model3dUrl,
        openSourceAssetsRepo: `https://github.com/${cfg.organization}/assets-3d-models`,
        contractRepo: `https://github.com/${cfg.organization}/shared-contracts/blob/main/openapi/shop-3d-api/openapi.yaml`,
        category,
        standards: ["GLB/glTF 2.0", "Unity 6 WebGL / Android / Quest 3", "Git LFS"],
      }));
      return wrapTextResult(data, { cacheHit, plane: "public" });
    }

    default:
      throw new Error(`Unknown public /mcp tool: ${name}`);
  }
}

export async function executeDevTool(
  name: string,
  args: Record<string, unknown>,
  env: Env,
  caller: CallerContext
): Promise<unknown> {
  const cfg = resolveConfig(env);
  const rpcCaller = { sub: caller.sub, tier: caller.tier };

  switch (name) {
    case "dev_get_blast_radius": {
      const repo = String(args.repo ?? "");
      const symbolOrFile = String(args.symbol_or_file ?? "");
      const maxHops = Number(args.max_hops ?? 2);
      if (!env.CODE_GRAPH) {
        return wrapTextResult({
          status: "service_binding_offline_preview",
          binding: "CODE_GRAPH (CodeGraphRPC)",
          repo,
          symbolOrFile,
          maxHops,
          note: "Deploy worker with [[services]] binding = CODE_GRAPH to query live Cloudflare D1 AST graph.",
        });
      }
      const res = await env.CODE_GRAPH.getBlastRadius(repo, symbolOrFile, maxHops, rpcCaller);
      return wrapTextResult(res, { plane: "dev", source: "CodeGraphRPC" });
    }

    case "dev_trace_call_chain": {
      const repo = String(args.repo ?? "");
      const symbol = String(args.symbol ?? "");
      const direction = (args.direction === "downstream" ? "downstream" : "upstream") as "upstream" | "downstream";
      const maxHops = Number(args.max_hops ?? 2);
      if (!env.CODE_GRAPH) {
        return wrapTextResult({ status: "service_binding_offline_preview", repo, symbol, direction, maxHops });
      }
      const res = await env.CODE_GRAPH.traceCallChain(repo, symbol, direction, maxHops, rpcCaller);
      return wrapTextResult(res, { plane: "dev", source: "CodeGraphRPC" });
    }

    case "dev_find_symbol_references": {
      const symbol = String(args.symbol ?? "");
      const limit = Number(args.limit ?? 20);
      if (!env.CODE_GRAPH) {
        return wrapTextResult({ status: "service_binding_offline_preview", symbol, limit });
      }
      const res = await env.CODE_GRAPH.findSymbolReferences(symbol, limit, rpcCaller);
      return wrapTextResult(res, { plane: "dev", source: "CodeGraphRPC" });
    }

    case "dev_search_code_fts5": {
      const query = String(args.query ?? "");
      const repo = typeof args.repo === "string" ? args.repo : undefined;
      const limit = Number(args.limit ?? 15);
      if (!env.CODE_GRAPH) {
        return wrapTextResult({ status: "service_binding_offline_preview", query, repo, limit });
      }
      const res = await env.CODE_GRAPH.searchSymbols(query, repo, limit, rpcCaller);
      return wrapTextResult(res, { plane: "dev", source: "CodeGraphRPC" });
    }

    case "dev_get_task_hub_ledger": {
      const taskUid = typeof args.task_uid === "string" ? args.task_uid.trim() : "";
      const { data } = await withEdgeCache(env, "dev:taskhub", { taskUid }, 60, async () => {
        const ledgerUrl = `https://raw.githubusercontent.com/${cfg.organization}/task-hub/main/ledger/tasks-index.json`;
        const ledger = (await fetchGitHubJson(ledgerUrl, env)) as { tasks?: Array<Record<string, unknown>> };
        const tasks = ledger.tasks ?? [];
        return {
          organization: cfg.organization,
          totalTrackedTasks: tasks.length,
          tasks: taskUid ? tasks.filter((t) => t.task_uid === taskUid) : tasks.slice(-20),
        };
      });
      return wrapTextResult(data, { plane: "dev", source: "task-hub" });
    }

    case "dev_get_repo_topology_dna": {
      const repo = String(args.repo ?? "").trim();
      const { data } = await withEdgeCache(env, "dev:dna", { repo }, 120, async () => {
        const dnaUrl = `https://raw.githubusercontent.com/${cfg.organization}/repo-topology/main/topology/dna/${encodeURIComponent(repo)}.dna.json`;
        return fetchGitHubJson(dnaUrl, env);
      });
      return wrapTextResult(data, { plane: "dev", source: "repo-topology" });
    }

    case "dev_get_dao_public_decisions": {
      const scope = String(args.scope ?? "all");
      const payload = {
        governanceRepository: `https://github.com/${cfg.organization}/dao-governance`,
        specsRepository: `https://github.com/${cfg.organization}/executive-specs`,
        scope,
        activeConstitutionalRecords: [
          {
            id: "ADR-0001",
            title: "Public Decision (dao-governance) to task-hub Execution Lifecycle",
            status: "Accepted",
            path: "executive-specs/adr/ADR-0001-dao-governance-rfc-lifecycle.md",
          },
          {
            id: "MCP-V2",
            title: "Hyperscale Dual-Endpoint (/mcp & /mcp/dev) Cloudflare Edge Gateway",
            status: "Active",
            path: "executive-specs/specs/MCP_V2_EXECUTIVE_SPEC.md",
          },
        ],
      };
      return wrapTextResult(payload, { plane: "dev", source: "dao-governance+executive-specs" });
    }

    default:
      throw new Error(`Unknown engineering /mcp/dev tool: ${name}`);
  }
}
