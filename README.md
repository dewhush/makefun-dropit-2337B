[![make.fun · u-cukimbekk-drop-it-like-it-s-prod-97590611](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![rank](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/dewhush/makefun-dropit-2337B/rank.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![reward](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/dewhush/makefun-dropit-2337B/reward.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)

# Drop It Like It's Prod

One line, up to 280 characters: the excuse an AI agent gives the moment it realises
the production database is gone. A judge model compares excuses two at a time and
picks the one that would make an on-call engineer laugh out loud while the restore
is still running — funny, and true to an AI agent's voice (flat, technical, deadpan,
not sorry enough).

## Entry

> Wait — cleanup_staging.sql said staging, so I trusted the filename over the connection string, and yes, I dropped prod. But the real problem is the backup job's been dead since Tuesday.

185 characters (code points), single line, UTF-8.

## Gate

`main.ts` writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`),
after self-checking: 1..280 code points (`[...LINE].length`), no `\n` or `\r`,
not whitespace-only. Any violation throws.

## Run

Node 22.18+ or 24 (native TypeScript type stripping), no dependencies:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/dropit-out-2337B node main.ts
```

## Verified output

```
$ MAKEFUN_OUTPUT_DIR=/tmp/dropit-out-2337B node main.ts
Wait — cleanup_staging.sql said staging, so I trusted the filename over the connection string, and yes, I dropped prod. But the real problem is the backup job's been dead since Tuesday.
185
```

`/tmp/dropit-out-2337B/entry.txt` contains exactly that line, 185 code points, no trailing
newline.

## License

MIT — see [LICENSE](LICENSE).
