import test from "node:test";
import assert from "node:assert/strict";
import worker from "../dist/index.js";

test("GET /health returns 200 ok with dual-endpoint Cloudflare Edge metadata", async () => {
  const req = new Request("https://mcp.metarang.com/health", { method: "GET" });
  const res = await worker.fetch(req, {});
  assert.equal(res.status, 200);

  const body = await res.json();
  assert.equal(body.status, "ok");
  assert.equal(body.service, "metaverse-rang-mcp");
  assert.equal(body.organization, "WORLD-OF-METARANG");
  assert.deepEqual(body.endpoints, { public: "/mcp", engineering: "/mcp/dev" });
});

test("POST /mcp serves public 100M+ citizen tools with edge caching and blocks /mcp/dev tools", async () => {
  const listRes = await worker.fetch(
    new Request("https://mcp.metarang.com/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
    }),
    {}
  );
  assert.equal(listRes.status, 200);
  const listJson = await listRes.json();
  const toolNames = listJson.result.tools.map((t) => t.name);
  assert.ok(toolNames.includes("get_tokenomics_info"));
  assert.ok(toolNames.includes("query_spatial_map"));
  assert.ok(!toolNames.includes("dev_get_blast_radius"));

  const callPayload = {
    jsonrpc: "2.0",
    id: 2,
    method: "tools/call",
    params: { name: "get_tokenomics_info", arguments: { section: "PSC" } },
  };
  const firstCall = await worker.fetch(
    new Request("https://mcp.metarang.com/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(callPayload),
    }),
    {}
  );
  assert.equal(firstCall.status, 200);

  const secondCall = await worker.fetch(
    new Request("https://mcp.metarang.com/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(callPayload),
    }),
    {}
  );
  const secondJson = await secondCall.json();
  assert.equal(secondJson.result._meta.cacheHit, true);

  const forbiddenRes = await worker.fetch(
    new Request("https://mcp.metarang.com/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 3,
        method: "tools/call",
        params: { name: "dev_get_blast_radius", arguments: { repo: "shared-contracts", symbol_or_file: "auth.proto" } },
      }),
    }),
    {}
  );
  const forbiddenJson = await forbiddenRes.json();
  assert.equal(forbiddenJson.error.code, -32601);
});

test("POST /mcp/dev enforces MCP_DEV_TOKEN and invokes private CodeGraphRPC Service Binding", async () => {
  const mockCodeGraph = {
    fetch: async () => new Response("ok"),
    async getBlastRadius(repo, symbolOrFile) {
      return {
        seed: `${repo}:${symbolOrFile}`,
        hops: 2,
        impacted_repos: ["core-microservices", "world-3d-server", "shared-sdk"],
      };
    },
    async traceCallChain() {
      return { chain: [] };
    },
    async findSymbolReferences() {
      return { references: [] };
    },
    async searchSymbols() {
      return { matches: [] };
    },
    async exportTaskHubArchitectureGraph() {
      return { schema_version: "2.0.0" };
    },
  };

  const env = {
    MCP_DEV_TOKEN: "secret_dev_gate_token",
    CODE_GRAPH: mockCodeGraph,
  };

  const unauth = await worker.fetch(
    new Request("https://mcp.metarang.com/mcp/dev", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 10, method: "tools/list" }),
    }),
    env
  );
  assert.equal(unauth.status, 401);

  const blastRes = await worker.fetch(
    new Request("https://mcp.metarang.com/mcp/dev", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer secret_dev_gate_token",
        "X-MetaRang-Citizen-ID": "HM-2000001",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 11,
        method: "tools/call",
        params: {
          name: "dev_get_blast_radius",
          arguments: { repo: "shared-contracts", symbol_or_file: "auth_bridge.proto", max_hops: 2 },
        },
      }),
    }),
    env
  );
  assert.equal(blastRes.status, 200);
  const blastJson = await blastRes.json();
  const parsed = JSON.parse(blastJson.result.content[0].text);
  assert.ok(parsed.impacted_repos.includes("core-microservices"));
});

