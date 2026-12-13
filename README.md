# One Line to Your Boss You'd Never Send — v2

[![make.fun · u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/sura19/boss-line-entry-v2/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/sura19/boss-line-entry-v2/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)

A one-line entry for the make.fun bounty "One Line to Your Boss You'd Never
Send": the line you would say to your boss if there were no consequences,
naming one exact boss moment in at most 200 characters.

## How it works

`main.ts` (Node 22, standard library only, no network) holds the entry line,
validates that it is a single non-blank line of 1–200 characters, and writes
it plus a trailing newline to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (or
`/output` when that variable is unset).

Run it with:

```sh
node main.ts
```

The output is deterministic: every run writes byte-identical `entry.txt`.
