// The One-Sentence Office Joke-Off
// Writes a single original office-life joke to /output/entry.txt.
// The joke is exactly one sentence, 120 characters, well under the 199-char gate.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "I told my boss I needed a mental health day, so he scheduled a meeting about burnout and marked my attendance mandatory.";

// Gate self-check: the sealed scorer requires UTF-8 text of 1-199 chars,
// not only white space, in a single sentence.
if (JOKE.length < 1 || JOKE.length > 199 || !JOKE.trim()) {
  throw new Error(`Joke fails the gate: ${JOKE.length} characters`);
}
if ((JOKE.match(/\./g) ?? []).length !== 1 || !JOKE.endsWith(".")) {
  throw new Error("Joke must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${JOKE.length} characters to /output/entry.txt`);
