<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 039eae278420 -->
<div dir="rtl" lang="fa-IR" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / ai-mcp-server" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/ai-mcp-server" />
  <meta itemprop="programmingLanguage" content="TypeScript, JavaScript, Cloudflare Workers ESM" />
  <meta itemprop="license" content="https://spdx.org/licenses/AGPL-3.0-only.html" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="fa-IR" />

# متاورس رنگ (متارنگ) / `ai-mcp-server` (`REPO-038`) — دروازه دوصفحه‌ای MCP روی لبه Cloudflare

[![Audit Baseline](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md)
[![40-Repo Stability](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/technical-analysis.json)
[![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)](https://github.com/WORLD-OF-METARANG/audit-engine)

**زبان‌ها:** [🇺🇸 English](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/README.md) · [🇮🇷 فارسی](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.fa.md) · [🇸🇦 العربية](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ar.md) · [🇷🇺 Русский](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ru.md) · [🇨🇳 中文](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.zh.md) · [🇹🇷 Türkçe](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.tr.md) · [🇯🇵 日本語](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ja.md)
<!-- METARANG-7LANG-HEADER-END -->

---

## ۱. نقش معماری و جدول طبقه‌بندی حاکمیتی چهاربعدی (4D Governance Taxonomy)

مخزن `WORLD-OF-METARANG/ai-mcp-server` (`REPO-038`، بسته `metaverse-rang-mcp@2.0.0` با مجوز `AGPL-3.0-only`) **دروازه دوصفحه‌ای Streamable HTTP برای پروتکل Model Context Protocol (MCP `2025-03-26`) بدون وابستگی اجرایی npm** روی **Cloudflare Workers** است که به زیست‌بوم فرامقیاس **`100M+` کاربر هم‌زمان متاورس رنگ (متارنگ)** در نشانی `https://mcp.metarang.com` سرویس‌دهی می‌کند (برچسب بازگشت نسخه قدیمی Express: `v1.0.0-express-baseline`):

- **صفحه عمومی شهروندان (`POST /mcp`):** نقطه پایانی JSON-RPC 2.0 دارای کش لبه با **۵ ابزار عمومی**، **۳ منبع** و **۲ پرامپت** برای توکنومیکس (`PSC`/`PSD` و ۱۳ سطح شهروندی)، درگاه‌های ۷ زبانه، مستندات و پرسش‌های متداول (`faqhub.ir`)، نقشه مکانی GIS (`map.metarang.com`) و دارایی‌های سه‌بعدی (`model3d.ir`).
- **صفحه مهندسی و خودتکاملی داخلی (`POST /mcp/dev`):** نقطه پایانی محافظت‌شده با توکن که علاوه بر ۵ ابزار عمومی، **۱۰ ابزار مهندسی ویژه Gemini CLI** ارائه می‌دهد و از طریق Service Binding اختصاصی `CodeGraphRPC` تحلیل شعاع انفجار و جستجوی FTS5 گراف AST را انجام می‌دهد، قراردادهای ABI/OpenAPI/i18n را از `shared-contracts` بازرسی می‌کند، دفترکل وابستگی‌های `task-hub` را می‌خواند و فایل‌های DNA را از `repo-topology` واکشی می‌نماید.

| بُعد حاکمیتی | مقدار حقیقت میدانی تأییدشده (`AUDIT-v2026.12.19-R3`) | مرجع مستند |
| :--- | :--- | :--- |
| **شناسه و اسلاگ مخزن** | `REPO-038` · `WORLD-OF-METARANG/ai-mcp-server` | `audit-engine/catalog/index-40-repos.json` |
| **شاخه علمی و مرحله** | `ai-mcp-graph` (`stage3-ai-mcp`) | محدوده حاکمیتی مرحله ۳ |
| **صفحه اجرا و استقرار** | `Edge-Worker` · `cloudflare-edge-worker` | `wrangler.toml` |
| **سطح بحرانیت و آمادگی** | `Tier-1-Mission-Critical` · **`93%`** | `AUDIT-v2026.12.19-R3` |
| **هش کامیت پایه (`origin/main`)** | `bf4e5852bec5d7e04da860f152ba90aa9a71b286` | `origin/main` |
| **مجوز و مالکیت** | `AGPL-3.0-only` · `@hosseinqadiri` (`HM-2000001`) | `LICENSE`، `package.json`، `CODEOWNERS` |
| **ابعاد کدبیس** | `31` فایل (`0` فایل `.pyc`) · `1,338` خط کد منبع/ورک‌فلو (`1,581` خط کل) | اسکن قطعی درخت Git و AST |
| **نمادها و آزمون‌ها** | `31` نماد نمایه‌شده · `1` فایل آزمون (`4` آزمون، `243` خط کد) | `technical-analysis.json` (`v2.3.0`) |
| **پشته فناوری** | `.ts(10), .md(6), .json(5), .yml(2), .mjs(2), .sh(1)` (صفر وابستگی اجرایی npm) | `package.json`، `tsconfig.json` |
| **همتایان قفل اتمی** | `code-graph`, `shared-contracts`, `task-hub`, `repo-topology`, `github-bale-router`, `core-microservices`, `sso-core` | ممیزی RPC و ورک‌فلوهای بین‌مخزنی |
| **دامنه‌های مصرفی** | `accounts.irpsc.com`, `api.metarang.com`, `faqhub.ir`, `map.metarang.com`, `mcp.metarang.com`, `model3d.ir`, `raw.githubusercontent.com` | `wrangler.toml`، `src/tools/index.ts` |

---

## ۲. معماری بین‌مخزنی و جریان‌های اجرایی

نقطه ورود `src/index.ts` درخواست‌های ورودی Cloudflare Worker را به `handleEdgeRequest()` (`src/core/server.ts`) هدایت می‌کند و آن‌ها را از لایه‌های محدودیت نرخ (`evaluateEdgeRateLimit`)، احراز هویت فراخواننده (`verifyEdgeCaller`) و توزیع‌کننده JSON-RPC 2.0 (`dispatchJsonRpc`) به همراه کش سه‌لایه لبه (`withEdgeCache`) عبور می‌دهد.

### ۲.۱ نمودار جریان شبکه لبه دوصفحه‌ای Cloudflare

```mermaid
flowchart TB
    PUB_AI["دستیاران هوش مصنوعی عمومی و شهروندان"] -->|"POST /mcp"| ROUTER["handleEdgeRequest()\nsrc/core/server.ts"]
    DEV_CLI["عامل‌های Gemini CLI\n(MCP_DEV_TOKEN + Citizen-ID)"] -->|"POST /mcp/dev"| ROUTER
    ROUTER --> RL["evaluateEdgeRateLimit()\n240/min عمومی · 120/min مهندسی"] --> AUTH["verifyEdgeCaller()\nsrc/middleware/auth.ts"] --> RPC["dispatchJsonRpc()\nMCP 2025-03-26"]
    RPC --> PUB_EXEC["executePublicTool()\n۵ ابزار عمومی"]
    RPC --> DEV_EXEC["executeDevTool()\n۱۰ ابزار مهندسی (/mcp/dev)"]
    RPC --> RES_PR["PUBLIC_RESOURCES (3)\nPUBLIC_PROMPTS (2)"]
    PUB_EXEC --> L2["L2: Cache API\ncaches.default"] --> L3["L3: KV\nMCP_EDGE_CACHE"] --> L1["L1: Isolate Map\n(سقف ۵۰۰ مدخل)"] --> DATA["tokenomics.json و\nfaqhub / map / model3d"]
    DEV_EXEC -->|"Service Binding"| CG["CODE_GRAPH\n(CodeGraphRPC -> D1 AST)"]
    DEV_EXEC -.->|"اعلام‌شده / بی‌استفاده"| BALE["BALE_ROUTER\n(BaleRouterRPC)"]
    DEV_EXEC -->|"fetchGitHubJson + کش"| GH["GitHub Raw:\ntask-hub · repo-topology · shared-contracts"]
```

### ۲.۲ نمودار توالی درخواست‌های JSON-RPC 2.0 و کش سه‌لایه لبه

```mermaid
sequenceDiagram
    autonumber
    participant Citizen as کلاینت هوش مصنوعی عمومی
    participant Agent as عامل Gemini CLI
    participant GW as ai-mcp-server
    participant Cache as withEdgeCache (L1/L2/L3)
    participant CG as code-graph (CodeGraphRPC)
    participant GH as raw.githubusercontent.com

    Citizen->>GW: POST /mcp {method:"tools/call", name:"get_tokenomics_info"}
    GW->>Cache: SHA-256("pub:tokenomics:{section}")
    alt اصابت کش (Cache API / KV / Isolate)
        Cache-->>GW: {data, cacheHit: true}
    else عدم اصابت کش
        Cache-->>GW: محاسبه از tokenomics.json + ذخیره در L1/L2/L3 (TTL 300s)
    end
    GW-->>Citizen: 200 OK JSON-RPC 2.0 (_meta.cacheHit, X-MCP-Plane: public)

    Citizen->>GW: POST /mcp {name:"dev_get_blast_radius"}
    GW-->>Citizen: 200 OK JSON-RPC error -32601 (محدود به /mcp/dev)

    Agent->>GW: POST /mcp/dev (Bearer MCP_DEV_TOKEN, X-MetaRang-Citizen-ID)
    GW->>CG: CODE_GRAPH.getBlastRadius(repo, symbolOrFile, maxHops, rpcCaller)
    CG-->>GW: مخازن متأثر چندپرشی و گره‌های AST
    GW-->>Agent: 200 OK JSON-RPC 2.0 (_meta.source: "CodeGraphRPC")

    Agent->>GW: POST /mcp/dev {name:"dev_inspect_shared_contract", artifact_type:"abis"}
    GW->>Cache: withEdgeCache("dev:contracts", TTL 120s)
    Cache->>GH: GET /WORLD-OF-METARANG/shared-contracts/main/abis/index.json
    GH-->>Cache: ۱۱ قرارداد ABI مرجع Arbitrum One (SHA-256)
    Cache-->>GW: مانیفست کش‌شده ABI
    GW-->>Agent: 200 OK JSON-RPC 2.0 (_meta.source: "shared-contracts")
```

---

## ۳. کالبدشکافی کدبیس و جدول کامل نمادهای صادرشده

این مخزن شامل **۳۱ فایل ثبت‌شده** است که از ۱۳ ماژول کد منبع و ورک‌فلو (`1,338` خط کد) و فایل آزمون `tests/health.test.mjs` (`243` خط کد) با مجموع `1,581` خط کد و **۳۱ نماد نمایه‌شده AST و ورک‌فلو** تشکیل شده است:

- **نقطه ورود و اسکریپت‌ها:** `src/index.ts` (`11` خط، هندلر پیش‌فرض `fetch` و بازصادرات)، `scripts/copy-data.mjs` (`7` خط، کپی `src/data/tokenomics.json` به `dist/data/`).
- **هسته و میان‌افزارها:** `src/core/config.ts` (`31` خط)، `src/core/server.ts` (`226` خط)، `src/middleware/auth.ts` (`63` خط)، `src/middleware/rateLimit.ts` (`39` خط)، `src/edge/cache.ts` (`74` خط).
- **سطح MCP و تایپ‌ها:** `src/tools/index.ts` (`562` خط)، `src/resources/index.ts` (`93` خط)، `src/prompts/index.ts` (`45` خط)، `src/types/env.ts` (`78` خط).
- **ورک‌فلوها و آزمون‌ها:** `.github/workflows/metarang-core.yml` (`60` خط)، `.github/workflows/deploy-edge-worker.yml` (`32` خط)، `tests/health.test.mjs` (`243` خط).

| # | نماد | مسیر و خطوط دقیق | نوع | مسئولیت معماری |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `Deploy Cloudflare Edge Dual-MCP Gateway` | `.github/workflows/deploy-edge-worker.yml:1` | `workflow` | ساخت، آزمون و استقرار Worker روی Cloudflare در شاخه `main`. |
| 2 | `MetaRang Unified Governance & CI` | `.github/workflows/metarang-core.yml:5` | `workflow` | فراخوانی دروازه‌های حاکمیتی، CI خودکار، امنیتی و هوش مصنوعی `ci-actions@v2`. |
| 3 | `ResolvedGatewayConfig` | `src/core/config.ts:3-15` | `interface` | ساختار پیکربندی نرمال‌شده (نشانی‌ها، نسخه، TTL کش و محدودیت نرخ). |
| 4 | `resolveConfig` | `src/core/config.ts:17-31` | `function` | بارگذاری تنظیمات از `Env` با مقادیر پیش‌فرض و کف‌های ایمن عددی. |
| 5 | `jsonResponse` | `src/core/server.ts:20-29` | `function` | ساخت پاسخ JSON با رمزگذاری UTF-8 و هدرهای CORS. |
| 6 | `dispatchJsonRpc` | `src/core/server.ts:31-130` | `async fn` | توزیع متدهای MCP `2025-03-26` (`initialize`، `tools/*`، `resources/*`، `prompts/*`). |
| 7 | `handleEdgeRequest` | `src/core/server.ts:132-226` | `async fn` | مسیریاب اصلی HTTP با اعمال CORS، محدودیت نرخ، احراز هویت و درخواست‌های دسته‌ای. |
| 8 | `sha256Hex` | `src/edge/cache.ts:5-10` | `async fn` | تولید کلید کش هگز SHA-256 از طریق WebCrypto. |
| 9 | `withEdgeCache` | `src/edge/cache.ts:16-74` | `async fn` | پوشش‌دهنده کش سه‌لایه (Cache API -> KV -> Isolate `Map`). |
| 10 | `CallerContext` | `src/middleware/auth.ts:3-8` | `interface` | مشخصات هویتی فراخواننده (`authenticated`، `sub`، `tier`، `citizenId`). |
| 11 | `verifyEdgeCaller` | `src/middleware/auth.ts:10-63` | `async fn` | بررسی توکن Bearer و `X-MetaRang-Citizen-ID` در صفحه عمومی و مهندسی. |
| 12 | `RateLimitVerdict` | `src/middleware/rateLimit.ts:3-7` | `interface` | نتیجه بررسی محدودیت نرخ (`allowed`، `remaining`، `resetAtUnixMs`). |
| 13 | `evaluateEdgeRateLimit` | `src/middleware/rateLimit.ts:9-39` | `function` | شمارنده پنجره ثابت ۶۰ ثانیه‌ای محلی به ازای `${plane}:${ip}`. |
| 14 | `McpPromptDescriptor` | `src/prompts/index.ts:1-4` | `interface` | فراداده پرامپت MCP (`name`، `description`). |
| 15 | `PUBLIC_PROMPTS` | `src/prompts/index.ts:6-15` | `const[]` | کاتالوگ ۲ الگوی پرامپت راهنمای شروع و بازآرایی چندمخزنی. |
| 16 | `getMcpPrompt` | `src/prompts/index.ts:17-45` | `function` | بازیابی آرایه پیام‌های پرامپت بر اساس نام. |
| 17 | `McpResourceDescriptor` | `src/resources/index.ts:1-6` | `interface` | فراداده منبع MCP (`uri`، `name`، `description`، `mimeType`). |
| 18 | `PUBLIC_RESOURCES` | `src/resources/index.ts:8-27` | `const[]` | کاتالوگ ۳ منبع `metarang://` برای نمای کلی، قراردادها و تنظیمات Gemini CLI. |
| 19 | `readMcpResource` | `src/resources/index.ts:29-93` | `function` | برگرداندن محتوای Markdown/JSON برای نشانی‌های `metarang://`. |
| 20 | `McpToolDescriptor` | `src/tools/index.ts:7-11` | `interface` | توصیف‌گر اسکیما برای ابزارهای MCP (`name`، `description`، `inputSchema`). |
| 21 | `PUBLIC_MCP_TOOLS` | `src/tools/index.ts:13-83` | `const[]` | ۵ ابزار عمومی شهروندان قابل دسترس در `/mcp` و `/mcp/dev`. |
| 22 | `DEV_MCP_TOOLS` | `src/tools/index.ts:85-207` | `const[]` | ۱۰ ابزار مهندسی فدراسیون محدود به `/mcp/dev`. |
| 23 | `wrapTextResult` | `src/tools/index.ts:209-219` | `function` | بسته‌بندی خروجی JSON ابزارها در قالب `content[]` و `_meta`. |
| 24 | `fetchGitHubJson` | `src/tools/index.ts:221-234` | `async fn` | واکشی فایل‌های JSON خام گیت‌هاب با احراز هویت اختیاری `GITHUB_READ_TOKEN`. |
| 25 | `executePublicTool` | `src/tools/index.ts:236-327` | `async fn` | اجرای ۵ ابزار عمومی همراه با کش لبه `withEdgeCache` (`pub:*`). |
| 26 | `executeDevTool` | `src/tools/index.ts:329-562` | `async fn` | اجرای ۱۰ ابزار مهندسی روی `CodeGraphRPC` و API خام گیت‌هاب. |
| 27 | `CodeGraphRPC` | `src/types/env.ts:1-33` | `interface` | قرارداد RPC (`getBlastRadius`، `traceCallChain`، `findSymbolReferences`، `searchSymbols`، `getRepoTopologyImpact`). |
| 28 | `BaleRouterRPC` | `src/types/env.ts:35-41` | `interface` | قرارداد RPC اعلان‌ها (`notifyRepo`) برای `github-bale-router`. |
| 29 | `Env` | `src/types/env.ts:43-60` | `interface` | تعریف کامل متغیرها، کلیدهای محرمانه، KV و Service Bindingهای Worker. |
| 30 | `JsonRpcRequest` | `src/types/env.ts:62-67` | `interface` | ساختار درخواست استاندارد JSON-RPC 2.0 (`jsonrpc`، `id?`، `method`، `params?`). |
| 31 | `JsonRpcResponse` | `src/types/env.ts:69-78` | `interface` | ساختار پاسخ استاندارد JSON-RPC 2.0 (`result?` یا `error?`). |

---

## ۴. قراردادها، ماتریس تطبیق MCP JSON-RPC 2.0 و `CodeGraphRPC`

- **نقاط پایانی HTTP:** `OPTIONS *`، `GET /`، `GET /health`، `GET /mcp`، `POST /mcp`، `GET /mcp/dev`، `POST /mcp/dev`.
- **۵ ابزار عمومی (`/mcp`):** `get_tokenomics_info`، `get_ecosystem_overview`، `search_metarang_docs`، `query_spatial_map`، `browse_3d_assets_catalog`.
- **۱۰ ابزار مهندسی (`/mcp/dev`):** `dev_get_blast_radius`، `dev_trace_call_chain`، `dev_find_symbol_references`، `dev_search_code_fts5`، `dev_get_task_hub_ledger`، `dev_get_repo_topology_dna`، `dev_get_dao_public_decisions`، `dev_analyze_task_spec`، `dev_inspect_shared_contract`، `dev_get_repo_topology_impact`.
- **۳ منبع و ۲ پرامپت:** `metarang://docs/overview`، `metarang://contracts/shared-index`، `metarang://cli/gemini-config`؛ `getting-started-metarang`، `multi-repo-atomic-refactor`.

| مرز قراردادی | پیاده‌سازی فعلی در `ai-mcp-server` | حقیقت بین‌مخزنی تأییدشده | وضعیت |
| :--- | :--- | :--- | :---: |
| **اتصال سرویس `CODE_GRAPH`** | `wrangler.toml:22` متصل به `metarang-code-graph-gateway` | `code-graph/gateway/wrangler.toml:1` با نام `metarang-code-graph` مستقر می‌شود | **انحراف** |
| **امضای `traceCallChain`** | `src/tools/index.ts:365` ارسال ۵ آرگومان `(repo, symbol, direction, maxHops, rpcCaller)` | `code-graph` انتظار ۳ آرگومان دارد `(symbol, depth?, caller?)` | **عدم تطابق** |
| **امضای `findSymbolReferences`** | `src/tools/index.ts:375` ارسال ۳ آرگومان `(symbol, limit, rpcCaller)` | `code-graph` انتظار ۲ آرگومان دارد `(symbol, caller?)` | **عدم تطابق** |
| **امضای `searchSymbols`** | `src/tools/index.ts:386` ارسال ۴ آرگومان `(query, repo, limit, rpcCaller)` | `code-graph` انتظار ۳ آرگومان دارد `(query, repo?, caller?)` | **عدم تطابق** |
| **ساختار فراخواننده RPC** | `src/tools/index.ts:336` ارسال `{ sub, tier: "internal_agent" }` | `code-graph` انتظار `{ subject, tier: "internal" }` دارد (افت به سطل عمومی `30/min`) | **عدم تطابق** |
| **اتصال `BALE_ROUTER`** | `wrangler.toml:26-29` (`metarang-github-bale-router`/`BaleRouterRPC`) | در `Env` تعریف شده اما در `src/` فراخوانی نشده است | **بی‌استفاده** |
| **فایل `tokenomics.json`** | `PSC=20M`، `PSD=2B`، نشانی قدیمی `github.com/iranpsc` | قراردادهای زنجیره‌ای `token-psc=200M` (۱۰ برابر) و `token-psd=200K` (۱۰٬۰۰۰ برابر) | **انحراف** |
| **فایل `metarang.dna.json`** | مجوز `MIT`، مقدار `has_agents_md: false`، حذف ۳ همتای اتمی | مجوز واقعی `AGPL-3.0-only`، وجود `AGENTS.md` و ۷ همتای قفل اتمی | **انحراف** |

### ۴.۱ نمونه فراخوانی JSON-RPC 2.0 با `curl` و TypeScript

```bash
curl -sS https://mcp.metarang.com/health

curl -sS -X POST https://mcp.metarang.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_ecosystem_overview","arguments":{"locale":"fa"}}}'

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

## ۵. دستورات دقیق نصب، همگام‌سازی، ساخت و آزمون

نیازمند **Node.js `>=22.0.0`** (`@cloudflare/workers-types ^4.20250214.0`، `typescript ^5.8.2` و اجراکننده داخلی `node:test`):

```bash
npm ci              # نصب قطعی وابستگی‌ها از package-lock.json
npm run typecheck   # بررسی سخت‌گیرانه تایپ‌ها (معادل npm run lint)
npm run build       # کامپایل tsc -p tsconfig.json و کپی داده‌های JSON
npm test            # اجرای pretest build و ۴ آزمون یکپارچه در tests/health.test.mjs
npm run dev         # شبیه‌ساز محلی Cloudflare Workers (npx wrangler@4 dev)
npm run deploy      # انتشار روی لبه Cloudflare (npx wrangler@4 deploy)
```

فایل `tests/health.test.mjs` این ۴ سناریو را راستی‌آزمایی می‌کند: (۱) فراداده `GET /health`، (۲) فهرست ابزارهای `POST /mcp`، اصابت کش L1 (`_meta.cacheHit`) و مسدودسازی خطای `-32601` برای ابزارهای مهندسی، (۳) اعمال کد `401` روی `POST /mcp/dev` با `MCP_DEV_TOKEN` و شبیه‌سازی `CodeGraphRPC.getBlastRadius`، و (۴) ابزارهای Gemini CLI همراه با منبع `metarang://cli/gemini-config`.

---

## ۶. ماتریس پیکربندی محیط و زمان اجرا

| کلید / اتصال | منبع | مقدار پیش‌فرض / هدف | رفتار زمان اجرا و یادداشت ممیزی |
| :--- | :--- | :--- | :--- |
| `ORGANIZATION` / `SERVICE_VERSION` | `wrangler.toml:7-8` | `WORLD-OF-METARANG` / `2.0.0` | نام سازمان گیت‌هاب و نسخه `serverInfo.version`. |
| `TIME_TUNNEL_ISSUER` | `wrangler.toml:9` | `https://accounts.irpsc.com` | صادرکننده **احراز هویت یکپارچه تونل زمان (SSO)** (اعتبارسنجی JWKS در `MR-MCP-01`). |
| `METARANG_WEB_URL` / `METARANG_API_URL` | `wrangler.toml:10-11` | `https://metarang.com` / `https://api.metarang.com` | نشانی درگاه ۷ زبانه وب و API مرکزی. |
| `FAQHUB_URL` / `MAP_URL` / `MODEL3D_URL` | `wrangler.toml:12-14` | `faqhub.ir` / `map.metarang.com` / `model3d.ir` | درگاه‌های بالادستی دانشنامه، نقشه مکانی GIS و مدل‌های سه‌بعدی. |
| `PUBLIC_CACHE_TTL_SECONDS` | `wrangler.toml:15` | `300` (حداقل `15`) | مدت اعتبار کش لبه در `/mcp` (`src/core/config.ts:27`). |
| `PUBLIC_RATE_LIMIT_PER_MIN` / `DEV_RATE_LIMIT_PER_MIN` | `wrangler.toml:16-17` | `240` / `120` (حداقل `10`) | سقف درخواست در پنجره ۶۰ ثانیه‌ای به ازای هر IP. |
| `MCP_DEV_TOKEN` | Cloudflare Secret | الزامی (بدون پیش‌فرض) | محافظ `/mcp/dev`؛ در صورت نبود مقدار به‌صورت fail-open عمل می‌کند (`SEC-MCP-01`). |
| `GITHUB_READ_TOKEN` | Cloudflare Secret | اختیاری | توکن اختیاری برای افزایش سقف نرخ در `fetchGitHubJson`. |
| `CLOUDFLARE_API_TOKEN` | GitHub Secret | ویژه استقرار | مورد استفاده در `.github/workflows/deploy-edge-worker.yml:26`. |
| `MCP_EDGE_CACHE` | اتصال KV | غایب در `wrangler.toml` | در `Env:57` تعریف شده و نیازمند پیکربندی فضای نام KV است (`PERF-MCP-02`). |
| `CODE_GRAPH` | `[[services]] :20-23` | `metarang-code-graph-gateway` / `CodeGraphRPC` | باید به `metarang-code-graph` اصلاح شود (`SEC-MCP-03`). |
| `BALE_ROUTER` | `[[services]] :26-29` | `metarang-github-bale-router` / `BaleRouterRPC` | برای اعلان‌ها تعریف شده اما در `src/` استفاده نشده است. |

---

## ۷. دروازه‌های چهارگانه بدون استثنای ci-actions@v2 و یافته‌های ممیزی

ورک‌فلو `.github/workflows/metarang-core.yml` **دروازه‌های چهارگانه بدون استثنای ci-actions@v2** (`governance`، `auto-ci`، `security-gate`، `ai-spec-gate`) را با الزام کامیت قراردادی، امضای DCO (`git commit -s`)، `Task-UID`، `Citizen-ID`، پایان خط `LF`، پین کردن SHA چهل‌کاراکتری اکشن‌ها و ممنوعیت کامل استثناهای درون‌خطی اسکنرها اعمال می‌کند.

| شناسه یافته | شدت | موقعیت دقیق | شواهد کالبدشکافی تأییدشده (`bf4e5852bec5d7e04da860f152ba90aa9a71b286`) |
| :--- | :---: | :--- | :--- |
| `SEC-MCP-01` | **بحرانی** | `src/middleware/auth.ts:19-51` | احراز هویت fail-open در `/mcp/dev`: در نبود `MCP_DEV_TOKEN`، تابع `verifyEdgeCaller()` مقدار `authorized: true` برگردانده و هر هدر `Bearer` دلخواه را به سطح `internal_agent` ارتقا می‌دهد. |
| `SEC-MCP-02` | **بحرانی** | `src/middleware/auth.ts:10-63`، `wrangler.toml:9` | نبود اعتبارسنجی **احراز هویت یکپارچه تونل زمان (SSO)** / OAuth 2.1 / JWKS (`iss`، `aud`، `exp`، `nbf`)، مقایسه غیرهم‌زمان `!==` در خط ۲۱ و اعتماد کورکورانه به `X-MetaRang-Citizen-ID` برای `caller.sub`. |
| `SEC-MCP-03` | **بحرانی** | `wrangler.toml:22`، `src/tools/index.ts:336-388,545-556` | شکست قرارداد `CodeGraphRPC`: نام اشتباه سرویس (`metarang-code-graph-gateway`)، جابه‌جایی آرگومان‌ها در ۳ متد از ۵ متد و عدم تطابق `{ sub, tier: 'internal_agent' }` که تماس‌ها را به سطل عمومی `30/min` تنزل می‌دهد. |
| `SEC-MCP-04` | **بالا** | `src/core/server.ts:37-43,80-95,163-170,206-216` | خطای ۵۰۰ مدیریت‌نشده در بارهای غیرشیء JSON-RPC؛ دور زدن محدودیت نرخ توسط دسته‌های نامحدود `Promise.all`؛ نبود احراز هویت در `GET /mcp/dev`؛ افت ابزارهای ناشناخته عمومی به `executeDevTool()`؛ CORS آزاد (`*`) در `/mcp/dev`. |
| `SEC-MCP-05` | **بالا** | `src/tools/index.ts:221-234,236-562` | نبود اعتبارسنجی زمان اجرا برای `inputSchema`؛ نبود مهلت زمانی، سقف بایت و `redirect: 'error'` در `fetchGitHubJson` همراه با ارسال `GITHUB_READ_TOKEN`؛ درج مستقیم ورودی نامعتبر `task_uid`/`issue_body` در `requiredDocArtifact` (`:490`). |
| `SEC-MCP-06` | **بالا** | `.github/workflows/metarang-core.yml:16-20,37`، `deploy-edge-worker.yml:29` | حذف `security-gate` از `needs` در `ai-spec-gate` (نقض صف‌بندی متوالی هوش مصنوعی)، مجوزهای نوشتن گسترده در سطح ورک‌فلو، و اجرای شناور `npx wrangler@4 deploy` بدون قفل هم‌زمانی یا شکست صریح در نبود توکن. |
| `PERF-MCP-01` | **بالا** | `src/middleware/rateLimit.ts:1-39` | نشت حافظه در `windowCounters` `Map` نامحدود و محلی ایزوله، نبود اشتراک وضعیت بین PoPهای Cloudflare و اعتماد به `X-Forwarded-For` قابل جعل. |
| `PERF-MCP-02` | **متوسط** | `src/edge/cache.ts:38-74`، `src/index.ts:8`، `wrangler.toml` | نبود پیکربندی KV `MCP_EDGE_CACHE`، اجرای هم‌گام `await put()` به‌جای `ctx.waitUntil(...)` (نادیده گرفتن `_ctx`) بدون `try/catch` و هش کردن کوئری‌های نامحدود در کلیدهای KV. |
| `DEBT-MCP-01` | **بالا** | `src/data/tokenomics.json:6-22`، `src/tools/index.ts:269-326` | انحراف عرضه ۱۰ برابری PSC و ۱۰٬۰۰۰ برابری PSD، نشانی قدیمی `iranpsc`، ۴ ابزار شبیه‌سازی‌شده (`search_metarang_docs`، `query_spatial_map`، `browse_3d_assets_catalog`، `dev_get_dao_public_decisions`) و پوشش‌ندادن ۱۰ ابزار از ۱۵ ابزار در آزمون‌ها. |

---

## ۸. جریان کار ایشومحور `task-hub`، دفترکل منصفانه امتیاز XP و ۵ خزانه حاکمیتی

هرگونه تغییر مستلزم دریافت `Task-UID` مصوب در `WORLD-OF-METARANG/task-hub`، ثبت و اتصال ایشوی فرعی پیش از ارسال شاخه، امضای DCO (`git commit -s`)، درج `Citizen-ID`، تحویل مستند دوزبانه `docs/tasks/<TASK-UID>/README.md` و همگام‌سازی کامل ۷ زبان README است. ادغام‌های تأییدشده به‌طور خودکار در **دفترکل منصفانه امتیاز XP و رزومه بین‌المللی** مشارکت‌کننده ثبت می‌شوند.

| شناسه تسک | اولویت | ابتکار مهندسی و معیارهای پذیرش |
| :--- | :---: | :--- |
| `MR-MCP-01` | **P0** | **احراز هویت Fail-Closed و جداسازی صفحه‌ها:** شکست بسته در نبود `MCP_DEV_TOKEN`، پیاده‌سازی اعتبارسنجی JWKS (`RS256`/`ES256`) برای تونل زمان با مقایسه زمان‌ثابت، احراز هویت `GET /mcp/dev`، محدودسازی CORS، حذف عبور به `executeDevTool` و تفکیک منابع/پرامپت‌های مهندسی. |
| `MR-MCP-02` | **P0** | **اصلاح قرارداد `CodeGraphRPC`:** تغییر `wrangler.toml:22` به `metarang-code-graph`، هم‌ترازی آرگومان‌های `traceCallChain`/`findSymbolReferences`/`searchSymbols` و ساختار `{ subject, tier: 'internal' }` همراه با آزمون‌های قراردادی. |
| `MR-MCP-03` | **P1** | **مقاوم‌سازی JSON-RPC و محدودیت نرخ توزیع‌شده:** بازگرداندن `-32600` برای ورودی‌های نامعتبر/تهی، سقف اندازه دسته و بایت، جایگزینی `Map` با Cloudflare Rate Limiting/Durable Objects، اعتبارسنجی آرگومان ابزارها، ایمن‌سازی `fetchGitHubJson` و پالایش `dev_analyze_task_spec`. |
| `MR-MCP-04` | **P1** | **کش لبه غیرمسدودکننده و هم‌ترازی توکنومیکس:** ایجاد فضای نام `MCP_EDGE_CACHE` و مسیر `mcp.metarang.com`، انتقال نوشتن کش به `ctx.waitUntil` با `try/catch`، تطبیق `tokenomics.json` با `token-psc`/`token-psd` و اتصال ابزارهای نیمه‌کامل به سرویس‌های زنده. |
| `MR-MCP-05` | **P2** | **گاردهای CI، پین کردن Wrangler و پوشش آزمون بالای ۹۰٪:** تنظیم `ai-spec-gate.needs: [governance, security-gate]`، محدودسازی مجوز جاب‌ها، پین کردن `wrangler` و قفل هم‌زمانی، همگام‌سازی `metarang.dna.json` و آزمون کامل ۱۵ ابزار و مسیرهای منفی امنیتی. |

### ۸.۱ پیوند به پنج خزانه حاکمیتی (5 Governance Vaults)

| خزانه | مخزن حاکمیتی | اثر کالبدشکافی همگام‌شده (`AUDIT-v2026.12.19-R3`) |
| :---: | :--- | :--- |
| **۱** | [`WORLD-OF-METARANG/audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) | [`FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md) · [`technical-analysis.json`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/technical-analysis.json) |
| **۲** | [`WORLD-OF-METARANG/code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) | [`snapshots/repos/ai-mcp-server.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/ai-mcp-server.symbols.json) |
| **۳** | [`WORLD-OF-METARANG/repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) | [`topology/agents-guides/ai-mcp-server.GEMINI.md`](https://github.com/WORLD-OF-METARANG/repo-topology/blob/main/topology/agents-guides/ai-mcp-server.GEMINI.md) |
| **۴** | [`WORLD-OF-METARANG/executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) | [`architecture/dossiers/ai-mcp-graph/ai-mcp-server-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/ai-mcp-graph/ai-mcp-server-charter.md) |
| **۵** | [`WORLD-OF-METARANG/metarang-media`](https://github.com/WORLD-OF-METARANG/metarang-media) | [`geo-dossiers/ai-mcp-server.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/geo-dossiers/ai-mcp-server.md) |

---

<!-- METARANG-GOV-GRAPH:START -->
## گراف زندهٔ حاکمیت، توپولوژی میان‌مخزنی و گوگل‌شیت مرکزی

![GOV-STAGE-11](https://img.shields.io/badge/GOV--STAGE--11-staging_%E2%86%92_Dokploy_%2B_k6_%E2%86%92_main-0ea5e9)

- **نقش رسمی و لایهٔ معماری:** `ai-mcp-server` · `ai` / `ai-agents-mcp` (`ci_profile: node-ts`) — Cloudflare Edge Model Context Protocol (MCP) developer & citizen AI gateway | سرور لبه MCP هوش مصنوعی متارنگ روی Cloudflare Workers
- **مسیر تحویل GOV-STAGE-11:** `staging -> Dokploy Stage + Grafana k6 (AUD-05) -> main` (`dokploy_stage_enabled: true`)
- **مخزن‌های صفحهٔ کنترل حاکمیت:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [قانون اساسی زنده `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **تأمین‌کنندگان بالادستی:** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`core-microservices`](https://github.com/WORLD-OF-METARANG/core-microservices) · [`dao-governance`](https://github.com/WORLD-OF-METARANG/dao-governance) · [`faqhub-api`](https://github.com/WORLD-OF-METARANG/faqhub-api) · [`map-api`](https://github.com/WORLD-OF-METARANG/map-api) · [`multiverse-foundation`](https://github.com/WORLD-OF-METARANG/multiverse-foundation) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`shop-3d-api`](https://github.com/WORLD-OF-METARANG/shop-3d-api) · [`sso-core`](https://github.com/WORLD-OF-METARANG/sso-core) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub)
- **مصرف‌کنندگان پایین‌دستی (همتایان `LOCKSTEP`):** ندارد (گره مستقل یا صفحهٔ کنترل)
- **الگوریتم‌های ثبت‌شدهٔ هسته (`GOV-ALGO-10`):** [`ALG-SEC-08`](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/src/middleware/rateLimit.ts#L1-L39) (enforceRateLimit) · [رجیستری مرکزی](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **گوگل‌شیت مرکزی ۱۰ تبه (لینک‌های مستقیم عمومی با سطح Commenter):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->

</div>
