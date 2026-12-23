import test from "node:test";
import assert from "node:assert/strict";
import worker, { handleEdgeRequest } from "../dist/index.js";
import { MAX_RPC_BATCH_SIZE } from "../dist/core/server.js";

// MR-AUTON-W2-GOV-DATA-14-AND-SECURITY-HARDENING: fail-closed /mcp/dev + bounded JSON-RPC batches.
const DEV_URL = "https://mcp.metarang.com/mcp/dev";
const TOKEN = "w2-dev-gate-token";

function makeCodeGraph() {
  const counter = { calls: 0 };
  const binding = {
    fetch: async () => new Response("ok"),
    async getBlastRadius(repo) {
      counter.calls += 1;
      return { seed: repo, impacted_repos: ["core-microservices"] };
    },
  };
  return { counter, binding };
}

function devRequest(body, { auth, ip = "198.51.100.10", method = "POST" } = {}) {
  const headers = { "Content-Type": "application/json", "X-Forwarded-For": ip };
  if (auth !== undefined) headers.Authorization = auth;
  return new Request(DEV_URL, { method, headers, body: method === "POST" ? JSON.stringify(body) : undefined });
}

function blastCall(id) {
  return {
    jsonrpc: "2.0",
    id,
    method: "tools/call",
    params: { name: "dev_get_blast_radius", arguments: { repo: "shared-contracts", symbol_or_file: "a.proto" } },
  };
}

async function assertUnauthorized(res) {
  assert.equal(res.status, 401);
  assert.match(res.headers.get("WWW-Authenticate") ?? "", /^Bearer/);
  const body = await res.json();
  assert.match(body.error, /Unauthorized/);
}

const unauthorizedCases = [
  ["MCP_DEV_TOKEN unset", {}, `Bearer ${TOKEN}`],
  ["MCP_DEV_TOKEN empty", { MCP_DEV_TOKEN: "" }, "Bearer anything"],
  ["MCP_DEV_TOKEN whitespace", { MCP_DEV_TOKEN: "   " }, "Bearer    "],
  ["wrong bearer token", { MCP_DEV_TOKEN: TOKEN }, "Bearer not-the-token"],
  ["token prefix only", { MCP_DEV_TOKEN: TOKEN }, `Bearer ${TOKEN.slice(0, 5)}`],
  ["missing Authorization header", { MCP_DEV_TOKEN: TOKEN }, undefined],
  ["non-Bearer scheme", { MCP_DEV_TOKEN: TOKEN }, `Basic ${TOKEN}`],
];

for (const [label, envExtra, auth] of unauthorizedCases) {
  test(`/mcp/dev fails closed with 401 and executes zero tools: ${label}`, async () => {
    const { counter, binding } = makeCodeGraph();
    const res = await worker.fetch(devRequest(blastCall(1), { auth }), { ...envExtra, CODE_GRAPH: binding });
    await assertUnauthorized(res);
    assert.equal(counter.calls, 0);
  });
}

test("GET /mcp/dev is also gated by the fail-closed bearer check", async () => {
  await assertUnauthorized(await handleEdgeRequest(devRequest(null, { method: "GET" }), {}));
  const ok = await handleEdgeRequest(
    devRequest(null, { method: "GET", auth: `Bearer ${TOKEN}` }),
    { MCP_DEV_TOKEN: TOKEN }
  );
  assert.equal(ok.status, 200);
});

test("/mcp/dev succeeds with the correct bearer token", async () => {
  const { counter, binding } = makeCodeGraph();
  const res = await worker.fetch(
    devRequest(blastCall(2), { auth: `Bearer ${TOKEN}` }),
    { MCP_DEV_TOKEN: TOKEN, CODE_GRAPH: binding }
  );
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.id, 2);
  assert.ok(body.result);
  assert.equal(counter.calls, 1);
});

test(`MAX_RPC_BATCH_SIZE is exported as 10`, () => {
  assert.equal(MAX_RPC_BATCH_SIZE, 10);
});

test("JSON-RPC batch of 11 is rejected with 413 / -32600 before any dispatch", async () => {
  const { counter, binding } = makeCodeGraph();
  const batch = Array.from({ length: 11 }, (_, i) => blastCall(100 + i));
  const res = await worker.fetch(
    devRequest(batch, { auth: `Bearer ${TOKEN}`, ip: "198.51.100.11" }),
    { MCP_DEV_TOKEN: TOKEN, CODE_GRAPH: binding }
  );
  assert.equal(res.status, 413);
  const body = await res.json();
  assert.deepEqual(body, {
    jsonrpc: "2.0",
    id: null,
    error: { code: -32600, message: "Invalid Request: batch size exceeds MAX_RPC_BATCH_SIZE (10)" },
  });
  assert.equal(counter.calls, 0);
});

test("JSON-RPC batch of exactly 10 is dispatched", async () => {
  const { counter, binding } = makeCodeGraph();
  const batch = Array.from({ length: 10 }, (_, i) => blastCall(200 + i));
  const res = await worker.fetch(
    devRequest(batch, { auth: `Bearer ${TOKEN}`, ip: "198.51.100.12" }),
    { MCP_DEV_TOKEN: TOKEN, CODE_GRAPH: binding }
  );
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.length, 10);
  assert.equal(counter.calls, 10);
});

test("empty JSON-RPC batch [] is rejected with 400 / -32600", async () => {
  const res = await worker.fetch(
    devRequest([], { auth: `Bearer ${TOKEN}`, ip: "198.51.100.13" }),
    { MCP_DEV_TOKEN: TOKEN }
  );
  assert.equal(res.status, 400);
  const body = await res.json();
  assert.equal(body.error.code, -32600);
  assert.equal(body.id, null);
});
