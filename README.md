# Friday Scout — Real Black Friday Deals

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/yugot-coder/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/yugot-coder/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Friday Scout is a static Black Friday / Cyber Monday deal finder. Every deal on it was found and checked on 27 Nov 2026: each card shows the product, the store, a link to the product at that store, the sale price, the usual price, the discount (computed from the two prices), when the price was checked and where it was read — plus an honest verdict on whether it is really a deal (new low, strong deal, routine sale, or inflated).

## What it does

- 40 real deals across 4 stores (Amazon, Best Buy, Walmart, Kate Spade Outlet) and 14 categories
- Search plus filters by category, store and discount — all working, all client-side
- Sorting by biggest discount, biggest saving, price, or name
- Same-product comparison across stores (e.g. the MacBook Air M5 at Amazon vs Best Buy)
- A detail page per deal with the evidence behind its verdict
- Desktop and phone layouts, no network requests at all — the deals are data in `app/`

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## Referral

Built with make.fun — referral code `za0zfbxx`.
