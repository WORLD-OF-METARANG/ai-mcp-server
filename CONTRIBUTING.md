# Contributing to Metaverse-Rang-MCP

## 🇬🇧 English Guidelines

Thank you for contributing to the **Metaverse Rang** open-source ecosystem!

### 1. Issue-First Workflow
- Every feature, module, or bug fix must be tracked via our standardized GitHub Issue Templates (`.github/ISSUE_TEMPLATE/`).
- Large initiatives use **Epic**; deliverable engineering tasks use **Sub-Issue**.

### 2. Branching & Commit Standards
- Branch from `main`:
  - `feat/mcp-1-core-server`
  - `fix/rate-limit-header`
  - `docs/update-readme`
- Follow [Conventional Commits](https://www.conventionalcommits.org/):
  - `feat(tools): add search_faqhub tool`
  - `fix(auth): validate time tunnel issuer`
  - `test(core): add health endpoint test`

### 3. Strict Engineering Rules
- **Read-Only Guarantee:** Never introduce write/mutating upstream API calls in v1.0.
- **Validation:** All MCP Tool inputs must be validated using `zod`.
- **Testing:** Run `npm run typecheck`, `npm run lint`, and `npm test`, and verify tools via `@modelcontextprotocol/inspector` before opening a PR.
- **Citizen ID (Optional for MetaRang Citizens):** Mention your MetaRang Citizen ID (e.g., `HM-2000001`) in your PR description if applicable.

---

## 🇮🇷 راهنمای مشارکت

از مشارکت شما در اکوسیستم متن‌باز **متاورس رنگ (متارنگ)** سپاسگزاریم.

### ۱. فرایند ثبت ایشو
- تمامی توسعه‌ها و رفع خطاها باید از طریق قالب‌های استاندارد Issue در همین مخزن ثبت شوند.
- هر **Sub-Issue** باید دارای معیار پذیرش (Acceptance Criteria) مشخص باشد تا فرایند تست و تحویل هر بخش به صورت مستقل انجام شود.

### ۲. قوانین کدنویسی و Pull Request
- نسخه ۱ این سرور کاملاً **فقط‌خواندنی (Read-Only)** است؛ هیچ درخواست تغییردهنده (POST/PUT/DELETE) به APIهای بالادستی مجاز نیست.
- تمام ورودی‌های ابزارهای MCP باید با `zod` اعتبارسنجی شوند.
- پیش از ارسال PR، تست‌های محلی و بررسی در `MCP Inspector` الزامی است.
