import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Price Tomorrow: One Number, One Reason
// (make.fun competition u-jackxyz72-bitcoin-price-tomorrow-one-number-one-b65aaf2f)
//
// Call for the Binance BTC/USDT daily close at 00:00 UTC on 7 December 2026
// (the day after the entry deadline of 16:05 UTC on 6 December 2026).
//
// Market facts as of 5 December 2026 ~16:25 UTC, when this call was made:
//   - BTC ~$42,494 on Binance BTC/USDT, down ~17% on the day.
//   - The day opened near $51,027, then a two-wave flash crash flushed
//     $3.79B of leveraged longs and printed an intraday low of $40,811
//     before bouncing back above $42,000.
//   - The 4 December daily close was $45,500; the bounce stalled under it.
//   - Fear & Greed index: 9 (extreme fear).
//
// The call: the flush cleared the leverage, the $40,811 low holds as the
// capitulation bottom, and weekend short-covering lifts price back toward
// the $45,500 prior close without reclaiming it — settling at $44,280.

const ENTRY =
  "$44,280 — Binance BTC/USDT daily close, 00:00 UTC 7 December 2026. " +
  "The $3.79B liquidation flush bottomed at $40,811 and the bounce stalled " +
  "under the $45,500 prior close, so weekend short-covering lifts BTC back " +
  "toward that ceiling without reclaiming it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
