# GEMINI.md — Canonical AI Agent & Gemini CLI Context (`WORLD-OF-METARANG/ai-mcp-server`)

> **Audit Baseline:** `AUDIT-v2026.12.19-R3` · **Baseline SHA:** `bf4e5852bec5d7e04da860f152ba90aa9a71b286`  
> **4D Taxonomy:** `REPO-038` · `ai-mcp-graph` · `Edge-Worker` · `Tier-1-Mission-Critical` · Readiness `93%`

## 0. Autonomous Preflight Bootloader (Self-Discovering Governance Context)
Before designing, editing, or opening Pull Requests in any `WORLD-OF-METARANG` repository, autonomous AI agents (Antigravity / Gemini CLI) MUST extract live governance laws, contract boundaries, active `TH-04` leases, forensic dossiers, and registered algorithms directly from the repositories instead of relying on static prompt memory:
- **Local CLI Preflight:** `python3 ../task-hub/scripts/metarang_preflight.py --repos ai-mcp-server`
- **Edge MCP Tool (`/mcp/dev`):** `metarang_get_live_governance_context({ "repos": ["ai-mcp-server"] })`
- **Living Constitution:** `WORLD-OF-METARANG/executive-specs/constitution/governance-constitution.json`

## 1. Repository Role, Stack & Cross-Repo Topology
- **Repository:** `WORLD-OF-METARANG/ai-mcp-server` (`REPO-038`)
- **Primary Stack:** TypeScript (Cloudflare Workers ESM), Node.js ESM (`.ts(10), .md(6), .json(5), .yml(2), .mjs(2), .sh(1)`)
- **Runtime Platform:** Cloudflare Workers + KV (MCP_EDGE_CACHE) + CodeGraphRPC & BaleRouterRPC Service Bindings
- **Codebase Scale:** `31` files (`0` committed `.pyc`), `1338` source/workflow LOC (`1581` total LOC), `31` indexed AST/workflow symbols, `4` automated tests.
- **Atomic-Lock Peers:** `code-graph`, `shared-contracts`, `task-hub`, `repo-topology`, `github-bale-router`, `core-microservices`, `sso-core`

## 2. Active Forensic Guardrails & High-Priority Security Invariants (`AUDIT-v2026.12.19-R3`)
Before editing code, contracts, or workflows in this repository, every autonomous agent MUST respect these verified findings from `audit-engine/catalog/ai-mcp-graph/ai-mcp-server/FORENSIC_DOSSIER.md`:

- **`SEC-MCP-01` (CRITICAL) — `src/middleware/auth.ts:19-51`:** Fail-open `/mcp/dev` authentication: when `MCP_DEV_TOKEN` is unset or empty, `verifyEdgeCaller()` returns `authorized: true` and promotes any arbitrary `Authorization: Bearer <any>` header to `authenticated: true, tier: 'internal_agent'`.
- **`SEC-MCP-02` (CRITICAL) — `src/middleware/auth.ts:10-63, wrangler.toml:9`:** Zero Time-Tunnel SSO / OAuth 2.1 / JWKS verification: `TIME_TUNNEL_ISSUER` (`https://accounts.irpsc.com`) is never validated against JWKS or JWT claims (`iss`, `aud`, `exp`, `nbf`); bearer comparison (`bearer !== env.MCP_DEV_TOKEN` at `:21`) is non-constant-time and `X-MetaRang-Citizen-ID` is blindly trusted as `caller.sub`.
- **`SEC-MCP-03` (CRITICAL) — `wrangler.toml:22, src/tools/index.ts:336-388,545-556`:** Broken `CodeGraphRPC` cross-repo contract: wrong service binding name (`metarang-code-graph-gateway` vs `metarang-code-graph`), shifted positional arguments on 3/5 RPC methods (`traceCallChain`, `findSymbolReferences`, `searchSymbols`), and `{ sub, tier: 'internal_agent' }` vs `{ subject, tier: 'internal' }` mismatch collapsing all dev callers into a single `30/min` public KV bucket.
- **`SEC-MCP-04` (HIGH) — `src/core/server.ts:37-43,80-95,163-170,206-216`:** Unhandled 500 Worker crash on non-object JSON-RPC payloads (`rpc.id` / `rpc.method.startsWith` outside `try`); unbounded JSON-RPC batch `Promise.all` bypasses per-HTTP-request rate limiting; `GET /mcp/dev` bypasses auth/rate-limit; unknown public tools fall through to `executeDevTool()` leaking dev errors; wildcard CORS applies to `/mcp/dev`.

