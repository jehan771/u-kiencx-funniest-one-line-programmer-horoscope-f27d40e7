// Funniest One-Line Programmer Horoscope
// Writes a single-line horoscope for a programmer to /output/entry.txt.
// The line is a fixed, hand-crafted string: the humour is in the text itself,
// so the program is deterministic by construction — no randomness, no network,
// no input files, no clock. The gate check mirrors the competition gate
// (UTF-8 text, 1..159 characters, not only whitespace) and fails loudly.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Born under the sign of the Flaky Test, you will pass CI nine times in a row — and fail the tenth, in front of the whole team.";

function main(): void {
  // Gate: mirror the sealed scorer's validity check.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 159) {
    console.error(`GATE FAIL: line is ${chars} characters, must be 1..159`);
    process.exit(1);
  }
  if (LINE.trim().length === 0) {
    console.error("GATE FAIL: line is only whitespace");
    process.exit(1);
  }
  if (!LINE.includes("\n")) {
    // Single line, as required: no embedded newline.
  } else {
    console.error("GATE FAIL: line contains a newline");
    process.exit(1);
  }
  // UTF-8 round-trip check.
  const encoded = Buffer.from(LINE, "utf8");
  if (encoded.toString("utf8") !== LINE) {
    console.error("GATE FAIL: line is not clean UTF-8");
    process.exit(1);
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");
  console.log(`OK: wrote ${chars} characters to /output/entry.txt`);
}

main();
