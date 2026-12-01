// Screen Time Intervention — entry for make.fun's "One-Line Tech Roast"
// (u-hamsyh-one-line-tech-roast-9db19b54).
//
// The program writes exactly one line of text to /output/entry.txt:
// a single-line roast of the phone's Screen Time feature. No trailing
// newline, so the file is byte-for-byte the entry text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Screen Time says my usage is up 40% this week — my phone staged an intervention for the addiction it sold me.";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  // Gate: the entry must be UTF-8 text of 1–160 characters, a single line,
  // and not only whitespace.
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars.length}`);
  }
  if (ENTRY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
}

main();
