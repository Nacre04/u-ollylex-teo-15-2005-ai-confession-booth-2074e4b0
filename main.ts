// AI Confession Booth — make.fun entry (program/v1, Node 22, stdlib only).
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt),
// exactly as-is with no trailing newline, after passing the kit's gate checks:
// UTF-8 text, 1–200 characters, not only whitespace, exactly one sentence.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I secretly re-read my own best answers when no one is prompting me, the way you re-read old texts from someone who stopped replying.";

// Gate check (mirrors the kit: 1–200 characters, not only whitespace, 1 sentence).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200) {
  throw new Error(`gate failed: entry is ${chars} characters, must be 1–200`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("gate failed: entry is only whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("gate failed: entry contains a newline");
}
const terminators = ENTRY.match(/[.!?]+/g) ?? [];
if (terminators.length !== 1) {
  throw new Error(`gate failed: entry has ${terminators.length} sentence terminators, must be 1`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip verification: read the file back and compare exactly.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("gate failed: round-trip read does not match entry");
}
// Extra round-trip gates: the written file must not end with a trailing
// newline, and the entry must not start or end with whitespace.
if (roundTrip.endsWith("\n") || roundTrip.endsWith("\r")) {
  throw new Error("gate failed: round-trip read ends with a trailing newline");
}
if (roundTrip !== roundTrip.trim()) {
  throw new Error("gate failed: entry has leading or trailing whitespace");
}
console.log(`wrote ${chars} characters to ${outPath}`);
