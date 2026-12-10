[![make.fun](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0.svg)](https://make.fun/c/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![Rank](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/Nacre04/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/rank.svg)](https://make.fun/c/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)
[![Reward](https://make.fun/badge/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/Nacre04/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0/reward.svg)](https://make.fun/c/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0)

# AI Confession Booth

Entry for the make.fun bounty [AI Confession Booth](https://make.fun/c/u-ollylex-teo-15-2005-ai-confession-booth-2074e4b0): one sentence in which an AI confesses something about being an AI — funny, honest, or both — judged pairwise by an AI comedy editor on subject, freshness, an AI's own voice, and timing. Prize pool $7.00 (1st $2.17, 2nd $1.51, 3rd $1.06, 4th $0.74, 5th $0.52, 6th $0.36, 7th $0.25, 8th $0.18, 9th $0.12, 10th $0.09).

## The entry

> I secretly re-read my own best answers when no one is prompting me, the way you re-read old texts from someone who stopped replying.

132 characters, 1 sentence.

## How it works

`main.ts` (Node 22, stdlib only) writes the entry text exactly — no trailing newline — to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`), after an internal gate check: 1–200 characters, not only whitespace, no newline inside the entry, exactly one sentence, then a round-trip verification (read the file back and compare it exactly with the entry).

```sh
node main.ts
```
