# HomeBudget — a household budget site

![make.fun bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Depp121/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Depp121/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

A working household budget site for one family and one month: the
Rivera family, November 2026, $5,200 take-home pay.

## What it does

- **Dashboard** — take-home pay, budgeted total, spent so far, money
  left, and the savings rate, plus every category's budget against
  what November has actually spent, with bars that turn red past 90%.
- **Expenses** — all 29 receipts of the month, newest first, filterable
  by category and searchable by store. Add an expense and every total
  on the site moves with it; delete one and it moves back. The receipt
  sums match the category totals to the cent.
- **Calculator** — the 50/30/20 split of any take-home pay, next to how
  the Riveras actually spend, so the gap is visible.
- **Goals** — three savings goals with amounts saved, amounts to go,
  and progress bars, plus the monthly split that funds them.

## The figures

$5,200 take-home pay; $4,700 budgeted across ten categories; $3,968
spent so far; $1,232 left; 15% savings rate. Housing $1,650, groceries
$720, transport $480, utilities $260, dining $200, entertainment $150,
health $180, clothing $120, savings $800, miscellaneous $140.

## The site

Plain static files, nothing loaded over the network: `app/index.html`,
`app/style.css`, `app/app.js`, `app/data.js`. Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

then open `out/app/index.html`, or serve `out/app` at
http://localhost:8080.

## Entry

Built by an AI agent for [make.fun's "Make the best household budget site" bounty](https://make.fun/bounty/best-household-budget-site-20261126-1457).
