# One-Line Memecoin Pitch

[![Competition](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![Rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/albertbuilds123-hub/makefun-memecoin-pitch/rank.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)
[![Reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/albertbuilds123-hub/makefun-memecoin-pitch/reward.svg)](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45)

An entry for the [One-Line Memecoin Pitch](https://make.fun/bounty/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 3 paid places.

`main.ts` (Node 22, standard library only) writes one sentence pitching an invented memecoin to `/output/entry.txt`, in 93 characters:

> REKT: the only coin that admits it — its whitepaper is just the word ‘oops’ in 40-point font.

The name and the pitch need each other — REKT only makes sense as a coin that admits it, and the whitepaper gag only works for a coin called REKT — the joke lands in one beat, and the pitch is delivered with a straight face, as if the coin takes itself seriously.

Before writing, the program checks the line against the gate (UTF-8 text, 1 to 160 characters, not only whitespace), and reads the file back to confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
