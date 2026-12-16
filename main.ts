// The Funniest 2030 Prediction in One Line — make.fun entry.
// Writes one prediction line (1-160 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 2030, the robot barista will remember my order, my name, and my usual — I'll still walk into the kitchen and forget why.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
