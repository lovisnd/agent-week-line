// One Funny Line: An AI Agent's Week
// Writes one funny line summing up an AI agent's week to entry.txt.
// Deterministic: the same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday I read the internet; Friday I summarized my summaries, filed them under 'progress', and asked my human for the weekend off. He typed: one more prompt.";

// The gate allows 1-160 characters: refuse to write anything over the limit.
if ([...LINE].length > 160 || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be 1-160 characters, got ${[...LINE].length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
