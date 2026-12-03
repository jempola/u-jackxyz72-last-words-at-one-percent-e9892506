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

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
