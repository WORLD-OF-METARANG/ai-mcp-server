import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WF_PATH = path.resolve(__dirname, "..", ".github", "workflows", "metarang-core.yml");

test("metarang-core.yml enforces double-brace secrets, sequential AI queue, and arbitration-gate", () => {
  const raw = fs.readFileSync(WF_PATH, "utf8");
  assert.ok(!raw.includes("\r\n"), "Strict LF line endings required");
  assert.ok(!/(?<!\{)\$\{\s*secrets\./.test(raw), "Malformed single-brace secret expression");
  assert.ok(!raw.includes("secrets: inherit"), "secrets: inherit is forbidden");
  assert.ok(raw.includes("needs: [governance, security-gate]"));
  assert.ok(raw.includes("reusable-arbitration-gate.yml@v2"));
  assert.ok(raw.includes("reusable-security-gate.yml@v2"));
  assert.equal((raw.match(/\$\{\{\s*secrets\.GEMINI_API_KEY\s*\}\}/g) || []).length, 2);
});
