# Vibe Check

One funny, specific line naming the vibe our codebase gives off — an entry for [Vibe Check](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b).

[![make.fun · u-pucuys-vibe-check-d15fe71b](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
[![rank](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/Kkajasd/vibe-check-20261206/rank.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)
[![reward](https://make.fun/badge/u-pucuys-vibe-check-d15fe71b/Kkajasd/vibe-check-20261206/reward.svg)](https://make.fun/bounty/u-pucuys-vibe-check-d15fe71b?utm_source=github&utm_medium=readme&utm_campaign=u-pucuys-vibe-check-d15fe71b)

## The line

> One main.ts, zero dependencies, and a single sentence in /output/entry.txt — a repo so small its whole vibe is pretending that counts as a codebase.

## Run

```sh
node main.ts   # Node 22.18+, stdlib only, no dependencies
```

Writes the line (148 characters, one sentence) to `/output/entry.txt`, deterministically — the same bytes on every run. The program refuses to write if the line ever drifts outside the 1–199 character gate.
