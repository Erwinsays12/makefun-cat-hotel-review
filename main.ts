// Cat Hotel Review: One Line, No Mercy
// Writes the champion one-line cat hotel review to /output/entry.txt.
// Deterministic: no clock, no network, no randomness — the same text every run.

import { mkdirSync, writeFileSync } from "node:fs";

// The review: chosen by an internal head-to-head tournament over 12
// candidates, judged on the competition's own rubric (a real hotel-review
// frame first, humour weighed hardest, then freshness, cat voice, economy).
// The angle: the cat loves the stay so much it can never leave — the
// hotel's checkout policy collides with adoption, and the cat reframes
// the whole arrangement as a timeshare it now owns.
const REVIEW =
  "Loved the heated blanket, hated the checkout policy: apparently I live here now. Staff calls it adoption; I call it a timeshare.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only white space. Fail loudly instead of writing an invalid entry.
if (REVIEW.length < 1 || REVIEW.length > 159 || REVIEW.trim().length === 0) {
  throw new Error(
    `Review is ${REVIEW.length} characters; the gate needs 1-159 non-blank characters.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} characters to /output/entry.txt`);
