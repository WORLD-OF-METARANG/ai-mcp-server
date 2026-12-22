<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 039eae278420 -->
<div dir="rtl" lang="ar-SA" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / ai-mcp-server" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/ai-mcp-server" />
  <meta itemprop="programmingLanguage" content="TypeScript, JavaScript, Cloudflare Workers ESM" />
  <meta itemprop="license" content="https://spdx.org/licenses/AGPL-3.0-only.html" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ar-SA" />

# عالم متارنغ (ميتافيرس الألوان) / `ai-mcp-server` (`REPO-038`) — بوابة MCP ثنائية المستويات على حافة Cloudflare

[![Audit Baseline](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md)
[![40-Repo Stability](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/technical-analysis.json)
[![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)](https://github.com/WORLD-OF-METARANG/audit-engine)

**اللغات:** [🇺🇸 English](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/README.md) · [🇮🇷 فارسی](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.fa.md) · [🇸🇦 العربية](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ar.md) · [🇷🇺 Русский](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ru.md) · [🇨🇳 中文](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.zh.md) · [🇹🇷 Türkçe](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.tr.md) · [🇯🇵 日本語](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ja.md)
<!-- METARANG-7LANG-HEADER-END -->

---

## ١. الدور المعماري وجدول تصنيف الحوكمة رباعي الأبعاد (4D Governance Taxonomy)

يمثل مستودع `WORLD-OF-METARANG/ai-mcp-server` (`REPO-038`، حزمة `metaverse-rang-mcp@2.0.0` بترخيص `AGPL-3.0-only`) **بوابة Streamable HTTP ثنائية المستويات لبروتوكول Model Context Protocol (MCP `2025-03-26`) بدون أي تبعيات تشغيلية npm** على منصة **Cloudflare Workers**، لخدمة منظومة **عالم متارنغ (ميتافيرس الألوان)** واسعة النطاق (`100M+` مستخدم متزامن) عبر `https://mcp.metarang.com` (وسم الاسترجاع لنسخة Express السابقة: `v1.0.0-express-baseline`):

- **المستوى العام للمواطنين (`POST /mcp`):** نقطة نهاية JSON-RPC 2.0 مخزنة مؤقتًا على الحافة توفر **٥ أدوات عامة** و**٣ موارد** و**٢ موجه (Prompt)** لاقتصاد الرموز (`PSC`/`PSD` و١٣ مستوى مواطنة)، والبوابات بـ ٧ لغات، وموسوعة الأسئلة (`faqhub.ir`)، والخرائط المكانية GIS (`map.metarang.com`)، والأصول ثلاثية الأبعاد (`model3d.ir`).
- **المستوى الهندسي والتطوير الذاتي (`POST /mcp/dev`):** نقطة نهاية محمية برمز تفويض توفر الأدوات العامة الخمس بالإضافة إلى **١٠ أدوات هندسية لوكلاء Gemini CLI** للاستعلام عن نطاق التأثير (Blast Radius) وبحث FTS5 في الرسم البياني للشيفرة عبر `CodeGraphRPC`، وفحص عقود ABI وOpenAPI وi18n من `shared-contracts`، وقراءة سجل الاعتماديات من `task-hub`، وملفات الحمض النووي البنيوي من `repo-topology`.

| بُعد الحوكمة | القيمة الموثقة ميدانيًا (`AUDIT-v2026.12.19-R3`) | مصدر الدليل |
| :--- | :--- | :--- |
| **معرّف واسم المستودع** | `REPO-038` · `WORLD-OF-METARANG/ai-mcp-server` | `audit-engine/catalog/index-40-repos.json` |
| **الفرع العلمي والمرحلة** | `ai-mcp-graph` (`stage3-ai-mcp`) | نطاق حوكمة المرحلة الثالثة |
| **مستوى التنفيذ والنشر** | `Edge-Worker` · `cloudflare-edge-worker` | `wrangler.toml` |
| **فئة الأهمية والجاهزية** | `Tier-1-Mission-Critical` · **`93%`** | `AUDIT-v2026.12.19-R3` |
| **بصمة الالتزام المرجعي** | `bf4e5852bec5d7e04da860f152ba90aa9a71b286` | `origin/main` |
| **الترخيص والملكية** | `AGPL-3.0-only` · `@hosseinqadiri` (`HM-2000001`) | `LICENSE`، `package.json`، `CODEOWNERS` |
| **حجم الشيفرة** | `31` ملفًا (`0` ملف `.pyc`) · `1,338` سطر مصدر/سير عمل (`1,581` إجمالي) | فحص شجرة Git وتحليل AST |
| **الرموز والاختبارات** | `31` رمزًا مفهرسًا · `1` ملف اختبار (`4` اختبارات، `243` سطرًا) | `technical-analysis.json` (`v2.3.0`) |
| **الحزمة التقنية** | `.ts(10), .md(6), .json(5), .yml(2), .mjs(2), .sh(1)` (٠ تبعيات npm تشغيلية) | `package.json`، `tsconfig.json` |
| **نظراء القفل الذري** | `code-graph`, `shared-contracts`, `task-hub`, `repo-topology`, `github-bale-router`, `core-microservices`, `sso-core` | تدقيق RPC وسير العمل عبر المستودعات |
| **النطاقات المستهلكة** | `accounts.irpsc.com`, `api.metarang.com`, `faqhub.ir`, `map.metarang.com`, `mcp.metarang.com`, `model3d.ir`, `raw.githubusercontent.com` | `wrangler.toml`، `src/tools/index.ts` |

---

## ٢. البنية العابرة للمستودعات وتدفقات التنفيذ

يوجه ملف الدخول `src/index.ts` كل طلب Cloudflare Worker إلى الدالة `handleEdgeRequest()` (`src/core/server.ts`)، التي تمرره عبر تحديد المعدل (`evaluateEdgeRateLimit`) والتحقق من الهوية (`verifyEdgeCaller`) وموزّع JSON-RPC 2.0 (`dispatchJsonRpc`) مع طبقة التخزين المؤقت ثلاثية المستويات على الحافة (`withEdgeCache`).

### ٢.١ مخطط تدفق شبكة Cloudflare الحافية ثنائية المستويات

```mermaid
flowchart TB
    PUB_AI["مساعدو الذكاء الاصطناعي والمواطنون"] -->|"POST /mcp"| ROUTER["handleEdgeRequest()\nsrc/core/server.ts"]
    DEV_CLI["وكلاء Gemini CLI\n(MCP_DEV_TOKEN + Citizen-ID)"] -->|"POST /mcp/dev"| ROUTER
    ROUTER --> RL["evaluateEdgeRateLimit()\n240/دقيقة عام · 120/دقيقة هندسي"] --> AUTH["verifyEdgeCaller()\nsrc/middleware/auth.ts"] --> RPC["dispatchJsonRpc()\nMCP 2025-03-26"]
    RPC --> PUB_EXEC["executePublicTool()\n٥ أدوات عامة"]
    RPC --> DEV_EXEC["executeDevTool()\n١٠ أدوات هندسية (/mcp/dev)"]
    RPC --> RES_PR["PUBLIC_RESOURCES (3)\nPUBLIC_PROMPTS (2)"]
    PUB_EXEC --> L2["L2: Cache API\ncaches.default"] --> L3["L3: KV\nMCP_EDGE_CACHE"] --> L1["L1: Isolate Map\n(سقف ٥٠٠ مدخل)"] --> DATA["tokenomics.json و\nfaqhub / map / model3d"]
    DEV_EXEC -->|"Service Binding"| CG["CODE_GRAPH\n(CodeGraphRPC -> D1 AST)"]
    DEV_EXEC -.->|"معلن وغير مستخدم"| BALE["BALE_ROUTER\n(BaleRouterRPC)"]
    DEV_EXEC -->|"fetchGitHubJson + تخزين مؤقت"| GH["GitHub Raw:\ntask-hub · repo-topology · shared-contracts"]
```

### ٢.٢ مخطط تسلسل طلبات JSON-RPC 2.0 والتخزين المؤقت الحافي

```mermaid
sequenceDiagram
    autonumber
    participant Citizen as عميل ذكاء اصطناعي عام
    participant Agent as وكيل Gemini CLI
    participant GW as ai-mcp-server
    participant Cache as withEdgeCache (L1/L2/L3)
    participant CG as code-graph (CodeGraphRPC)
    participant GH as raw.githubusercontent.com

    Citizen->>GW: POST /mcp {method:"tools/call", name:"get_tokenomics_info"}
    GW->>Cache: SHA-256("pub:tokenomics:{section}")
    alt إصابة التخزين المؤقت (Cache API / KV / Isolate)
        Cache-->>GW: {data, cacheHit: true}
    else إخفاق التخزين المؤقت
        Cache-->>GW: قراءة tokenomics.json والكتابة في L1/L2/L3 (TTL 300s)
    end
    GW-->>Citizen: 200 OK JSON-RPC 2.0 (_meta.cacheHit, X-MCP-Plane: public)

    Citizen->>GW: POST /mcp {name:"dev_get_blast_radius"}
    GW-->>Citizen: 200 OK JSON-RPC error -32601 (محصور في /mcp/dev)

    Agent->>GW: POST /mcp/dev (Bearer MCP_DEV_TOKEN, X-MetaRang-Citizen-ID)
    GW->>CG: CODE_GRAPH.getBlastRadius(repo, symbolOrFile, maxHops, rpcCaller)
    CG-->>GW: المستودعات المتأثرة متعددة القفزات وعُقد AST
    GW-->>Agent: 200 OK JSON-RPC 2.0 (_meta.source: "CodeGraphRPC")

    Agent->>GW: POST /mcp/dev {name:"dev_inspect_shared_contract", artifact_type:"abis"}
    GW->>Cache: withEdgeCache("dev:contracts", TTL 120s)
    Cache->>GH: GET /WORLD-OF-METARANG/shared-contracts/main/abis/index.json
    GH-->>Cache: ١١ عقد ABI مرجعي على Arbitrum One (SHA-256)
    Cache-->>GW: بيان ABI المخزن مؤقتًا
    GW-->>Agent: 200 OK JSON-RPC 2.0 (_meta.source: "shared-contracts")
```

---

## ٣. تشريح قاعدة الشيفرة وجدول الرموز المصدّرة الكامل

يتكون المستودع من **٣١ ملفًا متتبعًا** موزعة على ١٣ وحدة مصدر وسير عمل (`1,338` سطرًا) وملف الاختبار `tests/health.test.mjs` (`243` سطرًا) بمجموع `1,581` سطر شيفرة و**٣١ رمزًا مفهرسًا**:

- **نقطة الدخول والسكربتات:** `src/index.ts` (`11` سطرًا، معالج `fetch` الافتراضي وإعادة التصدير)، `scripts/copy-data.mjs` (`7` أسطر، نسخ `src/data/tokenomics.json` إلى `dist/data/`).
- **النواة والبرمجيات الوسيطة:** `src/core/config.ts` (`31` سطرًا)، `src/core/server.ts` (`226` سطرًا)، `src/middleware/auth.ts` (`63` سطرًا)، `src/middleware/rateLimit.ts` (`39` سطرًا)، `src/edge/cache.ts` (`74` سطرًا).
- **سطح MCP والأنواع:** `src/tools/index.ts` (`562` سطرًا)، `src/resources/index.ts` (`93` سطرًا)، `src/prompts/index.ts` (`45` سطرًا)، `src/types/env.ts` (`78` سطرًا).
- **سير العمل والاختبارات:** `.github/workflows/metarang-core.yml` (`60` سطرًا)، `.github/workflows/deploy-edge-worker.yml` (`32` سطرًا)، `tests/health.test.mjs` (`243` سطرًا).

| # | الرمز | المسار والأسطر | النوع | المسؤولية المعمارية |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `Deploy Cloudflare Edge Dual-MCP Gateway` | `.github/workflows/deploy-edge-worker.yml:1` | `workflow` | بناء واختبار ونشر Worker على Cloudflare عند الدفع لفرع `main`. |
| 2 | `MetaRang Unified Governance & CI` | `.github/workflows/metarang-core.yml:5` | `workflow` | استدعاء بوابات الحوكمة والاختبار والأمان والذكاء الاصطناعي `ci-actions@v2`. |
| 3 | `ResolvedGatewayConfig` | `src/core/config.ts:3-15` | `interface` | بنية الإعدادات الموحدة (الروابط، الإصدار، TTL، حدود المعدل). |
| 4 | `resolveConfig` | `src/core/config.ts:17-31` | `function` | تهيئة الإعدادات من `Env` مع قيم افتراضية وحدود دنيا آمنة. |
| 5 | `jsonResponse` | `src/core/server.ts:20-29` | `function` | إنشاء استجابة JSON بترميز UTF-8 وترويسات CORS. |
| 6 | `dispatchJsonRpc` | `src/core/server.ts:31-130` | `async fn` | توجيه أساليب MCP `2025-03-26` (`initialize`، `tools/*`، `resources/*`، `prompts/*`). |
| 7 | `handleEdgeRequest` | `src/core/server.ts:132-226` | `async fn` | موجه HTTP الرئيسي لفرض CORS وتحديد المعدل والمصادقة والدُفعات. |
| 8 | `sha256Hex` | `src/edge/cache.ts:5-10` | `async fn` | حساب بصمة SHA-256 سداسية لمفاتيح التخزين المؤقت عبر WebCrypto. |
| 9 | `withEdgeCache` | `src/edge/cache.ts:16-74` | `async fn` | غلاف تخزين مؤقت ثلاثي الطبقات (Cache API -> KV -> Isolate `Map`). |
| 10 | `CallerContext` | `src/middleware/auth.ts:3-8` | `interface` | سياق هوية المستدعي (`authenticated`، `sub`، `tier`، `citizenId`). |
| 11 | `verifyEdgeCaller` | `src/middleware/auth.ts:10-63` | `async fn` | فحص رمز Bearer وترويسة `X-MetaRang-Citizen-ID` لكل مستوى. |
| 12 | `RateLimitVerdict` | `src/middleware/rateLimit.ts:3-7` | `interface` | قرار تحديد المعدل (`allowed`، `remaining`، `resetAtUnixMs`). |
| 13 | `evaluateEdgeRateLimit` | `src/middleware/rateLimit.ts:9-39` | `function` | عداد نافذة ثابتة مدتها ٦٠ ثانية محليًا لكل `${plane}:${ip}`. |
| 14 | `McpPromptDescriptor` | `src/prompts/index.ts:1-4` | `interface` | وصف البيانات الوصفية للموجه (`name`، `description`). |
| 15 | `PUBLIC_PROMPTS` | `src/prompts/index.ts:6-15` | `const[]` | مصفوفة ٢ قالب موجه للإعداد الأولي وإعادة الهيكلة متعددة المستودعات. |
| 16 | `getMcpPrompt` | `src/prompts/index.ts:17-45` | `function` | استرجاع رسائل الموجه حسب الاسم. |
| 17 | `McpResourceDescriptor` | `src/resources/index.ts:1-6` | `interface` | البيانات الوصفية للمورد (`uri`، `name`، `description`، `mimeType`). |
| 18 | `PUBLIC_RESOURCES` | `src/resources/index.ts:8-27` | `const[]` | ٣ موارد `metarang://` للنظرة العامة والعقود وإعدادات Gemini CLI. |
| 19 | `readMcpResource` | `src/resources/index.ts:29-93` | `function` | إرجاع محتوى Markdown/JSON لمعرّفات `metarang://`. |
| 20 | `McpToolDescriptor` | `src/tools/index.ts:7-11` | `interface` | توصيف مخطط الأداة (`name`، `description`، `inputSchema`). |
| 21 | `PUBLIC_MCP_TOOLS` | `src/tools/index.ts:13-83` | `const[]` | ٥ أدوات عامة متاحة على `/mcp` و`/mcp/dev`. |
| 22 | `DEV_MCP_TOOLS` | `src/tools/index.ts:85-207` | `const[]` | ١٠ أدوات هندسية محصورة على `/mcp/dev`. |
| 23 | `wrapTextResult` | `src/tools/index.ts:209-219` | `function` | تغليف مخرجات JSON في بنية `content[]` مع `_meta`. |
| 24 | `fetchGitHubJson` | `src/tools/index.ts:221-234` | `async fn` | جلب ملفات JSON الخام من GitHub مع رمز `GITHUB_READ_TOKEN` اختياري. |
| 25 | `executePublicTool` | `src/tools/index.ts:236-327` | `async fn` | تنفيذ الأدوات العامة الخمس عبر `withEdgeCache` (`pub:*`). |
| 26 | `executeDevTool` | `src/tools/index.ts:329-562` | `async fn` | تنفيذ الأدوات الهندسية العشر عبر `CodeGraphRPC` وGitHub الخام. |
| 27 | `CodeGraphRPC` | `src/types/env.ts:1-33` | `interface` | واجهة RPC (`getBlastRadius`، `traceCallChain`، `findSymbolReferences`، `searchSymbols`، `getRepoTopologyImpact`). |
| 28 | `BaleRouterRPC` | `src/types/env.ts:35-41` | `interface` | واجهة RPC (`notifyRepo`) لإشعارات `github-bale-router`. |
| 29 | `Env` | `src/types/env.ts:43-60` | `interface` | تعريفات المتغيرات والأسرار وKV وروابط الخدمات لـ Worker. |
| 30 | `JsonRpcRequest` | `src/types/env.ts:62-67` | `interface` | غلاف طلب JSON-RPC 2.0 (`jsonrpc`، `id?`، `method`، `params?`). |
| 31 | `JsonRpcResponse` | `src/types/env.ts:69-78` | `interface` | غلاف استجابة JSON-RPC 2.0 (`result?` أو `error?`). |

---

## ٤. العقود ومصفوفة التحقق من MCP JSON-RPC 2.0 و`CodeGraphRPC`

- **نقاط نهاية HTTP:** `OPTIONS *`، `GET /`، `GET /health`، `GET /mcp`، `POST /mcp`، `GET /mcp/dev`، `POST /mcp/dev`.
- **٥ أدوات عامة (`/mcp`):** `get_tokenomics_info`، `get_ecosystem_overview`، `search_metarang_docs`، `query_spatial_map`، `browse_3d_assets_catalog`.
- **١٠ أدوات هندسية (`/mcp/dev`):** `dev_get_blast_radius`، `dev_trace_call_chain`، `dev_find_symbol_references`، `dev_search_code_fts5`، `dev_get_task_hub_ledger`، `dev_get_repo_topology_dna`، `dev_get_dao_public_decisions`، `dev_analyze_task_spec`، `dev_inspect_shared_contract`، `dev_get_repo_topology_impact`.
- **٣ موارد و٢ موجه:** `metarang://docs/overview`، `metarang://contracts/shared-index`، `metarang://cli/gemini-config`؛ `getting-started-metarang`، `multi-repo-atomic-refactor`.

| الحد العقدي | التنفيذ الحالي في `ai-mcp-server` | الحقيقة الموثقة عبر المستودعات | الحالة |
| :--- | :--- | :--- | :---: |
| **ربط خدمة `CODE_GRAPH`** | `wrangler.toml:22` يستهدف `metarang-code-graph-gateway` | `code-graph/gateway/wrangler.toml:1` ينشر باسم `metarang-code-graph` | **انحراف** |
| **معاملات `traceCallChain`** | `src/tools/index.ts:365` يرسل ٥ معاملات `(repo, symbol, direction, maxHops, rpcCaller)` | `code-graph` يتوقع ٣ معاملات `(symbol, depth?, caller?)` | **عدم تطابق** |
| **معاملات `findSymbolReferences`** | `src/tools/index.ts:375` يرسل ٣ معاملات `(symbol, limit, rpcCaller)` | `code-graph` يتوقع ٢ معامل `(symbol, caller?)` | **عدم تطابق** |
| **معاملات `searchSymbols`** | `src/tools/index.ts:386` يرسل ٤ معاملات `(query, repo, limit, rpcCaller)` | `code-graph` يتوقع ٣ معاملات `(query, repo?, caller?)` | **عدم تطابق** |
| **بنية مستدعي RPC** | `src/tools/index.ts:336` يرسل `{ sub, tier: "internal_agent" }` | `code-graph` يتوقع `{ subject, tier: "internal" }` (يهبط للحصة العامة `30/min`) | **عدم تطابق** |
| **ربط `BALE_ROUTER`** | `wrangler.toml:26-29` (`metarang-github-bale-router`/`BaleRouterRPC`) | مُعرّف في `Env` وغير مستدعى في `src/` | **غير مستخدم** |
| **بيانات `tokenomics.json`** | `PSC=20M`، `PSD=2B`، رابط قديم `github.com/iranpsc` | العقود الفعلية `token-psc=200M` (١٠ أضعاف) و`token-psd=200K` (١٠٬٠٠٠ ضعف) | **انحراف** |
| **ملف `metarang.dna.json`** | ترخيص `MIT`، قيمة `has_agents_md: false`، نقص ٣ نظراء | الترخيص الفعلي `AGPL-3.0-only`، وجود `AGENTS.md` و٧ نظراء قفل ذري | **انحراف** |

### ٤.١ أمثلة استخدام JSON-RPC 2.0 عبر `curl` وTypeScript

```bash
curl -sS https://mcp.metarang.com/health

curl -sS -X POST https://mcp.metarang.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_ecosystem_overview","arguments":{"locale":"ar"}}}'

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

## ٥. أوامر التثبيت والمزامنة والبناء والاختبار الدقيقة

يتطلب **Node.js `>=22.0.0`** (`@cloudflare/workers-types ^4.20250214.0`، `typescript ^5.8.2`، ومشغل الاختبارات المدمج `node:test`):

```bash
npm ci              # تثبيت حتمي من package-lock.json
npm run typecheck   # فحص الأنواع الصارم tsc --noEmit (المرادف: npm run lint)
npm run build       # tsc -p tsconfig.json && node scripts/copy-data.mjs
npm test            # بناء مسبق + تشغيل ٤ اختبارات في tests/health.test.mjs
npm run dev         # تشغيل المحاكي المحلي (npx wrangler@4 dev)
npm run deploy      # النشر إلى حافة Cloudflare (npx wrangler@4 deploy)
```

يتحقق `tests/health.test.mjs` من: (١) بيانات `GET /health`، (٢) سرد أدوات `POST /mcp` وإصابة التخزين المؤقت L1 (`_meta.cacheHit`) وحجب الأدوات الهندسية برمز `-32601`، (٣) فرض حالة `401` على `POST /mcp/dev` مع `MCP_DEV_TOKEN` ومحاكاة `CodeGraphRPC.getBlastRadius`، و(٤) أدوات Gemini CLI ومورد `metarang://cli/gemini-config`.

---

## ٦. مصفوفة إعدادات البيئة ووقت التشغيل

| المتغير / الربط | المصدر | الافتراضي / الهدف | سلوك التشغيل وملاحظات التدقيق |
| :--- | :--- | :--- | :--- |
| `ORGANIZATION` / `SERVICE_VERSION` | `wrangler.toml:7-8` | `WORLD-OF-METARANG` / `2.0.0` | معرّف منظمة GitHub وإصدار `serverInfo.version`. |
| `TIME_TUNNEL_ISSUER` | `wrangler.toml:9` | `https://accounts.irpsc.com` | مُصدِر **بوابة الدخول الموحد نفق الزمن (SSO)** (التحقق من JWKS مجدول في `MR-MCP-01`). |
| `METARANG_WEB_URL` / `METARANG_API_URL` | `wrangler.toml:10-11` | `https://metarang.com` / `https://api.metarang.com` | روابط بوابة الويب بـ ٧ لغات وواجهة API المركزية. |
| `FAQHUB_URL` / `MAP_URL` / `MODEL3D_URL` | `wrangler.toml:12-14` | `faqhub.ir` / `map.metarang.com` / `model3d.ir` | بوابات الوثائق والخرائط المكانية وكتالوج النماذج ثلاثية الأبعاد. |
| `PUBLIC_CACHE_TTL_SECONDS` | `wrangler.toml:15` | `300` (الحد الأدنى `15`) | مدة صلاحية التخزين المؤقت الحافي لـ `/mcp` (`src/core/config.ts:27`). |
| `PUBLIC_RATE_LIMIT_PER_MIN` / `DEV_RATE_LIMIT_PER_MIN` | `wrangler.toml:16-17` | `240` / `120` (الحد الأدنى `10`) | ميزانية الطلبات لكل عنوان IP خلال ٦٠ ثانية. |
| `MCP_DEV_TOKEN` | سر Cloudflare | مطلوب (دون افتراضي) | يحمي `/mcp/dev`؛ يفشل بشكل مفتوح عند غيابه (`SEC-MCP-01`). |
| `GITHUB_READ_TOKEN` | سر Cloudflare | اختياري | رمز Bearer اختياري لرفع حدود `fetchGitHubJson`. |
| `CLOUDFLARE_API_TOKEN` | سر GitHub | للنشر فقط | يُستخدم في `.github/workflows/deploy-edge-worker.yml:26`. |
| `MCP_EDGE_CACHE` | ربط KV | مفقود في `wrangler.toml` | مُعرّف في `Env:57` ويحتاج إلى تهيئة مساحة KV (`PERF-MCP-02`). |
| `CODE_GRAPH` | `[[services]] :20-23` | `metarang-code-graph-gateway` / `CodeGraphRPC` | يجب تعديله إلى `metarang-code-graph` (`SEC-MCP-03`). |
| `BALE_ROUTER` | `[[services]] :26-29` | `metarang-github-bale-router` / `BaleRouterRPC` | مُعرّف للإشعارات وغير مستخدم في `src/`. |

---

## ٧. بوابات الجودة والأمان الأربع ci-actions@v2 ونتائج التدقيق الجنائي

يفرض سير العمل `.github/workflows/metarang-core.yml` **بوابات الجودة والأمان الأربع ci-actions@v2** (`governance`، `auto-ci`، `security-gate`، `ai-spec-gate`) مع اشتراط الالتزامات القياسية، توقيع DCO (`git commit -s`)، `Task-UID`، `Citizen-ID`، نهايات الأسطر `LF`، تثبيت SHA من ٤٠ محرفًا لإجراءات GitHub، ومنع أي تجاوزات مضمّنة لأدوات الفحص الأمني.

| المعرّف | الخطورة | الموقع الدقيق | الدليل الجنائي الموثق (`bf4e5852bec5d7e04da860f152ba90aa9a71b286`) |
| :--- | :---: | :--- | :--- |
| `SEC-MCP-01` | **حرج** | `src/middleware/auth.ts:19-51` | مصادقة مفتوحة الفشل على `/mcp/dev`: عند غياب `MCP_DEV_TOKEN` ترجع `verifyEdgeCaller()` قيمة `authorized: true` وترقّي أي ترويسة `Bearer` إلى `tier: 'internal_agent'`. |
| `SEC-MCP-02` | **حرج** | `src/middleware/auth.ts:10-63`، `wrangler.toml:9` | غياب التحقق من **بوابة الدخول الموحد نفق الزمن (SSO)** / OAuth 2.1 / JWKS (`iss`، `aud`، `exp`، `nbf`)، ومقارنة غير ثابتة الزمن `!==` في السطر ٢١، والوثوق الأعمى بـ `X-MetaRang-Citizen-ID` كـ `caller.sub`. |
| `SEC-MCP-03` | **حرج** | `wrangler.toml:22`، `src/tools/index.ts:336-388,545-556` | عقد `CodeGraphRPC` معطوب: اسم خدمة خاطئ (`metarang-code-graph-gateway`)، معاملات مزاحة في ٣ من ٥ دوال، وتعارض `{ sub, tier: 'internal_agent' }` يدمج المطورين في حصة عامة `30/min`. |
| `SEC-MCP-04` | **عالٍ** | `src/core/server.ts:37-43,80-95,163-170,206-216` | انهيار 500 عند تلقي حمولات JSON-RPC غير كائنية؛ تجاوز حدود المعدل عبر دفعات `Promise.all` غير مقيدة؛ تخطي المصادقة في `GET /mcp/dev`؛ تسرب الأدوات المجهولة إلى `executeDevTool()`؛ وتطبيق CORS مفتوح (`*`) على `/mcp/dev`. |
| `SEC-MCP-05` | **عالٍ** | `src/tools/index.ts:221-234,236-562` | غياب التحقق التشغيلي من `inputSchema`؛ افتقار `fetchGitHubJson` إلى مهلة زمنية وحد حجم و`redirect: 'error'` مع إرسال `GITHUB_READ_TOKEN`؛ وحقن `task_uid`/`issue_body` غير الموثوق في `requiredDocArtifact` (`:490`). |
| `SEC-MCP-06` | **عالٍ** | `.github/workflows/metarang-core.yml:16-20,37`، `deploy-edge-worker.yml:29` | إسقاط `security-gate` من `needs` في `ai-spec-gate` (مخالفة اصطفاف الذكاء الاصطناعي المتسلسل)، صلاحيات كتابة واسعة على مستوى سير العمل، وتشغيل عائم لـ `npx wrangler@4 deploy` دون قفل تزامن أو فشل صريح عند نقص الرمز. |
| `PERF-MCP-01` | **عالٍ** | `src/middleware/rateLimit.ts:1-39` | تسرب ذاكرة في خريطة `windowCounters` غير المقيدة والمحلية داخل العزلة دون مشاركة بين نقاط PoP، مع الوثوق بترويسة `X-Forwarded-For` القابلة للتزوير. |
| `PERF-MCP-02` | **متوسط** | `src/edge/cache.ts:38-74`، `src/index.ts:8`، `wrangler.toml` | غياب تعريف KV `MCP_EDGE_CACHE`، وانتظار متزامن لـ `await put()` بدلًا من `ctx.waitUntil(...)` (تجاهل `_ctx`) دون `try/catch`، وتجزئة استعلامات غير مقيدة كمفاتيح KV. |
| `DEBT-MCP-01` | **عالٍ** | `src/data/tokenomics.json:6-22`، `src/tools/index.ts:269-326` | انحراف معروض PSC بـ ١٠ أضعاف وPSD بـ ١٠٬٠٠٠ ضعف، رابط `iranpsc` قديم، ٤ أدوات صورية (`search_metarang_docs`، `query_spatial_map`، `browse_3d_assets_catalog`، `dev_get_dao_public_decisions`)، و١٠ من ١٥ أداة دون اختبارات. |

---

## ٨. سير عمل `task-hub` وسجل نقاط الخبرة XP والخزائن الحوكمية الخمس

يتطلب كل تعديل معرّف `Task-UID` معتمدًا في `WORLD-OF-METARANG/task-hub`، وإنشاء وربط القضية الفرعية قبل دفع الفرع، وتوقيع DCO (`git commit -s`)، وإدراج `Citizen-ID`، وتوثيق ثنائي اللغة في `docs/tasks/<TASK-UID>/README.md`، وتزامن اللغات السبع لملفات README. وتُقيَّد الدمجيات المعتمدة تلقائيًا في **سجل نقاط الخبرة XP والسيرة الدولية**.

| معرّف المهمة | الأولوية | المبادرة ومعايير القبول |
| :--- | :---: | :--- |
| `MR-MCP-01` | **P0** | **مصادقة Fail-Closed وعزل المستويات:** الإغلاق الفوري عند غياب `MCP_DEV_TOKEN`، تفعيل التحقق من JWKS (`RS256`/`ES256`) لنفق الزمن مع مقارنة ثابتة الزمن، حماية `GET /mcp/dev`، تقييد CORS، منع التمرير إلى `executeDevTool`، وعزل موارد/موجهات المطورين. |
| `MR-MCP-02` | **P0** | **إصلاح عقد `CodeGraphRPC`:** تحديث `wrangler.toml:22` إلى `metarang-code-graph`، مواءمة معاملات `traceCallChain`/`findSymbolReferences`/`searchSymbols` وغلاف `{ subject, tier: 'internal' }` مع اختبارات تعاقدية صارمة. |
| `MR-MCP-03` | **P1** | **تحصين JSON-RPC وتحديد المعدل الموزع:** إرجاع `-32600` للحمولات غير الصالحة، تحديد سقف الدفعات والبايتات، اعتماد Cloudflare Rate Limiting/Durable Objects، التحقق من معاملات الأدوات، تحصين `fetchGitHubJson`، وتنقية `dev_analyze_task_spec`. |
| `MR-MCP-04` | **P1** | **تخزين حافي غير معطِّل ومواءمة اقتصاد الرموز:** تهيئة `MCP_EDGE_CACHE` ومسار `mcp.metarang.com`، تمرير `ctx.waitUntil` مع `try/catch`، مطابقة `tokenomics.json` مع `token-psc`/`token-psd`، وربط الأدوات الصورية بالخدمات الحية. |
| `MR-MCP-05` | **P2** | **ضوابط CI وتثبيت Wrangler وتغطية >=90%:** ضبط `ai-spec-gate.needs: [governance, security-gate]`، حصر صلاحيات المهام، تثبيت `wrangler` مع قفل تزامن النشر، مزامنة `metarang.dna.json`، واختبار جميع الأدوات الـ ١٥ والمسارات السلبية. |

### ٨.١ الخزائن الحوكمية الخمس (5 Governance Vaults)

| الخزينة | المستودع الحوكمي | الوثيقة المتزامنة (`AUDIT-v2026.12.19-R3`) |
| :---: | :--- | :--- |
| **١** | [`WORLD-OF-METARANG/audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) | [`FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md) · [`technical-analysis.json`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/technical-analysis.json) |
| **٢** | [`WORLD-OF-METARANG/code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) | [`snapshots/repos/ai-mcp-server.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/ai-mcp-server.symbols.json) |
| **٣** | [`WORLD-OF-METARANG/repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) | [`topology/agents-guides/ai-mcp-server.GEMINI.md`](https://github.com/WORLD-OF-METARANG/repo-topology/blob/main/topology/agents-guides/ai-mcp-server.GEMINI.md) |
| **٤** | [`WORLD-OF-METARANG/executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) | [`architecture/dossiers/ai-mcp-graph/ai-mcp-server-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/ai-mcp-graph/ai-mcp-server-charter.md) |
| **٥** | [`WORLD-OF-METARANG/metarang-media`](https://github.com/WORLD-OF-METARANG/metarang-media) | [`geo-dossiers/ai-mcp-server.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/geo-dossiers/ai-mcp-server.md) |

---

<!-- METARANG-GOV-GRAPH:START -->
## مخطط الحوكمة الحي وطوبولوجيا المستودعات وجدول البيانات المركزي

![GOV-STAGE-11](https://img.shields.io/badge/GOV--STAGE--11-staging_%E2%86%92_Dokploy_%2B_k6_%E2%86%92_main-0ea5e9)

- **الدور المعماري والطبقة:** `ai-mcp-server` · `ai` / `ai-agents-mcp` (`ci_profile: node-ts`) — Cloudflare Edge Model Context Protocol (MCP) developer & citizen AI gateway | سرور لبه MCP هوش مصنوعی متارنگ روی Cloudflare Workers
- **مسار التسليم GOV-STAGE-11:** `staging -> Dokploy Stage + Grafana k6 (AUD-05) -> main` (`dokploy_stage_enabled: true`)
- **مستودعات مستوى التحكم الحوكمي:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [الدستور الحي `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **المزودون الأعلى (Upstream):** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`core-microservices`](https://github.com/WORLD-OF-METARANG/core-microservices) · [`dao-governance`](https://github.com/WORLD-OF-METARANG/dao-governance) · [`faqhub-api`](https://github.com/WORLD-OF-METARANG/faqhub-api) · [`map-api`](https://github.com/WORLD-OF-METARANG/map-api) · [`multiverse-foundation`](https://github.com/WORLD-OF-METARANG/multiverse-foundation) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`shop-3d-api`](https://github.com/WORLD-OF-METARANG/shop-3d-api) · [`sso-core`](https://github.com/WORLD-OF-METARANG/sso-core) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub)
- **المستهلكون الأدنى (أقران `LOCKSTEP`):** لا يوجد (عقدة مستقلة أو مستوى تحكم)
- **الخوارزميات الأساسية المسجلة (`GOV-ALGO-10`):** [`ALG-SEC-08`](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/src/middleware/rateLimit.ts#L1-L39) (enforceRateLimit) · [السجل المركزي](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **جدول Google المركزي ذو 10 علامات تبويب (روابط مباشرة للتعليق):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->

</div>
