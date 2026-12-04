// One-word entry for the make.fun bounty "The Easiest Bounty in the World".
// The program writes exactly one word to /output/entry.txt and nothing else.
//
// The word: "petrichor" — the scent of rain on dry earth. One word that is
// beautiful, strange and powerful at once: it names a smell everyone knows
// but almost no one can name, and it carries the whole first rain in nine
// letters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "petrichor";
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function isSingleWord(text: string): boolean {
  return text.length > 0 && /^[A-Za-z]+$/.test(text);
}

function main(): void {
  if (!isSingleWord(WORD)) {
    throw new Error(`entry must be exactly one word, got: ${JSON.stringify(WORD)}`);
  }
  // /output is a mount point in the grader: create it if missing, but never
  // remove it — only write the single entry file inside it.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, WORD, "utf8");
  // Read back what was written: the entry file must hold the word and
  // nothing else, byte for byte.
  const written = readFileSync(OUTPUT_FILE, "utf8");
  if (written !== WORD) {
    throw new Error(`entry file mismatch: expected ${JSON.stringify(WORD)}, got ${JSON.stringify(written)}`);
  }
}

main();
