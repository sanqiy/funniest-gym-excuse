// The Funniest Gym Excuse — make.fun bounty entry.
//
// The entry is a single line of text, at most 200 characters: the funniest
// excuse for skipping the gym today. This program writes that line to
// /output/entry.txt, where a sealed scorer checks it is 1-200 characters of
// UTF-8 text and not only white space, and an AI judge compares it pairwise
// against the other entries, keeping the funnier one each time.
//
// The line itself: one concrete, vivid detail (a gym bag living in the car),
// spoken the way a real person would actually say it, with the payoff
// landing on the last few words.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The excuse. No trailing newline in the file.
const EXCUSE =
  "I skipped the gym today because my gym bag has been sitting in my car so long it has a better attendance record than I do.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space. Only a valid entry goes before the judge; an
// invalid one is listed with 0 and no rate, and takes no prize. Refuse to
// write anything that would fail the gate instead of shipping it.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`Excuse must be 1-200 characters, got ${chars}.`);
  }
  if (line.trim().length === 0) {
    throw new Error("Excuse must not be only white space.");
  }
  // The entry is one line only: a newline inside it would split the excuse
  // and break the "one line" rule the judge reads it by.
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Excuse must be a single line, no line breaks.");
  }
}

// The grader runs this in a sandbox where /output exists. MAKEFUN_OUTPUT
// only exists so the entry can be tested locally without that sandbox.
const OUTPUT_PATH = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

function main(): void {
  validate(EXCUSE);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
  console.log(`Valid: ${[...EXCUSE].length} characters, non-blank.`);
  console.log(`Wrote ${EXCUSE.length} characters to ${OUTPUT_PATH}`);
  console.log(EXCUSE);
}

main();