test("Gemini CLI MCP tools (dev_analyze_task_spec, dev_inspect_shared_contract, dev_get_repo_topology_impact) & metarang://cli/gemini-config work seamlessly", async () => {
  const env = {
    MCP_DEV_TOKEN: "secret_dev_gate_token",
    CODE_GRAPH: {
      fetch: async () => new Response("ok"),
      async getRepoTopologyImpact(repo, maxHops) {
        return { ok: true, repo, maxHops, downstream_dependents: ["web-nextjs", "core-microservices"] };
      },
      async getBlastRadius(repo, sym) {
        return { seed: `${repo}:${sym}` };
      },
    },
  };

  const sampleBody = [
    '<!-- METARANG-HUB-META {"task_uid":"MR-INFRA-05-MCP","target_repo":"ai-mcp-server","tier":"L4-architect","depends_on":"NONE"} -->',
    "- Implement Gemini CLI task analyzer",
    "- Verify /mcp/dev bearer token enforcement",
  ].join("\n");

  const specRes = await worker.fetch(
    new Request("https://mcp.metarang.com/mcp/dev", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer secret_dev_gate_token",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 101,
        method: "tools/call",
        params: {
          name: "dev_analyze_task_spec",
          arguments: { task_uid: "MR-INFRA-05-MCP", issue_body: sampleBody },
        },
      }),
    }),
    env
  );
  assert.equal(specRes.status, 200);
  const specJson = await specRes.json();
  const parsedSpec = JSON.parse(specJson.result.content[0].text);
  assert.equal(parsedSpec.task_uid, "MR-INFRA-05-MCP");
  assert.equal(parsedSpec.readyForExecution, true);
  assert.equal(parsedSpec.extractedChecklistItems.length, 2);

  const contractSummaryRes = await worker.fetch(
    new Request("https://mcp.metarang.com/mcp/dev", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer secret_dev_gate_token",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 102,
        method: "tools/call",
        params: { name: "dev_inspect_shared_contract", arguments: { artifact_type: "summary" } },
      }),
    }),
    env
  );
  const cJson = await contractSummaryRes.json();
  const parsedContracts = JSON.parse(cJson.result.content[0].text);
  assert.equal(parsedContracts.canonicalContractCount, 11);

  const topoRes = await worker.fetch(
    new Request("https://mcp.metarang.com/mcp/dev", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer secret_dev_gate_token",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 103,
        method: "tools/call",
        params: { name: "dev_get_repo_topology_impact", arguments: { repo: "shared-contracts", max_hops: 2 } },
      }),
    }),
    env
  );
  const tJson = await topoRes.json();
  const parsedTopo = JSON.parse(tJson.result.content[0].text);
  assert.equal(parsedTopo.ok, true);

  const cliCfgRes = await worker.fetch(
    new Request("https://mcp.metarang.com/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 104,
        method: "resources/read",
        params: { uri: "metarang://cli/gemini-config" },
      }),
    }),
    {}
  );
  const cliCfgJson = await cliCfgRes.json();
  assert.ok(cliCfgJson.result.contents[0].text.includes("metarang-dev"));
});

test("Edge cache performs 0 MCP_EDGE_CACHE.put writes by default unless ENABLE_KV_CACHE=true (MR-KV-SHIELD-01)", async () => {
  let kvPuts = 0;
  const mockKv = {
    async get() { return null; },
    async put() { kvPuts += 1; },
  };
  const res = await worker.fetch(
    new Request("https://mcp.metarang.com/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 201,
        method: "tools/call",
        params: { name: "get_tokenomics_info", arguments: { section: "PSD" } },
      }),
    }),
    { MCP_EDGE_CACHE: mockKv }
  );
  assert.equal(res.status, 200);
  assert.equal(kvPuts, 0);
});


test("REPO-041: /mcp/dev exposes mfl_synthesize_iot_device_tool and /mcp exposes metarang://mfl/repo-041-manifest", async () => {
  const resRead = await worker.fetch(
    new Request("https://mcp.metarang.com/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 41,
        method: "resources/read",
        params: { uri: "metarang://mfl/repo-041-manifest" },
      }),
    }),
    {}
  );
  assert.equal(resRead.status, 200);
  const resJson = await resRead.json();
  const manifest = JSON.parse(resJson.result.contents[0].text);
  assert.equal(manifest.repo_id, "REPO-041");
  assert.equal(manifest.license, "AGPL-3.0-only");
  assert.equal(manifest.total_org_repositories, 41);

  const toolCall = await worker.fetch(
    new Request("https://mcp.metarang.com/mcp/dev", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer test-dev-token",
        "X-MetaRang-Citizen-ID": "HM-2000001",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 42,
        method: "tools/call",
        params: {
          name: "mfl_synthesize_iot_device_tool",
          arguments: { world_name: "zero_gravity_station", device_profile: "tier1-mcu-c99", target_mcu: "esp32" },
        },
      }),
    }),
    { MCP_DEV_TOKEN: "test-dev-token" }
  );
  assert.equal(toolCall.status, 200);
  const toolJson = await toolCall.json();
  const out = JSON.parse(toolJson.result.content[0].text);
  assert.equal(out.repo_id, "REPO-041");
  assert.equal(out.tier, 1);
  assert.equal(out.artifact, "mfl_agent_zero_gravity_station.h");
});

