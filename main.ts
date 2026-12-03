// run237 — "Name the Group Chat Between You and the Judge AI"
// Writes one funny group chat name for the chat between the author
// and the AI that scores make.fun contests, to /output/entry.txt.
// Deterministic: no input, no network, no clock, no randomness —
// every run writes the exact same 46 characters.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "Please Hold, Your Verdict Is Important to Us";

// The gate refuses anything outside 1–140 characters, so fail loudly
// here instead of shipping an entry the judge never sees.
if (NAME.length < 1 || NAME.length > 140 || NAME.trim().length === 0) {
  throw new Error(`entry length ${NAME.length} is outside the 1–140 gate`);
}

const outDir = existsSync("/output") ? "/output" : join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NAME, "utf8");
