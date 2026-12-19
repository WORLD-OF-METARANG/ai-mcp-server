# MR-README-03-WAVE3 — Full-Depth 7-Language `README.md`, `GEMINI.md` & `AUDIT-v2026.12.19-R3` Sync (`ai-mcp-server`)

- **Task-UID:** `MR-README-03-WAVE3`
- **Citizen-ID:** `HM-2000001` (`@hosseinqadiri`)
- **Repository:** `WORLD-OF-METARANG/ai-mcp-server` (`REPO-038`)
- **Parent Hub Epic:** https://github.com/WORLD-OF-METARANG/task-hub/issues/97
- **Linked Issue:** `WORLD-OF-METARANG/ai-mcp-server#15`
- **Audit Baseline:** `AUDIT-v2026.12.19-R3` (`origin/main` SHA `bf4e5852bec5d7e04da860f152ba90aa9a71b286`)

---

## English Technical Handoff

### 1. Summary of Deliverables
This task synchronizes `WORLD-OF-METARANG/ai-mcp-server` (`REPO-038`, `stage3-ai-mcp`, readiness `93%`) with the verified `AUDIT-v2026.12.19-R3` forensic baseline across 9 documentation files:

| # | File Path | Locale / Dir | `wc -w` | Scope & Parity |
| :---: | :--- | :---: | :---: | :--- |
| 1 | `README.md` | `en-US` (LTR) | `2,644` | Canonical 8-section enterprise README, Schema.org `SoftwareSourceCode` microdata, 3 live `audit-engine` SVG badges, 7-language switcher, 2 `mermaid` diagrams, all 31 indexed symbols, 5 public + 10 dev tools, 3 resources, 2 prompts, `CodeGraphRPC` verification matrix, env matrix, `SEC-MCP-01..06`, `PERF-MCP-01..02`, `DEBT-MCP-01`, `MR-MCP-01..05`, and 5 Governance Vault links. |
| 2 | `docs/i18n/README.fa.md` | `fa-IR` (RTL) | `3,045` | Full-depth Persian translation wrapped in `<div dir="rtl" lang="fa-IR" ...>` using canonical MetaRang terminology. |
| 3 | `docs/i18n/README.ar.md` | `ar-SA` (RTL) | `2,880` | Full-depth Arabic translation wrapped in `<div dir="rtl" lang="ar-SA" ...>` with zero summarization. |
| 4 | `docs/i18n/README.ru.md` | `ru-RU` (LTR) | `2,735` | Full-depth Russian translation matching all 8 sections, tables, diagrams, and CLI snippets. |
| 5 | `docs/i18n/README.zh.md` | `zh-CN` (LTR) | `2,118` | Full-depth Simplified Chinese translation matching all 8 sections, tables, diagrams, and CLI snippets. |
| 6 | `docs/i18n/README.tr.md` | `tr-TR` (LTR) | `2,814` | Full-depth Turkish translation matching all 8 sections, tables, diagrams, and CLI snippets. |
| 7 | `docs/i18n/README.ja.md` | `ja-JP` (LTR) | `2,166` | Full-depth Japanese translation matching all 8 sections, tables, diagrams, and CLI snippets. |
| 8 | `GEMINI.md` | `en-US` | — | Verbatim copy of canonical `repo-topology/topology/agents-guides/ai-mcp-server.GEMINI.md`. |
| 9 | `docs/tasks/MR-README-03-WAVE3/README.md` | `en-US` + `fa-IR` | — | Bilingual task handoff and local verification record. |

### 2. Ground-Truth Forensic Alignment
- Grounded in `audit-engine/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md` and `technical-analysis.json` (`schema_version: 2.3.0`).
- Verified repository footprint: `31` tracked files (`0` committed `.pyc`), `1,338` source/workflow LOC (`1,581` total code LOC), `31` indexed AST/workflow symbols, and `4` automated tests (`tests/health.test.mjs`).
- Strict `LF` (`\n`) line endings, trailing newline on every file, and zero inline SAST or secret-scanner bypass annotations.

### 3. Local Verification Commands
```bash
npm ci
npm run typecheck
npm run build
npm test
```

---

<div dir="rtl" lang="fa-IR">

## گزارش تحویل فنی (نسخه فارسی)

### ۱. خلاصه تحویل‌دادنی‌ها
در چارچوب تسک **`MR-README-03-WAVE3`** (اپیک والد `task-hub#97`، ایشوی مرتبط `ai-mcp-server#15` و شناسه شهروندی `HM-2000001`)، مستندات سازمانی ۷ زبانه مخزن **`WORLD-OF-METARANG/ai-mcp-server`** (`REPO-038`) بر مبنای پرونده کالبدشکافی تأییدشده **`AUDIT-v2026.12.19-R3`** (هش پایه `bf4e5852bec5d7e04da860f152ba90aa9a71b286`) در ۹ فایل زیر همگام‌سازی و ایجاد شد:

1. **`README.md` (`en-US`، چپ‌به‌راست — ۲٬۶۴۴ واژه):** مستند کامل ۸ بخشی شامل میکرودیتای `Schema.org SoftwareSourceCode`، سه نشان زنده `audit-engine`، سوییچر ۷ زبانه، دو نمودار `mermaid`، جدول کامل هر ۳۱ نماد نمایه‌شده، کاتالوگ ۵ ابزار عمومی و ۱۰ ابزار مهندسی، ۳ منبع و ۲ پرامپت، ماتریس انحراف قراردادهای `CodeGraphRPC`، ماتریس پیکربندی `wrangler.toml`، یافته‌های امنیتی و بدهی فنی (`SEC-MCP-01..06`، `PERF-MCP-01..02`، `DEBT-MCP-01`)، نقشه راه `MR-MCP-01..05` و پیوند ۵ خزانه حاکمیتی.
2. **ترجمه کامل و بدون خلاصه‌سازی ۶ زبان دیگر در `docs/i18n/`:** فارسی (`README.fa.md` با `dir="rtl"` و واژگان استاندارد متاورس رنگ (متارنگ))، عربی (`README.ar.md` با `dir="rtl"`)، روسی (`README.ru.md`)، چینی ساده‌شده (`README.zh.md`)، ترکی (`README.tr.md`) و ژاپنی (`README.ja.md`).
3. **`GEMINI.md`:** کپی دقیق و بدون تغییر از راهنمای مرجع `repo-topology/topology/agents-guides/ai-mcp-server.GEMINI.md`.
4. **`docs/tasks/MR-README-03-WAVE3/README.md`:** سند تحویل دوزبانه و نتایج راستی‌آزمایی محلی.

### ۲. راستی‌آزمایی و انطباق با دروازه‌های چهارگانه بدون استثنای ci-actions@v2
- پایان خط تمامی ۹ فایل به‌صورت قطعی `LF` و دارای خط جدید پایانی است و هیچ‌گونه کلیدواژه دور زدن اسکنر امنیتی در کد یا مستندات وجود ندارد.
- تمامی آزمون‌های بومی مخزن با اجرای `npm ci && npm run typecheck && npm run build && npm test` با موفقیت ۱۰۰٪ اجرا و تأیید شدند.

</div>
