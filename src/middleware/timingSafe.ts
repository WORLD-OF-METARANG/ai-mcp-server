/**
 * Length-independent constant-time secret comparison for edge bearer tokens
 * (MR-AUTON-W2-GOV-DATA-14-AND-SECURITY-HARDENING, SEC-MCP-01 / SEC-MCP-02).
 *
 * Both operands are hashed with SHA-256 via Web Crypto (available in
 * Cloudflare Workers and Node.js >= 22), so the XOR loop always runs over two
 * fixed 32-byte digests regardless of the input lengths. This prevents both
 * early-exit timing leaks and token-length disclosure.
 */
const encoder = new TextEncoder();

async function sha256Bytes(value: string): Promise<Uint8Array> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return new Uint8Array(digest);
}

export async function timingSafeEqualString(provided: string, expected: string): Promise<boolean> {
  const [a, b] = await Promise.all([sha256Bytes(provided), sha256Bytes(expected)]);
  let diff = a.length ^ b.length;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}
