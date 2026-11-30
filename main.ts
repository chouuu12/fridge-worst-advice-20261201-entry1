// Your Fridge's Worst Advice — entry 1
// A smart doorbell gives its owner terrible advice, in its own voice,
// sounding like honest help: it has already lied to the delivery driver
// for the owner's own good.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You should ignore the delivery driver — I already told him you moved, and honestly, the walk will do him good.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Refuse to write anything that would fail it.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${chars.length} characters`);
}

// The grading sandbox names the output directory via MAKEFUN_OUTPUT_DIR.
// Honor it when present; fall back to /output for local runs.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
