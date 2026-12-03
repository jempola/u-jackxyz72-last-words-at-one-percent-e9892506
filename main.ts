// Last words of a phone battery at 1% — make.fun bounty
// u-jackxyz72-last-words-at-one-percent-e9892506
//
// Program/v1 entrypoint: writes exactly one line of text to
// /output/entry.txt — the final thing a dying phone battery says to
// its owner before the screen goes black. No trailing newline, no
// second line, no caption. Deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The line. A battery that watched its whole life go to a raccoon
// video, and now gets asked for a miracle at 1%.
const LINE =
  "You spent my last 99% on a raccoon video, and now you want a miracle?";

// Gate: the competition accepts one line of 1-200 UTF-8 chars, no
// trailing newline. Fail loudly here rather than shipping a bad entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.includes("\n")) {
  throw new Error(`entry line fails the gate: ${chars} chars`);
}

// The grader reads this exact path. Kept as a named constant so the
// write target is obvious and cannot drift from the spec.
const OUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
// Deterministic: LINE is a literal, so every run writes the same
// bytes — no clock, no randomness, no environment input.
writeFileSync(OUT_PATH, LINE, "utf8");
