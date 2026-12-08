import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One line of advice for someone starting over: a concrete small first
// action (finish one small thing before bed) plus the reason it matters
// (that small win proves starting again is something you can do).
const advice =
  "Finish one small thing before bed tonight and let that single win prove starting over is something you can do.";

// Resolve everything relative to this script file, never process.cwd().
const scriptDir = dirname(fileURLToPath(import.meta.url));

function outputDir(): string {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  return outDir;
}

function writeAdvice(line: string): void {
  // The scorer requires exactly one line, 1-120 chars, not only whitespace.
  const trimmed = line.trim();
  if (trimmed.length === 0 || trimmed.length > 120 || trimmed.includes("\n")) {
    throw new Error(`advice line must be a single line of 1-120 chars, got ${trimmed.length}`);
  }
  const outDir = outputDir();
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), trimmed, "utf8");
}

writeAdvice(advice);
