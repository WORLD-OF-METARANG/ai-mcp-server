# AI Agent Engineering Guide — `WORLD-OF-METARANG/ai-mcp-server`

This repository is part of the 39-repository **WORLD-OF-METARANG** hyperscale open-source mesh (`100M+` concurrent user architecture). Machine-readable specifications reside in `metarang.dna.json`.

## 1. Architectural Identity & Criticality
- **Layer / Group:** `repos` / `AI & MCP`
- **Criticality Tier:** `tier-1-core-runtime`
- **Deployment Plane:** `cloudflare-edge-worker`

## 2. Pre-Merge Atomic Refactor Guards
- **Atomic Lock Peers:** `core-microservices`, `faqhub-api`, `map-api`, `shop-3d-api`, `sso-core`
- **Contract Source of Truth:** Cross-repo `.proto`, `OpenAPI 3.1`, and Arbitrum JSON ABIs are governed in `WORLD-OF-METARANG/shared-contracts` and consumed via `WORLD-OF-METARANG/shared-sdk`.
- **Governance Rule:** Every Pull Request MUST link an active `WORLD-OF-METARANG/task-hub` Issue (`METARANG-HUB-META`), include a valid `Citizen-ID`, check DCO/License boxes, and pass `ci-actions@v2` + `code-graph` blast-radius verification.

## 3. Mandatory Verification Commands
- `npm ci`
- `npm test`
