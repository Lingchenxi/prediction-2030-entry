// The Funniest 2030 Prediction in One Line — make.fun entry.
// Writes one prediction line (1-160 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 2030, Grandma's video call will have better lighting than my wedding, and she will still say I look tired.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
