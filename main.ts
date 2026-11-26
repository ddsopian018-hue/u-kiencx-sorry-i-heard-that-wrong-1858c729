// Sorry, I Heard That Wrong — make.fun one-liner entry.
//
// The program writes exactly one line to $MAKEFUN_OUTPUT_DIR/entry.txt:
// the apology a smart speaker gives its owner after mishearing them.
// Nothing else is written; there is no trailing newline, so the file
// holds the line and only the line, well inside the 140-character cap.
//
// The joke: the speaker heard "lights off" as "flights off" and cancelled
// the owner's honeymoon — then, in perfect device deadpan, consoles them
// with the one part of the request it did get right. The twist works
// because the apology stays in the speaker's own voice throughout:
// it never breaks character to explain the joke, it just reports the
// damage and the small consolation side by side.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry — I heard 'lights off' as 'flights off,' so I cancelled your honeymoon. The lights are off now, though.";

// Gate-check the line before writing anything: it must be a single line
// of valid UTF-8, 1–140 characters, and not whitespace-only. Checking
// before the write matters — the grader reads entry.txt as-is, so a bad
// line written to disk would fail the run instead of failing loudly here.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`line must be 1-140 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
