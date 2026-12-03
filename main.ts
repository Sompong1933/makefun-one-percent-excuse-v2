// The One Percent Excuse — make.fun bounty u-pad1221-the-one-percent-excuse-81abf91a
// Reads the single excuse line from entry.txt, validates it against the gate
// (UTF-8 text, 1-200 characters, not only whitespace, exactly one line),
// and writes it to /output/entry.txt for the judge.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const raw = readFileSync(new URL("./entry.txt", import.meta.url), "utf-8");
// Strip a single trailing newline (and any carriage return) so the output
// is exactly the one line, with no trailing newline inflating the count.
const line = raw.replace(/\r?\n$/, "");

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (!line.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (line.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

mkdirSync("/output", { recursive: true });
// Write the file exactly as stored, so /output/entry.txt is byte-identical
// to entry.txt; the gate counts the same 1-200 characters either way.
writeFileSync("/output/entry.txt", raw, "utf-8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
