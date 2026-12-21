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
  {
    name: "dev_analyze_task_spec",
    description: "Parse METARANG-HUB-META task specification, dependency readiness (depends_on), target/shared repos, and mandatory hard-gate checklists for Gemini CLI execution",
    inputSchema: {
      type: "object",
      properties: {
        task_uid: { type: "string", description: "Task-UID in WORLD-OF-METARANG/task-hub (e.g. MR-INFRA-05-MCP)" },
        issue_body: { type: "string", description: "Optional raw GitHub Issue Markdown body to parse directly offline" },
      },
    },
  },
  {
    name: "dev_inspect_shared_contract",
    description: "Inspect canonical 11 Arbitrum One ABIs (SHA-256), 7-language i18n manifest, and OpenAPI 3.1 registry from WORLD-OF-METARANG/shared-contracts",
    inputSchema: {
      type: "object",
      properties: {
        artifact_type: {
          type: "string",
          enum: ["abis", "i18n", "openapi", "summary"],
          default: "summary",
        },
        contract_name: { type: "string", description: "Optional Solidity contract name (e.g. PSCToken, LevelKeyNFT)" },
      },
    },
  },
  {
    name: "dev_get_repo_topology_impact",
    description: "Compute repository-level dependency impact & architecture graph via CodeGraphRPC for safe multi-repo PR planning in Gemini CLI",
    inputSchema: {
      type: "object",
      required: ["repo"],
      properties: {
        repo: { type: "string", description: "Target repository slug among the 41 organization repos" },
        max_hops: { type: "integer", minimum: 1, maximum: 4, default: 2 },
      },
    },
  },
  {
    name: "mfl_synthesize_iot_device_tool",
    description: "Synthesize REPO-041 (WORLD-OF-METARANG/multiverse-foundation) MFL 4-tier IoT/Multiverse device bindings (Tier 1 zero-malloc C99 MCU, Tier 2 OpenWrt ring-buffer, Tier 3 Wasm/TS downgrade, Tier 4 Unity 6 C#/MCP)",
    inputSchema: {
      type: "object",
      required: ["world_name", "device_profile"],
      properties: {
        world_name: { type: "string", description: "MFL world identifier (e.g. zero_gravity_station)" },
        device_profile: {
          type: "string",
          enum: ["tier1-mcu-c99", "tier2-gateway-edge", "tier3-web-wasm-ts", "tier4-spatial-unity-mcp"],
        },
        target_mcu: { type: "string", default: "esp32", description: "Optional Tier-1 MCU target (avr, stm32, esp8266, esp32, nrf52)" },
      },
    },
  },
  {
    name: "metarang_get_live_governance_context",
    description: "Self-discovering Preflight Context Engine: dynamically extracts live Living Governance Constitution laws, target repo patterns/DNA, upstream/downstream contract peers, active TH-04 leases, forensic dossiers, and core-algorithms entries directly from WORLD-OF-METARANG repositories",
    inputSchema: {
      type: "object",
      properties: {
        repos: {
          type: "array",
          items: { type: "string" },
          description: "Target repository slugs (e.g. ['core-microservices', 'web-nextjs'])",
        },
        repo: {
          type: "string",
          description: "Optional single or comma-separated repository slug(s)",
        },
        include_laws: { type: "boolean", default: true },
        include_algorithms: { type: "boolean", default: true },
        include_leases: { type: "boolean", default: true },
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

    case "dev_analyze_task_spec": {
      const taskUid = String(args.task_uid ?? "").trim().toUpperCase();
      const rawBody = typeof args.issue_body === "string" ? args.issue_body : "";

      let meta: Record<string, unknown> = {};
      const metaMatch = rawBody.match(/<!--\s*METARANG-HUB-META\s*(\{[\s\S]*?\})\s*-->/);
      if (metaMatch && metaMatch[1]) {
        try {
          meta = JSON.parse(metaMatch[1]) as Record<string, unknown>;
        } catch {
          meta = { parseWarning: "Invalid JSON inside METARANG-HUB-META comment" };
        }
      }

      const acceptanceItems = rawBody
        .split("\n")
        .filter((ln) => /^\s*[-*]\s+/.test(ln))
        .map((ln) => ln.replace(/^\s*[-*]\s+/, "").trim());

      let ledgerEntry: Record<string, unknown> | null = null;
      let unmetDependencies: string[] = [];
      if (taskUid && !rawBody) {
        const ledgerUrl = `https://raw.githubusercontent.com/${cfg.organization}/task-hub/main/ledger/tasks-index.json`;
        const ledger = (await fetchGitHubJson(ledgerUrl, env)) as { tasks?: Array<Record<string, unknown>> };
        const tasks = ledger.tasks ?? [];
        ledgerEntry = tasks.find((t) => String(t.task_uid ?? "").toUpperCase() === taskUid) ?? null;
        const depsRaw = String(ledgerEntry?.depends_on ?? meta.depends_on ?? "NONE");
        const depUids = depsRaw
          .split(/[,;]+/)
          .map((d) => d.trim().toUpperCase())
          .filter((d) => d && d !== "NONE");
        unmetDependencies = depUids.filter((du) => {
          const found = tasks.find((t) => String(t.task_uid ?? "").toUpperCase() === du);
          return !found || found.stage !== "completed";
        });
      } else if (meta.depends_on) {
        const depsRaw = String(meta.depends_on);
        unmetDependencies = depsRaw
          .split(/[,;]+/)
          .map((d) => d.trim().toUpperCase())
          .filter((d) => d && d !== "NONE");
      }

      return wrapTextResult(
        {
          task_uid: taskUid || String(meta.task_uid ?? ""),
          metadata: meta,
          ledgerEntry,
          unmetDependencies,
          readyForExecution: unmetDependencies.length === 0,
          extractedChecklistItems: acceptanceItems,
          requiredHardGates: ["governance", "auto-ci", "security-gate", "ai-spec-gate"],
          requiredDocArtifact: `docs/tasks/${taskUid || String(meta.task_uid ?? "TASK_UID")}/README.md`,
        },
        { plane: "dev", source: "task-hub-spec-analyzer" }
      );
    }

    case "dev_inspect_shared_contract": {
      const artifactType = String(args.artifact_type ?? "summary");
      const contractName = typeof args.contract_name === "string" ? args.contract_name.trim() : "";
      const baseRaw = `https://raw.githubusercontent.com/${cfg.organization}/shared-contracts/main`;

      const { data } = await withEdgeCache(
        env,
        "dev:contracts",
        { artifactType, contractName },
        120,
        async () => {
          if (artifactType === "abis" && contractName) {
            return fetchGitHubJson(`${baseRaw}/abis/${encodeURIComponent(contractName)}.abi.json`, env);
          }
          if (artifactType === "abis") {
            return fetchGitHubJson(`${baseRaw}/abis/index.json`, env);
          }
          if (artifactType === "i18n") {
            return fetchGitHubJson(`${baseRaw}/i18n/locales-manifest.json`, env);
          }
          if (artifactType === "openapi") {
            return fetchGitHubJson(`${baseRaw}/openapi/registry-openapi-3.1.json`, env);
          }
          return {
            repository: `https://github.com/${cfg.organization}/shared-contracts`,
            sdkPackage: "@world-of-metarang/shared-sdk",
            abiManifestUrl: `${baseRaw}/abis/index.json`,
            i18nManifestUrl: `${baseRaw}/i18n/locales-manifest.json`,
            openApiRegistryUrl: `${baseRaw}/openapi/registry-openapi-3.1.json`,
            canonicalContractCount: 11,
            canonicalLocales: ["fa", "en", "ar", "ru", "zh", "tr", "ja"],
          };
        }
      );
      return wrapTextResult(data, { plane: "dev", source: "shared-contracts" });
    }

    case "dev_get_repo_topology_impact": {
      const repo = String(args.repo ?? "").trim();
      const maxHops = Number(args.max_hops ?? 2);
      if (!env.CODE_GRAPH) {
        return wrapTextResult({
          status: "service_binding_offline_preview",
          binding: "CODE_GRAPH (CodeGraphRPC)",
          repo,
          maxHops,
        });
      }
      if (typeof env.CODE_GRAPH.getRepoTopologyImpact === "function") {
        const impact = await env.CODE_GRAPH.getRepoTopologyImpact(repo, maxHops, {
          subject: caller.sub,
          sub: caller.sub,
          tier: caller.tier,
        });
        return wrapTextResult(impact, { plane: "dev", source: "CodeGraphRPC" });
      }
      const fallback = await env.CODE_GRAPH.getBlastRadius(repo, "metarang.dna.json", maxHops, {
        sub: caller.sub,
        tier: caller.tier,
      });
      return wrapTextResult(fallback, { plane: "dev", source: "CodeGraphRPC" });
    }

    case "mfl_synthesize_iot_device_tool": {
      const worldName = String(args.world_name ?? "zero_gravity_station").replace(/[^a-zA-Z0-9_-]/g, "_");
      const profile = String(args.device_profile ?? "tier1-mcu-c99");
      const targetMcu = String(args.target_mcu ?? "esp32").replace(/[^a-zA-Z0-9_-]/g, "");
      const profiles: Record<string, { tier: number; language: string; transports: string[]; artifact: string; guarantee: string }> = {
        "tier1-mcu-c99": {
          tier: 1,
          language: "C99",
          transports: ["UART", "CoAP", "MQTT-SN", "BLE"],
          artifact: `mfl_agent_${worldName}.h`,
          guarantee: `Zero-malloc single-header C99 agent (${targetMcu}) with MFL1+CRC16 binary framing`,
        },
        "tier2-gateway-edge": {
          tier: 2,
          language: "C99+POSIX",
          transports: ["CoAP", "MQTT-SN", "TCP", "HTTP/1.1"],
          artifact: `mfl_gateway_bridge_${worldName}.c`,
          guarantee: "256-frame offline store-and-forward ring-buffer bridge (ARMv6/v7, MIPS, OpenWrt)",
        },
        "tier3-web-wasm-ts": {
          tier: 3,
          language: "TypeScript/Wasm",
          transports: ["HTTP/3", "WebSocket", "HTTP/1.1"],
          artifact: `mflClient_${worldName}.ts`,
          guarantee: "Automatic protocol downgrade negotiation HTTP/3 -> WebSocket -> HTTP/1.1",
        },
        "tier4-spatial-unity-mcp": {
          tier: 4,
          language: "C#+MCP-JSON",
          transports: ["QUIC", "HTTP/3", "WebSocket", "JSON-RPC-MCP"],
          artifact: `Mfl${worldName}Client.cs`,
          guarantee: "Strongly typed Unity 6 C# / Quest 3 bindings + MCP JSON-RPC tool definitions",
        },
      };
      const spec = profiles[profile];
      if (!spec) {
        throw new Error(`Unsupported MFL device_profile: ${profile}`);
      }
      return wrapTextResult(
        {
          repo_id: "REPO-041",
          repository: "WORLD-OF-METARANG/multiverse-foundation",
          license: "AGPL-3.0-only",
          world_name: worldName,
          device_profile: profile,
          target_mcu: targetMcu,
          ...spec,
          cli_command: `PYTHONPATH=src python3 -m mflc synthesize examples/${worldName}.mfl --device-profile ${profile}`,
        },
        { plane: "dev", source: "REPO-041:multiverse-foundation" }
      );
    }

    case "metarang_get_live_governance_context": {
      const rawRepos: string[] = [];
      if (Array.isArray(args.repos)) {
        for (const r of args.repos) {
          const slug = String(r ?? "").trim();
          if (slug) rawRepos.push(slug);
        }
      }
      if (typeof args.repo === "string" && args.repo.trim()) {
        for (const part of args.repo.split(",")) {
          const slug = part.trim();
          if (slug) rawRepos.push(slug);
        }
      }
      const targetRepos = [...new Set(rawRepos.map((s) => s.replace(/[^a-zA-Z0-9._-]/g, "")).filter(Boolean))].slice(0, 12);
      const includeLaws = args.include_laws !== false;
      const includeAlgorithms = args.include_algorithms !== false;
      const includeLeases = args.include_leases !== false;

      const safeFetchJson = async (url: string): Promise<Record<string, unknown> | null> => {
        try {
          const res = await fetchGitHubJson(url, env);
          return res && typeof res === "object" ? (res as Record<string, unknown>) : null;
        } catch {
          return null;
        }
      };

      const safeFetchArray = async (url: string): Promise<unknown[]> => {
        try {
          const res = await fetchGitHubJson(url, env);
          return Array.isArray(res) ? res : [];
        } catch {
          return [];
        }
      };

      const { data, cacheHit } = await withEdgeCache(
        env,
        "dev:live-gov-ctx",
        { targetRepos, includeLaws, includeAlgorithms, includeLeases },
        120,
        async () => {
          const [constitution, repoRegistry, topologyEdges, dossierIndex, algoRegistry] = await Promise.all([
            safeFetchJson("https://raw.githubusercontent.com/WORLD-OF-METARANG/executive-specs/main/constitution/governance-constitution.json"),
            safeFetchJson("https://raw.githubusercontent.com/WORLD-OF-METARANG/task-hub/main/schema/repo-registry.json"),
            safeFetchJson("https://raw.githubusercontent.com/WORLD-OF-METARANG/repo-topology/main/topology/edges.json"),
            safeFetchJson("https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/catalog/dossier-url-index.json"),
            includeAlgorithms
              ? safeFetchJson("https://raw.githubusercontent.com/WORLD-OF-METARANG/core-algorithms/main/catalog/algorithms-registry.json")
              : Promise.resolve(null),
          ]);

          const registryList = Array.isArray(repoRegistry?.repositories)
            ? (repoRegistry.repositories as Array<Record<string, unknown>>)
            : [];
          const edgesList = Array.isArray(topologyEdges?.edges)
            ? (topologyEdges.edges as Array<Record<string, unknown>>)
            : [];
          const dossierMap =
            dossierIndex?.repositories && typeof dossierIndex.repositories === "object"
              ? (dossierIndex.repositories as Record<string, Record<string, unknown>>)
              : {};
          const algoList = Array.isArray(algoRegistry?.algorithms)
            ? (algoRegistry.algorithms as Array<Record<string, unknown>>)
            : [];

          const repoBriefs = await Promise.all(
            targetRepos.map(async (slug) => {
              const regMeta =
                registryList.find(
                  (r) => String(r.name ?? r.repo_slug ?? "").toLowerCase() === slug.toLowerCase()
                ) ?? null;

              const [dna, openPrs] = await Promise.all([
                safeFetchJson(`https://raw.githubusercontent.com/WORLD-OF-METARANG/${slug}/main/metarang.dna.json`),
                includeLeases
                  ? safeFetchArray(`https://api.github.com/repos/WORLD-OF-METARANG/${slug}/pulls?state=open&per_page=10`)
                  : Promise.resolve([]),
              ]);

              const upstreamProviders = [
                ...new Set(
                  edgesList
                    .filter((e) => String(e.from ?? e.source ?? "").toLowerCase() === slug.toLowerCase())
                    .map((e) => String(e.to ?? e.target ?? ""))
                    .filter(Boolean)
                ),
              ].sort();
              const downstreamConsumers = [
                ...new Set(
                  edgesList
                    .filter((e) => String(e.to ?? e.target ?? "").toLowerCase() === slug.toLowerCase())
                    .map((e) => String(e.from ?? e.source ?? ""))
                    .filter(Boolean)
                ),
              ].sort();

              const registeredAlgorithms = algoList
                .filter((a) => String(a.source_repo ?? "").toLowerCase() === slug.toLowerCase())
                .map((a) => ({
                  algo_id: a.algo_id,
                  category: a.category,
                  title_en: a.title_en,
                  file_path: a.file_path,
                  permalink: a.permalink,
                  invariant_locked: Boolean(a.invariant_locked),
                  test_coverage_status: a.test_coverage_status,
                }));

              const activeTh04Leases = (openPrs as Array<Record<string, unknown>>).map((pr) => ({
                pr_number: pr.number,
                title: pr.title,
                author: (pr.user as Record<string, unknown> | undefined)?.login ?? "unknown",
                head_ref: (pr.head as Record<string, unknown> | undefined)?.ref ?? "",
                html_url: pr.html_url,
              }));

              const dossier = dossierMap[slug] ?? null;

              return {
                repo_slug: slug,
                science_branch: regMeta?.science_branch ?? null,
                layer: regMeta?.layer ?? null,
                ci_profile: regMeta?.ci_profile ?? null,
                detected_stack: regMeta?.detected_stack ?? null,
                governance_mode: regMeta?.governance_mode ?? "single-point-of-entry",
                dna_present: Boolean(dna),
                dna_summary: dna
                  ? {
                      criticality_tier: dna.criticality_tier ?? null,
                      deployment_plane: dna.deployment_plane ?? null,
                      atomic_lock_peers: dna.atomic_lock_peers ?? [],
                    }
                  : null,
                upstream_providers: upstreamProviders,
                downstream_consumers: downstreamConsumers,
                forensic_dossier: dossier
                  ? {
                      dossier_url: dossier.dossier_url,
                      technical_analysis_url: dossier.technical_analysis_url,
                      dossier_sha256: dossier.dossier_sha256,
                    }
                  : null,
                registered_algorithms: registeredAlgorithms,
                active_th04_open_prs: activeTh04Leases,
                mandatory_ci_gates: [
                  "governance",
                  "auto-ci",
                  "security-gate (security-summary-gate)",
                  "arbitration-gate (TH-04, CG-ALGO-01, arbiter:consumer:<repo>)",
                  "ai-spec-gate",
                ],
              };
            })
          );

          const laws = Array.isArray(constitution?.laws)
            ? (constitution.laws as Array<Record<string, unknown>>).map((l) => ({
                law_id: l.law_id,
                title_en: l.title_en,
                severity: l.severity,
                enforced_rule_codes: l.enforced_rule_codes,
              }))
            : [];

          const arbiterRuleCodes = Array.isArray(constitution?.arbiter_rule_registry)
            ? (constitution.arbiter_rule_registry as Array<Record<string, unknown>>).map((r) => r.rule_code)
            : [];

          return {
            organization: "WORLD-OF-METARANG",
            caller: caller.sub,
            constitution_version: constitution?.constitution_version ?? "2.0.0",
            constitution_url: "https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json",
            active_repository_count: registryList.length,
            ...(includeLaws ? { laws, arbiter_rule_codes: arbiterRuleCodes } : {}),
            repositories: repoBriefs,
            preflight_cli: `python3 task-hub/scripts/metarang_preflight.py --repos ${targetRepos.join(",") || "<slug>"}`,
          };
        }
      );

      return wrapTextResult(data, { plane: "dev", source: "live-governance-context", cacheHit });
    }

    default:
      throw new Error(`Unknown engineering /mcp/dev tool: ${name}`);
  }
}
