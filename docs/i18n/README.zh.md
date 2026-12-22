<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 039eae278420 -->
<div dir="ltr" lang="zh-CN" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / ai-mcp-server" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/ai-mcp-server" />
  <meta itemprop="programmingLanguage" content="TypeScript, JavaScript, Cloudflare Workers ESM" />
  <meta itemprop="license" content="https://spdx.org/licenses/AGPL-3.0-only.html" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="zh-CN" />

# Metarang 国际开源元宇宙 / `ai-mcp-server` (`REPO-038`) — Cloudflare 边缘双平面 MCP 网关

[![Audit Baseline](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md)
[![40-Repo Stability](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/technical-analysis.json)
[![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)](https://github.com/WORLD-OF-METARANG/audit-engine)

**语言版本:** [🇺🇸 English](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/README.md) · [🇮🇷 فارسی](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.fa.md) · [🇸🇦 العربية](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ar.md) · [🇷🇺 Русский](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ru.md) · [🇨🇳 中文](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.zh.md) · [🇹🇷 Türkçe](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.tr.md) · [🇯🇵 日本語](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ja.md)
<!-- METARANG-7LANG-HEADER-END -->

---

## 1. 架构定位与四维治理分类表 (4D Governance Taxonomy)

`WORLD-OF-METARANG/ai-mcp-server`（`REPO-038`，npm 包名 `metaverse-rang-mcp@2.0.0`，协议 `AGPL-3.0-only`）是面向 **Metarang 国际开源元宇宙**（`100M+` 并发用户规模，入口 `https://mcp.metarang.com`）的**零运行时依赖 Cloudflare Workers 双平面 Streamable HTTP 模型上下文协议（MCP `2025-03-26`）网关**（旧版 Express 回滚标签：`v1.0.0-express-baseline`）：

- **公共公民平面（`POST /mcp`）：** 具备三层边缘缓存的 JSON-RPC 2.0 端点，公开 **5 个公共工具**、**3 个资源** 和 **2 个提示模板**，涵盖代币经济（`PSC`/`PSD` 与 13 级公民体系）、7 语种门户、知识库检索（`faqhub.ir`）、GIS 空间地图（`map.metarang.com`）与 3D 资产目录（`model3d.ir`）。
- **工程联邦平面（`POST /mcp/dev`）：** 受令牌保护的内部工程端点，除 5 个公共工具外额外提供 **10 个面向 Gemini CLI 的工程工具**，通过私有 Cloudflare Service Binding（`CodeGraphRPC`）执行多跳 AST 爆炸半径与 FTS5 符号检索，并直连 `shared-contracts`（ABI/OpenAPI/i18n 清单）、`task-hub` 依赖账本与 `repo-topology` DNA 拓扑文件。

| 治理维度 | 已核验基准实证值 (`AUDIT-v2026.12.19-R3`) | 证据来源 |
| :--- | :--- | :--- |
| **仓库 ID 与标识** | `REPO-038` · `WORLD-OF-METARANG/ai-mcp-server` | `audit-engine/catalog/index-40-repos.json` |
| **学科分支与阶段** | `ai-mcp-graph` (`stage3-ai-mcp`) | 第 3 阶段 AI 与 MCP 治理域 |
| **执行与部署平面** | `Edge-Worker` · `cloudflare-edge-worker` | `wrangler.toml` |
| **关键等级与就绪度** | `Tier-1-Mission-Critical` · **`93%`** | `AUDIT-v2026.12.19-R3` |
| **基线提交 SHA** | `bf4e5852bec5d7e04da860f152ba90aa9a71b286` | `origin/main` |
| **许可证与所有者** | `AGPL-3.0-only` · `@hosseinqadiri` (`HM-2000001`) | `LICENSE`、`package.json`、`CODEOWNERS` |
| **代码库规模** | `31` 个文件（`0` 个 `.pyc`）· `1,338` 源码/工作流行（总代码 `1,581` 行） | 确定性 Git 树与 AST 扫描 |
| **符号与自动化测试** | `31` 个索引符号 · `1` 个测试文件（`4` 个用例，`243` 行） | `technical-analysis.json` (`v2.3.0`) |
| **核心技术栈** | `.ts(10), .md(6), .json(5), .yml(2), .mjs(2), .sh(1)`（零 npm 运行时依赖） | `package.json`、`tsconfig.json` |
| **原子锁对等仓库** | `code-graph`, `shared-contracts`, `task-hub`, `repo-topology`, `github-bale-router`, `core-microservices`, `sso-core` | 跨仓库 RPC 与工作流审计 |
| **依赖生态域名** | `accounts.irpsc.com`, `api.metarang.com`, `faqhub.ir`, `map.metarang.com`, `mcp.metarang.com`, `model3d.ir`, `raw.githubusercontent.com` | `wrangler.toml`、`src/tools/index.ts` |

---

## 2. 跨仓库架构与执行流

Worker 入口 `src/index.ts` 将所有入站 HTTP 请求委托给 `handleEdgeRequest()`（`src/core/server.ts`），依次经过限流（`evaluateEdgeRateLimit`）、调用方鉴权（`verifyEdgeCaller`）以及 JSON-RPC 2.0 分发器（`dispatchJsonRpc`），并由三层边缘缓存（`withEdgeCache`）提供保护。

### 2.1 双平面 Cloudflare 边缘网格流程图

```mermaid
flowchart TB
    PUB_AI["公共 AI 助手与公民客户端"] -->|"POST /mcp"| ROUTER["handleEdgeRequest()\nsrc/core/server.ts"]
    DEV_CLI["Gemini CLI 工程代理\n(MCP_DEV_TOKEN + Citizen-ID)"] -->|"POST /mcp/dev"| ROUTER
    ROUTER --> RL["evaluateEdgeRateLimit()\n公共 240/分 · 工程 120/分"] --> AUTH["verifyEdgeCaller()\nsrc/middleware/auth.ts"] --> RPC["dispatchJsonRpc()\nMCP 2025-03-26"]
    RPC --> PUB_EXEC["executePublicTool()\n5 个公共工具"]
    RPC --> DEV_EXEC["executeDevTool()\n10 个工程工具 (/mcp/dev)"]
    RPC --> RES_PR["PUBLIC_RESOURCES (3)\nPUBLIC_PROMPTS (2)"]
    PUB_EXEC --> L2["L2: Cache API\ncaches.default"] --> L3["L3: KV\nMCP_EDGE_CACHE"] --> L1["L1: Isolate Map\n(上限 500 条)"] --> DATA["tokenomics.json 及\nfaqhub / map / model3d"]
    DEV_EXEC -->|"Service Binding"| CG["CODE_GRAPH\n(CodeGraphRPC -> D1 AST)"]
    DEV_EXEC -.->|"已声明但未使用"| BALE["BALE_ROUTER\n(BaleRouterRPC)"]
    DEV_EXEC -->|"fetchGitHubJson + 缓存"| GH["GitHub Raw:\ntask-hub · repo-topology · shared-contracts"]
```

### 2.2 双平面 JSON-RPC 2.0 请求与三层边缘缓存时序图

```mermaid
sequenceDiagram
    autonumber
    participant Citizen as 公共 AI 客户端
    participant Agent as Gemini CLI 代理
    participant GW as ai-mcp-server
    participant Cache as withEdgeCache (L1/L2/L3)
    participant CG as code-graph (CodeGraphRPC)
    participant GH as raw.githubusercontent.com

    Citizen->>GW: POST /mcp {method:"tools/call", name:"get_tokenomics_info"}
    GW->>Cache: SHA-256("pub:tokenomics:{section}")
    alt 边缘缓存命中 (Cache API / KV / Isolate)
        Cache-->>GW: {data, cacheHit: true}
    else 缓存未命中
        Cache-->>GW: 读取 tokenomics.json 并回填 L1/L2/L3 (TTL 300s)
    end
    GW-->>Citizen: 200 OK JSON-RPC 2.0 (_meta.cacheHit, X-MCP-Plane: public)

    Citizen->>GW: POST /mcp {name:"dev_get_blast_radius"}
    GW-->>Citizen: 200 OK JSON-RPC error -32601 (仅限 /mcp/dev)

    Agent->>GW: POST /mcp/dev (Bearer MCP_DEV_TOKEN, X-MetaRang-Citizen-ID)
    GW->>CG: CODE_GRAPH.getBlastRadius(repo, symbolOrFile, maxHops, rpcCaller)
    CG-->>GW: 多跳受影响仓库与 AST 节点
    GW-->>Agent: 200 OK JSON-RPC 2.0 (_meta.source: "CodeGraphRPC")

    Agent->>GW: POST /mcp/dev {name:"dev_inspect_shared_contract", artifact_type:"abis"}
    GW->>Cache: withEdgeCache("dev:contracts", TTL 120s)
    Cache->>GH: GET /WORLD-OF-METARANG/shared-contracts/main/abis/index.json
    GH-->>Cache: 11 个 Arbitrum One 权威 ABI (SHA-256)
    Cache-->>GW: 缓存后的 ABI 清单
    GW-->>Agent: 200 OK JSON-RPC 2.0 (_meta.source: "shared-contracts")
```

---

## 3. 代码库解剖与完整导出符号表

全仓共 **31 个跟踪文件**，其中 13 个源码与工作流模块（`1,338` 行）加上测试文件 `tests/health.test.mjs`（`243` 行）共计 `1,581` 行代码，包含 **31 个已索引 AST 与工作流符号**：

- **入口与构建脚本：** `src/index.ts`（`11` 行，默认 Worker `fetch` 与重导出）、`scripts/copy-data.mjs`（`7` 行，将 `src/data/tokenomics.json` 复制至 `dist/data/`）。
- **核心与中间件：** `src/core/config.ts`（`31` 行）、`src/core/server.ts`（`226` 行）、`src/middleware/auth.ts`（`63` 行）、`src/middleware/rateLimit.ts`（`39` 行）、`src/edge/cache.ts`（`74` 行）。
- **MCP 能力面与类型：** `src/tools/index.ts`（`562` 行）、`src/resources/index.ts`（`93` 行）、`src/prompts/index.ts`（`45` 行）、`src/types/env.ts`（`78` 行）。
- **工作流与测试：** `.github/workflows/metarang-core.yml`（`60` 行）、`.github/workflows/deploy-edge-worker.yml`（`32` 行）、`tests/health.test.mjs`（`243` 行）。

| # | 符号名称 | 文件与行号 | 类型 | 职责与契约角色 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `Deploy Cloudflare Edge Dual-MCP Gateway` | `.github/workflows/deploy-edge-worker.yml:1` | `workflow` | `main` 分支触发 Cloudflare Workers 构建、测试与部署。 |
| 2 | `MetaRang Unified Governance & CI` | `.github/workflows/metarang-core.yml:5` | `workflow` | 调用 `ci-actions@v2` 治理、自动 CI、安全与 AI 门禁。 |
| 3 | `ResolvedGatewayConfig` | `src/core/config.ts:3-15` | `interface` | 标准化网关配置结构（URL、版本、缓存 TTL、限流值）。 |
| 4 | `resolveConfig` | `src/core/config.ts:17-31` | `function` | 从 `Env` 解析配置并应用默认值与下限保护。 |
| 5 | `jsonResponse` | `src/core/server.ts:20-29` | `function` | 构造带 UTF-8 与 CORS 响应头的 JSON `Response`。 |
| 6 | `dispatchJsonRpc` | `src/core/server.ts:31-130` | `async fn` | 分发 MCP `2025-03-26` 方法（`initialize`、`tools/*` 等）。 |
| 7 | `handleEdgeRequest` | `src/core/server.ts:132-226` | `async fn` | 主 HTTP 路由器，执行 CORS、限流、鉴权与批量 JSON-RPC。 |
| 8 | `sha256Hex` | `src/edge/cache.ts:5-10` | `async fn` | 基于 WebCrypto 计算小写十六进制 SHA-256 缓存键。 |
| 9 | `withEdgeCache` | `src/edge/cache.ts:16-74` | `async fn` | 三层穿透缓存封装（Cache API -> KV -> Isolate `Map`）。 |
| 10 | `CallerContext` | `src/middleware/auth.ts:3-8` | `interface` | 调用方身份上下文（`authenticated`、`sub`、`tier`、`citizenId`）。 |
| 11 | `verifyEdgeCaller` | `src/middleware/auth.ts:10-63` | `async fn` | 按平面校验 Bearer 令牌与 `X-MetaRang-Citizen-ID`。 |
| 12 | `RateLimitVerdict` | `src/middleware/rateLimit.ts:3-7` | `interface` | 限流判定结果（`allowed`、`remaining`、`resetAtUnixMs`）。 |
| 13 | `evaluateEdgeRateLimit` | `src/middleware/rateLimit.ts:9-39` | `function` | 基于 `${plane}:${ip}` 的 Isolate 本地 60 秒固定窗口计数器。 |
| 14 | `McpPromptDescriptor` | `src/prompts/index.ts:1-4` | `interface` | MCP 提示元数据描述（`name`、`description`）。 |
| 15 | `PUBLIC_PROMPTS` | `src/prompts/index.ts:6-15` | `const[]` | 2 个入门引导与多仓库原子重构提示模板。 |
| 16 | `getMcpPrompt` | `src/prompts/index.ts:17-45` | `function` | 按名称解析并返回提示消息数组。 |
| 17 | `McpResourceDescriptor` | `src/resources/index.ts:1-6` | `interface` | MCP 资源元数据（`uri`、`name`、`description`、`mimeType`）。 |
| 18 | `PUBLIC_RESOURCES` | `src/resources/index.ts:8-27` | `const[]` | 3 个 `metarang://` 概览、合约与 Gemini CLI 配置资源。 |
| 19 | `readMcpResource` | `src/resources/index.ts:29-93` | `function` | 为已注册 `metarang://` URI 返回 Markdown/JSON 内容。 |
| 20 | `McpToolDescriptor` | `src/tools/index.ts:7-11` | `interface` | 工具模式描述（`name`、`description`、`inputSchema`）。 |
| 21 | `PUBLIC_MCP_TOOLS` | `src/tools/index.ts:13-83` | `const[]` | 5 个公共公民工具，同时开放于 `/mcp` 与 `/mcp/dev`。 |
| 22 | `DEV_MCP_TOOLS` | `src/tools/index.ts:85-207` | `const[]` | 10 个工程联邦工具，仅限 `/mcp/dev` 访问。 |
| 23 | `wrapTextResult` | `src/tools/index.ts:209-219` | `function` | 将工具载荷封装为 MCP 文本 `content[]` 与 `_meta`。 |
| 24 | `fetchGitHubJson` | `src/tools/index.ts:221-234` | `async fn` | 拉取 GitHub 原始 JSON（可选附加 `GITHUB_READ_TOKEN`）。 |
| 25 | `executePublicTool` | `src/tools/index.ts:236-327` | `async fn` | 通过 `withEdgeCache`（`pub:*`）执行 5 个公共工具。 |
| 26 | `executeDevTool` | `src/tools/index.ts:329-562` | `async fn` | 通过 `CodeGraphRPC` 与 GitHub 原始接口执行 10 个工程工具。 |
| 27 | `CodeGraphRPC` | `src/types/env.ts:1-33` | `interface` | RPC 接口（`getBlastRadius`、`traceCallChain`、`findSymbolReferences`、`searchSymbols`、`getRepoTopologyImpact`）。 |
| 28 | `BaleRouterRPC` | `src/types/env.ts:35-41` | `interface` | `github-bale-router` 通知 RPC 接口（`notifyRepo`）。 |
| 29 | `Env` | `src/types/env.ts:43-60` | `interface` | Worker 环境变量、密钥、KV 与 Service Binding 绑定声明。 |
| 30 | `JsonRpcRequest` | `src/types/env.ts:62-67` | `interface` | JSON-RPC 2.0 请求信封（`jsonrpc`、`id?`、`method`、`params?`）。 |
| 31 | `JsonRpcResponse` | `src/types/env.ts:69-78` | `interface` | JSON-RPC 2.0 响应信封（`result?` 或 `error?`）。 |

---

## 4. 契约、MCP JSON-RPC 2.0 与 `CodeGraphRPC` 核验矩阵

- **HTTP 端点：** `OPTIONS *`、`GET /`、`GET /health`、`GET /mcp`、`POST /mcp`、`GET /mcp/dev`、`POST /mcp/dev`。
- **5 个公共工具（`/mcp`）：** `get_tokenomics_info`、`get_ecosystem_overview`、`search_metarang_docs`、`query_spatial_map`、`browse_3d_assets_catalog`。
- **10 个工程工具（`/mcp/dev`）：** `dev_get_blast_radius`、`dev_trace_call_chain`、`dev_find_symbol_references`、`dev_search_code_fts5`、`dev_get_task_hub_ledger`、`dev_get_repo_topology_dna`、`dev_get_dao_public_decisions`、`dev_analyze_task_spec`、`dev_inspect_shared_contract`、`dev_get_repo_topology_impact`。
- **3 个资源与 2 个提示：** `metarang://docs/overview`、`metarang://contracts/shared-index`、`metarang://cli/gemini-config`；`getting-started-metarang`、`multi-repo-atomic-refactor`。

| 契约边界 | `ai-mcp-server` 当前实现 | 跨仓库核验实证基准 | 状态 |
| :--- | :--- | :--- | :---: |
| **`CODE_GRAPH` 服务绑定** | `wrangler.toml:22` 指向 `metarang-code-graph-gateway` | `code-graph/gateway/wrangler.toml:1` 实际部署名为 `metarang-code-graph` | **漂移** |
| **`traceCallChain` 参数** | `src/tools/index.ts:365` 传入 5 参数 `(repo, symbol, direction, maxHops, rpcCaller)` | `code-graph` 期望 3 参数 `(symbol, depth?, caller?)` | **不匹配** |
| **`findSymbolReferences`** | `src/tools/index.ts:375` 传入 3 参数 `(symbol, limit, rpcCaller)` | `code-graph` 期望 2 参数 `(symbol, caller?)` | **不匹配** |
| **`searchSymbols` 参数** | `src/tools/index.ts:386` 传入 4 参数 `(query, repo, limit, rpcCaller)` | `code-graph` 期望 3 参数 `(query, repo?, caller?)` | **不匹配** |
| **RPC 调用方结构** | `src/tools/index.ts:336` 发送 `{ sub, tier: "internal_agent" }` | `code-graph` 期望 `{ subject, tier: "internal" }`（导致退化至 `30/分` 公共桶） | **不匹配** |
| **`BALE_ROUTER` 绑定** | `wrangler.toml:26-29`（`metarang-github-bale-router`/`BaleRouterRPC`） | 已在 `Env` 声明，但在 `src/` 中未调用 | **未使用** |
| **`tokenomics.json` 数据** | `PSC=20M`、`PSD=2B`、旧链接 `github.com/iranpsc` | 链上合约 `token-psc=200M`（10 倍）、`token-psd=200K`（10,000 倍） | **漂移** |
| **`metarang.dna.json`** | `license: "MIT"`、`has_agents_md: false`、缺失 3 个对等仓库 | 实际 `AGPL-3.0-only`、存在 `AGENTS.md` 与 7 个原子锁对等仓库 | **漂移** |

### 4.1 JSON-RPC 2.0 `curl` 与 TypeScript 调用示例

```bash
curl -sS https://mcp.metarang.com/health

curl -sS -X POST https://mcp.metarang.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_ecosystem_overview","arguments":{"locale":"zh"}}}'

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

## 5. 精确安装、同步、构建与测试命令

运行环境要求 **Node.js `>=22.0.0`**（开发依赖 `@cloudflare/workers-types ^4.20250214.0`、`typescript ^5.8.2`，内置 `node:test`）：

```bash
npm ci              # 基于 package-lock.json 确定性安装
npm run typecheck   # 严格类型检查 tsc --noEmit（别名：npm run lint）
npm run build       # tsc -p tsconfig.json && node scripts/copy-data.mjs
npm test            # pretest 构建 + node --test tests/health.test.mjs（4 个用例）
npm run dev         # 启动本地 Cloudflare Workers 模拟器（npx wrangler@4 dev）
npm run deploy      # 发布至 Cloudflare Edge（npx wrangler@4 deploy）
```

`tests/health.test.mjs` 验证了 4 项端到端场景：（1）`GET /health` 元数据，（2）`POST /mcp` 工具列表、L1 缓存命中（`_meta.cacheHit`）及工程工具 `-32601` 隔离，（3）`POST /mcp/dev` 的 `401` 令牌拦截与模拟 `CodeGraphRPC.getBlastRadius` 调用，以及（4）Gemini CLI 工具与 `metarang://cli/gemini-config` 资源。

---

## 6. 环境与运行时配置矩阵

| 变量 / 绑定 | 来源 | 默认值 / 目标 | 运行时行为与审计备注 |
| :--- | :--- | :--- | :--- |
| `ORGANIZATION` / `SERVICE_VERSION` | `wrangler.toml:7-8` | `WORLD-OF-METARANG` / `2.0.0` | GitHub 组织标识与 MCP `serverInfo.version`。 |
| `TIME_TUNNEL_ISSUER` | `wrangler.toml:9` | `https://accounts.irpsc.com` | **时间隧道统一身份认证 (Time-Tunnel SSO)** 签发方（JWKS 校验待 `MR-MCP-01` 完成）。 |
| `METARANG_WEB_URL` / `METARANG_API_URL` | `wrangler.toml:10-11` | `https://metarang.com` / `https://api.metarang.com` | 7 语种 Web 门户与核心 API 基础地址。 |
| `FAQHUB_URL` / `MAP_URL` / `MODEL3D_URL` | `wrangler.toml:12-14` | `faqhub.ir` / `map.metarang.com` / `model3d.ir` | 文档、GIS 空间地图与 3D 资产目录上游门户。 |
| `PUBLIC_CACHE_TTL_SECONDS` | `wrangler.toml:15` | `300`（下限 `15`） | `/mcp` 公共工具边缘缓存 TTL（`src/core/config.ts:27`）。 |
| `PUBLIC_RATE_LIMIT_PER_MIN` / `DEV_RATE_LIMIT_PER_MIN` | `wrangler.toml:16-17` | `240` / `120`（下限 `10`） | 单 IP 60 秒固定窗口请求配额。 |
| `MCP_DEV_TOKEN` | Cloudflare Secret | 必填（无默认值） | 保护 `/mcp/dev`；未设置时当前呈 fail-open 状态（`SEC-MCP-01`）。 |
| `GITHUB_READ_TOKEN` | Cloudflare Secret | 可选 | `fetchGitHubJson` 可选 Bearer 令牌。 |
| `CLOUDFLARE_API_TOKEN` | GitHub Secret | 仅部署使用 | 供 `.github/workflows/deploy-edge-worker.yml:26` 使用。 |
| `MCP_EDGE_CACHE` | KV 绑定 | `wrangler.toml` 缺失 | 已在 `Env:57` 声明，需补齐 KV 命名空间配置（`PERF-MCP-02`）。 |
| `CODE_GRAPH` | `[[services]] :20-23` | `metarang-code-graph-gateway` / `CodeGraphRPC` | 必须更正为 `metarang-code-graph`（`SEC-MCP-03`）。 |
| `BALE_ROUTER` | `[[services]] :26-29` | `metarang-github-bale-router` / `BaleRouterRPC` | 已声明用于通知，但 `src/` 中尚未调用。 |

---

## 7. ci-actions@v2 四重零妥协质量门禁与取证审计发现

`.github/workflows/metarang-core.yml` 强制执行 **ci-actions@v2 四重零妥协质量门禁**（`governance`、`auto-ci`、`security-gate`、`ai-spec-gate`），要求遵循 Conventional Commits、DCO 签名（`git commit -s`）、`Task-UID`、`Citizen-ID`、严格 `LF` 换行、40 位 Action Commit SHA 锁定及禁止任何内联扫描器绕过标记。

| 发现 ID | 严重级别 | 精确位置 | 已核验取证证据 (`bf4e5852bec5d7e04da860f152ba90aa9a71b286`) |
| :--- | :---: | :--- | :--- |
| `SEC-MCP-01` | **严重** | `src/middleware/auth.ts:19-51` | `/mcp/dev` fail-open 认证：未配置 `MCP_DEV_TOKEN` 时 `verifyEdgeCaller()` 返回 `authorized: true`，并将任意 `Bearer` 请求头提升为 `tier: 'internal_agent'`。 |
| `SEC-MCP-02` | **严重** | `src/middleware/auth.ts:10-63`、`wrangler.toml:9` | 缺失 **时间隧道统一身份认证 (Time-Tunnel SSO)** / OAuth 2.1 / JWKS 校验（`iss`、`aud`、`exp`、`nbf`），`:21` 行使用非常量时间 `!==` 比较，且盲信 `X-MetaRang-Citizen-ID`。 |
| `SEC-MCP-03` | **严重** | `wrangler.toml:22`、`src/tools/index.ts:336-388,545-556` | `CodeGraphRPC` 跨仓契约失效：服务名错误（`metarang-code-graph-gateway`），5 个方法中有 3 个参数错位，`{ sub, tier: 'internal_agent' }` 不匹配导致全部降级至 `30/分` 公共桶。 |
| `SEC-MCP-04` | **高危** | `src/core/server.ts:37-43,80-95,163-170,206-216` | 非对象 JSON-RPC 载荷触发未捕获 500 崩溃；无界 `Promise.all` 批处理绕过限流；`GET /mcp/dev` 跳过鉴权；未知公共工具穿透至 `executeDevTool()`；`/mcp/dev` 使用通配符 CORS。 |
| `SEC-MCP-05` | **高危** | `src/tools/index.ts:221-234,236-562` | 缺乏运行时 `inputSchema` 校验；`fetchGitHubJson` 携带 `GITHUB_READ_TOKEN` 却缺少超时、字节上限与 `redirect: 'error'`；`dev_analyze_task_spec` 将不可信 `task_uid`/`issue_body` 直接插入 `requiredDocArtifact`（`:490`）。 |
| `SEC-MCP-06` | **高危** | `.github/workflows/metarang-core.yml:16-20,37`、`deploy-edge-worker.yml:29` | `ai-spec-gate.needs` 遗漏 `security-gate`（违反串行 AI 排队护栏），顶层写权限过宽，`deploy-edge-worker.yml:29` 使用浮动 `npx wrangler@4 deploy` 且无并发锁与缺令牌失败机制。 |
| `PERF-MCP-01` | **高危** | `src/middleware/rateLimit.ts:1-39` | Isolate 本地无界 `windowCounters` `Map` 在高基数 IP 下内存泄漏，无法跨 Cloudflare PoP 共享状态，并信任可伪造的 `X-Forwarded-For`。 |
| `PERF-MCP-02` | **中危** | `src/edge/cache.ts:38-74`、`src/index.ts:8`、`wrangler.toml` | `wrangler.toml` 缺少 `MCP_EDGE_CACHE` KV 配置；缓存写入同步 `await put()` 而非 `ctx.waitUntil(...)`（忽略 `_ctx`），缺少 `try/catch` 且对无界查询做 KV 键哈希。 |
| `DEBT-MCP-01` | **高危** | `src/data/tokenomics.json:6-22`、`src/tools/index.ts:269-326` | PSC 供应量偏差 10 倍、PSD 偏差 10,000 倍，遗留 `iranpsc` 链接，4 个工具为桩实现（`search_metarang_docs`、`query_spatial_map`、`browse_3d_assets_catalog`、`dev_get_dao_public_decisions`），15 个工具中有 10 个缺少测试。 |

---

## 8. `task-hub` Issue-First 流程、XP 贡献积分账本与五大治理保险库

所有变更均须在 `WORLD-OF-METARANG/task-hub` 获取已批准的 `Task-UID`，在推送分支前创建并关联子 Issue，使用 DCO 签名提交（`git commit -s`），标注 `Citizen-ID`，补充双语 `docs/tasks/<TASK-UID>/README.md` 并保持 7 语种 README 同步。审核合并后将自动记入贡献者的 **XP 贡献积分账本与国际工程履历**。

| Task UID | 优先级 | 演进举措与验收标准 |
| :--- | :---: | :--- |
| `MR-MCP-01` | **P0** | **Fail-Closed `/mcp/dev` 鉴权与平面隔离：** 未配置 `MCP_DEV_TOKEN` 时强制拒绝，实现 `RS256`/`ES256` 时间隧道 JWKS 校验与常量时间比对，保护 `GET /mcp/dev`，收紧 CORS，移除 `executeDevTool` 穿透，隔离工程资源与提示。 |
| `MR-MCP-02` | **P0** | **修复 `CodeGraphRPC` 跨仓契约：** 将 `wrangler.toml:22` 改为 `metarang-code-graph`，对齐 `traceCallChain`/`findSymbolReferences`/`searchSymbols` 参数与 `{ subject, tier: 'internal' }` 结构，并补全严格 RPC 契约测试。 |
| `MR-MCP-03` | **P1** | **JSON-RPC 加固与分布式限流：** 对非法/空载荷返回 `-32600`，限制批量条数与请求体字节，迁移至 Cloudflare Rate Limiting/Durable Objects，实施参数校验，加固 `fetchGitHubJson` 并净化 `dev_analyze_task_spec`。 |
| `MR-MCP-04` | **P1** | **非阻塞边缘缓存与链上代币经济对齐：** 配置 `MCP_EDGE_CACHE` KV 与 `mcp.metarang.com` 路由，向 `withEdgeCache` 传递 `ctx.waitUntil` 与 `try/catch`，按 `token-psc`/`token-psd` 校准 `tokenomics.json`，接入真实上游。 |
| `MR-MCP-05` | **P2** | **CI 护栏修复、锁定 Wrangler 与测试覆盖率 >=90%：** 设置 `ai-spec-gate.needs: [governance, security-gate]`，收窄作业权限，锁定 `wrangler` 与部署并发锁，同步 `metarang.dna.json`，覆盖全部 15 个工具与安全负路径。 |

### 8.1 五大治理保险库 (5 Governance Vaults)

| 保险库 | 治理仓库 | 已同步取证产物 (`AUDIT-v2026.12.19-R3`) |
| :---: | :--- | :--- |
| **1** | [`WORLD-OF-METARANG/audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) | [`FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md) · [`technical-analysis.json`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/technical-analysis.json) |
| **2** | [`WORLD-OF-METARANG/code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) | [`snapshots/repos/ai-mcp-server.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/ai-mcp-server.symbols.json) |
| **3** | [`WORLD-OF-METARANG/repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) | [`topology/agents-guides/ai-mcp-server.GEMINI.md`](https://github.com/WORLD-OF-METARANG/repo-topology/blob/main/topology/agents-guides/ai-mcp-server.GEMINI.md) |
| **4** | [`WORLD-OF-METARANG/executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) | [`architecture/dossiers/ai-mcp-graph/ai-mcp-server-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/ai-mcp-graph/ai-mcp-server-charter.md) |
| **5** | [`WORLD-OF-METARANG/metarang-media`](https://github.com/WORLD-OF-METARANG/metarang-media) | [`geo-dossiers/ai-mcp-server.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/geo-dossiers/ai-mcp-server.md) |

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## 实时治理、跨仓库拓扑与主表（Master Sheet）图谱

![GOV-STAGE-11](https://img.shields.io/badge/GOV--STAGE--11-staging_%E2%86%92_Dokploy_%2B_k6_%E2%86%92_main-0ea5e9)

- **规范角色与架构层:** `ai-mcp-server` · `ai` / `ai-agents-mcp` (`ci_profile: node-ts`) — Cloudflare Edge Model Context Protocol (MCP) developer & citizen AI gateway | سرور لبه MCP هوش مصنوعی متارنگ روی Cloudflare Workers
- **GOV-STAGE-11 交付路径:** `staging -> Dokploy Stage + Grafana k6 (AUD-05) -> main` (`dokploy_stage_enabled: true`)
- **治理控制平面仓库:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [动态治理宪章 `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **上游提供方:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`core-microservices`](https://github.com/WORLD-OF-METARANG/core-microservices) · [`dao-governance`](https://github.com/WORLD-OF-METARANG/dao-governance) · [`faqhub-api`](https://github.com/WORLD-OF-METARANG/faqhub-api) · [`map-api`](https://github.com/WORLD-OF-METARANG/map-api) · [`multiverse-foundation`](https://github.com/WORLD-OF-METARANG/multiverse-foundation) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`shop-3d-api`](https://github.com/WORLD-OF-METARANG/shop-3d-api) · [`sso-core`](https://github.com/WORLD-OF-METARANG/sso-core) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub)
- **下游消费方（`LOCKSTEP` 协同节点）:** 无（独立节点或控制平面）
- **已编目核心算法（`GOV-ALGO-10`）:** [`ALG-SEC-08`](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/src/middleware/rateLimit.ts#L1-L39) (enforceRateLimit) · [中央注册表](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **10 标签页主 Google Sheet 实时公开链接（Commenter 权限）:** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
