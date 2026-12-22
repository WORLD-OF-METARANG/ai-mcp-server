<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 039eae278420 -->
<div itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / ai-mcp-server" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/ai-mcp-server" />
  <meta itemprop="programmingLanguage" content="TypeScript, JavaScript, Cloudflare Workers ESM" />
  <meta itemprop="license" content="https://spdx.org/licenses/AGPL-3.0-only.html" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="en-US" />
</div>

![Audit Version](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg) ![40-Repo Readiness](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg) ![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)

**Official Languages (7/7):** [English](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/README.md) · [فارسی](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.fa.md) · [العربية](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ar.md) · [Русский](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ru.md) · [简体中文](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.zh.md) · [Türkçe](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.tr.md) · [日本語](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ja.md)

> **Architectural Role (`ai-agents-mcp` · `REPO-038`):** Official Read-Only Remote MCP Server for the Metaverse Rang (MetaRang) ecosystem. Built with TypeScript & Streamable HTTP, enabling AI agents and developers to query MetaRang docs, APIs, spatial map, 3D assets, WORLD-...
<!-- METARANG-7LANG-HEADER-END -->

# WORLD-OF-METARANG / `ai-mcp-server` (`REPO-038`) — Dual-Plane Cloudflare Edge MCP Gateway

---

## 1. Architectural Role & 4D Governance Taxonomy

`WORLD-OF-METARANG/ai-mcp-server` (`REPO-038`, `metaverse-rang-mcp@2.0.0`, `AGPL-3.0-only`) is the zero-dependency **Cloudflare Workers dual-plane Streamable HTTP Model Context Protocol (MCP `2025-03-26`) gateway** serving the `100M+`-scale **WORLD-OF-METARANG** ecosystem (`https://mcp.metarang.com`; Express rollback tag: `v1.0.0-express-baseline`):

- **Public Citizen Plane (`POST /mcp`):** Edge-cached JSON-RPC 2.0 endpoint exposing **5 public tools**, **3 resources**, and **2 prompts** for tokenomics (`PSC`/`PSD`, 13 citizenship levels), 7-language portals, FAQ docs (`faqhub.ir`), GIS maps (`map.metarang.com`), and 3D assets (`model3d.ir`).
- **Engineering Federation Plane (`POST /mcp/dev`):** Token-gated endpoint exposing all 5 public tools plus **10 Gemini CLI engineering tools** querying `CodeGraphRPC` blast-radius/FTS5 AST graphs, `shared-contracts` ABIs/OpenAPI/i18n manifests, `task-hub` dependency ledgers, and `repo-topology` DNA files.

| Dimension | Verified Ground-Truth (`AUDIT-v2026.12.19-R3`) | Source |
| :--- | :--- | :--- |
| **Repo ID / Slug** | `REPO-038` · `WORLD-OF-METARANG/ai-mcp-server` | `audit-engine/catalog/index-40-repos.json` |
| **Branch / Stage** | `ai-mcp-graph` (`stage3-ai-mcp`) | Stage-3 Governance Scope |
| **Execution Plane** | `Edge-Worker` · `cloudflare-edge-worker` | `wrangler.toml` |
| **Tier / Readiness** | `Tier-1-Mission-Critical` · **`93%`** | `AUDIT-v2026.12.19-R3` |
| **Baseline SHA** | `bf4e5852bec5d7e04da860f152ba90aa9a71b286` | `origin/main` |
| **License / Owner** | `AGPL-3.0-only` · `@hosseinqadiri` (`HM-2000001`) | `LICENSE`, `package.json`, `CODEOWNERS` |
| **Footprint** | `31` files (`0` `.pyc`) · `1,338` source/workflow LOC (`1,581` total LOC) | Git tree + AST scan |
| **Symbols / Tests** | `31` indexed symbols · `1` test file (`4` tests, `243` LOC) | `technical-analysis.json` (`v2.3.0`) |
| **Stack** | `.ts(10), .md(6), .json(5), .yml(2), .mjs(2), .sh(1)` (0 runtime npm deps) | `package.json`, `tsconfig.json` |
| **Atomic Peers** | `code-graph`, `shared-contracts`, `task-hub`, `repo-topology`, `github-bale-router`, `core-microservices`, `sso-core` | Cross-repo RPC & workflow audit |
| **Domains** | `accounts.irpsc.com`, `api.metarang.com`, `faqhub.ir`, `map.metarang.com`, `mcp.metarang.com`, `model3d.ir`, `raw.githubusercontent.com` | `wrangler.toml`, `src/tools/index.ts` |

