import { mkdirSync, writeFileSync } from "node:fs";

// One-line programmer horoscope, written deterministically to /output/entry.txt.
// Gate: UTF-8 text, 1-159 characters, not only whitespace.
const HOROSCOPE =
  "The stars say today is your day: your pull request will be approved in minutes, by a reviewer who definitely never opened the diff.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", HOROSCOPE, "utf8");
