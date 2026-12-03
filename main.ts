// bitcoin-prediction-tomorrow
//
// Gate (program/v1, per the kit RULES.txt): /output/entry.txt must be
// UTF-8 text of 1–280 characters and not only whitespace. The RULES do
// not impose a machine-readable numeric format; instead the house judge
// compares short written forecasts and rewards, in order: (1) a definite
// Bitcoin price prediction in US dollars for the stated close, with a
// reason, (2) concrete market reasoning (levels / flows, not vibes),
// (3) a visible cause -> price chain, (4) a named invalidation level and
// room for the move, and (5) tight writing with no filler.
//
// Format choice, following the RULES exactly:
//   - Line 1 of the idea, stated first: "BTC closes 2026-12-05 at
//     $91,250." — one explicit, definite USD figure for the close of
//     2026-12-05 (the day after entries close / "tomorrow").
//   - Then one sentence of reasoning that leads to that number:
//     $90,000 round-number support + steady spot demand lifts price
//     modestly, while sellers near $95,000 cap a breakout — which is
//     why the call lands at $91,250, just above support, not higher.
//   - Then the invalidation: a close below $88,500 proves it wrong.
// This is a prediction (a guess), not live market data: no price was
// looked up, and the program is fully deterministic and offline —
// Node 22 standard library only, no network, no inputs, no randomness.
//
// The self-checks below enforce both the gate (1–280 chars, non-blank)
// and the chosen format (a regex requiring the date, a "$<digits>"
// price figure, and the invalidation clause) before anything is written.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The prediction itself: a single, explicit forecast value plus its
// reasoning and invalidation, in exactly the format described above.
const PREDICTION =
  "BTC closes 2026-12-05 at $91,250. Buyers defending the $90,000 round-number support and steady spot demand should lift price modestly, while sellers near $95,000 cap a breakout. A close below $88,500 invalidates this call.";

// Format self-check: definite date, a USD price figure, and an
// invalidation level must all be present in that order.
const FORMAT_RE =
  /^BTC closes 2026-12-05 at \$\d{1,3}(?:,\d{3})+\. .+ A close below \$\d{1,3}(?:,\d{3})+ invalidates this call\.$/;

function selfCheck(text: string): void {
  // Gate check 1: length must be 1–280 characters.
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry must be 1-280 chars, got ${text.length}`);
  }
  // Gate check 2: must not be only whitespace.
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  // Format check: the prediction must match the RULES-driven format.
  if (!FORMAT_RE.test(text)) {
    throw new Error("entry does not match the required forecast format");
  }
}

function main(): void {
  selfCheck(PREDICTION);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, PREDICTION, "utf8");
  console.log(`wrote ${PREDICTION.length} chars to ${OUTPUT_PATH}`);
}

main();
