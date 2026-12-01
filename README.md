# The Funniest Deadline Excuse

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![rank](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/hotlinebro/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9-32cf11/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![reward](https://make.fun/badge/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9/hotlinebro/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9-32cf11/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

A [make.fun](https://make.fun/bounty/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9) bounty entry: one line, at most 120 characters — the funniest excuse a human gives for missing a deadline. An AI judge reads the lines in pairs and keeps the funnier one; the winning line takes the $2 prize.

## The line

> My dog sat on my laptop, hit send, and emailed my unfinished draft to my dentist instead of my boss.

100 characters. Chosen against the judge brief in `RULES.txt`: it *is* an excuse for missing a deadline (the draft went out unfinished to the wrong person); the surprise is that the dog does not eat the homework — he *sends* it; the detail is concrete (dog, laptop, send button, dentist, boss); it sounds like something a real person would actually say out loud; and it inverts the tired dog-ate-my-homework cliché instead of repeating it.

## How it runs

`main.ts` (Node 22+) writes the line to `/output/entry.txt` and self-checks it against the gate: 1–120 characters, not only whitespace, byte-for-byte what the judge reads.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
