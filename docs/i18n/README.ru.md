<!-- METARANG-7LANG-HEADER-START -->
<!-- METARANG-DOC-REV: 2026-12-20T20:34:06Z | 039eae278420 -->
<div dir="ltr" lang="ru-RU" itemscope itemtype="https://schema.org/SoftwareSourceCode">
  <meta itemprop="name" content="WORLD-OF-METARANG / ai-mcp-server" />
  <meta itemprop="codeRepository" content="https://github.com/WORLD-OF-METARANG/ai-mcp-server" />
  <meta itemprop="programmingLanguage" content="TypeScript, JavaScript, Cloudflare Workers ESM" />
  <meta itemprop="license" content="https://spdx.org/licenses/AGPL-3.0-only.html" />
  <meta itemprop="version" content="AUDIT-v2026.12.19-R3" />
  <meta itemprop="inLanguage" content="ru-RU" />

# Метавселенная Метаранг / `ai-mcp-server` (`REPO-038`) — Двухуровневый пограничный MCP-шлюз на Cloudflare Workers

[![Audit Baseline](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-audit-version.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md)
[![40-Repo Stability](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-stability.svg)](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/technical-analysis.json)
[![8 Operational Flows](https://raw.githubusercontent.com/WORLD-OF-METARANG/audit-engine/main/badges/org-operational-flows.svg)](https://github.com/WORLD-OF-METARANG/audit-engine)

**Языки:** [🇺🇸 English](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/README.md) · [🇮🇷 فارسی](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.fa.md) · [🇸🇦 العربية](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ar.md) · [🇷🇺 Русский](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ru.md) · [🇨🇳 中文](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.zh.md) · [🇹🇷 Türkçe](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.tr.md) · [🇯🇵 日本語](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/docs/i18n/README.ja.md)
<!-- METARANG-7LANG-HEADER-END -->

---

## 1. Архитектурная роль и таблица четырёхмерной таксономии управления (4D Taxonomy)

Репозиторий `WORLD-OF-METARANG/ai-mcp-server` (`REPO-038`, пакет `metaverse-rang-mcp@2.0.0`, лицензия `AGPL-3.0-only`) — это не имеющий внешних runtime-зависимостей npm **двухуровневый шлюз Streamable HTTP для протокола Model Context Protocol (MCP `2025-03-26`) на Cloudflare Workers**, обслуживающий экосистему **Метавселенная Метаранг** масштаба `100M+` одновременных пользователей по адресу `https://mcp.metarang.com` (тег отката Express-версии: `v1.0.0-express-baseline`):

- **Публичная плоскость граждан (`POST /mcp`):** кэшируемая на периферии конечная точка JSON-RPC 2.0 с **5 публичными инструментами**, **3 ресурсами** и **2 промптами** по токеномике (`PSC`/`PSD`, 13 уровней гражданства), 7-язычным порталам, базе знаний (`faqhub.ir`), ГИС-картам (`map.metarang.com`) и 3D-активам (`model3d.ir`).
- **Внутренняя инженерная плоскость (`POST /mcp/dev`):** защищённая токеном конечная точка с 5 публичными и **10 инженерными инструментами для агентов Gemini CLI**, выполняющими анализ радиуса поражения (blast radius) и поиск FTS5 по AST-графу через приватную привязку `CodeGraphRPC`, инспекцию ABI/OpenAPI/i18n из `shared-contracts`, чтение реестра зависимостей `task-hub` и DNA-манифестов `repo-topology`.

| Измерение управления | Верифицированное значение (`AUDIT-v2026.12.19-R3`) | Источник доказательств |
| :--- | :--- | :--- |
| **ID и имя репозитория** | `REPO-038` · `WORLD-OF-METARANG/ai-mcp-server` | `audit-engine/catalog/index-40-repos.json` |
| **Научная ветвь и этап** | `ai-mcp-graph` (`stage3-ai-mcp`) | Контур управления этапа 3 |
| **Плоскость выполнения** | `Edge-Worker` · `cloudflare-edge-worker` | `wrangler.toml` |
| **Критичность и готовность** | `Tier-1-Mission-Critical` · **`93%`** | `AUDIT-v2026.12.19-R3` |
| **Базовый коммит SHA** | `bf4e5852bec5d7e04da860f152ba90aa9a71b286` | `origin/main` |
| **Лицензия и владелец** | `AGPL-3.0-only` · `@hosseinqadiri` (`HM-2000001`) | `LICENSE`, `package.json`, `CODEOWNERS` |
| **Размер кодовой базы** | `31` файл (`0` `.pyc`) · `1,338` строк кода/workflow (`1,581` всего) | Детерминированный Git + AST-анализ |
| **Символы и тесты** | `31` индексированный символ · `1` тест-файл (`4` теста, `243` строки) | `technical-analysis.json` (`v2.3.0`) |
| **Технологический стек** | `.ts(10), .md(6), .json(5), .yml(2), .mjs(2), .sh(1)` (0 runtime-зависимостей npm) | `package.json`, `tsconfig.json` |
| **Партнёры атомарной блокировки** | `code-graph`, `shared-contracts`, `task-hub`, `repo-topology`, `github-bale-router`, `core-microservices`, `sso-core` | Межрепозиторный аудит RPC и CI |
| **Потребляемые домены** | `accounts.irpsc.com`, `api.metarang.com`, `faqhub.ir`, `map.metarang.com`, `mcp.metarang.com`, `model3d.ir`, `raw.githubusercontent.com` | `wrangler.toml`, `src/tools/index.ts` |

---

## 2. Межрепозиторная архитектура и потоки выполнения

Точка входа `src/index.ts` передаёт каждый входящий запрос Cloudflare Worker в `handleEdgeRequest()` (`src/core/server.ts`), последовательно выполняя ограничение частоты (`evaluateEdgeRateLimit`), проверку вызывающей стороны (`verifyEdgeCaller`) и диспетчеризацию JSON-RPC 2.0 (`dispatchJsonRpc`) с трёхуровневым пограничным кэшем (`withEdgeCache`).

### 2.1 Блок-схема двухуровневой периферийной сети Cloudflare

```mermaid
flowchart TB
    PUB_AI["Публичные ИИ-ассистенты и граждане"] -->|"POST /mcp"| ROUTER["handleEdgeRequest()\nsrc/core/server.ts"]
    DEV_CLI["Агенты Gemini CLI\n(MCP_DEV_TOKEN + Citizen-ID)"] -->|"POST /mcp/dev"| ROUTER
    ROUTER --> RL["evaluateEdgeRateLimit()\n240/мин публ. · 120/мин инж."] --> AUTH["verifyEdgeCaller()\nsrc/middleware/auth.ts"] --> RPC["dispatchJsonRpc()\nMCP 2025-03-26"]
    RPC --> PUB_EXEC["executePublicTool()\n5 публичных инструментов"]
    RPC --> DEV_EXEC["executeDevTool()\n10 инж. инструментов (/mcp/dev)"]
    RPC --> RES_PR["PUBLIC_RESOURCES (3)\nPUBLIC_PROMPTS (2)"]
    PUB_EXEC --> L2["L2: Cache API\ncaches.default"] --> L3["L3: KV\nMCP_EDGE_CACHE"] --> L1["L1: Isolate Map\n(лимит 500)"] --> DATA["tokenomics.json и\nfaqhub / map / model3d"]
    DEV_EXEC -->|"Service Binding"| CG["CODE_GRAPH\n(CodeGraphRPC -> D1 AST)"]
    DEV_EXEC -.->|"Объявлен, не используется"| BALE["BALE_ROUTER\n(BaleRouterRPC)"]
    DEV_EXEC -->|"fetchGitHubJson + кэш"| GH["GitHub Raw:\ntask-hub · repo-topology · shared-contracts"]
```

### 2.2 Диаграмма последовательности JSON-RPC 2.0 и кэширования

```mermaid
sequenceDiagram
    autonumber
    participant Citizen as Публичный ИИ-клиент
    participant Agent as Агент Gemini CLI
    participant GW as ai-mcp-server
    participant Cache as withEdgeCache (L1/L2/L3)
    participant CG as code-graph (CodeGraphRPC)
    participant GH as raw.githubusercontent.com

    Citizen->>GW: POST /mcp {method:"tools/call", name:"get_tokenomics_info"}
    GW->>Cache: SHA-256("pub:tokenomics:{section}")
    alt Попадание в кэш (Cache API / KV / Isolate)
        Cache-->>GW: {data, cacheHit: true}
    else Промах кэша
        Cache-->>GW: Чтение tokenomics.json + запись L1/L2/L3 (TTL 300s)
    end
    GW-->>Citizen: 200 OK JSON-RPC 2.0 (_meta.cacheHit, X-MCP-Plane: public)

    Citizen->>GW: POST /mcp {name:"dev_get_blast_radius"}
    GW-->>Citizen: 200 OK JSON-RPC error -32601 (только /mcp/dev)

    Agent->>GW: POST /mcp/dev (Bearer MCP_DEV_TOKEN, X-MetaRang-Citizen-ID)
    GW->>CG: CODE_GRAPH.getBlastRadius(repo, symbolOrFile, maxHops, rpcCaller)
    CG-->>GW: Затронутые репозитории и узлы AST
    GW-->>Agent: 200 OK JSON-RPC 2.0 (_meta.source: "CodeGraphRPC")

    Agent->>GW: POST /mcp/dev {name:"dev_inspect_shared_contract", artifact_type:"abis"}
    GW->>Cache: withEdgeCache("dev:contracts", TTL 120s)
    Cache->>GH: GET /WORLD-OF-METARANG/shared-contracts/main/abis/index.json
    GH-->>Cache: 11 канонических ABI Arbitrum One (SHA-256)
    Cache-->>GW: Кэшированный манифест ABI
    GW-->>Agent: 200 OK JSON-RPC 2.0 (_meta.source: "shared-contracts")
```

---

## 3. Анатомия кодовой базы и полная таблица экспортируемых символов

Из **31 отслеживаемого файла** 13 модулей исходного кода и CI (`1,338` LOC) и тестовый файл `tests/health.test.mjs` (`243` LOC) образуют `1,581` строку кода и **31 индексированный символ AST и workflow**:

- **Точка входа и скрипты:** `src/index.ts` (`11` LOC, обработчик `fetch` и реэкспорт), `scripts/copy-data.mjs` (`7` LOC, копирует `src/data/tokenomics.json` в `dist/data/`).
- **Ядро и middleware:** `src/core/config.ts` (`31` LOC), `src/core/server.ts` (`226` LOC), `src/middleware/auth.ts` (`63` LOC), `src/middleware/rateLimit.ts` (`39` LOC), `src/edge/cache.ts` (`74` LOC).
- **MCP-интерфейс и типы:** `src/tools/index.ts` (`562` LOC), `src/resources/index.ts` (`93` LOC), `src/prompts/index.ts` (`45` LOC), `src/types/env.ts` (`78` LOC).
- **Workflow и тесты:** `.github/workflows/metarang-core.yml` (`60` LOC), `.github/workflows/deploy-edge-worker.yml` (`32` LOC), `tests/health.test.mjs` (`243` LOC).

| # | Символ | Файл и строки | Тип | Назначение и контрактная роль |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `Deploy Cloudflare Edge Dual-MCP Gateway` | `.github/workflows/deploy-edge-worker.yml:1` | `workflow` | Сборка, тесты и деплой Worker в Cloudflare из ветки `main`. |
| 2 | `MetaRang Unified Governance & CI` | `.github/workflows/metarang-core.yml:5` | `workflow` | Вызов шлюзов управления, auto-CI, безопасности и ИИ из `ci-actions@v2`. |
| 3 | `ResolvedGatewayConfig` | `src/core/config.ts:3-15` | `interface` | Нормализованная конфигурация (URL, версия, TTL кэша, лимиты). |
| 4 | `resolveConfig` | `src/core/config.ts:17-31` | `function` | Заполняет конфигурацию из `Env` со значениями по умолчанию и минимумами. |
| 5 | `jsonResponse` | `src/core/server.ts:20-29` | `function` | Формирует UTF-8 JSON `Response` с заголовками CORS. |
| 6 | `dispatchJsonRpc` | `src/core/server.ts:31-130` | `async fn` | Маршрутизирует методы MCP `2025-03-26` (`initialize`, `tools/*` и др.). |
| 7 | `handleEdgeRequest` | `src/core/server.ts:132-226` | `async fn` | Главный HTTP-маршрутизатор с CORS, лимитами, auth и batch-запросами. |
| 8 | `sha256Hex` | `src/edge/cache.ts:5-10` | `async fn` | Вычисляет SHA-256 hex-ключ кэша через WebCrypto. |
| 9 | `withEdgeCache` | `src/edge/cache.ts:16-74` | `async fn` | Трёхуровневый сквозной кэш (Cache API -> KV -> Isolate `Map`). |
| 10 | `CallerContext` | `src/middleware/auth.ts:3-8` | `interface` | Контекст вызывающей стороны (`authenticated`, `sub`, `tier`, `citizenId`). |
| 11 | `verifyEdgeCaller` | `src/middleware/auth.ts:10-63` | `async fn` | Проверяет Bearer-токен и `X-MetaRang-Citizen-ID` по плоскостям. |
| 12 | `RateLimitVerdict` | `src/middleware/rateLimit.ts:3-7` | `interface` | Решение лимитера (`allowed`, `remaining`, `resetAtUnixMs`). |
| 13 | `evaluateEdgeRateLimit` | `src/middleware/rateLimit.ts:9-39` | `function` | Локальный 60-секундный счётчик окна по ключу `${plane}:${ip}`. |
| 14 | `McpPromptDescriptor` | `src/prompts/index.ts:1-4` | `interface` | Метаданные промпта (`name`, `description`). |
| 15 | `PUBLIC_PROMPTS` | `src/prompts/index.ts:6-15` | `const[]` | 2 шаблона промптов (онбординг и межрепозиторный рефакторинг). |
| 16 | `getMcpPrompt` | `src/prompts/index.ts:17-45` | `function` | Возвращает массив сообщений промпта по имени. |
| 17 | `McpResourceDescriptor` | `src/resources/index.ts:1-6` | `interface` | Метаданные ресурса (`uri`, `name`, `description`, `mimeType`). |
| 18 | `PUBLIC_RESOURCES` | `src/resources/index.ts:8-27` | `const[]` | 3 ресурса `metarang://` (обзор, контракты, конфиг Gemini CLI). |
| 19 | `readMcpResource` | `src/resources/index.ts:29-93` | `function` | Отдаёт Markdown/JSON для зарегистрированных URI `metarang://`. |
| 20 | `McpToolDescriptor` | `src/tools/index.ts:7-11` | `interface` | Описание схемы инструмента (`name`, `description`, `inputSchema`). |
| 21 | `PUBLIC_MCP_TOOLS` | `src/tools/index.ts:13-83` | `const[]` | 5 публичных инструментов на `/mcp` и `/mcp/dev`. |
| 22 | `DEV_MCP_TOOLS` | `src/tools/index.ts:85-207` | `const[]` | 10 инженерных инструментов, ограниченных `/mcp/dev`. |
| 23 | `wrapTextResult` | `src/tools/index.ts:209-219` | `function` | Оборачивает JSON-ответ в MCP `content[]` и `_meta`. |
| 24 | `fetchGitHubJson` | `src/tools/index.ts:221-234` | `async fn` | Загружает raw JSON с GitHub с опциональным `GITHUB_READ_TOKEN`. |
| 25 | `executePublicTool` | `src/tools/index.ts:236-327` | `async fn` | Выполняет 5 публичных инструментов через `withEdgeCache` (`pub:*`). |
| 26 | `executeDevTool` | `src/tools/index.ts:329-562` | `async fn` | Выполняет 10 инженерных инструментов через `CodeGraphRPC` и GitHub raw. |
| 27 | `CodeGraphRPC` | `src/types/env.ts:1-33` | `interface` | RPC-контракт (`getBlastRadius`, `traceCallChain`, `findSymbolReferences`, `searchSymbols`, `getRepoTopologyImpact`). |
| 28 | `BaleRouterRPC` | `src/types/env.ts:35-41` | `interface` | RPC-контракт (`notifyRepo`) для `github-bale-router`. |
| 29 | `Env` | `src/types/env.ts:43-60` | `interface` | Полный набор переменных, секретов, KV и Service Bindings Worker. |
| 30 | `JsonRpcRequest` | `src/types/env.ts:62-67` | `interface` | Конверт запроса JSON-RPC 2.0 (`jsonrpc`, `id?`, `method`, `params?`). |
| 31 | `JsonRpcResponse` | `src/types/env.ts:69-78` | `interface` | Конверт ответа JSON-RPC 2.0 (`result?` или `error?`). |

---

## 4. Контракты, MCP JSON-RPC 2.0 и матрица верификации `CodeGraphRPC`

- **HTTP-маршруты:** `OPTIONS *`, `GET /`, `GET /health`, `GET /mcp`, `POST /mcp`, `GET /mcp/dev`, `POST /mcp/dev`.
- **5 публичных инструментов (`/mcp`):** `get_tokenomics_info`, `get_ecosystem_overview`, `search_metarang_docs`, `query_spatial_map`, `browse_3d_assets_catalog`.
- **10 инженерных инструментов (`/mcp/dev`):** `dev_get_blast_radius`, `dev_trace_call_chain`, `dev_find_symbol_references`, `dev_search_code_fts5`, `dev_get_task_hub_ledger`, `dev_get_repo_topology_dna`, `dev_get_dao_public_decisions`, `dev_analyze_task_spec`, `dev_inspect_shared_contract`, `dev_get_repo_topology_impact`.
- **3 ресурса и 2 промпта:** `metarang://docs/overview`, `metarang://contracts/shared-index`, `metarang://cli/gemini-config`; `getting-started-metarang`, `multi-repo-atomic-refactor`.

| Граница контракта | Реализация в `ai-mcp-server` | Верифицированная межрепозиторная истина | Статус |
| :--- | :--- | :--- | :---: |
| **Сервис `CODE_GRAPH`** | `wrangler.toml:22` привязан к `metarang-code-graph-gateway` | `code-graph/gateway/wrangler.toml:1` разворачивает `metarang-code-graph` | **РАСХОЖДЕНИЕ** |
| **Арность `traceCallChain`** | `src/tools/index.ts:365` передаёт 5 арг. `(repo, symbol, direction, maxHops, rpcCaller)` | `code-graph` ожидает 3 арг. `(symbol, depth?, caller?)` | **НЕСОВПАДЕНИЕ** |
| **Арность `findSymbolReferences`** | `src/tools/index.ts:375` передаёт 3 арг. `(symbol, limit, rpcCaller)` | `code-graph` ожидает 2 арг. `(symbol, caller?)` | **НЕСОВПАДЕНИЕ** |
| **Арность `searchSymbols`** | `src/tools/index.ts:386` передаёт 4 арг. `(query, repo, limit, rpcCaller)` | `code-graph` ожидает 3 арг. `(query, repo?, caller?)` | **НЕСОВПАДЕНИЕ** |
| **Конверт RPC-клиента** | `src/tools/index.ts:336` передаёт `{ sub, tier: "internal_agent" }` | `code-graph` ожидает `{ subject, tier: "internal" }` (схлопывание в бакет `30/мин`) | **НЕСОВПАДЕНИЕ** |
| **Привязка `BALE_ROUTER`** | `wrangler.toml:26-29` (`metarang-github-bale-router`/`BaleRouterRPC`) | Объявлена в `Env`, не вызывается в `src/` | **НЕ ИСПОЛЬЗУЕТСЯ** |
| **Данные `tokenomics.json`** | `PSC=20M`, `PSD=2B`, устаревший `github.com/iranpsc` | Контракты `token-psc=200M` (10x), `token-psd=200K` (10 000x), `WORLD-OF-METARANG` | **РАСХОЖДЕНИЕ** |
| **Метаданные `metarang.dna.json`** | `license: "MIT"`, `has_agents_md: false`, пропущены 3 партнёра | Фактически `AGPL-3.0-only`, есть `AGENTS.md`, 7 партнёров блокировки | **РАСХОЖДЕНИЕ** |

### 4.1 Примеры JSON-RPC 2.0 на `curl` и TypeScript

```bash
curl -sS https://mcp.metarang.com/health

curl -sS -X POST https://mcp.metarang.com/mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_ecosystem_overview","arguments":{"locale":"ru"}}}'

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

## 5. Точные команды установки, синхронизации, сборки и тестирования

Требуется **Node.js `>=22.0.0`** (`@cloudflare/workers-types ^4.20250214.0`, `typescript ^5.8.2`, встроенный `node:test`):

```bash
npm ci              # Детерминированная установка по package-lock.json
npm run typecheck   # Строгая проверка типов tsc --noEmit (алиас: npm run lint)
npm run build       # tsc -p tsconfig.json && node scripts/copy-data.mjs
npm test            # pretest build + node --test tests/health.test.mjs (4 теста)
npm run dev         # Локальный эмулятор (npx wrangler@4 dev)
npm run deploy      # Публикация в Cloudflare Edge (npx wrangler@4 deploy)
```

`tests/health.test.mjs` проверяет: (1) метаданные `GET /health`, (2) список `POST /mcp`, попадание в L1-кэш (`_meta.cacheHit`) и блокировку dev-инструментов кодом `-32601`, (3) статус `401` на `POST /mcp/dev` с `MCP_DEV_TOKEN` и мок `CodeGraphRPC.getBlastRadius`, и (4) инструменты Gemini CLI плюс ресурс `metarang://cli/gemini-config`.

---

## 6. Матрица конфигурации окружения и среды выполнения

| Ключ / Привязка | Источник | Значение по умолчанию / Цель | Поведение и примечания аудита |
| :--- | :--- | :--- | :--- |
| `ORGANIZATION` / `SERVICE_VERSION` | `wrangler.toml:7-8` | `WORLD-OF-METARANG` / `2.0.0` | Имя организации GitHub и `serverInfo.version`. |
| `TIME_TUNNEL_ISSUER` | `wrangler.toml:9` | `https://accounts.irpsc.com` | Издатель **Единый вход «Туннель времени» (SSO)** (JWKS в `MR-MCP-01`). |
| `METARANG_WEB_URL` / `METARANG_API_URL` | `wrangler.toml:10-11` | `https://metarang.com` / `https://api.metarang.com` | 7-язычный веб-портал и базовый URL API. |
| `FAQHUB_URL` / `MAP_URL` / `MODEL3D_URL` | `wrangler.toml:12-14` | `faqhub.ir` / `map.metarang.com` / `model3d.ir` | Внешние порталы документации, ГИС и каталога 3D-моделей. |
| `PUBLIC_CACHE_TTL_SECONDS` | `wrangler.toml:15` | `300` (мин. `15`) | TTL кэша для `/mcp` (`src/core/config.ts:27`). |
| `PUBLIC_RATE_LIMIT_PER_MIN` / `DEV_RATE_LIMIT_PER_MIN` | `wrangler.toml:16-17` | `240` / `120` (мин. `10`) | Лимиты запросов на IP за 60-секундное окно. |
| `MCP_DEV_TOKEN` | Секрет Cloudflare | Обязателен (без значения по умолч.) | Защищает `/mcp/dev`; при отсутствии срабатывает fail-open (`SEC-MCP-01`). |
| `GITHUB_READ_TOKEN` | Секрет Cloudflare | Опционально | Опциональный Bearer-токен для `fetchGitHubJson`. |
| `CLOUDFLARE_API_TOKEN` | Секрет GitHub | Только для деплоя | Используется в `.github/workflows/deploy-edge-worker.yml:26`. |
| `MCP_EDGE_CACHE` | Привязка KV | Отсутствует в `wrangler.toml` | Объявлена в `Env:57`; требуется создание KV (`PERF-MCP-02`). |
| `CODE_GRAPH` | `[[services]] :20-23` | `metarang-code-graph-gateway` / `CodeGraphRPC` | Требуется переименовать в `metarang-code-graph` (`SEC-MCP-03`). |
| `BALE_ROUTER` | `[[services]] :26-29` | `metarang-github-bale-router` / `BaleRouterRPC` | Объявлена для уведомлений; не используется в `src/`. |

---

## 7. Четыре обязательных шлюза ci-actions@v2 и выводы форензик-аудита

`.github/workflows/metarang-core.yml` запускает **Четыре обязательных шлюза ci-actions@v2** (`governance`, `auto-ci`, `security-gate`, `ai-spec-gate`), требуя Conventional Commits, подпись DCO (`git commit -s`), `Task-UID`, `Citizen-ID`, строго `LF`-переносы строк, пиннинг 40-символьных SHA Actions и запрет любых встроенных обходов сканеров безопасности.

| ID | Критичность | Точное расположение | Верифицированные данные аудита (`bf4e5852bec5d7e04da860f152ba90aa9a71b286`) |
| :--- | :---: | :--- | :--- |
| `SEC-MCP-01` | **КРИТИЧЕСКАЯ** | `src/middleware/auth.ts:19-51` | Fail-open аутентификация `/mcp/dev`: при пустом `MCP_DEV_TOKEN` функция `verifyEdgeCaller()` возвращает `authorized: true` и повышает любой `Bearer`-заголовок до `tier: 'internal_agent'`. |
| `SEC-MCP-02` | **КРИТИЧЕСКАЯ** | `src/middleware/auth.ts:10-63`, `wrangler.toml:9` | Отсутствует проверка **Единый вход «Туннель времени» (SSO)** / OAuth 2.1 / JWKS (`iss`, `aud`, `exp`, `nbf`), небезопасное сравнение `!==` (`:21`) и слепое доверие к `X-MetaRang-Citizen-ID`. |
| `SEC-MCP-03` | **КРИТИЧЕСКАЯ** | `wrangler.toml:22`, `src/tools/index.ts:336-388,545-556` | Нарушен контракт `CodeGraphRPC`: неверное имя привязки (`metarang-code-graph-gateway`), сдвинутые аргументы в 3 из 5 методов и несоответствие `{ sub, tier: 'internal_agent' }`, сбрасывающее вызовы в бакет `30/мин`. |
| `SEC-MCP-04` | **ВЫСОКАЯ** | `src/core/server.ts:37-43,80-95,163-170,206-216` | Необработанный сбой 500 на необъектных JSON-RPC payload; неограниченный batch `Promise.all` обходит лимиты; `GET /mcp/dev` обходит auth; неизвестные публичные инструменты попадают в `executeDevTool()`; CORS `*` на `/mcp/dev`. |
| `SEC-MCP-05` | **ВЫСОКАЯ** | `src/tools/index.ts:221-234,236-562` | Нет runtime-валидации `inputSchema`; в `fetchGitHubJson` отсутствуют таймаут, лимит байтов и `redirect: 'error'` при отправке `GITHUB_READ_TOKEN`; подстановка недоверенных `task_uid`/`issue_body` в `requiredDocArtifact` (`:490`). |
| `SEC-MCP-06` | **ВЫСОКАЯ** | `.github/workflows/metarang-core.yml:16-20,37`, `deploy-edge-worker.yml:29` | В `ai-spec-gate.needs` отсутствует `security-gate` (нарушение последовательной очереди ИИ), избыточные права записи на уровне workflow и нефиксированный `npx wrangler@4 deploy` без блокировки конкурентности. |
| `PERF-MCP-01` | **ВЫСОКАЯ** | `src/middleware/rateLimit.ts:1-39` | Неограниченная локальная `Map` `windowCounters` вызывает утечку памяти, не синхронизируется между PoP Cloudflare и доверяет подделываемому `X-Forwarded-For`. |
| `PERF-MCP-02` | **СРЕДНЯЯ** | `src/edge/cache.ts:38-74`, `src/index.ts:8`, `wrangler.toml` | Отсутствует конфигурация KV `MCP_EDGE_CACHE`; синхронный `await put()` вместо `ctx.waitUntil(...)` (`_ctx` игнорируется) без `try/catch` и хэширование неограниченных запросов в ключи KV. |
| `DEBT-MCP-01` | **ВЫСОКАЯ** | `src/data/tokenomics.json:6-22`, `src/tools/index.ts:269-326` | Расхождение эмиссии PSC (10x) и PSD (10 000x), устаревший URL `iranpsc`, 4 заглушки (`search_metarang_docs`, `query_spatial_map`, `browse_3d_assets_catalog`, `dev_get_dao_public_decisions`), 10 из 15 инструментов без тестов. |

---

## 8. Процесс Issue-First в `task-hub`, Реестр опыта XP и 5 хранилищ управления

Каждое изменение требует утверждённого `Task-UID` в `WORLD-OF-METARANG/task-hub`, создания и привязки sub-issue до push ветки, подписи DCO (`git commit -s`), `Citizen-ID`, двуязычного отчёта `docs/tasks/<TASK-UID>/README.md` и синхронизации всех 7 языков README. Верифицированные слияния начисляются в **Реестр опыта XP и международного резюме**.

| Task UID | Приоритет | Инициатива и критерии приёмки |
| :--- | :---: | :--- |
| `MR-MCP-01` | **P0** | **Fail-Closed Auth `/mcp/dev` и изоляция плоскостей:** отказ при отсутствии `MCP_DEV_TOKEN`, проверка JWKS (`RS256`/`ES256`) + constant-time сравнение, защита `GET /mcp/dev`, ограничение CORS, удаление перехода в `executeDevTool`, изоляция dev-ресурсов. |
| `MR-MCP-02` | **P0** | **Исправление контракта `CodeGraphRPC`:** заменить `wrangler.toml:22` на `metarang-code-graph`, согласовать арность `traceCallChain`/`findSymbolReferences`/`searchSymbols` и конверт `{ subject, tier: 'internal' }`, добавить строгие RPC-тесты. |
| `MR-MCP-03` | **P1** | **Укрепление JSON-RPC и распределённый лимитер:** возврат `-32600` при некорректном payload, лимит размера батчей и тела, переход на Cloudflare Rate Limiting/Durable Objects, валидация аргументов, защита `fetchGitHubJson` и санитизация `dev_analyze_task_spec`. |
| `MR-MCP-04` | **P1** | **Неблокирующий Edge Cache и сверка токеномики:** настроить KV `MCP_EDGE_CACHE` и маршрут `mcp.metarang.com`, передавать `ctx.waitUntil` с `try/catch`, сверить `tokenomics.json` с `token-psc`/`token-psd`, подключить живые бэкенды. |
| `MR-MCP-05` | **P2** | **CI-правила, пиннинг Wrangler и покрытие >=90%:** указать `ai-spec-gate.needs: [governance, security-gate]`, сузить права джобов, зафиксировать `wrangler` и concurrency, синхронизировать `metarang.dna.json`, покрыть тестами все 15 инструментов. |

### 8.1 Пять хранилищ управления (5 Governance Vaults)

| Хранилище | Репозиторий | Синхронизированный артефакт (`AUDIT-v2026.12.19-R3`) |
| :---: | :--- | :--- |
| **1** | [`WORLD-OF-METARANG/audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) | [`FORENSIC_DOSSIER.md`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md) · [`technical-analysis.json`](https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/ai-mcp-graph/ai-mcp-server/technical-analysis.json) |
| **2** | [`WORLD-OF-METARANG/code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) | [`snapshots/repos/ai-mcp-server.symbols.json`](https://github.com/WORLD-OF-METARANG/code-graph/blob/main/snapshots/repos/ai-mcp-server.symbols.json) |
| **3** | [`WORLD-OF-METARANG/repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) | [`topology/agents-guides/ai-mcp-server.GEMINI.md`](https://github.com/WORLD-OF-METARANG/repo-topology/blob/main/topology/agents-guides/ai-mcp-server.GEMINI.md) |
| **4** | [`WORLD-OF-METARANG/executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) | [`architecture/dossiers/ai-mcp-graph/ai-mcp-server-charter.md`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/architecture/dossiers/ai-mcp-graph/ai-mcp-server-charter.md) |
| **5** | [`WORLD-OF-METARANG/metarang-media`](https://github.com/WORLD-OF-METARANG/metarang-media) | [`geo-dossiers/ai-mcp-server.md`](https://github.com/WORLD-OF-METARANG/metarang-media/blob/main/geo-dossiers/ai-mcp-server.md) |

</div>

---

<!-- METARANG-GOV-GRAPH:START -->
## Живой граф управления, межрепозиторной топологии и Master Sheet

![GOV-STAGE-11](https://img.shields.io/badge/GOV--STAGE--11-staging_%E2%86%92_Dokploy_%2B_k6_%E2%86%92_main-0ea5e9)

- **Каноническая роль и слой:** `ai-mcp-server` · `ai` / `ai-agents-mcp` (`ci_profile: node-ts`) — Cloudflare Edge Model Context Protocol (MCP) developer & citizen AI gateway | سرور لبه MCP هوش مصنوعی متارنگ روی Cloudflare Workers
- **Маршрут доставки GOV-STAGE-11:** `staging -> Dokploy Stage + Grafana k6 (AUD-05) -> main` (`dokploy_stage_enabled: true`)
- **Репозитории плоскости управления:** [`.github`](https://github.com/WORLD-OF-METARANG/.github) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub) · [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`executive-specs`](https://github.com/WORLD-OF-METARANG/executive-specs) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`audit-engine`](https://github.com/WORLD-OF-METARANG/audit-engine) · [`ai-mcp-server`](https://github.com/WORLD-OF-METARANG/ai-mcp-server) · [`github-bale-router`](https://github.com/WORLD-OF-METARANG/github-bale-router) · [`core-algorithms`](https://github.com/WORLD-OF-METARANG/core-algorithms) · [Живая Конституция `v2.3.0`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json)
- **Поставщики вверх по потоку (Upstream):** [`ci-actions`](https://github.com/WORLD-OF-METARANG/ci-actions) · [`code-graph`](https://github.com/WORLD-OF-METARANG/code-graph) · [`core-microservices`](https://github.com/WORLD-OF-METARANG/core-microservices) · [`dao-governance`](https://github.com/WORLD-OF-METARANG/dao-governance) · [`faqhub-api`](https://github.com/WORLD-OF-METARANG/faqhub-api) · [`map-api`](https://github.com/WORLD-OF-METARANG/map-api) · [`multiverse-foundation`](https://github.com/WORLD-OF-METARANG/multiverse-foundation) · [`repo-topology`](https://github.com/WORLD-OF-METARANG/repo-topology) · [`shop-3d-api`](https://github.com/WORLD-OF-METARANG/shop-3d-api) · [`sso-core`](https://github.com/WORLD-OF-METARANG/sso-core) · [`task-hub`](https://github.com/WORLD-OF-METARANG/task-hub)
- **Потребители вниз по потоку (`LOCKSTEP`):** Нет (независимый узел)
- **Каталогизированные алгоритмы ядра (`GOV-ALGO-10`):** [`ALG-SEC-08`](https://github.com/WORLD-OF-METARANG/ai-mcp-server/blob/main/src/middleware/rateLimit.ts#L1-L39) (enforceRateLimit) · [Центральный реестр](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json)
- **Единая таблица Master Google Sheet (10 вкладок, публичные ссылки):** [1. `Discussions_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [2. `Repo_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [3. `Issues_Queue`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [4. `Dashboard_Summary`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [5. `Repo_Readmes_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [6. `Org_Audit_Snapshots`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [7. `Contributors_Master`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [8. `Forensic_Bugs_Tracker`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [9. `Historical_Tasks_Catalog`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [10. `Core_Algorithms_Registry`](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
