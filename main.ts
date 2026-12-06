import { mkdirSync, writeFileSync } from "node:fs";

// One Line, 2027: The Bold Bitcoin and AI Call — a single line of at most
// 180 characters: a bold, checkable prediction about Bitcoin and AI in 2027.
// Drafts considered ranged from generic ("agents will use Bitcoin") to the
// concrete claim below: an agent holding its own treasury, paying humans in
// sats, and out-earning its creator — each part falsifiable by end of 2027.
export const LINE =
  "In 2027, an AI agent will hold its own Bitcoin treasury, pay humans in sats for tasks it cannot do, and out-earn its creator.";

// The gate allows 1..180 characters, exactly one line: refuse to write an
// invalid entry rather than ship a file the judge never sees.
if ([...LINE].length < 1 || [...LINE].length > 180 || LINE.includes("\n")) {
  console.error(`invalid entry: ${[...LINE].length} chars`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
