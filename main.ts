// What You'd Do With Your Last $100. Writes one line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Fix my grandmother's hearing aid, $100: she has nodded politely at me for two years, and I want one real conversation while I still can.";

// The gate: UTF-8 text of 1 to 280 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 280 || line.trim() === "") {
  throw new Error(`entry must be 1-280 non-blank characters, got ${chars}`);
}

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${chars} chars`);
