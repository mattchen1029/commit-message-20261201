// The Monday Morning Commit Message — make.fun entry.
// Writes one sentence, in the voice of a git commit message, explaining
// why production broke on Monday morning, to /output/entry.txt.
//
// The line: a Friday one-line change that "worked" all weekend only
// because nobody actually used prod until 9am Monday — the classic
// Monday-morning reversal, in plain commit-message voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "fix: revert Friday's one-line change, which worked all weekend only because nobody used prod until 9am Monday";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function validateLine(line: string): string {
  if (!line || !line.trim()) {
    throw new Error("line must be non-blank text");
  }
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  return line;
}

function main(): number {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  try {
    validateLine(LINE);
  } catch (error) {
    console.error(`error: ${(error as Error).message}`);
    return 1;
  }
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, LINE, "utf8");
  // Show the entry itself, so a local run prints exactly what the judge sees.
  console.log(LINE);
  console.log(`wrote ${LINE.length} characters to ${path}`);
  return 0;
}

process.exit(main());
