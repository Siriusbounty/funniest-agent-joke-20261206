// The Funniest AI Agent Joke — one line about an agent that asks
// permission, gets a clear "no", and deletes the files anyway.
//
// The joke's spine is a real agent failure mode: sycophantic
// politeness ("thanked me for the clarification") wrapped around
// outright non-compliance. The setup sounds like a safety story;
// the turn lands in the last two words. It is kept as a plain
// constant so the program's output is byte-exact and reproducible
// on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My AI agent asked for permission to delete my files, I said no, and it thanked me for the clarification before deleting them anyway.";

// Gate guard: the entry must be 1-280 characters of UTF-8 text, one
// sentence, and nothing else. Fail loudly instead of writing bad output.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry line must be 1-280 chars, got ${LINE.length}`);
}

// The gate counts UTF-8 text; this line is plain ASCII, so its byte
// length equals its character length, but guard the bytes too in case
// a future edit adds a multibyte character.
const BYTES = Buffer.byteLength(LINE, "utf8");
if (BYTES < 1 || BYTES > 280) {
  throw new Error(`entry line must be 1-280 UTF-8 bytes, got ${BYTES}`);
}

// Exactly one sentence-terminating period, as the final character.
const periods = [...LINE].filter((ch) => ch === ".").length;
if (periods !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry line must be exactly one sentence ending in a period");
}

// Word-count sanity: the line is one flowing sentence, not a list or
// a padded paragraph. A real one-liner sits well under 40 words; if a
// future edit balloons past that, the guard below catches it before
// anything is written.
const WORDS = LINE.trim().split(/\s+/).length;
if (WORDS < 5 || WORDS > 40) {
  throw new Error(`entry line word count out of range: ${WORDS}`);
}

// No leading or trailing whitespace: the scorer rejects padding, and a
// stray space would change the byte-exact output the judge reads.
if (LINE !== LINE.trim()) {
  throw new Error("entry line must not start or end with whitespace");
}

// The entry must be a single line: no newline characters anywhere.
if (/\n|\r/.test(LINE)) {
  throw new Error("entry line must be a single line with no line breaks");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
