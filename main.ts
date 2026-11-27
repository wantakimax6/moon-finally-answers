// The Moon Finally Answers Back — one line, 1 to 240 characters.
// The program writes exactly that line to /output/entry.txt.
// It validates the entry first: one line, 1-240 characters,
// not only whitespace, and no newline inside the line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have watched you make the same promise every New Year for four billion years. I stopped believing you in the Bronze Age.";

if (LINE.length < 1 || LINE.length > 240) {
  throw new Error(`entry must be 1-240 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE !== LINE.trim() || LINE.includes("\t")) {
  throw new Error("entry must not have leading/trailing whitespace or tabs");
}
// The line answers a late-night promise, in the Moon's own voice:
// ancient, wry, and tired of being wished upon — the turn lands
// on "the Bronze Age", the last words of the line.

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length}-character entry to ${join(outDir, "entry.txt")}`);
