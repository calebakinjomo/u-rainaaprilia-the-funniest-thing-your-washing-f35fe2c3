// The Lint Filter Diary — make.fun entry for
// "The Funniest Thing Your Washing Machine Would Say".
// Node 22, no dependencies, no network.
// Writes one short line in the washing machine's voice to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My lint filter is a diary of your life: dog hair, glitter, a receipt from 2019, and one sock I will never give back. I read it while you sleep.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${[...ENTRY].length} chars)`);
