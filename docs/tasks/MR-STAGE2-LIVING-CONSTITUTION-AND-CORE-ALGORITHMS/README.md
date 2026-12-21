# Task Handoff — `MR-STAGE2-LIVING-CONSTITUTION-AND-CORE-ALGORITHMS` (`WORLD-OF-METARANG/ai-mcp-server`)

- **Task-UID:** `MR-STAGE2-LIVING-CONSTITUTION-AND-CORE-ALGORITHMS`
- **Citizen-ID:** `HM-2000001` (`@hosseinqadiri`)
- **Master Hub Issue:** `Refs WORLD-OF-METARANG/task-hub#141`
- **Sub-Issue:** `Closes WORLD-OF-METARANG/ai-mcp-server#28`

## English — Architectural Deliverables
- Exposed `/mcp/dev` tool `metarang_get_live_governance_context` in `src/tools/index.ts`, dynamically fetching:
  - Living Governance Constitution (`executive-specs/constitution/governance-constitution.json`),
  - Dynamic active repository list (`task-hub/schema/repo-registry.json`),
  - Upstream providers & downstream consumer edges (`repo-topology/topology/edges.json`),
  - Forensic dossier permalinks (`audit-engine/catalog/dossier-url-index.json`),
  - Registered algorithms (`core-algorithms/catalog/algorithms-registry.json`),
  - Per-repo `metarang.dna.json` & open PR `TH-04` leases.
- Added edge unit tests in `tests/health.test.mjs` and updated `GEMINI.md` & `AGENTS.md` with the Autonomous Preflight Bootloader.

<div dir="rtl">

## فارسی — خلاصه تحویل مهندسی
- انتشار ابزار زنده `/mcp/dev` با نام `metarang_get_live_governance_context` در `src/tools/index.ts` برای استخراج خودکار قانون اساسی زنده، توپولوژی مصرف‌کنندگان، پرونده‌های جرم‌شناسی، صف `TH-04` و الگوریتم‌های ثبت‌شده `core-algorithms`.
- افزودن تست واحد و بوت‌لودر خودکاشف پیش‌پرواز در `GEMINI.md` و `AGENTS.md`.

</div>

## Local Verification Commands
```bash
npm ci
npm run typecheck
npm run build
npm test
```
