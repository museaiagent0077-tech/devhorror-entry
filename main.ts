// The One-Sentence Dev Horror Story
// Writes one developer horror story, 200 characters or fewer, in a single
// sentence, to entry.txt (MAKEFUN_OUTPUT_DIR when set, else repo output/).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I deployed on Friday at 5pm, the database had no backup, and the only person who knew the rollback steps had just quit.";

// Gate guard: the entry must be non-empty, non-whitespace-only, and at most
// 200 characters long, or the scorer marks it invalid.
if (LINE.trim().length === 0) {
  throw new Error("Horror story line must not be empty.");
}
if (LINE.length > 200) {
  throw new Error(
    `Horror story line is ${LINE.length} characters, over the 200-character limit.`,
  );
}
// Single-sentence guard: count sentence terminators followed by a space or
// the end of the line. Exactly one terminator means exactly one sentence.
const sentenceEnds = (LINE.match(/[.!?](?=\s|$)/g) ?? []).length;
if (sentenceEnds !== 1) {
  throw new Error(
    `Horror story line must be a single sentence, found ${sentenceEnds} sentence terminators.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
