// SPDX-License-Identifier: MIT
// The Funniest Deadline Excuse — make.fun entry (program/v1).
// The program writes one line (at most 120 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, chosen against the judge brief in RULES.txt:
// 1. It IS an excuse a human gives for missing a deadline: the draft went
//    out unfinished to the wrong person, so the deadline was missed.
// 2. Surprise: the dog does not eat the homework — he SENDS it.
// 3. Concrete human detail: dog, laptop, send button, dentist, boss.
// 4. Spoken, not a written gag: a flat first-person report, no setup/punchline.
// 5. Fresh: the classic dog-ate-my-homework is inverted, not repeated.
const EXCUSE =
  "My dog sat on my laptop, hit send, and emailed my unfinished draft to my dentist instead of my boss.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Gate check, same as the sealed scorer: 1..120 chars, not only whitespace.
const chars = [...EXCUSE].length;
if (chars < 1 || chars > 120 || EXCUSE.trim().length === 0) {
  throw new Error(`entry is ${chars} chars, outside the 1..120 gate`);
}
writeFileSync(outPath, EXCUSE, "utf8");

// Self-check: read the file back and confirm it is byte-for-byte the line
// the gate will see (no trailing newline, no extra whitespace).
const { readFileSync } = await import("node:fs");
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== EXCUSE) {
  throw new Error("entry.txt on disk does not match the intended line");
}
console.log(`wrote ${chars} chars to ${outPath}`);
