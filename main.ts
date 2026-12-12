// Writes the competition entry: one line, at most 200 characters,
// the funniest excuse for being late. Deterministic output: the same
// fixed string on every run, no randomness, no clock, no network.
const fs = require("node:fs");

const ENTRY =
  "I was on time, but my future self texted me to stop for coffee, and honestly, he's the boss.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY, "utf8");
