// Entry for the make.fun bounty
// "Wi-Fi Dies, One Sentence: The Funny Backup Plan".
// Writes the one-sentence plan to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const stages = [
  "unplug the router and whisper to it",
  "tether to my phone",
  "trade my neighbor cookies for her password",
  "work from the library steps like a pilgrim",
];
const line =
  `When the Wi-Fi dies, I ${stages.join(", ")}, and if all that fails, ` +
  "I accept my fate and become a person who gardens.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
