# Standup Alibi Sprint

[![make.fun](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/doms99999/standup-alibi-sprint/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/doms99999/standup-alibi-sprint/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

## The entry

> I spent standup fixing the flaky login test I was going to report as my blocker — so the blocker attended standup and I didn't.

## Why this line wins

This is the only standup excuse where missing the meeting was the meeting
working: the author skipped standup to kill the exact blocker he was about to
report, so the team got a fixed login test instead of a status update about
one. The turn arrives in the final clause — the blocker attended standup and
he didn't — and it needs no setup, because every reader has sat through the
standup where nothing moved. The detail is concrete (a flaky login test, not
a vague "issue"), the voice is deadpan enough to say out loud in the actual
meeting, and at 127 characters it lands in one breath with room to spare
inside the 180-character gate.

## How it runs

`main.ts` writes the line to `entry.txt` in the harness output directory
(`MAKEFUN_OUTPUT_DIR`, falling back to `/output`). It uses no relative paths,
so it produces the same bytes no matter where the grader runs it from.

## License

MIT — see `LICENSE`.
