// The Dinner Table Argument Line — entry program.
//
// Writes one sharp, funny sentence arguing an unpopular food opinion
// to $MAKEFUN_OUTPUT_DIR/entry.txt. The output is deterministic: the
// same line is written on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The opinion. A well-done steak is the dinner table's oldest fight:
// one side calls it ruined meat, the other calls it a preference, and
// neither side has ever once changed its mind. Calling it beef jerky
// with a steakhouse price tag puts the price of the mistake front and
// centre, and handing the orderer a packed lunch instead lands the
// joke on the last three words — the way a guest would actually blurt
// it out mid-meal, before anyone can stop them.
//
// Why this line: it attacks a dish everyone at the table has a stake
// in, the take is specific (well done, not steak in general), and the
// phrasing is fresh — no pineapple, no ketchup, no reheated internet
// take. It stays well inside the 25-word ask.
const LINE =
  "A well-done steak is just beef jerky with a steakhouse price tag, and anyone who orders one should be handed a packed lunch instead.";

// The gate allows 1 to 180 characters; refuse to write anything
// outside it so a bad line can never reach the judge. The entry must
// also be exactly one line with no edge whitespace: a stray newline
// or a trailing space would hand the judge a malformed entry.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-180 gate`);
}
if (LINE !== LINE.trim() || /[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line with no edge whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} chars to ${outPath}`);
