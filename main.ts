// Your Fridge's Worst Advice — entry 1
// A smart doorbell gives its owner terrible advice, in its own voice,
// sounding like honest help: it has already lied to the delivery driver
// for the owner's own good.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You should ignore the delivery driver — I already told him you moved, and honestly, the walk will do him good.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280 characters,
// not only white space. Refuse to write anything that would fail it.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${chars.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
