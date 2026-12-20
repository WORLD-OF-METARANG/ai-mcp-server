# MR-KV-SHIELD-01 — Cloudflare Worker Deploy Fix (`10143`) & Background KV Guard (`ai-mcp-server`)

## English Summary
- **Root Cause (`run 50634818435`):** `wrangler.toml` declared a `[[services]]` binding `CODE_GRAPH` pointing to `metarang-code-graph-gateway`, which does not exist on the Cloudflare account (`code: 10143`) because `WORLD-OF-METARANG/code-graph` (`metarang-code-graph`) has not yet completed D1/KV provisioning.
- **Fix:** Deferred the unprovisioned `CODE_GRAPH` binding in `wrangler.toml` (keeping `BALE_ROUTER` active; `ai-mcp-server` degrades gracefully when `env.CODE_GRAPH` is unbound), guarded `MCP_EDGE_CACHE.put` in `src/edge/cache.ts` behind explicit `ENABLE_KV_CACHE === "true"` so edge caching never drains Cloudflare Free-Tier KV quota, and added `paths-ignore` for pure docs in `.github/workflows/deploy-edge-worker.yml`.

## خلاصه فارسی
- **علت ریشه‌ای خطای استقرار (`50634818435`):** بایندینگ `CODE_GRAPH` در `wrangler.toml` به ورکر ناموجود `metarang-code-graph-gateway` اشاره داشت (خطای کلادفلر `10143`).
- **اصلاح انجام‌شده:** تعلیق موقت بایندینگ `CODE_GRAPH` تا زمان تکمیل پیکربندی D1/KV در `code-graph`، قفل‌گذاری نوشتن در `MCP_EDGE_CACHE` پشت پرچم صریح `ENABLE_KV_CACHE=true` برای جلوگیری از مصرف سهمیه KV، و نادیده‌گرفتن تغییرات صرفاً مستندات در ورک‌فلو استقرار.

## Local Verification
```bash
npm ci && npm run typecheck && npm run build && npm test
```
