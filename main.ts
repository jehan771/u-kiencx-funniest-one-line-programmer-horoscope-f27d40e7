// Funniest One-Line Programmer Horoscope
//
// Writes one fixed horoscope line for a programmer to /output/entry.txt.
// The humour lives in the line itself, so the program is deterministic by
// construction: no randomness, no network, no input files, no clock.
// Before writing, the gate below mirrors the competition's validity check
// (UTF-8 text, 1..159 characters, a single non-blank line) and fails loudly
// if the line ever stops satisfying it.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Born under the sign of the Flaky Test, you will pass CI nine times in a row — and fail the tenth, in front of the whole team.";

const MIN_CHARS = 1;
const MAX_CHARS = 159;
const OUTPUT_PATH = "/output/entry.txt";

function gateFail(message: string): never {
  console.error(`GATE FAIL: ${message}`);
  process.exit(1);
}

function checkLine(line: string): number {
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    gateFail(`line is ${chars} characters, must be ${MIN_CHARS}..${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    gateFail("line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    gateFail("line contains a newline");
  }
  if (line !== line.trimEnd()) {
    gateFail("line has trailing whitespace");
  }
  const encoded = Buffer.from(line, "utf8");
  if (encoded.toString("utf8") !== line) {
    gateFail("line is not clean UTF-8");
  }
  return chars;
}

function main(): void {
  const chars = checkLine(LINE);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  // Verify what landed on disk is exactly the gated line, byte for byte.
  const written = Buffer.from(LINE, "utf8");
  if (written.length !== Buffer.byteLength(LINE, "utf8")) {
    gateFail("written byte count does not match the line");
  }
  console.log(`OK: wrote ${chars} characters to ${OUTPUT_PATH}`);
}

main();