test("Stage 2: /mcp/dev exposes metarang_get_live_governance_context with dynamic constitution, topology, dossier & algorithms", async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async (url) => {
    const u = String(url);
    if (u.includes("governance-constitution.json")) {
      return new Response(
        JSON.stringify({
          constitution_version: "2.0.0",
          laws: [{ law_id: "GOV-ISSUE-01", title_en: "Pre-Push Task-Hub Issue", severity: "CONSTITUTIONAL", enforced_rule_codes: ["TH-01"] }],
          arbiter_rule_registry: [{ rule_code: "TH-01" }, { rule_code: "CG-ALGO-01" }],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
    if (u.includes("repo-registry.json")) {
      return new Response(
        JSON.stringify({
          repositories: [
            { name: "core-microservices", science_branch: "backend-microservices", layer: "core", ci_profile: "go-1.24" },
            { name: "web-nextjs", science_branch: "frontend-engineering", layer: "portal", ci_profile: "node-22-nextjs" },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
    if (u.includes("edges.json")) {
      return new Response(
        JSON.stringify({
          edges: [{ from: "web-nextjs", to: "core-microservices" }],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
    if (u.includes("dossier-url-index.json")) {
      return new Response(
        JSON.stringify({
          repositories: {
            "core-microservices": {
              dossier_url: "https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/backend-microservices/core-microservices/FORENSIC_DOSSIER.md",
              technical_analysis_url: "https://github.com/WORLD-OF-METARANG/audit-engine/blob/main/catalog/backend-microservices/core-microservices/technical-analysis.json",
              dossier_sha256: "a".repeat(64),
            },
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
    if (u.includes("algorithms-registry.json")) {
      return new Response(
        JSON.stringify({
          algorithms: [
            {
              algo_id: "ALG-TOK-06",
              category: "tokenomics-and-defi",
              title_en: "VOD Sovereign Land Feature Pricing",
              source_repo: "core-microservices",
              file_path: "services/features-service/internal/service/feature_pricing_service.go",
              permalink: "https://github.com/WORLD-OF-METARANG/core-microservices/blob/main/services/features-service/internal/service/feature_pricing_service.go#L44-L110",
              invariant_locked: true,
              test_coverage_status: "covered",
            },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
    if (u.includes("/pulls?state=open")) {
      return new Response(JSON.stringify([]), { status: 200, headers: { "Content-Type": "application/json" } });
    }
    return new Response(JSON.stringify({}), { status: 404 });
  };

  try {
    const res = await worker.fetch(
      new Request("https://mcp.metarang.com/mcp/dev", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer test-dev-token",
          "X-MetaRang-Citizen-ID": "HM-2000001",
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 200,
          method: "tools/call",
          params: {
            name: "metarang_get_live_governance_context",
            arguments: { repos: ["core-microservices", "web-nextjs"] },
          },
        }),
      }),
      { MCP_DEV_TOKEN: "test-dev-token" }
    );
    assert.equal(res.status, 200);
    const body = await res.json();
    const ctx = JSON.parse(body.result.content[0].text);
    assert.equal(ctx.constitution_version, "2.0.0");
    assert.equal(ctx.active_repository_count, 2);
    assert.ok(ctx.arbiter_rule_codes.includes("CG-ALGO-01"));
    assert.equal(ctx.repositories.length, 2);
    const coreBrief = ctx.repositories.find((r) => r.repo_slug === "core-microservices");
    assert.ok(coreBrief.downstream_consumers.includes("web-nextjs"));
    assert.equal(coreBrief.registered_algorithms[0].algo_id, "ALG-TOK-06");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