## 3. Mandatory Verification & Governance Workflow
- **No Direct Main Commits:** Every change requires an approved `WORLD-OF-METARANG/task-hub` `Task-UID`, DCO sign-off (`git commit -s`), valid `Citizen-ID`, and `Closes WORLD-OF-METARANG/ai-mcp-server#<issue>`.
- **Mandatory Local Verification Commands:**
  ```bash
  npm ci
npm run typecheck
npm run build
npm test
  ```
- **Zero-Override Invariants:** Enforce strict `LF` line endings, 40-char Commit SHA pinning for all third-party GitHub Actions, sequential AI queueing (`ai-spec-gate.needs: [governance, security-gate]`), SHA-256 digests (`hashlib.sha256`), zero committed `.pyc` or runtime artifacts, and zero inline SAST or secret-scanner bypass annotations.
- **7-Language Parity & Task Handoff:** Keep root `README.md` synchronized with `docs/i18n/README.{fa,ar,ru,zh,tr,ja}.md` (`dir="rtl"` for `fa`/`ar`) and document deliverables in bilingual `docs/tasks/<TASK-UID>/README.md`.

## 4. Autonomous Gemini CLI & MCP Tooling
- Inspect `code-graph/snapshots/repos/ai-mcp-server.symbols.json` and call `get_repo_evidence_pack("ai-mcp-server")` on `audit-engine/mcp/polyrepo-stdio-server.mjs` or `dev_get_repo_topology_impact` on `ai-mcp-server` (`/mcp/dev`) before changing any contract, RPC signature, schema, or workflow boundary.

---

<!-- METARANG-GOV-GRAPH:START -->
## Live Governance Graph & Agent Preflight (`v2.3.0`)
- **Preflight CLI:** `python3 ../task-hub/scripts/metarang_preflight.py --repos ai-mcp-server --format markdown --live-leases`
- **Edge MCP Tool:** `metarang_get_live_governance_context({ "repos": ["ai-mcp-server"] })`
- **Living Constitution:** [`governance-constitution.json`](https://github.com/WORLD-OF-METARANG/executive-specs/blob/main/constitution/governance-constitution.json) (`v2.3.0` · `AE-MOD-01`, `AE-HC-02`, `GOV-STAGE-11`, `GOV-RCA-12`)
- **GOV-STAGE-11 Branch Rule:** Runtime bugfix PRs MUST target `staging` first (`TH-05`), verify Dokploy Stage + Grafana `k6` (`AUD-05`), then promote `staging -> main`.
- **Upstream Providers:** `ci-actions`, `code-graph`, `core-microservices`, `dao-governance`, `faqhub-api`, `map-api`, `multiverse-foundation`, `repo-topology`, `shop-3d-api`, `sso-core`, `task-hub` · **Downstream `LOCKSTEP` Consumers:** None
- **Cataloged `ALG-*` Guards (`CG-ALGO-01`):** `ALG-SEC-08` ([registry](https://github.com/WORLD-OF-METARANG/core-algorithms/blob/main/catalog/algorithms-registry.json))
- **Local Verification Commands:** `npm run typecheck` && `npm run lint` && `npm test`
- **Master Google Sheet (10 Live Commenter Tabs):** [Discussions_Queue](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1003#gid=1003) · [Repo_Registry](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=0#gid=0) · [Issues_Queue](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1002#gid=1002) · [Dashboard_Summary](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1001#gid=1001) · [Repo_Readmes_Master](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=656180027#gid=656180027) · [Org_Audit_Snapshots](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1005#gid=1005) · [Contributors_Master](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=483767247#gid=483767247) · [Forensic_Bugs_Tracker](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=491700838#gid=491700838) · [Historical_Tasks_Catalog](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=25717900#gid=25717900) · [Core_Algorithms_Registry](https://docs.google.com/spreadsheets/d/1kl5UEoJtUgxh6dbB0bJGO4TcqtfdxfSO4j-r-L9JrFk/edit?usp=sharing&gid=1804485187#gid=1804485187)
<!-- METARANG-GOV-GRAPH:END -->