---

## 2. Cross-Repository Architecture & Flows

`src/index.ts` routes incoming Cloudflare Worker requests into `handleEdgeRequest()` (`src/core/server.ts`), executing `evaluateEdgeRateLimit()`, `verifyEdgeCaller()`, and `dispatchJsonRpc()` with 3-tier edge caching (`withEdgeCache`).

### 2.1 Dual-Plane Cloudflare Edge Mesh Flowchart

```mermaid
flowchart TB
    PUB_AI["Public AI Assistants & Citizens"] -->|"POST /mcp"| ROUTER["handleEdgeRequest()\nsrc/core/server.ts"]
    DEV_CLI["Gemini CLI Agents\n(MCP_DEV_TOKEN + Citizen-ID)"] -->|"POST /mcp/dev"| ROUTER
    ROUTER --> RL["evaluateEdgeRateLimit()\n240/min pub · 120/min dev"] --> AUTH["verifyEdgeCaller()\nsrc/middleware/auth.ts"] --> RPC["dispatchJsonRpc()\nMCP 2025-03-26"]
    RPC --> PUB_EXEC["executePublicTool()\n5 Public Tools"]
    RPC --> DEV_EXEC["executeDevTool()\n10 Dev Tools (/mcp/dev)"]
    RPC --> RES_PR["PUBLIC_RESOURCES (3)\nPUBLIC_PROMPTS (2)"]
    PUB_EXEC --> L2["L2: Cache API\ncaches.default"] --> L3["L3: KV\nMCP_EDGE_CACHE"] --> L1["L1: Isolate Map\n(500 cap)"] --> DATA["tokenomics.json &\nfaqhub / map / model3d"]
    DEV_EXEC -->|"Service Binding"| CG["CODE_GRAPH\n(CodeGraphRPC -> D1 AST)"]
    DEV_EXEC -.->|"Declared unused"| BALE["BALE_ROUTER\n(BaleRouterRPC)"]
    DEV_EXEC -->|"fetchGitHubJson + Cache"| GH["GitHub Raw:\ntask-hub · repo-topology · shared-contracts"]
```

### 2.2 Dual-Plane JSON-RPC 2.0 Request & Edge Cache Sequence

```mermaid
sequenceDiagram
    autonumber
    participant Citizen as Public AI Client
    participant Agent as Gemini CLI Agent
    participant GW as ai-mcp-server
    participant Cache as withEdgeCache (L1/L2/L3)
    participant CG as code-graph (CodeGraphRPC)
    participant GH as raw.githubusercontent.com

    Citizen->>GW: POST /mcp {method:"tools/call", name:"get_tokenomics_info"}
    GW->>Cache: SHA-256("pub:tokenomics:{section}")
    alt Cache Hit (Cache API / KV / Isolate)
        Cache-->>GW: {data, cacheHit: true}
    else Cache Miss
        Cache-->>GW: Compute tokenomics.json + write L1/L2/L3 (TTL 300s)
    end
    GW-->>Citizen: 200 OK JSON-RPC 2.0 (_meta.cacheHit, X-MCP-Plane: public)

    Citizen->>GW: POST /mcp {name:"dev_get_blast_radius"}
    GW-->>Citizen: 200 OK JSON-RPC error -32601 (/mcp/dev restricted)

    Agent->>GW: POST /mcp/dev (Bearer MCP_DEV_TOKEN, X-MetaRang-Citizen-ID)
    GW->>CG: CODE_GRAPH.getBlastRadius(repo, symbolOrFile, maxHops, rpcCaller)
    CG-->>GW: Multi-hop impacted repositories & AST nodes
    GW-->>Agent: 200 OK JSON-RPC 2.0 (_meta.source: "CodeGraphRPC")

    Agent->>GW: POST /mcp/dev {name:"dev_inspect_shared_contract", artifact_type:"abis"}
    GW->>Cache: withEdgeCache("dev:contracts", TTL 120s)
    Cache->>GH: GET /WORLD-OF-METARANG/shared-contracts/main/abis/index.json
    GH-->>Cache: 11 Canonical Arbitrum One ABIs (SHA-256)
    Cache-->>GW: Cached ABI manifest
    GW-->>Agent: 200 OK JSON-RPC 2.0 (_meta.source: "shared-contracts")
```

