// Entry program for the make.fun bounty "One Word for the Boss".
//
// One word for the boss: Micrometeor.
//
// A boss who is never one big explosion — just a small rock
// hitting your day every few minutes. A micromanager crossed
// with a meteor shower: tiny impacts, all day, no warning.
// It stands on its own: funny the first time you hear it,
// true of every boss who pings about everything, and fresh
// enough that nobody reaches for it first.
//
// Writes the word to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22 standard library only: no network, no installs, no
// randomness. Two runs write the same bytes.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Micrometeor";

// The gate accepts 1–30 characters of non-whitespace UTF-8 text, so
// check the shape before writing: exactly one word, nothing else.
if (!/^\S{1,30}$/.test(WORD)) {
  throw new Error("entry must be exactly one word of 1-30 characters");
}

function writeEntry(word: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), word, "utf8");
}

writeEntry(WORD);
