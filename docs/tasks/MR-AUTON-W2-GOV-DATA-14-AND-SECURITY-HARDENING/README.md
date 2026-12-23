# Task Handoff — `MR-AUTON-W2-GOV-DATA-14-AND-SECURITY-HARDENING`

- **Sub-issue:** `WORLD-OF-METARANG/ai-mcp-server#35` · **Hub:** `WORLD-OF-METARANG/task-hub#183` · **Citizen-ID:** `HM-2000001`
- **Findings closed:** `SEC-MCP-01` (CRITICAL, fail-open `/mcp/dev`), bearer timing leak from `SEC-MCP-02`, batch / GET / public fall-through items from `SEC-MCP-04`.

## English Summary
- `src/middleware/auth.ts`: `/mcp/dev` now **fails closed**. If `MCP_DEV_TOKEN` is unset, empty or whitespace-only, or the `Authorization: Bearer <token>` header is missing, uses another scheme, or does not match, the gateway returns **HTTP 401** with a JSON body and a `WWW-Authenticate: Bearer` header. No tool runs.
- `src/middleware/timingSafe.ts` (new): `timingSafeEqualString()` hashes both values with SHA-256 through Web Crypto, then XOR-compares the two fixed 32-byte digests. The comparison time does not depend on where the tokens differ or on their length.
- `src/core/server.ts`:
  - New export `MAX_RPC_BATCH_SIZE = 10`. A JSON-RPC batch with more than 10 entries is rejected **before any dispatch** with HTTP **413** and `{"jsonrpc":"2.0","id":null,"error":{"code":-32600,"message":"Invalid Request: batch size exceeds MAX_RPC_BATCH_SIZE (10)"}}`.
  - An empty batch `[]` is rejected with HTTP **400** and error `-32600`, as the JSON-RPC 2.0 spec requires.
  - `GET /mcp/dev` now goes through the same fail-closed bearer check.
  - On the public `/mcp` plane, unlisted tool names return `-32601` and no longer fall through to `executeDevTool()`.
  - A non-object JSON-RPC entry, or one without a `method`, returns `-32600` instead of crashing the Worker.
- `tests/security-fail-closed.test.mjs` (new, wired into `npm test`): covers the 401 matrix (token unset, empty or whitespace; wrong token; prefix-only token; missing header; non-Bearer scheme), GET gating, success with the correct token, a batch of 11 (413 / `-32600`, zero handler calls), a batch of 10 (allowed, 10 handler calls), and the empty batch.

### Local Verification
```bash
npm ci
npm run typecheck
npm run build
npm test
```

## خلاصه فارسی
- `src/middleware/auth.ts`: احراز هویت `/mcp/dev` اکنون **بسته در حالت خطا (fail-closed)** است. اگر `MCP_DEV_TOKEN` تنظیم نشده، خالی یا فقط فاصله باشد، یا هدر `Authorization: Bearer <token>` وجود نداشته باشد، طرح دیگری داشته باشد یا مطابقت نکند، پاسخ **HTTP 401** با بدنهٔ JSON و هدر `WWW-Authenticate: Bearer` برمی‌گردد و هیچ ابزاری اجرا نمی‌شود.
- `src/middleware/timingSafe.ts` (جدید): مقایسهٔ زمان‌ثابت توکن‌ها. هر دو مقدار با SHA-256 در Web Crypto هش می‌شوند و دو چکیدهٔ ۳۲ بایتی با XOR مقایسه می‌شوند. زمان مقایسه به محل تفاوت یا طول توکن بستگی ندارد.
- `src/core/server.ts`:
  - ثابت صادرشدهٔ جدید `MAX_RPC_BATCH_SIZE = 10`. دسته‌ای با بیش از ۱۰ درخواست **پیش از هر اجرا** با **HTTP 413** و خطای `-32600` رد می‌شود.
  - دستهٔ خالی `[]` با **HTTP 400** و خطای `-32600` رد می‌شود.
  - درخواست `GET /mcp/dev` نیز از همان بررسی توکن fail-closed عبور می‌کند.
  - در مسیر عمومی `/mcp`، نام ابزارهای ناشناخته خطای `-32601` می‌گیرند و دیگر به `executeDevTool()` نمی‌رسند.
  - ورودی JSON-RPC که شیء نباشد یا `method` نداشته باشد، به‌جای از کار انداختن Worker خطای `-32600` می‌گیرد.
- `tests/security-fail-closed.test.mjs` (جدید و افزوده‌شده به `npm test`) این موارد را پوشش می‌دهد:
  - ماتریس 401
  - کنترل دسترسی GET
  - موفقیت با توکن درست
  - دستهٔ ۱۱تایی: 413 و صفر فراخوانی handler
  - دستهٔ ۱۰تایی: مجاز
  - دستهٔ خالی

### اعتبارسنجی محلی
```bash
npm ci && npm run typecheck && npm run build && npm test
```