---

## 3. Codebase Anatomy & Complete Exported Symbols Table

Across **31 tracked files**, 13 source/workflow modules (`1,338` LOC) and `tests/health.test.mjs` (`243` LOC) total `1,581` LOC with **31 indexed AST/workflow symbols**:

- **Entry & Scripts:** `src/index.ts` (`11` LOC, default Worker `fetch` + re-exports), `scripts/copy-data.mjs` (`7` LOC, copies `src/data/tokenomics.json` to `dist/data/`).
- **Core & Middleware:** `src/core/config.ts` (`31` LOC), `src/core/server.ts` (`226` LOC), `src/middleware/auth.ts` (`63` LOC), `src/middleware/rateLimit.ts` (`39` LOC), `src/edge/cache.ts` (`74` LOC).
- **MCP Surface & Types:** `src/tools/index.ts` (`562` LOC), `src/resources/index.ts` (`93` LOC), `src/prompts/index.ts` (`45` LOC), `src/types/env.ts` (`78` LOC).
- **Workflows & Tests:** `.github/workflows/metarang-core.yml` (`60` LOC), `.github/workflows/deploy-edge-worker.yml` (`32` LOC), `tests/health.test.mjs` (`243` LOC).

| # | Symbol | Location | Kind | Responsibility |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `Deploy Cloudflare Edge Dual-MCP Gateway` | `.github/workflows/deploy-edge-worker.yml:1` | `workflow` | Main-branch Cloudflare Workers build, test & deploy. |
| 2 | `MetaRang Unified Governance & CI` | `.github/workflows/metarang-core.yml:5` | `workflow` | Calls `ci-actions@v2` governance, auto-CI, security & AI gates. |
| 3 | `ResolvedGatewayConfig` | `src/core/config.ts:3-15` | `interface` | Normalized gateway URLs, version, TTL & rate limits. |
| 4 | `resolveConfig` | `src/core/config.ts:17-31` | `function` | Hydrates config from `Env` with defaults & lower bounds. |
| 5 | `jsonResponse` | `src/core/server.ts:20-29` | `function` | Builds UTF-8 JSON `Response` with CORS headers. |
| 6 | `dispatchJsonRpc` | `src/core/server.ts:31-130` | `async fn` | Dispatches MCP `2025-03-26` methods (`initialize`, `tools/*`, etc.). |
| 7 | `handleEdgeRequest` | `src/core/server.ts:132-226` | `async fn` | Primary HTTP router enforcing CORS, rate limits, auth & batches. |
| 8 | `sha256Hex` | `src/edge/cache.ts:5-10` | `async fn` | WebCrypto SHA-256 hex digest for cache keys. |
| 9 | `withEdgeCache` | `src/edge/cache.ts:16-74` | `async fn` | 3-tier read-through cache (Cache API -> KV -> Isolate `Map`). |
| 10 | `CallerContext` | `src/middleware/auth.ts:3-8` | `interface` | Principal state (`authenticated`, `sub`, `tier`, `citizenId`). |
| 11 | `verifyEdgeCaller` | `src/middleware/auth.ts:10-63` | `async fn` | Checks Bearer token & `X-MetaRang-Citizen-ID` per plane. |
| 12 | `RateLimitVerdict` | `src/middleware/rateLimit.ts:3-7` | `interface` | Verdict (`allowed`, `remaining`, `resetAtUnixMs`). |
| 13 | `evaluateEdgeRateLimit` | `src/middleware/rateLimit.ts:9-39` | `function` | Isolate-local 60s fixed-window counter per `${plane}:${ip}`. |
| 14 | `McpPromptDescriptor` | `src/prompts/index.ts:1-4` | `interface` | Prompt metadata (`name`, `description`). |
| 15 | `PUBLIC_PROMPTS` | `src/prompts/index.ts:6-15` | `const[]` | 2 onboarding & multi-repo refactor prompt templates. |
| 16 | `getMcpPrompt` | `src/prompts/index.ts:17-45` | `function` | Resolves prompt message arrays by name. |
| 17 | `McpResourceDescriptor` | `src/resources/index.ts:1-6` | `interface` | Resource metadata (`uri`, `name`, `description`, `mimeType`). |
| 18 | `PUBLIC_RESOURCES` | `src/resources/index.ts:8-27` | `const[]` | 3 `metarang://` overview, contract & Gemini CLI resources. |
| 19 | `readMcpResource` | `src/resources/index.ts:29-93` | `function` | Serves Markdown/JSON content for `metarang://` URIs. |
| 20 | `McpToolDescriptor` | `src/tools/index.ts:7-11` | `interface` | Tool schema descriptor (`name`, `description`, `inputSchema`). |
| 21 | `PUBLIC_MCP_TOOLS` | `src/tools/index.ts:13-83` | `const[]` | 5 public citizen tools available on `/mcp` & `/mcp/dev`. |
| 22 | `DEV_MCP_TOOLS` | `src/tools/index.ts:85-207` | `const[]` | 10 engineering federation tools restricted to `/mcp/dev`. |
| 23 | `wrapTextResult` | `src/tools/index.ts:209-219` | `function` | Wraps payloads into MCP text `content[]` + `_meta`. |
| 24 | `fetchGitHubJson` | `src/tools/index.ts:221-234` | `async fn` | Fetches raw GitHub JSON with optional `GITHUB_READ_TOKEN`. |
| 25 | `executePublicTool` | `src/tools/index.ts:236-327` | `async fn` | Runs 5 public tools via `withEdgeCache` (`pub:*`). |
| 26 | `executeDevTool` | `src/tools/index.ts:329-562` | `async fn` | Runs 10 dev tools via `CodeGraphRPC` & GitHub raw API. |
| 27 | `CodeGraphRPC` | `src/types/env.ts:1-33` | `interface` | RPC interface (`getBlastRadius`, `traceCallChain`, `findSymbolReferences`, `searchSymbols`, `getRepoTopologyImpact`). |
| 28 | `BaleRouterRPC` | `src/types/env.ts:35-41` | `interface` | RPC interface (`notifyRepo`) for `github-bale-router`. |
| 29 | `Env` | `src/types/env.ts:43-60` | `interface` | Worker vars, secrets, KV & Service Binding declarations. |
| 30 | `JsonRpcRequest` | `src/types/env.ts:62-67` | `interface` | JSON-RPC 2.0 request envelope (`jsonrpc`, `id?`, `method`, `params?`). |
| 31 | `JsonRpcResponse` | `src/types/env.ts:69-78` | `interface` | JSON-RPC 2.0 response envelope (`result?` or `error?`). |

