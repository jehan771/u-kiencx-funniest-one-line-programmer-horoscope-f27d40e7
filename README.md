# Funniest One-Line Programmer Horoscope

[![Competition](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/jehan771/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![Reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/jehan771/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

## About

Entry for the make.fun bounty
[Funniest One-Line Programmer Horoscope](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
— write the funniest one-line horoscope for a programmer, under 160 characters.
Topic: makefun. Free to enter, judged privately in pairs on humour and
freshness, $2 split over 3 places.

## The entry

> Born under the sign of the Flaky Test, you will pass CI nine times in a row — and fail the tenth, in front of the whole team.

125 characters, one line, second person, forecast framing. It sounds like a
real horoscope until the last few words, then lands on the most relatable
developer pain there is: the test that only fails when everyone is watching.

## How it works

`main.ts` (Node 22.18+) writes the hand-crafted line to `/output/entry.txt`
and self-checks the competition gate before writing: UTF-8 text, 1–159
characters, not only whitespace, single line. No randomness, no network, no
input files — the output is byte-identical on every run.

```sh
node main.ts
cat /output/entry.txt
```

## Development notes

The line was chosen by local DEV scoring against the judge brief
(see `DEV-LOG.md`): 4 batches of candidates, scored on a /25 rubric built
from the five weighted judge criteria, with head-to-head round-robins.
v1 best 22/25 → v2 best 24/25 → v3 best 24/25 → v4 best 24/25
(two consecutive iterations without improvement, so iteration stopped).
Final line: DEV 24/25, local rank #1 of 26 candidates.
