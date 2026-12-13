// Your Wallet's One-Line Yelp Review of Your Spending
// Gate (verified via /requirements): program/v1 sandbox, writes one UTF-8
// text of 1-199 characters to /output/entry.txt. Judge pairwise on wit,
// the wallet's own voice, specificity, and how well the joke lands.
//
// Candidates weighed:
// 1. "One star. He feeds me receipts, starves me of cash, then blames me
//    at the register while his card does the 2 a.m. damage. I am not a
//    wallet, I am an alibi with a zipper."
//    -> "alibi with a zipper" is a good closer, but no concrete amount or
//       named purchase, and "One star" spelled out wastes star-rating energy.
// 2. "2 stars: he only visits when the card declines, keeps a gym
//    membership from spring as a souvenir, and calls the coins in my fold
//    'emergency funds.' Management refuses to change."
//    -> Decent Yelp furniture (management), but two stars feels generous
//       and the joke lands soft; nothing only THIS wallet would know.
// 3. Star glyphs up front (instant Yelp read), first-person wallet voice,
//    three specifics only the wallet witnessed: a priced 2:13 a.m.
//    "just browsing" splurge, a meditation app unopened since April
//    (the ironic subscription), and receipts for so-called "investments".
//    Punchline in two beats: he calls it budgeting / would not be opened
//    again (Yelp's "would not return", twisted for a wallet).
//    Angle is deliberately unlike any payday/savings-promise line: no
//    salary, no broken promise, just nightly emptying and self-deception.
//
// Revision: "every night" -> "nightly" frees room for the closing Yelp
// verdict "Would not be opened again." as the final beat after the
// budgeting self-deception, so the line ends on the wallet's judgment
// rather than on the owner's excuse. Kept the em dash before "he calls
// it budgeting" so the two punch beats read as one breath.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "★☆☆☆☆ I get emptied nightly: $86 of 2:13 a.m. 'just browsing,' a meditation app unopened since April, receipts for 'investments' — he calls it budgeting. Would not be opened again.";

if (line.length < 1 || line.length > 199 || line.includes("\n")) {
  throw new Error(`line must be a single line of 1-199 chars, got ${line.length}`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
} catch {
  // Local development fallback when /output is not writable.
  const dir = join(process.cwd(), "output");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line, "utf8");
}

console.log(line);
console.log(`(${line.length} chars)`);