---

## 4. Contracts, MCP JSON-RPC 2.0 & `CodeGraphRPC` Verification Matrix

- **HTTP Endpoints:** `OPTIONS *`, `GET /`, `GET /health`, `GET /mcp`, `POST /mcp`, `GET /mcp/dev`, `POST /mcp/dev`.
- **5 Public Tools (`/mcp`):** `get_tokenomics_info`, `get_ecosystem_overview`, `search_metarang_docs`, `query_spatial_map`, `browse_3d_assets_catalog`.
- **10 Dev Tools (`/mcp/dev`):** `dev_get_blast_radius`, `dev_trace_call_chain`, `dev_find_symbol_references`, `dev_search_code_fts5`, `dev_get_task_hub_ledger`, `dev_get_repo_topology_dna`, `dev_get_dao_public_decisions`, `dev_analyze_task_spec`, `dev_inspect_shared_contract`, `dev_get_repo_topology_impact`.
- **3 Resources & 2 Prompts:** `metarang://docs/overview`, `metarang://contracts/shared-index`, `metarang://cli/gemini-config`; `getting-started-metarang`, `multi-repo-atomic-refactor`.

| Contract Boundary | `ai-mcp-server` Implementation | Verified Cross-Repo Truth | Status |
| :--- | :--- | :--- | :---: |
| **`CODE_GRAPH` Service** | `wrangler.toml:22` binds `metarang-code-graph-gateway` | `code-graph/gateway/wrangler.toml:1` deploys `metarang-code-graph` | **DRIFT** |
| **`traceCallChain` Args** | `src/tools/index.ts:365` sends 5 args `(repo, symbol, direction, maxHops, rpcCaller)` | `code-graph` expects 3 args `(symbol, depth?, caller?)` | **MISMATCH** |
| **`findSymbolReferences`** | `src/tools/index.ts:375` sends 3 args `(symbol, limit, rpcCaller)` | `code-graph` expects 2 args `(symbol, caller?)` | **MISMATCH** |
| **`searchSymbols` Args** | `src/tools/index.ts:386` sends 4 args `(query, repo, limit, rpcCaller)` | `code-graph` expects 3 args `(query, repo?, caller?)` | **MISMATCH** |
| **RPC Caller Shape** | `src/tools/index.ts:336` sends `{ sub, tier: "internal_agent" }` | `code-graph` expects `{ subject, tier: "internal" }` (collapses to `30/min` public KV) | **MISMATCH** |
| **`BALE_ROUTER` Binding** | `wrangler.toml:26-29` (`metarang-github-bale-router`/`BaleRouterRPC`) | Declared in `Env`, unused in `src/` | **UNUSED** |
| **`tokenomics.json`** | `PSC=20M`, `PSD=2B`, legacy `github.com/iranpsc` | `token-psc=200M` (10x), `token-psd=200K` (10,000x), `WORLD-OF-METARANG` | **DRIFT** |
| **`metarang.dna.json`** | `license: "MIT"`, `has_agents_md: false`, missing 3 peers | `AGPL-3.0-only`, `AGENTS.md` exists, 7 atomic-lock peers | **DRIFT** |

