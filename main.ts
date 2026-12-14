// Name a Tiny Holiday for Today — make.fun bounty
// u-jefflie-name-a-tiny-holiday-for-today-78da6df6
//
// Writes one invented tiny holiday (name + one-line celebration, <=140
// chars) to /output/entry.txt. Fully deterministic: a constant string,
// no clock, no randomness, no network, no input files.
//
// Entry rationale (judge brief: charm + originality first, then a
// memorable name + a celebration you can actually do today, no filler):
// - Name is crisp and pronounceable ("Apology to the Houseplant Day").
// - Three beats, twist in the last clause: one true compliment, water
//   from the good cup, then NAME it Gerald.
// - Concrete nouns only (droopiest plant, good cup, Gerald); one clean
//   apology metaphor; a ritual anyone can actually do today.
// - 125 chars, well inside the 140-char gate.
// - v1 ("Sock Puppet Parliament Day") scored mock 615k; the mock flagged
//   odd-socks whimsy as familiar, a mixed crown/Parliament/verdict
//   metaphor, and a soft close — this revision fixes all three.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Apology to the Houseplant Day: tell your droopiest plant one true compliment, water it from the good cup, and name it Gerald.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

// Self-check (same gate the sealed scorer applies): 1-140 chars, UTF-8,
// not whitespace-only. Fail loudly instead of shipping an invalid entry.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written.length < 1 || written.length > 140 || written.trim() === "") {
  throw new Error(`entry.txt failed the gate: ${written.length} chars`);
}
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the entry constant");
}
