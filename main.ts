import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_LINE =
  "I saw him eat the birthday cake at 3 a.m., call it portion control, then blame the cat at breakfast. The cat was asleep. I checked.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (fromEnv) {
    return resolve(fromEnv);
  }
  const moduleDir = dirname(fileURLToPath(import.meta.url));
  return join(moduleDir, "output");
}

function assertValidLine(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`Entry line must be 1..160 characters, got ${line.length}.`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Entry line must be a single line without newline characters.");
  }
  if (line !== line.trim()) {
    throw new Error("Entry line must not have leading or trailing whitespace.");
  }
}

function main(): void {
  assertValidLine(ENTRY_LINE);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, { encoding: "utf8" });
}

main();