### 4.1 JSON-RPC 2.0 `curl` & TypeScript Usage

```bash
curl -sS https://mcp.metarang.com/health

curl -sS -X POST https://mcp.metarang.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_ecosystem_overview","arguments":{"locale":"en"}}}'

curl -sS -X POST https://mcp.metarang.com/mcp/dev \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${MCP_DEV_TOKEN}" \
  -H "X-MetaRang-Citizen-ID: HM-2000001" \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"dev_get_blast_radius","arguments":{"repo":"shared-contracts","symbol_or_file":"auth_bridge.proto","max_hops":2}}}'
```

```typescript
import type { JsonRpcRequest, JsonRpcResponse } from "./src/types/env.js";

export async function invokeMcpDev(
  token: string,
  citizenId: string,
  name: string,
  args: Record<string, unknown>
): Promise<JsonRpcResponse> {
  const req: JsonRpcRequest = { jsonrpc: "2.0", id: crypto.randomUUID(), method: "tools/call", params: { name, arguments: args } };
  const res = await fetch("https://mcp.metarang.com/mcp/dev", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, "X-MetaRang-Citizen-ID": citizenId },
    body: JSON.stringify(req),
  });
  if (!res.ok) throw new Error(`MCP HTTP ${res.status}`);
  return (await res.json()) as JsonRpcResponse;
}
```

---

## 5. Exact Install, Sync, Build & Test Commands

Requires **Node.js `>=22.0.0`** (`@cloudflare/workers-types ^4.20250214.0`, `typescript ^5.8.2`, built-in `node:test`):

```bash
npm ci              # Deterministic lockfile install
npm run typecheck   # Strict tsc --noEmit (alias: npm run lint)
npm run build       # tsc -p tsconfig.json && node scripts/copy-data.mjs
npm test            # pretest build + node --test tests/health.test.mjs (4 tests)
npm run dev         # Local emulator (npx wrangler@4 dev)
npm run deploy      # Edge publish (npx wrangler@4 deploy)
```

