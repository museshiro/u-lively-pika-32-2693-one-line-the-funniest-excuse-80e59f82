// One Line: The Funniest Excuse for Calling in Sick
// Writes the entry line to /output/entry.txt (UTF-8, single line).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Calling in sick: my thermometer hit triple digits, my body pleaded guilty, and the judge sentenced me to bed without parole.";

if (line.length < 1 || line.length > 160 || line.trim().length === 0) {
  throw new Error(`Entry line must be 1-160 non-whitespace characters, got ${line.length}.`);
}

try {
  mkdirSync(dirname("/output/entry.txt"), { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");
} catch {
  // Fallback for local runs where /output is not mounted.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", line, "utf8");
}
