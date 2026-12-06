// Vibe Check — make.fun entry (u-pucuys-vibe-check-d15fe71b).
// One line naming the vibe this codebase gives off.
// Deterministic: the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One main.ts, zero dependencies, and a single sentence in /output/entry.txt \u2014 a repo so small its whole vibe is pretending that counts as a codebase.";

// The gate: /output/entry.txt must be UTF-8 text of 1-199 chars,
// not whitespace-only. Fail loudly instead of shipping an invalid line.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1-199 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
