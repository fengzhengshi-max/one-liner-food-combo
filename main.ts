import { mkdirSync, writeFileSync } from "node:fs";

// make.fun one-liner entry: writes the entry text verbatim to /output/entry.txt.
// Node 22+, no dependencies, no network, deterministic output.
// The entry is written exactly as-is, with no trailing newline appended.
const entry =
  "Peanut butter and dill pickles on white bread: the crunch cuts the creamy, the brine cuts the sweet, and the sandwich stops being lunch and starts being an argument you win.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
