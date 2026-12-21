# Bitget movement mechanics: live microstructure event study

Generated UTC: 2026-12-21T06:10:27.990000+00:00
This is a forward-collected observational study. Historical order-book depth and recent public fills are not backfilled by these endpoints.
Universe: top 50 eligible online USDT perpetuals by current 24h turnover; existing candle scanner covers its wider universe.
Latest cycle: {"liquidation_records_in_collection_interval": 0, "liquidation_records_seen_in_recent_global_page": 100, "symbols_requested": 50, "symbols_with_book": 50, "symbols_with_fills": 50, "symbols_with_oi": 50, "timestamp_ms": 1797833427990, "timestamp_utc": "2026-12-21T06:10:27.990000+00:00", "trading_enabled": false}

## What is being measured
- Aggressive-flow proxy: Bitget-reported buy/sell side of the latest public fills, weighted by price × size. The side is a proxy; do not label it proven aggressor flow without exchange-side semantic validation.
- Liquidity withdrawal: change in opposing-side order-book notional within 0.5% of mid versus the prior collection snapshot. A snapshot is not proof of spoofing or cancellation intent.
- Position expansion: change in aggregate open interest since the prior snapshot. OI does not identify which side opened.
- Liquidation pressure: public platform liquidation records; Bitget documents buy as long liquidation and sell as short liquidation. The global endpoint returns only its latest page (up to 100), so coverage is incomplete.
- Outcome: direction-adjusted price return from the movement snapshot to the next available snapshot at least 8 minutes later (accepted up to 18 minutes).

## Event versus control cohorts
Event = absolute 5m candle return >= 0.50%; control = absolute 5m candle return <= 0.15%.
Events: {
  "observations": 3691,
  "with_forward_outcome": 3610,
  "median_forward_10m_directional_return_pct": -0.092855,
  "positive_forward_rate_pct": 44.76,
  "taker_aligned": {
    "count": 1792,
    "median_forward_return_pct": -0.070541,
    "positive_forward_rate_pct": 46.32
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1197,
    "median_forward_return_pct": -0.142595,
    "positive_forward_rate_pct": 42.36
  },
  "open_interest_increased": {
    "count": 1113,
    "median_forward_return_pct": -0.085874,
    "positive_forward_rate_pct": 45.55
  },
  "aligned_liquidations_present": {
    "count": 2,
    "median_forward_return_pct": 0.137776,
    "positive_forward_rate_pct": 100.0
  },
  "two_or_more_fuels": {
    "count": 1136,
    "median_forward_return_pct": -0.118971,
    "positive_forward_rate_pct": 44.01
  }
}
Controls: {
  "observations": 8715,
  "with_forward_outcome": 8459,
  "median_forward_10m_directional_return_pct": -0.010455,
  "positive_forward_rate_pct": 45.71,
  "taker_aligned": {
    "count": 3935,
    "median_forward_return_pct": -0.004532,
    "positive_forward_rate_pct": 46.48
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1987,
    "median_forward_return_pct": -0.034165,
    "positive_forward_rate_pct": 42.73
  },
  "open_interest_increased": {
    "count": 922,
    "median_forward_return_pct": -0.014104,
    "positive_forward_rate_pct": 45.55
  },
  "aligned_liquidations_present": {
    "count": 1,
    "median_forward_return_pct": -0.454201,
    "positive_forward_rate_pct": 0.0
  },
  "two_or_more_fuels": {
    "count": 1318,
    "median_forward_return_pct": -0.023022,
    "positive_forward_rate_pct": 44.23
  }
}

## Interpretation limits
- First collection has no prior book/OI snapshot; liquidity withdrawal and OI change become measurable only after repeat samples.
- The 100-fill public endpoint is a recent rolling sample, not a complete fixed five-minute tape. Fill age and sample span are stored so stale samples can be excluded.
- The 100-record global liquidation page is not guaranteed to include every symbol or liquidation in the interval.
- Order-book depth is a displayed snapshot and may change or cancel; it is not executed volume.
- These are associations and forward observations, not causal proof or a profitable strategy. No orders are placed.
- Minimum useful sample: several days with repeated snapshots and adequate fill/book/OI coverage.

Raw snapshots: movement_mechanics_snapshots.jsonl
Latest structured result: movement_mechanics_latest.json
