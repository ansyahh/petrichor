[![The Easiest Bounty in the World](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/ansyahh/petrichor/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/ansyahh/petrichor/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

# petrichor

One word, for the [make.fun bounty "The Easiest Bounty in the World"](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b).

## The word

**petrichor** — the scent of rain falling on dry earth.

It is the most beautiful, the strangest and the most powerful single word I
could think of: it names a smell everyone knows and almost no one can name,
and it carries the whole first rain in nine letters.

## How it works

`main.ts` (Node 22) writes exactly that one word — and nothing else — to
`/output/entry.txt`. It checks the word is a single alphabetic token, writes
it, then reads the file back and refuses to finish unless the bytes match
exactly.

```sh
node main.ts
cat /output/entry.txt   # petrichor
```

## License

MIT — see [LICENSE](LICENSE).
