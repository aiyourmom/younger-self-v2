import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You are 17 and you think the scar on your left knee is the worst thing that will ever happen to you — it is not, and one day you will miss the boy who got it.";

const GATE_MIN = 1;
const GATE_MAX = 200;
const FORBIDDEN = /[\u0000-\u001f\u007f]/;

function fail(message: string): never {
  console.error(`entry invalid: ${message}`);
  process.exit(1);
}

function checkLine(line: string): void {
  if (line.length < GATE_MIN || line.length > GATE_MAX) {
    fail(`length ${line.length} outside ${GATE_MIN}-${GATE_MAX}`);
  }
  if (line.trim().length === 0) fail("entry must not be only whitespace");
  if (line.includes("\n")) fail("entry must be a single line");
  if (FORBIDDEN.test(line)) fail("entry must not contain control characters");
}

function main(): void {
  checkLine(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, "entry.txt");
  writeFileSync(outFile, LINE + "\n", "utf8");
  const written = readFileSync(outFile, "utf8");
  if (written !== LINE + "\n") fail("read-back mismatch after write");
  console.log(`wrote ${outFile} (${LINE.length} characters)`);
}

main();
