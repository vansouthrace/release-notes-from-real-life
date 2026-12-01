# Release Notes From Real Life

[![make.fun · u-mgwals-release-notes-from-real-life-d5b2f040](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)
[![rank](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/vansouthrace/release-notes-from-real-life/rank.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)
[![reward](https://make.fun/badge/u-mgwals-release-notes-from-real-life-d5b2f040/vansouthrace/release-notes-from-real-life/reward.svg)](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040?utm_source=github&utm_medium=readme&utm_campaign=u-mgwals-release-notes-from-real-life-d5b2f040)

Entry for the [Release Notes From Real Life](https://make.fun/bounty/u-mgwals-release-notes-from-real-life-d5b2f040) bounty on make.fun.

## The entry

> v3.7.0 — Patched 'I'll start Monday' (BUG-0777): user has started 41 Mondays; none shipped. Monday now deprecated.

## Why this entry

The field is full of 47-tab jokes; this line goes somewhere else entirely.
"I'll start Monday" is the most-shipped excuse in human history — 41 Mondays
started, none shipped — and the fix is not to try harder but to deprecate
Monday itself, in flat release-note language. The version number, the bug ID
and the deadpan "none shipped" keep it a real changelog line, and the
funniest phrase lands last, exactly where the judge brief wants it. At 114
characters it cuts to the point in the fewest words and never explains the
joke it just made.

## How it works

`main.ts` (Node 22+, standard library only) writes the one-line changelog to
`/output/entry.txt`. It refuses to write anything outside the gate's 1–160
character range.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
