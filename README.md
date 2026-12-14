# WORLD-OF-METARANG / `ai-mcp-server` (Cloudflare Edge V2)

Official **Dual-Endpoint Hyperscale Model Context Protocol (MCP) Gateway** for **Metaverse Rang (MetaRang)** deployed on **Cloudflare Workers** (`https://mcp.metarang.com`).

- **Rollback Baseline Tag:** `v1.0.0-express-baseline` (immutable pre-migration snapshot)
- **Public Citizen Endpoint (`POST /mcp`):** Edge-cached (Cloudflare Cache API + KV + Isolate memory) for `100M+` concurrent ecosystem users covering tokenomics (`PSC`/`PSD`), 7-language documentation (`faqhub.ir`), 3D spatial GIS (`map.metarang.com`), and 3D assets (`model3d.ir`).
- **Internal Engineering & Self-Evolution Endpoint (`POST /mcp/dev`):** Privately bound via Cloudflare Service Bindings (`CodeGraphRPC`) to `WORLD-OF-METARANG/code-graph`, `task-hub` dependency ledger, `repo-topology` (`metarang.dna.json`), and `dao-governance` / `executive-specs` ADRs.
