<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 039eae278420 -->
<div dir="ltr" lang="ja-JP" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / ai-mcp-server" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/ai-mcp-server" />
  <meta itemprop="programmingLanguage" content="TypeScript, JavaScript, Cloudflare Workers ESM" />
  <meta itemprop="license" content="https://spdx.org/licenses/AGPL-3.0-only.html" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ja-JP" />

# Metarang オープンソースメタバース / `ai-mcp-server` (`REPO-038`) — Cloudflare エッジ二層 MCP ゲートウェイ

[![Audit Baseline](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md)
[![40-Repo Stability](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/technical-analysis.json)
[![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)](https://github.com/WORLD-OF-METARANG/audit-engine)

**言語:** [🇺🇸 English](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/README.md) · [🇮🇷 فارسی](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.fa.md) · [🇸🇦 العربية](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ar.md) · [🇷🇺 Русский](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ru.md) · [🇨🇳 中文](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.zh.md) · [🇹🇷 Türkçe](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.tr.md) · [🇯🇵 日本語](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ja.md)
<!-- METARANG-7LANG-HEADER-END -->

---

## 1. アーキテクチャ上の役割と 4D ガバナンス分類表

`WORLD-OF-METARANG/ai-mcp-server`（`REPO-038`、`metaverse-rang-mcp@2.0.0`、`AGPL-3.0-only`）は、同時接続 `100M+` 規模の **Metarang オープンソースメタバース** エコシステム（`https://mcp.metarang.com`）向けに構築された、ランタイム npm 依存ゼロの **Cloudflare Workers 二層 Streamable HTTP Model Context Protocol（MCP `2025-03-26`）ゲートウェイ**です（旧 Express ロールバックタグ: `v1.0.0-express-baseline`）：

- **公開市民プレーン（`POST /mcp`）：** トークノミクス（`PSC`/`PSD`、13 段階の市民レベル）、7 言語ポータル、ナレッジベース（`faqhub.ir`）、GIS 空間マップ（`map.metarang.com`）、3D アセット（`model3d.ir`）向けに **5 つの公開ツール**、**3 つのリソース**、**2 つのプロンプト**を提供するエッジキャッシュ対応 JSON-RPC 2.0 エンドポイント。
- **エンジニアリング連邦プレーン（`POST /mcp/dev`）：** 5 つの公開ツールに加えて Gemini CLI 向けの **10 個のエンジニアリングツール**を公開するトークン保護エンドポイント。専用 Service Binding（`CodeGraphRPC`）によるマルチホップ AST 影響範囲・FTS5 検索、`shared-contracts` の ABI/OpenAPI/i18n マニフェスト検査、`task-hub` 依存台帳および `repo-topology` DNA 取得を統合します。

| ガバナンス次元 | 検証済み事実値 (`AUDIT-v2026.12.19-R3`) | 根拠ソース |
| :--- | :--- | :--- |
| **リポジトリ ID / スラッグ** | `REPO-038` · `WORLD-OF-METARANG/ai-mcp-server` | `audit-engine/catalog/index-40-repos.json` |
| **科学ブランチ / ステージ** | `ai-mcp-graph` (`stage3-ai-mcp`) | ステージ 3 AI・MCP ガバナンス領域 |
| **実行 / デプロイプレーン** | `Edge-Worker` · `cloudflare-edge-worker` | `wrangler.toml` |
| **重要度 / 準備度** | `Tier-1-Mission-Critical` · **`93%`** | `AUDIT-v2026.12.19-R3` |
| **ベースライン SHA** | `bf4e5852bec5d7e04da860f152ba90aa9a71b286` | `origin/main` |
| **ライセンス / 所有者** | `AGPL-3.0-only` · `@hosseinqadiri` (`HM-2000001`) | `LICENSE`, `package.json`, `CODEOWNERS` |
| **コード規模** | `31` ファイル（`.pyc` `0` 件）· ソース/WF `1,338` 行（総計 `1,581` 行） | 決定論的 Git ツリー + AST 解析 |
| **シンボル / テスト** | インデックス済み `31` シンボル · テスト `1` ファイル（`4` 件、`243` 行） | `technical-analysis.json` (`v2.3.0`) |
| **主要スタック** | `.ts(10), .md(6), .json(5), .yml(2), .mjs(2), .sh(1)`（実行時 npm 依存ゼロ） | `package.json`, `tsconfig.json` |
| **アトミックロック連携先** | `code-graph`, `shared-contracts`, `task-hub`, `repo-topology`, `github-bale-router`, `core-microservices`, `sso-core` | リポジトリ横断 RPC・WF 監査 |
| **接続ドメイン** | `accounts.irpsc.com`, `api.metarang.com`, `faqhub.ir`, `map.metarang.com`, `mcp.metarang.com`, `model3d.ir`, `raw.githubusercontent.com` | `wrangler.toml`, `src/tools/index.ts` |

---

## 2. リポジトリ横断アーキテクチャと実行フロー

エントリポイント `src/index.ts` は受信リクエストを `handleEdgeRequest()`（`src/core/server.ts`）へ委譲し、レート制限（`evaluateEdgeRateLimit`）、呼び出し元認証（`verifyEdgeCaller`）、3 層エッジキャッシュ（`withEdgeCache`）を備えた JSON-RPC 2.0 ディスパッチャ（`dispatchJsonRpc`）を順に実行します。

### 2.1 二層 Cloudflare エッジメッシュ構成図

```mermaid
flowchart TB
    PUB_AI["公開 AI アシスタントおよび市民"] -->|"POST /mcp"| ROUTER["handleEdgeRequest()\nsrc/core/server.ts"]
    DEV_CLI["Gemini CLI エージェント\n(MCP_DEV_TOKEN + Citizen-ID)"] -->|"POST /mcp/dev"| ROUTER
    ROUTER --> RL["evaluateEdgeRateLimit()\n公開 240/分 · 開発 120/分"] --> AUTH["verifyEdgeCaller()\nsrc/middleware/auth.ts"] --> RPC["dispatchJsonRpc()\nMCP 2025-03-26"]
    RPC --> PUB_EXEC["executePublicTool()\n5 公開ツール"]
    RPC --> DEV_EXEC["executeDevTool()\n10 開発ツール (/mcp/dev)"]
    RPC --> RES_PR["PUBLIC_RESOURCES (3)\nPUBLIC_PROMPTS (2)"]
    PUB_EXEC --> L2["L2: Cache API\ncaches.default"] --> L3["L3: KV\nMCP_EDGE_CACHE"] --> L1["L1: Isolate Map\n(上限 500 件)"] --> DATA["tokenomics.json および\nfaqhub / map / model3d"]
    DEV_EXEC -->|"Service Binding"| CG["CODE_GRAPH\n(CodeGraphRPC -> D1 AST)"]
    DEV_EXEC -.->|"宣言済み・未使用"| BALE["BALE_ROUTER\n(BaleRouterRPC)"]
    DEV_EXEC -->|"fetchGitHubJson + キャッシュ"| GH["GitHub Raw:\ntask-hub · repo-topology · shared-contracts"]
```

### 2.2 二層 JSON-RPC 2.0 リクエストおよびエッジキャッシュ・シーケンス図

```mermaid
sequenceDiagram
    autonumber
    participant Citizen as 公開 AI クライアント
    participant Agent as Gemini CLI エージェント
    participant GW as ai-mcp-server
    participant Cache as withEdgeCache (L1/L2/L3)
    participant CG as code-graph (CodeGraphRPC)
    participant GH as raw.githubusercontent.com

    Citizen->>GW: POST /mcp {method:"tools/call", name:"get_tokenomics_info"}
    GW->>Cache: SHA-256("pub:tokenomics:{section}")
    alt キャッシュヒット (Cache API / KV / Isolate)
        Cache-->>GW: {data, cacheHit: true}
    else キャッシュミス
        Cache-->>GW: tokenomics.json 計算 + L1/L2/L3 書込 (TTL 300s)
    end
    GW-->>Citizen: 200 OK JSON-RPC 2.0 (_meta.cacheHit, X-MCP-Plane: public)

    Citizen->>GW: POST /mcp {name:"dev_get_blast_radius"}
    GW-->>Citizen: 200 OK JSON-RPC error -32601 (/mcp/dev 限定)

    Agent->>GW: POST /mcp/dev (Bearer MCP_DEV_TOKEN, X-MetaRang-Citizen-ID)
    GW->>CG: CODE_GRAPH.getBlastRadius(repo, symbolOrFile, maxHops, rpcCaller)
    CG-->>GW: マルチホップ影響リポジトリと AST ノード
    GW-->>Agent: 200 OK JSON-RPC 2.0 (_meta.source: "CodeGraphRPC")

    Agent->>GW: POST /mcp/dev {name:"dev_inspect_shared_contract", artifact_type:"abis"}
    GW->>Cache: withEdgeCache("dev:contracts", TTL 120s)
    Cache->>GH: GET /WORLD-OF-METARANG/shared-contracts/main/abis/index.json
    GH-->>Cache: Arbitrum One 公式 ABI 11 種 (SHA-256)
    Cache-->>GW: キャッシュ済み ABI マニフェスト
    GW-->>Agent: 200 OK JSON-RPC 2.0 (_meta.source: "shared-contracts")
```

---

## 3. コードベース構造と全エクスポートシンボル一覧表

全 **31 追跡ファイル**のうち、13 個のソース／ワークフローモジュール（`1,338` 行）と `tests/health.test.mjs`（`243` 行）で合計 `1,581` 行となり、**31 個の AST・ワークフローシンボル**が索引付けされています：

- **エントリ・スクリプト:** `src/index.ts`（`11` 行、デフォルト Worker `fetch` と再エクスポート）、`scripts/copy-data.mjs`（`7` 行、`src/data/tokenomics.json` を `dist/data/` へ複製）。
- **コア・ミドルウェア:** `src/core/config.ts`（`31` 行）、`src/core/server.ts`（`226` 行）、`src/middleware/auth.ts`（`63` 行）、`src/middleware/rateLimit.ts`（`39` 行）、`src/edge/cache.ts`（`74` 行）。
- **MCP インターフェース・型:** `src/tools/index.ts`（`562` 行）、`src/resources/index.ts`（`93` 行）、`src/prompts/index.ts`（`45` 行）、`src/types/env.ts`（`78` 行）。
- **ワークフロー・テスト:** `.github/workflows/metarang-core.yml`（`60` 行）、`.github/workflows/deploy-edge-worker.yml`（`32` 行）、`tests/health.test.mjs`（`243` 行）。

| # | シンボル名 | ファイル・行番号 | 種別 | 責務 / コントラクト上の役割 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `Deploy Cloudflare Edge Dual-MCP Gateway` | `.github/workflows/deploy-edge-worker.yml:1` | `workflow` | `main` ブランチでのビルド・テスト・Cloudflare デプロイ。 |
| 2 | `MetaRang Unified Governance & CI` | `.github/workflows/metarang-core.yml:5` | `workflow` | `ci-actions@v2` の統治・auto-CI・セキュリティ・AI ゲート呼び出し。 |
| 3 | `ResolvedGatewayConfig` | `src/core/config.ts:3-15` | `interface` | 正規化された設定構造（URL、バージョン、TTL、レート制限）。 |
| 4 | `resolveConfig` | `src/core/config.ts:17-31` | `function` | `Env` から既定値と下限保護付きで設定を解決。 |
| 5 | `jsonResponse` | `src/core/server.ts:20-29` | `function` | UTF-8 および CORS ヘッダ付き JSON `Response` を生成。 |
| 6 | `dispatchJsonRpc` | `src/core/server.ts:31-130` | `async fn` | MCP `2025-03-26` メソッド（`initialize`, `tools/*` 等）を振分け。 |
| 7 | `handleEdgeRequest` | `src/core/server.ts:132-226` | `async fn` | CORS・レート制限・認証・バッチ JSON-RPC を統合する主 HTTP ルータ。 |
| 8 | `sha256Hex` | `src/edge/cache.ts:5-10` | `async fn` | WebCrypto による SHA-256 16 進キャッシュキー生成。 |
| 9 | `withEdgeCache` | `src/edge/cache.ts:16-74` | `async fn` | 3 層リードスルーキャッシュ（Cache API -> KV -> Isolate `Map`）。 |
| 10 | `CallerContext` | `src/middleware/auth.ts:3-8` | `interface` | 呼び出し元コンテキスト（`authenticated`, `sub`, `tier`, `citizenId`）。 |
| 11 | `verifyEdgeCaller` | `src/middleware/auth.ts:10-63` | `async fn` | プレーン別に Bearer トークンと `X-MetaRang-Citizen-ID` を検証。 |
| 12 | `RateLimitVerdict` | `src/middleware/rateLimit.ts:3-7` | `interface` | レート制限判定結果（`allowed`, `remaining`, `resetAtUnixMs`）。 |
| 13 | `evaluateEdgeRateLimit` | `src/middleware/rateLimit.ts:9-39` | `function` | `${plane}:${ip}` 単位の 60 秒固定ウィンドウ Isolate ローカルカウンタ。 |
| 14 | `McpPromptDescriptor` | `src/prompts/index.ts:1-4` | `interface` | プロンプト定義メタデータ（`name`, `description`）。 |
| 15 | `PUBLIC_PROMPTS` | `src/prompts/index.ts:6-15` | `const[]` | オンボーディングおよびマルチリポジトリ改修用 2 プロンプト。 |
| 16 | `getMcpPrompt` | `src/prompts/index.ts:17-45` | `function` | 名前からプロンプトメッセージ配列を取得。 |
| 17 | `McpResourceDescriptor` | `src/resources/index.ts:1-6` | `interface` | リソース定義メタデータ（`uri`, `name`, `description`, `mimeType`）。 |
| 18 | `PUBLIC_RESOURCES` | `src/resources/index.ts:8-27` | `const[]` | 概要・契約・Gemini CLI 設定の 3 `metarang://` リソース。 |
| 19 | `readMcpResource` | `src/resources/index.ts:29-93` | `function` | 登録済み `metarang://` URI の Markdown/JSON コンテンツを返却。 |
| 20 | `McpToolDescriptor` | `src/tools/index.ts:7-11` | `interface` | ツールの JSON Schema 定義（`name`, `description`, `inputSchema`）。 |
| 21 | `PUBLIC_MCP_TOOLS` | `src/tools/index.ts:13-83` | `const[]` | `/mcp` および `/mcp/dev` で利用可能な 5 公開ツール。 |
| 22 | `DEV_MCP_TOOLS` | `src/tools/index.ts:85-207` | `const[]` | `/mcp/dev` 専用に制限された 10 エンジニアリングツール。 |
| 23 | `wrapTextResult` | `src/tools/index.ts:209-219` | `function` | JSON ペイロードを MCP テキスト `content[]` と `_meta` に包む。 |
| 24 | `fetchGitHubJson` | `src/tools/index.ts:221-234` | `async fn` | 任意の `GITHUB_READ_TOKEN` 付きで GitHub 生 JSON を取得。 |
| 25 | `executePublicTool` | `src/tools/index.ts:236-327` | `async fn` | 5 公開ツールを `withEdgeCache`（`pub:*`）経由で実行。 |
| 26 | `executeDevTool` | `src/tools/index.ts:329-562` | `async fn` | 10 開発ツールを `CodeGraphRPC` および GitHub raw API 経由で実行。 |
| 27 | `CodeGraphRPC` | `src/types/env.ts:1-33` | `interface` | RPC 契約（`getBlastRadius`, `traceCallChain`, `findSymbolReferences`, `searchSymbols`, `getRepoTopologyImpact`）。 |
| 28 | `BaleRouterRPC` | `src/types/env.ts:35-41` | `interface` | `github-bale-router` 通知用 RPC 契約（`notifyRepo`）。 |
| 29 | `Env` | `src/types/env.ts:43-60` | `interface` | Worker 環境変数・シークレット・KV・Service Binding 定義。 |
| 30 | `JsonRpcRequest` | `src/types/env.ts:62-67` | `interface` | JSON-RPC 2.0 リクエスト型（`jsonrpc`, `id?`, `method`, `params?`）。 |
| 31 | `JsonRpcResponse` | `src/types/env.ts:69-78` | `interface` | JSON-RPC 2.0 レスポンス型（`result?` または `error?`）。 |

---

## 4. コントラクト、MCP JSON-RPC 2.0 および `CodeGraphRPC` 検証マトリクス

- **HTTP エンドポイント:** `OPTIONS *`, `GET /`, `GET /health`, `GET /mcp`, `POST /mcp`, `GET /mcp/dev`, `POST /mcp/dev`。
- **5 公開ツール (`/mcp`):** `get_tokenomics_info`, `get_ecosystem_overview`, `search_metarang_docs`, `query_spatial_map`, `browse_3d_assets_catalog`。
- **10 開発ツール (`/mcp/dev`):** `dev_get_blast_radius`, `dev_trace_call_chain`, `dev_find_symbol_references`, `dev_search_code_fts5`, `dev_get_task_hub_ledger`, `dev_get_repo_topology_dna`, `dev_get_dao_public_decisions`, `dev_analyze_task_spec`, `dev_inspect_shared_contract`, `dev_get_repo_topology_impact`。
- **3 リソース・2 プロンプト:** `metarang://docs/overview`, `metarang://contracts/shared-index`, `metarang://cli/gemini-config`; `getting-started-metarang`, `multi-repo-atomic-refactor`。

| コントラクト境界 | `ai-mcp-server` 現行実装 | リポジトリ横断検証事実 | 状態 |
| :--- | :--- | :--- | :---: |
| **`CODE_GRAPH` サービス** | `wrangler.toml:22` が `metarang-code-graph-gateway` を指定 | `code-graph/gateway/wrangler.toml:1` は `metarang-code-graph` として配備 | **ドリフト** |
| **`traceCallChain` 引数** | `src/tools/index.ts:365` が 5 引数 `(repo, symbol, direction, maxHops, rpcCaller)` を送信 | `code-graph` は 3 引数 `(symbol, depth?, caller?)` を期待 | **不一致** |
| **`findSymbolReferences`** | `src/tools/index.ts:375` が 3 引数 `(symbol, limit, rpcCaller)` を送信 | `code-graph` は 2 引数 `(symbol, caller?)` を期待 | **不一致** |
| **`searchSymbols` 引数** | `src/tools/index.ts:386` が 4 引数 `(query, repo, limit, rpcCaller)` を送信 | `code-graph` は 3 引数 `(query, repo?, caller?)` を期待 | **不一致** |
| **RPC 呼び出し元型** | `src/tools/index.ts:336` が `{ sub, tier: "internal_agent" }` を送信 | `code-graph` は `{ subject, tier: "internal" }` を期待（`30/分` 公開枠へ縮退） | **不一致** |
| **`BALE_ROUTER` 結合** | `wrangler.toml:26-29`（`metarang-github-bale-router`/`BaleRouterRPC`） | `Env` に宣言済みだが `src/` 内では未使用 | **未使用** |
| **`tokenomics.json`** | `PSC=20M`, `PSD=2B`, 旧 URL `github.com/iranpsc` | オンチェーン `token-psc=200M`（10 倍）, `token-psd=200K`（10,000 倍） | **ドリフト** |
| **`metarang.dna.json`** | `license: "MIT"`, `has_agents_md: false`, 連携先 3 件欠落 | 実際は `AGPL-3.0-only`, `AGENTS.md` 存在, アトミックロック連携先 7 件 | **ドリフト** |

### 4.1 JSON-RPC 2.0 `curl` および TypeScript 利用例

```bash
curl -sS https://mcp.metarang.com/health

curl -sS -X POST https://mcp.metarang.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_ecosystem_overview","arguments":{"locale":"ja"}}}'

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

## 5. 正確なインストール・同期・ビルド・テストコマンド

**Node.js `>=22.0.0`** が必要です（`@cloudflare/workers-types ^4.20250214.0`, `typescript ^5.8.2`, 標準 `node:test`）：

```bash
npm ci              # package-lock.json からの決定論的インストール
npm run typecheck   # 厳格な型チェック tsc --noEmit（別名: npm run lint）
npm run build       # tsc -p tsconfig.json && node scripts/copy-data.mjs
npm test            # pretest ビルド + node --test tests/health.test.mjs（4 テスト）
npm run dev         # ローカルエミュレータ起動（npx wrangler@4 dev）
npm run deploy      # Cloudflare エッジへデプロイ（npx wrangler@4 deploy）
```

`tests/health.test.mjs` は次の 4 項目を検証します：（1）`GET /health` メタデータ、（2）`POST /mcp` 一覧・L1 キャッシュヒット（`_meta.cacheHit`）・開発ツール `-32601` 遮断、（3）`POST /mcp/dev` の `401` 強制とモック `CodeGraphRPC.getBlastRadius`、（4）Gemini CLI ツール群と `metarang://cli/gemini-config`。

---

## 6. 環境およびランタイム構成マトリクス

| キー / バインディング | 定義元 | 既定値 / 対象 | 実行時動作および監査メモ |
| :--- | :--- | :--- | :--- |
| `ORGANIZATION` / `SERVICE_VERSION` | `wrangler.toml:7-8` | `WORLD-OF-METARANG` / `2.0.0` | GitHub 組織名および MCP `serverInfo.version`。 |
| `TIME_TUNNEL_ISSUER` | `wrangler.toml:9` | `https://accounts.irpsc.com` | **タイムトンネル統合認証 (Time-Tunnel SSO)** 発行元（JWKS 検証は `MR-MCP-01`）。 |
| `METARANG_WEB_URL` / `METARANG_API_URL` | `wrangler.toml:10-11` | `https://metarang.com` / `https://api.metarang.com` | 7 言語 Web ポータルおよびコア API URL。 |
| `FAQHUB_URL` / `MAP_URL` / `MODEL3D_URL` | `wrangler.toml:12-14` | `faqhub.ir` / `map.metarang.com` / `model3d.ir` | ドキュメント・GIS マップ・3D カタログの上流ポータル。 |
| `PUBLIC_CACHE_TTL_SECONDS` | `wrangler.toml:15` | `300`（下限 `15`） | `/mcp` 公開ツールのキャッシュ TTL（`src/core/config.ts:27`）。 |
| `PUBLIC_RATE_LIMIT_PER_MIN` / `DEV_RATE_LIMIT_PER_MIN` | `wrangler.toml:16-17` | `240` / `120`（下限 `10`） | IP ごとの 60 秒固定ウィンドウ上限。 |
| `MCP_DEV_TOKEN` | Cloudflare Secret | 必須（既定値なし） | `/mcp/dev` 保護用；未設定時は現状 fail-open（`SEC-MCP-01`）。 |
| `GITHUB_READ_TOKEN` | Cloudflare Secret | 任意 | `fetchGitHubJson` 用の任意 Bearer トークン。 |
| `CLOUDFLARE_API_TOKEN` | GitHub Secret | デプロイ専用 | `.github/workflows/deploy-edge-worker.yml:26` で使用。 |
| `MCP_EDGE_CACHE` | KV バインディング | `wrangler.toml` 未定義 | `Env:57` で宣言済み；KV 名前空間の構成が必要（`PERF-MCP-02`）。 |
| `CODE_GRAPH` | `[[services]] :20-23` | `metarang-code-graph-gateway` / `CodeGraphRPC` | `metarang-code-graph` へ修正必須（`SEC-MCP-03`）。 |
| `BALE_ROUTER` | `[[services]] :26-29` | `metarang-github-bale-router` / `BaleRouterRPC` | 通知用として宣言済み、`src/` では未使用。 |

---

## 7. ci-actions@v2 4段階ゼロオーバーライド品質ゲートとフォレンジック監査所見

`.github/workflows/metarang-core.yml` は **ci-actions@v2 4段階ゼロオーバーライド品質ゲート**（`governance`, `auto-ci`, `security-gate`, `ai-spec-gate`）を強制し、Conventional Commits、DCO 署名（`git commit -s`）、`Task-UID`、`Citizen-ID`、厳格な `LF` 改行、40 文字 Action SHA 固定、およびインライン検査バイパス禁止を適用します。

| 所見 ID | 深刻度 | 正確な箇所 | 検証済みフォレンジック証拠 (`bf4e5852bec5d7e04da860f152ba90aa9a71b286`) |
| :--- | :---: | :--- | :--- |
| `SEC-MCP-01` | **重大** | `src/middleware/auth.ts:19-51` | `/mcp/dev` の fail-open 認証：`MCP_DEV_TOKEN` が未設定・空の場合、`verifyEdgeCaller()` が `authorized: true` を返し、任意の `Bearer` ヘッダを `tier: 'internal_agent'` に昇格。 |
| `SEC-MCP-02` | **重大** | `src/middleware/auth.ts:10-63`, `wrangler.toml:9` | **タイムトンネル統合認証 (Time-Tunnel SSO)** / OAuth 2.1 / JWKS 検証が未実装（`iss`, `aud`, `exp`, `nbf`）、`:21` で非定数時間比較 `!==` を使用し `X-MetaRang-Citizen-ID` を無検証で信頼。 |
| `SEC-MCP-03` | **重大** | `wrangler.toml:22`, `src/tools/index.ts:336-388,545-556` | `CodeGraphRPC` 契約破綻：サービス名誤り（`metarang-code-graph-gateway`）、5 メソッド中 3 メソッドで引数ずれ、`{ sub, tier: 'internal_agent' }` 不一致により `30/分` 公開枠へ縮退。 |
| `SEC-MCP-04` | **高** | `src/core/server.ts:37-43,80-95,163-170,206-216` | 非オブジェクト JSON-RPC で未処理 500 クラッシュ；無制限バッチ `Promise.all` によるレート制限回避；`GET /mcp/dev` の認証欠落；未知公開ツールの `executeDevTool()` 貫通；`/mcp/dev` のワイルドカード CORS。 |
| `SEC-MCP-05` | **高** | `src/tools/index.ts:221-234,236-562` | `inputSchema` の実行時検証なし；`fetchGitHubJson` が `GITHUB_READ_TOKEN` 送信時にタイムアウト・バイト上限・`redirect: 'error'` 欠落；未検証 `task_uid`/`issue_body` を `requiredDocArtifact`（`:490`）へ埋め込み。 |
| `SEC-MCP-06` | **高** | `.github/workflows/metarang-core.yml:16-20,37`, `deploy-edge-worker.yml:29` | `ai-spec-gate.needs` に `security-gate` 欠落（順次 AI キュー違反）、広範なトップレベル書き込み権限、同時実行ロックやトークン欠如時失敗処理なしの浮動 `npx wrangler@4 deploy`。 |
| `PERF-MCP-01` | **高** | `src/middleware/rateLimit.ts:1-39` | Isolate ローカル無制限 `windowCounters` `Map` がメモリリークを引き起こし、Cloudflare PoP 間で共有されず、偽装可能な `X-Forwarded-For` を信頼。 |
| `PERF-MCP-02` | **中** | `src/edge/cache.ts:38-74`, `src/index.ts:8`, `wrangler.toml` | `MCP_EDGE_CACHE` KV 未設定；`ctx.waitUntil(...)`（`_ctx` 無視）ではなく同期 `await put()` で `try/catch` 欠落、無制限クエリを KV キーへハッシュ化。 |
| `DEBT-MCP-01` | **高** | `src/data/tokenomics.json:6-22`, `src/tools/index.ts:269-326` | PSC 10 倍・PSD 10,000 倍の供給量乖離、旧 `iranpsc` URL、スタブ実装ツール 4 件（`search_metarang_docs`, `query_spatial_map`, `browse_3d_assets_catalog`, `dev_get_dao_public_decisions`）、15 ツール中 10 件が未テスト。 |

---

## 8. `task-hub` Issue-First ワークフロー、XP貢献台帳および 5 大ガバナンス保管庫

すべての変更には `WORLD-OF-METARANG/task-hub` で承認された `Task-UID`、ブランチプッシュ前のサブ Issue 作成・紐付け、DCO 署名（`git commit -s`）、`Citizen-ID`、バイリンガル `docs/tasks/<TASK-UID>/README.md`、および 7 言語 README 同期が必須です。検証済みマージは貢献者の **XP貢献台帳および国際エンジニア実績** に記録されます。

| Task UID | 優先度 | 改善施策および受入基準 |
| :--- | :---: | :--- |
| `MR-MCP-01` | **P0** | **Fail-Closed `/mcp/dev` 認証とプレーン分離:** `MCP_DEV_TOKEN` 欠如時に即時拒否、`RS256`/`ES256` タイムトンネル JWKS + 定数時間比較、`GET /mcp/dev` 認証、CORS 制限、`executeDevTool` 貫通廃止、開発リソース分離。 |
| `MR-MCP-02` | **P0** | **`CodeGraphRPC` 契約修復:** `wrangler.toml:22` を `metarang-code-graph` に修正、`traceCallChain`/`findSymbolReferences`/`searchSymbols` 引数と `{ subject, tier: 'internal' }` を整合し厳格な RPC 契約テストを追加。 |
| `MR-MCP-03` | **P1** | **JSON-RPC 堅牢化と分散レート制限:** 不正ペイロードで `-32600` 返却、バッチ数・バイト上限設定、Cloudflare Rate Limiting/Durable Objects 移行、引数検証、`fetchGitHubJson` 強化、`dev_analyze_task_spec` 無害化。 |
| `MR-MCP-04` | **P1** | **非同期エッジキャッシュとオンチェーン整合:** `MCP_EDGE_CACHE` KV と `mcp.metarang.com` ルートを構成、`try/catch` 付き `ctx.waitUntil` 適用、`tokenomics.json` を `token-psc`/`token-psd` と同期し実バックエンド接続。 |
| `MR-MCP-05` | **P2** | **CI ガード修正・Wrangler 固定・カバレッジ >=90%:** `ai-spec-gate.needs: [governance, security-gate]` 設定、ジョブ権限縮小、`wrangler` 固定とデプロイ排他、`metarang.dna.json` 同期、全 15 ツールと異常系をテスト。 |

### 8.1 5 大ガバナンス保管庫 (5 Governance Vaults)

| 保管庫 | ガバナンスリポジトリ | 同期済みフォレンジック成果物 (`AUDIT-v2026.12.19-R3`) |
| :---: | :--- | :--- |
| **1** | [`WORLD-OF-METARANG/audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) | [`FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md) · [`technical-analysis.json`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/technical-analysis.json) |
| **2** | [`WORLD-OF-METARANG/code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) | [`snapshots/repos/ai-mcp-server.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/ai-mcp-server.symbols.json) |
| **3** | [`WORLD-OF-METARANG/repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) | [`topology/agents-guides/ai-mcp-server.GEMINI.md`](https://github.com/WORLD-OF-METARANG/repo-topology/blob/main/topology/agents-guides/ai-mcp-server.GEMINI.md) |
| **4** | [`WORLD-OF-METARANG/executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) | [`architecture/dossiers/ai-mcp-graph/ai-mcp-server-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/ai-mcp-graph/ai-mcp-server-charter.md) |
| **5** | [`WORLD-OF-METARANG/metarang-media`](https://github.com/WORLD-OF-METARANG/metarang-media) | [`geo-dossiers/ai-mcp-server.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/geo-dossiers/ai-mcp-server.md) |

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## ライブ・ガバナンス、リポジトリ間トポロジー＆マスターシート・グラフ

![GOV-STAGE-11](https://img.shields.io/badge/GOV--STAGE--11-staging_%E2%86%92_Dokploy_%2B_k6_%E2%86%92_main-0ea5e9)

- **標準ロールとアーキテクチャ層:** `ai-mcp-server` · `ai` / `ai-agents-mcp` (`ci_profile: node-ts`) — Cloudflare Edge Model Context Protocol (MCP) developer & citizen AI gateway | سرور لبه MCP هوش مصنوعی متارنگ روی Cloudflare Workers
- **GOV-STAGE-11 デリバリー経路:** `staging -> Dokploy Stage + Grafana k6 (AUD-05) -> main` (`dokploy_stage_enabled: true`)
- **ガバナンス制御プレーン:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [リビング憲法 `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **上流プロバイダー:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`core-microservices`](https://github.com/WORLD-OF-METARANG/core-microservices) · [`dao-governance`](https://github.com/WORLD-OF-METARANG/dao-governance) · [`faqhub-api`](https://github.com/WORLD-OF-METARANG/faqhub-api) · [`map-api`](https://github.com/WORLD-OF-METARANG/map-api) · [`multiverse-foundation`](https://github.com/WORLD-OF-METARANG/multiverse-foundation) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`shop-3d-api`](https://github.com/WORLD-OF-METARANG/shop-3d-api) · [`sso-core`](https://github.com/WORLD-OF-METARANG/sso-core) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub)
- **下流コンシューマー（`LOCKSTEP` ピア）:** なし（独立ノード）
- **登録済みコアアルゴリズム（`GOV-ALGO-10`）:** [`ALG-SEC-08`](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/src/middleware/rateLimit.ts#L1-L39) (enforceRateLimit) · [中央レジストリ](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **ライブ 10 タブ Master Google Sheet（公開コメント権限ディープリンク）:** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