`tests/health.test.mjs` verifies: (1) `GET /health` metadata, (2) `POST /mcp` listing, L1 cache hit (`_meta.cacheHit`), and `-32601` dev-tool blocking, (3) `POST /mcp/dev` `401` enforcement and mocked `CodeGraphRPC.getBlastRadius`, and (4) Gemini CLI tools plus `metarang://cli/gemini-config`.

---

## 6. Environment & Runtime Configuration Matrix

| Key / Binding | Source | Default / Target | Runtime Behavior & Notes |
| :--- | :--- | :--- | :--- |
| `ORGANIZATION` / `SERVICE_VERSION` | `wrangler.toml:7-8` | `WORLD-OF-METARANG` / `2.0.0` | GitHub org slug & MCP `serverInfo.version`. |
| `TIME_TUNNEL_ISSUER` | `wrangler.toml:9` | `https://accounts.irpsc.com` | **Time-Tunnel SSO** issuer (JWKS check pending `MR-MCP-01`). |
| `METARANG_WEB_URL` / `METARANG_API_URL` | `wrangler.toml:10-11` | `https://metarang.com` / `https://api.metarang.com` | 7-language web portal & core API base URLs. |
| `FAQHUB_URL` / `MAP_URL` / `MODEL3D_URL` | `wrangler.toml:12-14` | `faqhub.ir` / `map.metarang.com` / `model3d.ir` | Upstream portals for docs, spatial GIS & 3D catalog tools. |
| `PUBLIC_CACHE_TTL_SECONDS` | `wrangler.toml:15` | `300` (min `15`) | Edge cache TTL for `/mcp` (`src/core/config.ts:27`). |
| `PUBLIC_RATE_LIMIT_PER_MIN` / `DEV_RATE_LIMIT_PER_MIN` | `wrangler.toml:16-17` | `240` / `120` (min `10`) | Per-IP 60s fixed-window request budgets. |
| `MCP_DEV_TOKEN` | Cloudflare Secret | Required (no default) | Gates `/mcp/dev`; fails open when unset (`SEC-MCP-01`). |
| `GITHUB_READ_TOKEN` | Cloudflare Secret | Optional | Optional Bearer token for `fetchGitHubJson`. |
| `CLOUDFLARE_API_TOKEN` | GitHub Secret | Deploy only | Used in `.github/workflows/deploy-edge-worker.yml:26`. |
| `MCP_EDGE_CACHE` | KV Binding | Missing in `wrangler.toml` | Declared in `Env:57`; must be provisioned (`PERF-MCP-02`). |
| `CODE_GRAPH` | `[[services]] :20-23` | `metarang-code-graph-gateway` / `CodeGraphRPC` | Must target `metarang-code-graph` (`SEC-MCP-03`). |
| `BALE_ROUTER` | `[[services]] :26-29` | `metarang-github-bale-router` / `BaleRouterRPC` | Declared for notifications; unused in `src/`. |

---

## 7. Zero-Override 4-Gate `ci-actions@v2` Governance & Forensic Findings

`.github/workflows/metarang-core.yml` enforces the **Zero-Override 4-Gate `ci-actions@v2`** workflow (`governance`, `auto-ci`, `security-gate`, `ai-spec-gate`) requiring Conventional Commits, DCO (`git commit -s`), `Task-UID`, `Citizen-ID`, strict `LF` line endings, 40-char Action SHA pinning, and zero inline scanner bypass annotations.

