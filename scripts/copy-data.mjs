import fs from "node:fs";
import path from "node:path";

const srcJson = path.resolve("src/data/tokenomics.json");
const dstDir = path.resolve("dist/data");
fs.mkdirSync(dstDir, { recursive: true });
fs.copyFileSync(srcJson, path.join(dstDir, "tokenomics.json"));
