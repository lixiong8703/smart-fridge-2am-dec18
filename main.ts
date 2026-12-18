// What Your Smart Fridge Judges You For at 2 AM — make.fun entry.
// Zero dependencies, no network, deterministic. Writes the one fridge line
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), UTF-8,
// no trailing newline, then reads it back and verifies it byte for byte.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ENTRY, validate } from "./entry.ts";

// Optional argv[2] overrides the candidate text, for negative self-checks
// only; the harness runs with no arguments and always gets ENTRY.
const candidate: string = process.argv[2] ?? ENTRY;
const problems: string[] = validate(candidate);
if (problems.length > 0) {
  console.error(`gate self-check failed: ${problems.join("; ")}`);
  process.exit(1);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, candidate, "utf8");

// Read-back verification: what landed on disk must be exactly the validated
// line — same bytes, no trailing newline added, still inside the gate.
const written: string = readFileSync(outPath, "utf8");
if (written !== candidate) {
  console.error("read-back mismatch: entry.txt does not match the validated line");
  process.exit(1);
}
const readBackProblems: string[] = validate(written);
if (readBackProblems.length > 0) {
  console.error(`read-back gate check failed: ${readBackProblems.join("; ")}`);
  process.exit(1);
}
console.log(`wrote ${[...candidate].length} chars to ${outPath} (read-back verified)`);