| Finding ID | Severity | Exact Location | Verified Forensic Evidence (`bf4e5852bec5d7e04da860f152ba90aa9a71b286`) |
| :--- | :---: | :--- | :--- |
| `SEC-MCP-01` | **CRITICAL** | `src/middleware/auth.ts:19-51` | Fail-open `/mcp/dev` auth: when `MCP_DEV_TOKEN` is unset/empty, `verifyEdgeCaller()` returns `authorized: true` and promotes any `Bearer` header to `tier: 'internal_agent'`. |
| `SEC-MCP-02` | **CRITICAL** | `src/middleware/auth.ts:10-63`, `wrangler.toml:9` | Zero Time-Tunnel SSO / OAuth 2.1 / JWKS validation (`iss`, `aud`, `exp`, `nbf`), non-constant-time `!==` comparison (`:21`), and untrusted `X-MetaRang-Citizen-ID` spoofing `caller.sub`. |
| `SEC-MCP-03` | **CRITICAL** | `wrangler.toml:22`, `src/tools/index.ts:336-388,545-556` | Broken `CodeGraphRPC` contract: wrong binding (`metarang-code-graph-gateway`), shifted args on 3/5 methods, and `{ sub, tier: 'internal_agent' }` mismatch collapsing callers to `30/min` public KV. |
| `SEC-MCP-04` | **HIGH** | `src/core/server.ts:37-43,80-95,163-170,206-216` | 500 crash on non-object JSON-RPC payloads; unbounded batch `Promise.all` bypasses rate limits; `GET /mcp/dev` skips auth; unknown public tools fall through to `executeDevTool()`; wildcard CORS on `/mcp/dev`. |
| `SEC-MCP-05` | **HIGH** | `src/tools/index.ts:221-234,236-562` | No runtime `inputSchema` validation; `fetchGitHubJson` lacks timeout, byte cap & `redirect: 'error'` with `GITHUB_READ_TOKEN`; untrusted `task_uid`/`issue_body` interpolated into `requiredDocArtifact` (`:490`). |
| `SEC-MCP-06` | **HIGH** | `.github/workflows/metarang-core.yml:16-20,37`, `deploy-edge-worker.yml:29` | `ai-spec-gate` omits `security-gate` from `needs` (breaking sequential AI queueing), broad top-level write permissions, floating `npx wrangler@4 deploy` without concurrency lock or fail-fast token check. |
| `PERF-MCP-01` | **HIGH** | `src/middleware/rateLimit.ts:1-39` | Isolate-local unbounded `windowCounters` `Map` leaks memory, lacks cross-PoP state, and trusts spoofable `X-Forwarded-For`. |
| `PERF-MCP-02` | **MEDIUM** | `src/edge/cache.ts:38-74`, `src/index.ts:8`, `wrangler.toml` | Missing `MCP_EDGE_CACHE` KV config; blocking `await put()` instead of `ctx.waitUntil(...)` (`_ctx` ignored), no `try/catch`, unbounded query hashing into KV keys. |
| `DEBT-MCP-01` | **HIGH** | `src/data/tokenomics.json:6-22`, `src/tools/index.ts:269-326` | 10x PSC & 10,000x PSD supply drift, legacy `iranpsc` URL, 4 stubbed tools (`search_metarang_docs`, `query_spatial_map`, `browse_3d_assets_catalog`, `dev_get_dao_public_decisions`), 10/15 tools untested. |

---

## 8. `task-hub` Issue-First Workflow, XP Attribution & 5 Governance Vaults

Every change requires an approved `WORLD-OF-METARANG/task-hub` `Task-UID`, a linked sub-issue created before branch push, DCO sign-off (`git commit -s`), `Citizen-ID`, bilingual `docs/tasks/<TASK-UID>/README.md`, and 7-language README parity. Verified merges credit the contributor's **XP Equity Ledger**.

