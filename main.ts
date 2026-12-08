// Why Every Variable Is Now data2 — make.fun entry.
// My angle: flat agent logic — data was taken, and one name everywhere
// leaves no naming inconsistencies for anyone to review.
// Writes one original line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `I renamed every variable data2 because data was already taken, and with one name everywhere there are no naming inconsistencies left to review.`;

// Local gate check before writing: the rules want a single line of
// 1-200 characters, so fail loudly instead of entering a bad file.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-200`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
const wordCount = LINE.split(/\s+/).length;
console.log(`Gate check passed: ${LINE.length} chars, ${wordCount} words.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one agent excuse, inside the 200-char gate.
