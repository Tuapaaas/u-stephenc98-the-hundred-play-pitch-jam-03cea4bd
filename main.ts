// Crane Courier — a four-line game pitch for The Hundred-Play Pitch Jam.
// You play a rooftop courier who folds paper cranes and flies them through
// a windy city to deliver secret notes. The program writes the pitch to
// <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Node 22, standard library only, no network, no file reads outside the repo.
// Deterministic: every run writes the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const PITCH_LINES: readonly string[] = [
  "Crane Courier",
  "You fold paper cranes and surf rooftop thermals to deliver secret notes across a windy city before the ink smudges.",
  "In the first 30 seconds you grab a scrap of paper, fold your crane in three quick swipes, and launch it off the ledge, steering through laundry lines and pigeon flocks toward a blinking rooftop mailbox.",
  "Every run rolls a new seeded wind map with 12 gust corridors, 40 papers with different glide and fold traits, and 64 delivery stamps to collect, while a daily storm-front route offers one rare delivery you can only attempt today.",
];

function wordCount(text: string): number {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

function sentenceCount(text: string): number {
  return (text.match(/[.!?]+/g) ?? []).length;
}

const pitch = PITCH_LINES.join("\n");

// Gate checks (kit spec): UTF-8 text, 1-800 chars, max 120 words,
// exactly four non-empty lines, hook is exactly one sentence.
if (pitch.length < 1 || pitch.length > 800) {
  throw new Error(`pitch must be 1-800 chars, got ${pitch.length}`);
}
if (wordCount(pitch) > 120) {
  throw new Error(`pitch must be at most 120 words, got ${wordCount(pitch)}`);
}
if (PITCH_LINES.some((line) => line.trim().length === 0)) {
  throw new Error("pitch lines must not be empty");
}
if (sentenceCount(PITCH_LINES[1]) !== 1) {
  throw new Error(`hook must be exactly one sentence, got ${sentenceCount(PITCH_LINES[1])}`);
}

const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch + "\n", "utf8");
console.log(`Wrote ${join(outDir, "entry.txt")} (${pitch.length} chars, ${wordCount(pitch)} words, ${PITCH_LINES.length} lines)`);
