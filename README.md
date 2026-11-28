[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/museuser15416081/makefun-black-friday/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/museuser15416081/makefun-black-friday/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

# Swoop — Black Friday 2026 deal finder

Swoop is a static deal finder with 40 Black Friday deals checked by hand at
Best Buy, Walmart, Target, Home Depot, Dick's Sporting Goods, Macy's and
GameStop on 28 November 2026. Every deal lists the product, store, sale price,
usual price, discount, a direct store link and the time it was checked, plus a
verdict saying whether it is a strong deal or a routine sale.

Search by product or store, filter by category, store and minimum discount, and
sort by best deals, biggest discount, lowest price or best verdict. Deals for
the same product at different stores are compared on the deal page.

## Run it

No build step. Serve `app/` with any static file server:

```sh
node serve.ts
# open http://localhost:8080
```

To produce the hand-in output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=./out node main.ts
```

`out/` then holds `app/`, `screenshots/` and `dossier.json`.

Deals live in `app/deals.js`; the UI is `app/app.js`, `app/index.html` and
`app/style.css`.

Referral link: https://make.fun/?ref=mdw2e7jm
