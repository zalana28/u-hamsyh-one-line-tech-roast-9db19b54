// SPDX-License-Identifier: MIT
// One-Line Tech Roast — u-hamsyh-one-line-tech-roast-9db19b54
// A deterministic Node program: writes one roast of AI to /output/entry.txt.
// The target is the apologetic model: it says sorry, "corrects" itself, and
// then serves the same wrong answer again — only more sure of itself this
// time. Specific, true, and aimed at the model, never at a person.
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Pass 2 revision: "in a friendlier tone" was soft — the truer failure mode
// of a hallucinating model is not getting nicer, it is getting surer. The
// final beat is now "with more confidence", and "the error" tightened to
// "its mistake" for rhythm. Same joke, harder landing, fewer weak words.
const ENTRY =
  "The AI apologised for its mistake, corrected itself, then gave me the exact same wrong answer — with more confidence.";

const MAX_CHARS = 160;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n") || ENTRY.trim() !== ENTRY) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and verify: the file must hold exactly the entry, byte for byte,
// so a second run can be proven identical by its sha256.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("read-back mismatch: /output/entry.txt differs from ENTRY");
}
const sha256 = createHash("sha256").update(written, "utf8").digest("hex");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
console.log(`sha256 ${sha256}`);
