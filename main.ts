// The Funniest 2030 Prediction in One Line — make.fun entry, round two.
// Round one ranked low, so this revision trades the robot barista
// for a warmer, more believable slice of 2030 family life:
// video calls will look studio-lit, yet grandmothers will still
// open with the same loving verdict they use today.
// The joke needs no gadgets explained and no sci-fi leap,
// just better cameras meeting a grandmother who has not changed.
// Writes one prediction line (1-160 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 2030, Grandma's video call will have better lighting than my wedding, and she will still say I look tired.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
