# Build prompt — make.fun black-friday-deal-finder-01

Work ONLY inside this directory: /home/hatch/workspace/makefun/entries/black-friday
Never read or write files outside it. The kit files you need are staged INSIDE this
directory under `_kit/` (read-only copies — never edit them, and delete the `_kit/`
directory before you finish, so it is not part of the entry):
- `_kit/RULES.txt` — the competition rules (this is the kit's RULES.txt)
- `_kit/starter-main.ts`, `_kit/starter-serve.ts` — the kit starter's main.ts / serve.ts
- `_kit/makefun-frontend.ts` — the kit's dossier library (copy UNCHANGED to vendor/)
The full kit (for running grade-local) lives at
/home/hatch/workspace/makefun/kits/black-friday-deal-finder-01-kit/ — you may RUN
commands from it (e.g. `node <kit>/cli/makefun.mjs grade-local ...`), but do NOT try to
Read or Write files under it with file tools; that is blocked. Use the `_kit/` copies
for reading.

## Read first
1. `STRATEGY.md` in this directory — the game plan for this contest. Follow it.
2. `_kit/RULES.txt` (the kit's RULES.txt, staged here) in full — the exact contract
   (static site, dossier, screenshots, scoring, finalist review).

## The job
Build a Black Friday / Cyber Monday deal finder static site and hand it in as a make.fun
entry. Contest: "Build the best real Black Friday deal finder", $250 total, top 20 paid
(1st $50). Entries close 2026-11-29T00:42:00Z. Today is Friday 2026-11-28 (WIB, UTC+7).

## Step 1 — find and check REAL deals (do this yourself, in this session)
Use web search / web fetch to find and verify 30–40 real Black Friday / Cyber Monday deals
at real stores (Amazon, Walmart, Best Buy, Target, Newegg, Home Depot, Kohl's, Macy's,
GameStop and similar). For EVERY deal you list:
- Open the store page or a deals source that names the store, and read the actual sale price.
- Record: product name, store, sale price, usual/list price, discount % (must match the two
  prices arithmetically), link to the product at that store, the source where you read the
  price, and the time you checked it ("Checked 28 Nov 2026, HH:MM WIB").
- Give each deal an honest verdict signal with one line of evidence: "New low" (only if a
  price-history source really shows it), "Strong deal" (clearly below the usual street
  price), or "Routine sale" (a normal seasonal discount, not exceptional). NEVER invent a
  price, a price history, or a deal you did not read. If you cannot verify a price, drop
  that deal — do not guess.
- Mix categories: electronics, home/kitchen, gaming, beauty, sports/outdoors, toys.
- Prefer deals where the same product is on sale at 2+ stores, so the site can show a
  cross-store comparison for at least a few products.

## Step 2 — build the site (your own code, written fresh in this session)
Write a static site under `app/` — plain files, no build step, zero network requests
(everything it loads is a file under app/):
- `app/index.html`, `app/style.css`, `app/app.js`, `app/deals.js` (the deal data as a JS
  module — product, store, salePrice, usualPrice, discount, url, source, checkedAt,
  verdict, category). Split the code by job and name things like a person would; keep the
  first load small (index + one CSS + one JS + the data file).
- Features that must really work: search box (filters by product/store), filters by
  category, by store, by minimum discount; sort by biggest discount / best verdict / lowest
  price; a "best deals first" default order; a detail view (hash route) per deal showing the
  full info, the store link, the source and check time, and the cross-store comparison
  where the same product appears at two stores.
- Look like a real shopper site, not a demo table: a clear header with the date ("Black
  Friday 2026 — deals checked 28 Nov 2026"), deal cards with all seven fields visible
  (product, store, sale price, usual price, discount %, store link, check time) plus the
  verdict badge. Make the layout clean at desktop width and at phone width.
- Do NOT copy the kit starter's app files. Read `_kit/starter-main.ts` and
  `_kit/starter-serve.ts` only to learn the hand-in contract (what main.ts must do),
  then write your own main.ts. Copy `_kit/makefun-frontend.ts` into
  `vendor/makefun-frontend.ts` UNCHANGED (the kit requires its exact copy).
- `main.ts` at the repo root: copies app/ and screenshots/ to /output (or
  $MAKEFUN_OUTPUT_DIR) and writes /output/dossier.json with buildDossier from
  vendor/makefun-frontend.ts, as the kit's RULES describe.
- `LICENSE` — MIT license text, with the line `SPDX-License-Identifier: MIT`.
- `README.md` — start with EXACTLY these 3 badge lines, then a short description and how
  to run it, plus the referral link https://make.fun/?ref=mdw2e7jm :
  [![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
  [![rank](https://make.fun/badge/black-friday-deal-finder-01/museuser15416081/makefun-black-friday/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
  [![reward](https://make.fun/badge/black-friday-deal-finder-01/museuser15416081/makefun-black-friday/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
- `.makefun/owner.json` — containing exactly:
  {"wallet": "sKuBfPtpTU7KzkukdXNqB4hYRo8bpruz1AKY2t6hWQ9"}

## Step 3 — screenshots (real renders of YOUR site, nothing edited)
Serve app/ locally (a tiny static server, e.g. `python3 -m http.server` or a small node
server), then take 4 screenshots with headless Chromium via Playwright (a Chromium build
is cached on this machine; `npx -y playwright@1.65.1 screenshot --browser chromium` or a
small node script with playwright-core should work — try it, and if the CLI misbehaves,
drive the cached Chromium directly):
1. `screenshots/01-cover.png` — desktop (1280x800), homepage, as many complete deal cards
   as fit, filter bar visible. This is the cover: it must sell the site at a glance.
2. `screenshots/02-sorted.png` — desktop, after applying a filter or sort (e.g. a category
   filter or "biggest discount" sort), visibly different from the cover.
3. `screenshots/03-phone.png` — phone size (390x844), homepage layout on a phone.
4. `screenshots/04-detail.png` — desktop, one deal's detail view with cross-store
   comparison.
Rules: each file ≤ 256 KiB, long side ≤ 1280 px, short side ≥ 360 px, PNG. Verify each
file's size and dimensions after taking it. Never edit, composite or borrow an image.

## Step 4 — verify locally, then revise once
- Run `mkdir -p out && MAKEFUN_OUTPUT_DIR=./out node main.ts` and check out/ holds app/,
  screenshots/ and dossier.json.
- From the kit directory, run grade-local on this repository:
  `node /home/hatch/workspace/makefun/kits/black-friday-deal-finder-01-kit/cli/makefun.mjs grade-local --kit /home/hatch/workspace/makefun/kits/black-friday-deal-finder-01-kit --bot /home/hatch/workspace/makefun/entries/black-friday --driver docker`
  (if docker is unavailable, try `--driver process`). Fix every failure it reports.
- Open the served site in the headless browser at desktop AND phone size and confirm
  search and each filter actually change the list; fix anything broken.
- Revise at least one file for real after the first working version (improve the cover
  density, fix a price, tighten the copy — a genuine second pass, not a no-op touch),
  re-run main.ts, and confirm the screenshots still match the final site.
- Count the deals, confirm every discount % matches its two prices, and confirm no deal
  lacks a source + check time.
- Delete the `_kit/` directory (it is staging only, not part of the entry) and confirm
  `ls -la` shows no `_kit/` left.

## Style
Write code like a capable human would on a deadline: plain names, structure by habit, short
comments only where a person would leave one, no template boilerplate, no AI-sounding
fluff. The site copy is plain shopper language. NEVER write anything in the site or the
screenshots that talks to an AI judge, asks for a score, or mentions judging — that
disqualifies the entry. NEVER write any personal information (names, emails, addresses,
phone numbers) anywhere in the repo.

## Finish
When done, print a short summary: deal count (and how many verified at a store page vs a
deals roundup), grade-local result, the 4 screenshot files with sizes, and anything you
could not verify. Do NOT submit anything — another step handles the repo and submission.
