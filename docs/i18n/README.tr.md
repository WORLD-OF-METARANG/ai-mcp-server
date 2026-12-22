<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 039eae278420 -->
<div dir="ltr" lang="tr-TR" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / ai-mcp-server" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/ai-mcp-server" />
  <meta itemprop="programmingLanguage" content="TypeScript, JavaScript, Cloudflare Workers ESM" />
  <meta itemprop="license" content="https://spdx.org/licenses/AGPL-3.0-only.html" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="tr-TR" />

# Metarang Açık Kaynak Metaverse / `ai-mcp-server` (`REPO-038`) — Çift Düzlemli Cloudflare Edge MCP Ağ Geçidi

[![Audit Baseline](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md)
[![40-Repo Stability](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/technical-analysis.json)
[![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)](https://github.com/WORLD-OF-METARANG/audit-engine)

**Diller:** [🇺🇸 English](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/README.md) · [🇮🇷 فارسی](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.fa.md) · [🇸🇦 العربية](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ar.md) · [🇷🇺 Русский](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ru.md) · [🇨🇳 中文](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.zh.md) · [🇹🇷 Türkçe](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.tr.md) · [🇯🇵 日本語](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ja.md)
<!-- METARANG-7LANG-HEADER-END -->

---

## 1. Mimari Rol ve 4 Boyutlu Yönetişim Taksonomisi (4D Governance Taxonomy)

`WORLD-OF-METARANG/ai-mcp-server` (`REPO-038`, `metaverse-rang-mcp@2.0.0`, `AGPL-3.0-only`), `100M+` eşzamanlı kullanıcı ölçeğindeki **Metarang Açık Kaynak Metaverse** ekosistemine (`https://mcp.metarang.com`) hizmet veren, harici npm çalışma zamanı bağımlılığı bulunmayan **Cloudflare Workers çift düzlemli Streamable HTTP Model Context Protocol (MCP `2025-03-26`) ağ geçididir** (eski Express geri dönüş etiketi: `v1.0.0-express-baseline`):

- **Genel Vatandaş Düzlemi (`POST /mcp`):** Token ekonomisi (`PSC`/`PSD`, 13 vatandaşlık seviyesi), 7 dilli portallar, bilgi tabanı (`faqhub.ir`), CBS mekânsal haritaları (`map.metarang.com`) ve 3B varlıklar (`model3d.ir`) için **5 genel araç**, **3 kaynak** ve **2 istem şablonu** sunan uç önbellekli JSON-RPC 2.0 uç noktası.
- **Mühendislik Federasyon Düzlemi (`POST /mcp/dev`):** 5 genel araca ek olarak Gemini CLI ajanları için **10 mühendislik aracı** sunan belirteç korumalı uç nokta; özel `CodeGraphRPC` üzerinden çok adımlı AST etki yarıçapı ve FTS5 sorgularını, `shared-contracts` ABI/OpenAPI/i18n bildirimlerini, `task-hub` bağımlılık defterini ve `repo-topology` DNA dosyalarını sorgular.

| Yönetişim Boyutu | Doğrulanmış Temel Değer (`AUDIT-v2026.12.19-R3`) | Kanıt Kaynağı |
| :--- | :--- | :--- |
| **Depo Kimliği / Kısa Ad** | `REPO-038` · `WORLD-OF-METARANG/ai-mcp-server` | `audit-engine/catalog/index-40-repos.json` |
| **Bilim Dalı / Aşama** | `ai-mcp-graph` (`stage3-ai-mcp`) | 3. Aşama Yönetişim Kapsamı |
| **Çalışma Düzlemi** | `Edge-Worker` · `cloudflare-edge-worker` | `wrangler.toml` |
| **Kritiklik / Hazırlık** | `Tier-1-Mission-Critical` · **`93%`** | `AUDIT-v2026.12.19-R3` |
| **Referans Commit SHA** | `bf4e5852bec5d7e04da860f152ba90aa9a71b286` | `origin/main` |
| **Lisans / Sorumlu** | `AGPL-3.0-only` · `@hosseinqadiri` (`HM-2000001`) | `LICENSE`, `package.json`, `CODEOWNERS` |
| **Kod Tabanı Hacmi** | `31` dosya (`0` `.pyc`) · `1,338` kaynak/iş akışı satırı (toplam `1,581` satır) | Deterministik Git ağacı + AST taraması |
| **Semboller / Testler** | `31` dizinli sembol · `1` test dosyası (`4` test, `243` satır) | `technical-analysis.json` (`v2.3.0`) |
| **Teknoloji Yığını** | `.ts(10), .md(6), .json(5), .yml(2), .mjs(2), .sh(1)` (0 runtime npm bağımlılığı) | `package.json`, `tsconfig.json` |
| **Atomik Kilit Eşleri** | `code-graph`, `shared-contracts`, `task-hub`, `repo-topology`, `github-bale-router`, `core-microservices`, `sso-core` | Depolar arası RPC ve iş akışı denetimi |
| **Tüketilen Alan Adları** | `accounts.irpsc.com`, `api.metarang.com`, `faqhub.ir`, `map.metarang.com`, `mcp.metarang.com`, `model3d.ir`, `raw.githubusercontent.com` | `wrangler.toml`, `src/tools/index.ts` |

---

## 2. Depolar Arası Mimari ve Yürütme Akışları

`src/index.ts` giriş noktası gelen her Cloudflare Worker isteğini `handleEdgeRequest()` (`src/core/server.ts`) işlevine aktarır; istek sırasıyla hız sınırlama (`evaluateEdgeRateLimit`), çağıran doğrulama (`verifyEdgeCaller`) ve üç katmanlı uç önbellek (`withEdgeCache`) destekli JSON-RPC 2.0 dağıtımından (`dispatchJsonRpc`) geçer.

### 2.1 Çift Düzlemli Cloudflare Edge Ağı Akış Şeması

```mermaid
flowchart TB
    PUB_AI["Genel Yapay Zekâ Asistanları ve Vatandaşlar"] -->|"POST /mcp"| ROUTER["handleEdgeRequest()\nsrc/core/server.ts"]
    DEV_CLI["Gemini CLI Ajanları\n(MCP_DEV_TOKEN + Citizen-ID)"] -->|"POST /mcp/dev"| ROUTER
    ROUTER --> RL["evaluateEdgeRateLimit()\n240/dk genel · 120/dk müh."] --> AUTH["verifyEdgeCaller()\nsrc/middleware/auth.ts"] --> RPC["dispatchJsonRpc()\nMCP 2025-03-26"]
    RPC --> PUB_EXEC["executePublicTool()\n5 Genel Araç"]
    RPC --> DEV_EXEC["executeDevTool()\n10 Mühendislik Aracı (/mcp/dev)"]
    RPC --> RES_PR["PUBLIC_RESOURCES (3)\nPUBLIC_PROMPTS (2)"]
    PUB_EXEC --> L2["L2: Cache API\ncaches.default"] --> L3["L3: KV\nMCP_EDGE_CACHE"] --> L1["L1: Isolate Map\n(500 kayıt sınırı)"] --> DATA["tokenomics.json ve\nfaqhub / map / model3d"]
    DEV_EXEC -->|"Service Binding"| CG["CODE_GRAPH\n(CodeGraphRPC -> D1 AST)"]
    DEV_EXEC -.->|"Tanımlı, kullanılmıyor"| BALE["BALE_ROUTER\n(BaleRouterRPC)"]
    DEV_EXEC -->|"fetchGitHubJson + Önbellek"| GH["GitHub Raw:\ntask-hub · repo-topology · shared-contracts"]
```

### 2.2 Çift Düzlemli JSON-RPC 2.0 İstek ve Uç Önbellek Sıra Diyagramı

```mermaid
sequenceDiagram
    autonumber
    participant Citizen as Genel Yapay Zekâ İstemcisi
    participant Agent as Gemini CLI Ajanı
    participant GW as ai-mcp-server
    participant Cache as withEdgeCache (L1/L2/L3)
    participant CG as code-graph (CodeGraphRPC)
    participant GH as raw.githubusercontent.com

    Citizen->>GW: POST /mcp {method:"tools/call", name:"get_tokenomics_info"}
    GW->>Cache: SHA-256("pub:tokenomics:{section}")
    alt Önbellek İsabeti (Cache API / KV / Isolate)
        Cache-->>GW: {data, cacheHit: true}
    else Önbellek Iskası
        Cache-->>GW: tokenomics.json hesapla + L1/L2/L3 yaz (TTL 300s)
    end
    GW-->>Citizen: 200 OK JSON-RPC 2.0 (_meta.cacheHit, X-MCP-Plane: public)

    Citizen->>GW: POST /mcp {name:"dev_get_blast_radius"}
    GW-->>Citizen: 200 OK JSON-RPC error -32601 (/mcp/dev ile sınırlı)

    Agent->>GW: POST /mcp/dev (Bearer MCP_DEV_TOKEN, X-MetaRang-Citizen-ID)
    GW->>CG: CODE_GRAPH.getBlastRadius(repo, symbolOrFile, maxHops, rpcCaller)
    CG-->>GW: Çok adımlı etkilenen depolar ve AST düğümleri
    GW-->>Agent: 200 OK JSON-RPC 2.0 (_meta.source: "CodeGraphRPC")

    Agent->>GW: POST /mcp/dev {name:"dev_inspect_shared_contract", artifact_type:"abis"}
    GW->>Cache: withEdgeCache("dev:contracts", TTL 120s)
    Cache->>GH: GET /WORLD-OF-METARANG/shared-contracts/main/abis/index.json
    GH-->>Cache: 11 Kanonik Arbitrum One ABI (SHA-256)
    Cache-->>GW: Önbelleklenmiş ABI bildirimi
    GW-->>Agent: 200 OK JSON-RPC 2.0 (_meta.source: "shared-contracts")
```

---

## 3. Kod Tabanı Anatomisi ve Eksiksiz Dışa Aktarılan Semboller Tablosu

**31 izlenen dosya** içinde 13 kaynak/iş akışı modülü (`1,338` satır) ve `tests/health.test.mjs` (`243` satır) toplam `1,581` kod satırı ile **31 dizinli AST ve iş akışı sembolü** içerir:

- **Giriş ve Betikler:** `src/index.ts` (`11` satır, varsayılan Worker `fetch` ve yeniden dışa aktarımlar), `scripts/copy-data.mjs` (`7` satır, `src/data/tokenomics.json` dosyasını `dist/data/` içine kopyalar).
- **Çekirdek ve Ara Yazılımlar:** `src/core/config.ts` (`31` satır), `src/core/server.ts` (`226` satır), `src/middleware/auth.ts` (`63` satır), `src/middleware/rateLimit.ts` (`39` satır), `src/edge/cache.ts` (`74` satır).
- **MCP Yüzeyi ve Türler:** `src/tools/index.ts` (`562` satır), `src/resources/index.ts` (`93` satır), `src/prompts/index.ts` (`45` satır), `src/types/env.ts` (`78` satır).
- **İş Akışları ve Testler:** `.github/workflows/metarang-core.yml` (`60` satır), `.github/workflows/deploy-edge-worker.yml` (`32` satır), `tests/health.test.mjs` (`243` satır).

| # | Sembol | Dosya ve Satır Aralığı | Tür | Sorumluluk / Sözleşme Rolü |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `Deploy Cloudflare Edge Dual-MCP Gateway` | `.github/workflows/deploy-edge-worker.yml:1` | `workflow` | `main` dalında Cloudflare Workers derleme, test ve dağıtımı. |
| 2 | `MetaRang Unified Governance & CI` | `.github/workflows/metarang-core.yml:5` | `workflow` | `ci-actions@v2` yönetişim, auto-CI, güvenlik ve yapay zekâ kapılarını çağırır. |
| 3 | `ResolvedGatewayConfig` | `src/core/config.ts:3-15` | `interface` | Normalleştirilmiş ağ geçidi yapılandırması (URL, sürüm, TTL, hız limitleri). |
| 4 | `resolveConfig` | `src/core/config.ts:17-31` | `function` | `Env` içinden varsayılan ve alt sınır korumalı yapılandırma üretir. |
| 5 | `jsonResponse` | `src/core/server.ts:20-29` | `function` | UTF-8 ve CORS başlıklarıyla JSON `Response` oluşturur. |
| 6 | `dispatchJsonRpc` | `src/core/server.ts:31-130` | `async fn` | MCP `2025-03-26` yöntemlerini (`initialize`, `tools/*` vb.) yönlendirir. |
| 7 | `handleEdgeRequest` | `src/core/server.ts:132-226` | `async fn` | CORS, hız sınırı, kimlik doğrulama ve toplu JSON-RPC ana HTTP yönlendiricisi. |
| 8 | `sha256Hex` | `src/edge/cache.ts:5-10` | `async fn` | WebCrypto ile önbellek anahtarları için SHA-256 hex özeti üretir. |
| 9 | `withEdgeCache` | `src/edge/cache.ts:16-74` | `async fn` | 3 katmanlı önbellek sarmalayıcısı (Cache API -> KV -> Isolate `Map`). |
| 10 | `CallerContext` | `src/middleware/auth.ts:3-8` | `interface` | Kimlik bağlamı (`authenticated`, `sub`, `tier`, `citizenId`). |
| 11 | `verifyEdgeCaller` | `src/middleware/auth.ts:10-63` | `async fn` | Düzleme göre Bearer belirtecini ve `X-MetaRang-Citizen-ID` başlığını denetler. |
| 12 | `RateLimitVerdict` | `src/middleware/rateLimit.ts:3-7` | `interface` | Hız sınırı kararı (`allowed`, `remaining`, `resetAtUnixMs`). |
| 13 | `evaluateEdgeRateLimit` | `src/middleware/rateLimit.ts:9-39` | `function` | `${plane}:${ip}` bazlı 60 saniyelik izole sabit pencere sayacı. |
| 14 | `McpPromptDescriptor` | `src/prompts/index.ts:1-4` | `interface` | İstem meta verisi (`name`, `description`). |
| 15 | `PUBLIC_PROMPTS` | `src/prompts/index.ts:6-15` | `const[]` | 2 başlangıç ve çoklu depo atomik yeniden düzenleme istem şablonu. |
| 16 | `getMcpPrompt` | `src/prompts/index.ts:17-45` | `function` | İstem adına göre mesaj dizilerini çözer. |
| 17 | `McpResourceDescriptor` | `src/resources/index.ts:1-6` | `interface` | Kaynak meta verisi (`uri`, `name`, `description`, `mimeType`). |
| 18 | `PUBLIC_RESOURCES` | `src/resources/index.ts:8-27` | `const[]` | Genel bakış, sözleşmeler ve Gemini CLI için 3 `metarang://` kaynağı. |
| 19 | `readMcpResource` | `src/resources/index.ts:29-93` | `function` | Kayıtlı `metarang://` URI'ları için Markdown/JSON içeriği döner. |
| 20 | `McpToolDescriptor` | `src/tools/index.ts:7-11` | `interface` | Araç şema tanımı (`name`, `description`, `inputSchema`). |
| 21 | `PUBLIC_MCP_TOOLS` | `src/tools/index.ts:13-83` | `const[]` | `/mcp` ve `/mcp/dev` üzerinde erişilebilir 5 genel vatandaş aracı. |
| 22 | `DEV_MCP_TOOLS` | `src/tools/index.ts:85-207` | `const[]` | Yalnızca `/mcp/dev` ile sınırlı 10 mühendislik federasyon aracı. |
| 23 | `wrapTextResult` | `src/tools/index.ts:209-219` | `function` | JSON yüklerini MCP metin `content[]` + `_meta` zarfına sarar. |
| 24 | `fetchGitHubJson` | `src/tools/index.ts:221-234` | `async fn` | İsteğe bağlı `GITHUB_READ_TOKEN` ile ham GitHub JSON dosyalarını çeker. |
| 25 | `executePublicTool` | `src/tools/index.ts:236-327` | `async fn` | 5 genel aracı `withEdgeCache` (`pub:*`) üzerinden çalıştırır. |
| 26 | `executeDevTool` | `src/tools/index.ts:329-562` | `async fn` | 10 mühendislik aracını `CodeGraphRPC` ve GitHub raw API ile yürütür. |
| 27 | `CodeGraphRPC` | `src/types/env.ts:1-33` | `interface` | RPC arayüzü (`getBlastRadius`, `traceCallChain`, `findSymbolReferences`, `searchSymbols`, `getRepoTopologyImpact`). |
| 28 | `BaleRouterRPC` | `src/types/env.ts:35-41` | `interface` | `github-bale-router` bildirimleri için RPC arayüzü (`notifyRepo`). |
| 29 | `Env` | `src/types/env.ts:43-60` | `interface` | Worker değişkenleri, sırlar, KV ve Service Binding bildirimleri. |
| 30 | `JsonRpcRequest` | `src/types/env.ts:62-67` | `interface` | JSON-RPC 2.0 istek zarfı (`jsonrpc`, `id?`, `method`, `params?`). |
| 31 | `JsonRpcResponse` | `src/types/env.ts:69-78` | `interface` | JSON-RPC 2.0 yanıt zarfı (`result?` veya `error?`). |

---

## 4. Sözleşmeler, MCP JSON-RPC 2.0 ve `CodeGraphRPC` Doğrulama Matrisi

- **HTTP Uç Noktaları:** `OPTIONS *`, `GET /`, `GET /health`, `GET /mcp`, `POST /mcp`, `GET /mcp/dev`, `POST /mcp/dev`.
- **5 Genel Araç (`/mcp`):** `get_tokenomics_info`, `get_ecosystem_overview`, `search_metarang_docs`, `query_spatial_map`, `browse_3d_assets_catalog`.
- **10 Mühendislik Aracı (`/mcp/dev`):** `dev_get_blast_radius`, `dev_trace_call_chain`, `dev_find_symbol_references`, `dev_search_code_fts5`, `dev_get_task_hub_ledger`, `dev_get_repo_topology_dna`, `dev_get_dao_public_decisions`, `dev_analyze_task_spec`, `dev_inspect_shared_contract`, `dev_get_repo_topology_impact`.
- **3 Kaynak ve 2 İstem:** `metarang://docs/overview`, `metarang://contracts/shared-index`, `metarang://cli/gemini-config`; `getting-started-metarang`, `multi-repo-atomic-refactor`.

| Sözleşme Sınırı | `ai-mcp-server` Uygulaması | Doğrulanmış Depolar Arası Gerçek | Durum |
| :--- | :--- | :--- | :---: |
| **`CODE_GRAPH` Hizmeti** | `wrangler.toml:22` `metarang-code-graph-gateway` hedefliyor | `code-graph/gateway/wrangler.toml:1` `metarang-code-graph` dağıtıyor | **SAPMA** |
| **`traceCallChain` Parametreleri** | `src/tools/index.ts:365` 5 argüman `(repo, symbol, direction, maxHops, rpcCaller)` | `code-graph` 3 argüman bekliyor `(symbol, depth?, caller?)` | **UYUMSUZ** |
| **`findSymbolReferences`** | `src/tools/index.ts:375` 3 argüman `(symbol, limit, rpcCaller)` | `code-graph` 2 argüman bekliyor `(symbol, caller?)` | **UYUMSUZ** |
| **`searchSymbols` Parametreleri** | `src/tools/index.ts:386` 4 argüman `(query, repo, limit, rpcCaller)` | `code-graph` 3 argüman bekliyor `(query, repo?, caller?)` | **UYUMSUZ** |
| **RPC Çağıran Zarfı** | `src/tools/index.ts:336` `{ sub, tier: "internal_agent" }` gönderiyor | `code-graph` `{ subject, tier: "internal" }` bekliyor (`30/dk` genel kovaya düşer) | **UYUMSUZ** |
| **`BALE_ROUTER` Bağlaması** | `wrangler.toml:26-29` (`metarang-github-bale-router`/`BaleRouterRPC`) | `Env` içinde tanımlı, `src/` içinde çağrılmıyor | **KULLANILMIYOR** |
| **`tokenomics.json` Verisi** | `PSC=20M`, `PSD=2B`, eski `github.com/iranpsc` | Zincir üstü `token-psc=200M` (10x), `token-psd=200K` (10.000x), `WORLD-OF-METARANG` | **SAPMA** |
| **`metarang.dna.json`** | `license: "MIT"`, `has_agents_md: false`, 3 eş eksik | Gerçek `AGPL-3.0-only`, `AGENTS.md` mevcut, 7 atomik kilit eşi | **SAPMA** |

### 4.1 JSON-RPC 2.0 `curl` ve TypeScript Kullanım Örnekleri

```bash
curl -sS https://mcp.metarang.com/health

curl -sS -X POST https://mcp.metarang.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_ecosystem_overview","arguments":{"locale":"tr"}}}'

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

## 5. Kesin Kurulum, Eşitleme, Derleme ve Test Komutları

**Node.js `>=22.0.0`** gerektirir (`@cloudflare/workers-types ^4.20250214.0`, `typescript ^5.8.2`, yerleşik `node:test`):

```bash
npm ci              # package-lock.json üzerinden deterministik kurulum
npm run typecheck   # Sıkı tür denetimi tsc --noEmit (takma ad: npm run lint)
npm run build       # tsc -p tsconfig.json && node scripts/copy-data.mjs
npm test            # pretest build + node --test tests/health.test.mjs (4 test)
npm run dev         # Yerel öykünücü (npx wrangler@4 dev)
npm run deploy      # Cloudflare Edge dağıtımı (npx wrangler@4 deploy)
```

`tests/health.test.mjs` şu 4 senaryoyu doğrular: (1) `GET /health` meta verileri, (2) `POST /mcp` listeleme, L1 önbellek isabeti (`_meta.cacheHit`) ve `-32601` mühendislik aracı engellemesi, (3) `POST /mcp/dev` `401` belirteç zorunluluğu ile sahte `CodeGraphRPC.getBlastRadius` çağrısı, (4) Gemini CLI araçları ve `metarang://cli/gemini-config`.

---

## 6. Ortam ve Çalışma Zamanı Yapılandırma Matrisi

| Anahtar / Bağlama | Kaynak | Varsayılan / Hedef | Çalışma Davranışı ve Denetim Notları |
| :--- | :--- | :--- | :--- |
| `ORGANIZATION` / `SERVICE_VERSION` | `wrangler.toml:7-8` | `WORLD-OF-METARANG` / `2.0.0` | GitHub kuruluş adı ve MCP `serverInfo.version`. |
| `TIME_TUNNEL_ISSUER` | `wrangler.toml:9` | `https://accounts.irpsc.com` | **Zaman Tüneli Tekli Oturum Açma (SSO)** yayıncısı (JWKS `MR-MCP-01`'de planlı). |
| `METARANG_WEB_URL` / `METARANG_API_URL` | `wrangler.toml:10-11` | `https://metarang.com` / `https://api.metarang.com` | 7 dilli web portalı ve çekirdek API taban adresleri. |
| `FAQHUB_URL` / `MAP_URL` / `MODEL3D_URL` | `wrangler.toml:12-14` | `faqhub.ir` / `map.metarang.com` / `model3d.ir` | Belgeler, CBS mekânsal harita ve 3B katalog portalları. |
| `PUBLIC_CACHE_TTL_SECONDS` | `wrangler.toml:15` | `300` (en az `15`) | `/mcp` uç önbellek TTL süresi (`src/core/config.ts:27`). |
| `PUBLIC_RATE_LIMIT_PER_MIN` / `DEV_RATE_LIMIT_PER_MIN` | `wrangler.toml:16-17` | `240` / `120` (en az `10`) | IP başına 60 saniyelik sabit pencere istek bütçeleri. |
| `MCP_DEV_TOKEN` | Cloudflare Sırrı | Zorunlu (varsayılan yok) | `/mcp/dev` koruyucusu; tanımlı değilse fail-open çalışır (`SEC-MCP-01`). |
| `GITHUB_READ_TOKEN` | Cloudflare Sırrı | İsteğe bağlı | `fetchGitHubJson` için isteğe bağlı Bearer belirteci. |
| `CLOUDFLARE_API_TOKEN` | GitHub Sırrı | Yalnızca dağıtım | `.github/workflows/deploy-edge-worker.yml:26` tarafından kullanılır. |
| `MCP_EDGE_CACHE` | KV Bağlaması | `wrangler.toml`'da eksik | `Env:57`'de tanımlı; KV ad alanı sağlanmalıdır (`PERF-MCP-02`). |
| `CODE_GRAPH` | `[[services]] :20-23` | `metarang-code-graph-gateway` / `CodeGraphRPC` | `metarang-code-graph` olarak güncellenmelidir (`SEC-MCP-03`). |
| `BALE_ROUTER` | `[[services]] :26-29` | `metarang-github-bale-router` / `BaleRouterRPC` | Bildirimler için tanımlı; `src/` içinde kullanılmıyor. |

---

## 7. ci-actions@v2 Dörtlü Zorunlu Kalite Kapısı ve Adli Denetim Bulguları

`.github/workflows/metarang-core.yml`, **ci-actions@v2 Dörtlü Zorunlu Kalite Kapısı** hattını (`governance`, `auto-ci`, `security-gate`, `ai-spec-gate`) çalıştırır; Conventional Commits, DCO imzası (`git commit -s`), `Task-UID`, `Citizen-ID`, katı `LF` satır sonları, 40 karakterlik Action SHA sabitlemesi ve satır içi tarayıcı atlama yasağını zorunlu kılar.

| Bulgu ID | Önem | Tam Konum | Doğrulanmış Adli Kanıt (`bf4e5852bec5d7e04da860f152ba90aa9a71b286`) |
| :--- | :---: | :--- | :--- |
| `SEC-MCP-01` | **KRİTİK** | `src/middleware/auth.ts:19-51` | Fail-open `/mcp/dev` doğrulaması: `MCP_DEV_TOKEN` boş/tanımsızsa `verifyEdgeCaller()` `authorized: true` döner ve herhangi bir `Bearer` başlığını `tier: 'internal_agent'` seviyesine yükseltir. |
| `SEC-MCP-02` | **KRİTİK** | `src/middleware/auth.ts:10-63`, `wrangler.toml:9` | **Zaman Tüneli Tekli Oturum Açma (SSO)** / OAuth 2.1 / JWKS doğrulaması yok (`iss`, `aud`, `exp`, `nbf`), `:21`'de sabit zamanlı olmayan `!==` karşılaştırması ve `X-MetaRang-Citizen-ID` körü körüne güveniliyor. |
| `SEC-MCP-03` | **KRİTİK** | `wrangler.toml:22`, `src/tools/index.ts:336-388,545-556` | Bozuk `CodeGraphRPC` sözleşmesi: hatalı servis adı (`metarang-code-graph-gateway`), 5 yöntemden 3'ünde kaymış argümanlar ve `{ sub, tier: 'internal_agent' }` uyumsuzluğu tüm çağrıları `30/dk` kovasına düşürüyor. |
| `SEC-MCP-04` | **YÜKSEK** | `src/core/server.ts:37-43,80-95,163-170,206-216` | Nesne dışı JSON-RPC yüklerinde yakalanmayan 500 çökmesi; sınırsız toplu `Promise.all` hız sınırını aşar; `GET /mcp/dev` doğrulamayı atlar; bilinmeyen genel araçlar `executeDevTool()`'a düşer; `/mcp/dev`'de joker CORS. |
| `SEC-MCP-05` | **YÜKSEK** | `src/tools/index.ts:221-234,236-562` | Çalışma zamanında `inputSchema` doğrulaması yok; `fetchGitHubJson` `GITHUB_READ_TOKEN` taşırken zaman aşımı, bayt sınırı ve `redirect: 'error'` eksik; güvenilmeyen `task_uid`/`issue_body` `requiredDocArtifact` (`:490`) içine ekleniyor. |
| `SEC-MCP-06` | **YÜKSEK** | `.github/workflows/metarang-core.yml:16-20,37`, `deploy-edge-worker.yml:29` | `ai-spec-gate.needs` içinde `security-gate` eksik (sıralı yapay zekâ kuyruğu ihlali), geniş üst düzey yazma izinleri ve eşzamanlılık kilidi olmadan değişken `npx wrangler@4 deploy` kullanımı. |
| `PERF-MCP-01` | **YÜKSEK** | `src/middleware/rateLimit.ts:1-39` | Sınırsız izole yerel `windowCounters` `Map` bellek sızdırır, Cloudflare PoP'ları arasında paylaşılmaz ve sahtelenebilir `X-Forwarded-For` başlığına güvenir. |
| `PERF-MCP-02` | **ORTA** | `src/edge/cache.ts:38-74`, `src/index.ts:8`, `wrangler.toml` | `MCP_EDGE_CACHE` KV eksik; `ctx.waitUntil(...)` (`_ctx` yok sayılıyor) yerine engelleyici `await put()`, `try/catch` yok ve sınırsız sorgular KV anahtarına özetleniyor. |
| `DEBT-MCP-01` | **YÜKSEK** | `src/data/tokenomics.json:6-22`, `src/tools/index.ts:269-326` | 10x PSC ve 10.000x PSD arz sapması, eski `iranpsc` bağlantısı, 4 taslak araç (`search_metarang_docs`, `query_spatial_map`, `browse_3d_assets_catalog`, `dev_get_dao_public_decisions`), 15 araçtan 10'u testsiz. |

---

## 8. `task-hub` Issue-First İş Akışı, XP Katkı Defteri ve 5 Yönetişim Kasası

Her değişiklik için `WORLD-OF-METARANG/task-hub` onaylı `Task-UID`, dal gönderilmeden önce oluşturulup bağlanan alt kayıt, DCO imzası (`git commit -s`), `Citizen-ID`, iki dilli `docs/tasks/<TASK-UID>/README.md` ve 7 dilli README eşitlemesi zorunludur. Onaylı birleştirmeler katkıcının **XP Katkı Defteri ve Uluslararası Özgeçmiş** kaydına işlenir.

| Task UID | Öncelik | Girişim ve Kabul Kriterleri |
| :--- | :---: | :--- |
| `MR-MCP-01` | **P0** | **Fail-Closed `/mcp/dev` Doğrulama ve Düzlem İzolasyonu:** `MCP_DEV_TOKEN` yoksa kapalı başarısızlık, `RS256`/`ES256` Zaman Tüneli JWKS + sabit zamanlı kontrol, `GET /mcp/dev` koruması, CORS kısıtlaması, `executeDevTool` düşüşünün kaldırılması. |
| `MR-MCP-02` | **P0** | **`CodeGraphRPC` Sözleşmesinin Onarımı:** `wrangler.toml:22`'yi `metarang-code-graph` yap, `traceCallChain`/`findSymbolReferences`/`searchSymbols` argümanları ile `{ subject, tier: 'internal' }` zarfını hizala ve sıkı RPC testleri ekle. |
| `MR-MCP-03` | **P1** | **JSON-RPC Sıkılaştırma ve Dağıtık Hız Sınırlayıcı:** Geçersiz yüklerde `-32600` dön, toplu istek ve bayt sınırları koy, Cloudflare Rate Limiting/Durable Objects'e geç, araç argümanlarını doğrula, `fetchGitHubJson`'ı güçlendir, `dev_analyze_task_spec`'i temizle. |
| `MR-MCP-04` | **P1** | **Engellemeyen Edge Önbellek ve Zincir Üstü Tokenomi:** `MCP_EDGE_CACHE` KV + `mcp.metarang.com` rotasını tanımla, `try/catch` ile `ctx.waitUntil` geçir, `tokenomics.json`'ı `token-psc`/`token-psd` ile eşitle, canlı arka uçlara bağla. |
| `MR-MCP-05` | **P2** | **CI Korumaları, Sabit Wrangler ve >=90% Kapsam:** `ai-spec-gate.needs: [governance, security-gate]` ayarla, görev izinlerini daralt, `wrangler` sürümünü ve dağıtım kilidini sabitle, `metarang.dna.json`'ı eşitle, tüm 15 aracı test et. |

### 8.1 Beş Yönetişim Kasası (5 Governance Vaults)

| Kasa | Yönetişim Deposu | Eşitlenmiş Adli Çıktı (`AUDIT-v2026.12.19-R3`) |
| :---: | :--- | :--- |
| **1** | [`WORLD-OF-METARANG/audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) | [`FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md) · [`technical-analysis.json`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/technical-analysis.json) |
| **2** | [`WORLD-OF-METARANG/code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) | [`snapshots/repos/ai-mcp-server.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/ai-mcp-server.symbols.json) |
| **3** | [`WORLD-OF-METARANG/repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) | [`topology/agents-guides/ai-mcp-server.GEMINI.md`](https://github.com/WORLD-OF-METARANG/repo-topology/blob/main/topology/agents-guides/ai-mcp-server.GEMINI.md) |
| **4** | [`WORLD-OF-METARANG/executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) | [`architecture/dossiers/ai-mcp-graph/ai-mcp-server-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/ai-mcp-graph/ai-mcp-server-charter.md) |
| **5** | [`WORLD-OF-METARANG/metarang-media`](https://github.com/WORLD-OF-METARANG/metarang-media) | [`geo-dossiers/ai-mcp-server.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/geo-dossiers/ai-mcp-server.md) |

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## Canlı Yönetişim, Çapraz Depo Topolojisi ve Master Sheet Grafiği

![GOV-STAGE-11](https://img.shields.io/badge/GOV--STAGE--11-staging_%E2%86%92_Dokploy_%2B_k6_%E2%86%92_main-0ea5e9)

- **Resmî Rol ve Mimari Katman:** `ai-mcp-server` · `ai` / `ai-agents-mcp` (`ci_profile: node-ts`) — Cloudflare Edge Model Context Protocol (MCP) developer & citizen AI gateway | سرور لبه MCP هوش مصنوعی متارنگ روی Cloudflare Workers
- **GOV-STAGE-11 Teslimat Hattı:** `staging -> Dokploy Stage + Grafana k6 (AUD-05) -> main` (`dokploy_stage_enabled: true`)
- **Yönetişim Kontrol Düzlemi Depoları:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [Yaşayan Anayasa `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **Üst Akış Sağlayıcılar:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`core-microservices`](https://github.com/WORLD-OF-METARANG/core-microservices) · [`dao-governance`](https://github.com/WORLD-OF-METARANG/dao-governance) · [`faqhub-api`](https://github.com/WORLD-OF-METARANG/faqhub-api) · [`map-api`](https://github.com/WORLD-OF-METARANG/map-api) · [`multiverse-foundation`](https://github.com/WORLD-OF-METARANG/multiverse-foundation) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`shop-3d-api`](https://github.com/WORLD-OF-METARANG/shop-3d-api) · [`sso-core`](https://github.com/WORLD-OF-METARANG/sso-core) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub)
- **Alt Akış Tüketiciler (`LOCKSTEP` Eşleri):** Yok (bağımsız düğüm)
- **Kataloglanmış Çekirdek Algoritmalar (`GOV-ALGO-10`):** [`ALG-SEC-08`](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/src/middleware/rateLimit.ts#L1-L39) (enforceRateLimit) · [Merkezî Kayıt Defteri](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **Canlı 10 Sekmeli Master Google Sheet (Herkese Açık Yorumcu Bağlantıları):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
