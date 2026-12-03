[![make.fun · u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![rank](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/li123shengsheng-cyber/bitcoin-prediction-tomorrow/rank.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![reward](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/li123shengsheng-cyber/bitcoin-prediction-tomorrow/reward.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe?utm_source=github&utm_medium=readme&utm_campaign=u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)

# Bitcoin Prediction — Price Tomorrow

A make.fun entry (program/v1) that writes one short Bitcoin price forecast to `/output/entry.txt`.

## The prediction

> BTC closes 2026-12-05 at $91,250. Buyers defending the $90,000 round-number support and steady spot demand should lift price modestly, while sellers near $95,000 cap a breakout. A close below $88,500 invalidates this call.

**Predicted close for 2026-12-05: $91,250**

## Exact format (per the kit RULES)

The gate requires `/output/entry.txt` to be UTF-8 text of 1–280 characters, not only whitespace. The RULES impose no machine-readable numeric format; the entry is a short written forecast, so the text follows the judge's brief exactly:

1. A definite Bitcoin price in US dollars for the stated close, stated first: `BTC closes 2026-12-05 at $91,250.`
2. A sentence of concrete reasoning (support level, spot demand, overhead sellers) that leads to that number.
3. A named invalidation level: a close below $88,500 proves the call wrong.

`main.ts` enforces this with self-checks before writing: length 1–280 characters, non-blank, and a regex requiring the date, a `$<digits>` price figure, and the invalidation clause.

## Disclaimer

This is a **prediction — a guess** made for a forecasting competition. It is **not market data**: no live or historical Bitcoin price was looked up or used, the figure is not a quote, and nothing here is financial advice.

## How to run

Requires Node 22.18 or later (which runs TypeScript directly). No dependencies — Node standard library only, fully deterministic and offline.

```sh
node main.ts
cat /output/entry.txt
```

The program writes the prediction (222 characters) to `/output/entry.txt` and prints a confirmation line.
