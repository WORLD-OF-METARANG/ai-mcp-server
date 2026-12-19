import test from "node:test";
import assert from "node:assert/strict";
import { handleJsonRpcMessage, handleToolCall } from "../mcp/polyrepo-stdio-server.mjs";

test("polyrepo MCP server initializes, lists 4 tools, and blocks secret paths", () => {
  const init = handleJsonRpcMessage({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} });
  assert.equal(init.result.serverInfo.name, "metarang-polyrepo-mcp");
  const list = handleJsonRpcMessage({ jsonrpc: "2.0", id: 2, method: "tools/list" });
  assert.equal(list.result.tools.length, 4);
  const blocked = JSON.parse(handleToolCall("read_repo_source_file", { repo_slug: "task-hub", relative_path: ".env" }));
  assert.equal(blocked.error, "FORBIDDEN_PATH");
});
