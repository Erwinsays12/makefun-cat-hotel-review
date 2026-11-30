# Cat Hotel Review: One Line, No Mercy

[![make.fun](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/Erwinsays12/makefun-cat-hotel-review/rank.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/Erwinsays12/makefun-cat-hotel-review/reward.svg)](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

Entry for the [make.fun](https://make.fun) competition [Cat Hotel Review: One Line, No Mercy](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6): the funniest one-line hotel review a cat would leave for its human.

## The review

> Loved the heated blanket, hated the checkout policy: apparently I live here now. Staff calls it adoption; I call it a timeshare.

The line was picked by an internal head-to-head tournament over 12 candidates, judged on the competition's own rubric: a real hotel-review frame first, humour weighed hardest, then freshness, the cat's voice, and economy. The winning angle is a cat that loves the stay so much it can never leave — the checkout policy collides with adoption, and the cat reframes the whole arrangement as a timeshare it now owns. No knocked glasses, no 3am feeding, no cardboard box.

## How it works

`main.ts` (Node 22, no dependencies, no network, no clock, no randomness) writes the review to `/output/entry.txt` and self-checks the gate: UTF-8 text of 1 to 159 characters, not only white space. It fails loudly instead of writing an invalid entry.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