| Task UID | Priority | Initiative & Acceptance Criteria |
| :--- | :---: | :--- |
| `MR-MCP-01` | **P0** | **Fail-Closed `/mcp/dev` Auth & Plane Isolation:** Fail closed without `MCP_DEV_TOKEN`, verify `RS256`/`ES256` Time-Tunnel JWKS + constant-time check, auth `GET /mcp/dev`, restrict `/mcp/dev` CORS, remove `executeDevTool` fallthrough, scope dev resources/prompts. |
| `MR-MCP-02` | **P0** | **Repair `CodeGraphRPC` Contract:** Update `wrangler.toml:22` to `metarang-code-graph`, align `traceCallChain`/`findSymbolReferences`/`searchSymbols` arity & `{ subject, tier: 'internal' }` envelope, add strict RPC contract tests. |
| `MR-MCP-03` | **P1** | **JSON-RPC Hardening & Distributed Rate Limiting:** Return `-32600` on invalid/null payloads, cap batch size & body bytes, adopt Cloudflare Rate Limiting/Durable Objects, validate tool args, harden `fetchGitHubJson`, sanitize `dev_analyze_task_spec`. |
| `MR-MCP-04` | **P1** | **Non-Blocking Edge Cache & On-Chain Tokenomics:** Provision `MCP_EDGE_CACHE` KV + `mcp.metarang.com` route, pass `ctx.waitUntil` with `try/catch`, reconcile `tokenomics.json` with `token-psc`/`token-psd`, wire live tool backends. |
| `MR-MCP-05` | **P2** | **CI Guardrails, Pinned Wrangler & >=90% Coverage:** Set `ai-spec-gate.needs: [governance, security-gate]`, scope permissions, pin `wrangler` + deploy concurrency, sync `metarang.dna.json`, test all 15 tools & negative paths. |

### 8.1 Five Governance Vaults

| Vault | Repository | Synchronized Artifact (`AUDIT-v2026.12.19-R3`) |
| :---: | :--- | :--- |
| **1** | [`WORLD-OF-METARANG/audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) | [`FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md) · [`technical-analysis.json`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/technical-analysis.json) |
| **2** | [`WORLD-OF-METARANG/code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) | [`snapshots/repos/ai-mcp-server.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/ai-mcp-server.symbols.json) |
| **3** | [`WORLD-OF-METARANG/repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) | [`topology/agents-guides/ai-mcp-server.GEMINI.md`](https://github.com/WORLD-OF-METARANG/repo-topology/blob/main/topology/agents-guides/ai-mcp-server.GEMINI.md) |
| **4** | [`WORLD-OF-METARANG/executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) | [`architecture/dossiers/ai-mcp-graph/ai-mcp-server-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/ai-mcp-graph/ai-mcp-server-charter.md) |
| **5** | [`WORLD-OF-METARANG/metarang-media`](https://github.com/WORLD-OF-METARANG/metarang-media) | [`geo-dossiers/ai-mcp-server.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/geo-dossiers/ai-mcp-server.md) |

---

<!-- METARANG-GOV-GRAPH:START -->
## Live Governance, Cross-Repo Topology & Master Sheet Graph

![GOV-STAGE-11](https://img.shields.io/badge/GOV--STAGE--11-staging_%E2%86%92_Dokploy_%2B_k6_%E2%86%92_main-0ea5e9)

- **Canonical Role & Layer:** `ai-mcp-server` · `ai` / `ai-agents-mcp` (`ci_profile: node-ts`) — Cloudflare Edge Model Context Protocol (MCP) developer & citizen AI gateway | سرور لبه MCP هوش مصنوعی متارنگ روی Cloudflare Workers
- **GOV-STAGE-11 Delivery Route:** `staging -> Dokploy Stage + Grafana k6 (AUD-05) -> main` (`dokploy_stage_enabled: true`)
- **Governance Control Plane:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [Living Constitution `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **Upstream Providers:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`core-microservices`](https://github.com/WORLD-OF-METARANG/core-microservices) · [`dao-governance`](https://github.com/WORLD-OF-METARANG/dao-governance) · [`faqhub-api`](https://github.com/WORLD-OF-METARANG/faqhub-api) · [`map-api`](https://github.com/WORLD-OF-METARANG/map-api) · [`multiverse-foundation`](https://github.com/WORLD-OF-METARANG/multiverse-foundation) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`shop-3d-api`](https://github.com/WORLD-OF-METARANG/shop-3d-api) · [`sso-core`](https://github.com/WORLD-OF-METARANG/sso-core) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub)
- **Downstream Consumers (`LOCKSTEP` Peers):** None (independent leaf/control-plane node)
- **Cataloged Core Algorithms (`GOV-ALGO-10`):** [`ALG-SEC-08`](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/src/middleware/rateLimit.ts#L1-L39) (enforceRateLimit) · [Central Registry](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **Live 10-Tab Master Google Sheet (Public Commenter Deep-Links):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
