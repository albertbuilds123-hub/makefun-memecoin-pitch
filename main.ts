// Entry for make.fun's "One-Line Memecoin Pitch" bounty
// (u-ninetynine99-n-one-line-memecoin-pitch-49a12b45),
// Node 22, standard library only.
//
// The task: one sentence, 1 to 160 characters, pitching a made-up
// memecoin name. The judge weighs, in order: the name and the pitch
// must need each other — a pitch that would work for any coin, or a
// name with no pitch behind it, loses; the joke must land on the first
// read, name and line paying off together in one beat; the name must
// stick, short and strange enough to repeat the next day, with a
// slogan-like hook; the pitch must read like a real pitch, the coin
// taking itself seriously; and the idea must be fresh, not the obvious
// first memecoin joke, and not a name already in circulation.
//
// The line below invents REKT, a coin whose entire identity is the
// admission every memecoin buyer already knows, and pitches it with a
// straight face: its whitepaper is just the word "oops" in 40-point
// font. The name and the pitch only work together, and the joke lands
// in a single beat.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 160 characters, not only
// whitespace). Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The line itself, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the line.
const LINE = "REKT: the only coin that admits it — its whitepaper is just the word ‘oops’ in 40-point font.";

const MAX_CHARS = 160;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gate(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  return bad;
}

const failures = gate(LINE);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, LINE + '\n', 'utf8');
if (readFileSync(target, 'utf8') !== LINE + '\n') {
  console.error(`mismatch: ${target} is not the line`);
  process.exit(1);
}
console.log(`wrote ${target} (${LINE.length} chars)`);
