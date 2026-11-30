import { describe, it, expect } from "vitest";
import tokenomics from "../src/data/tokenomics.json" with { type: "json" };

describe("Metaverse Rang MCP - Core Sanity Checks", () => {
  it("should have verified PSC and PSD total supplies", () => {
    expect(tokenomics.tokens.PSC.totalSupply).toBe(20000000);
    expect(tokenomics.tokens.PSD.totalSupply).toBe(2000000000);
    expect(tokenomics.citizenshipLevels.totalLevels).toBe(13);
  });
});
