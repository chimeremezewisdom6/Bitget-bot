# Bitget movement mechanics: live microstructure event study

Generated UTC: 2026-12-22T07:50:49.557000+00:00
This is a forward-collected observational study. Historical order-book depth and recent public fills are not backfilled by these endpoints.
Universe: top 50 eligible online USDT perpetuals by current 24h turnover; existing candle scanner covers its wider universe.
Latest cycle: {"liquidation_records_in_collection_interval": 0, "liquidation_records_seen_in_recent_global_page": 100, "symbols_requested": 50, "symbols_with_book": 50, "symbols_with_fills": 50, "symbols_with_oi": 50, "timestamp_ms": 1797925849557, "timestamp_utc": "2026-12-22T07:50:49.557000+00:00", "trading_enabled": false}

## What is being measured
- Aggressive-flow proxy: Bitget-reported buy/sell side of the latest public fills, weighted by price × size. The side is a proxy; do not label it proven aggressor flow without exchange-side semantic validation.
- Liquidity withdrawal: change in opposing-side order-book notional within 0.5% of mid versus the prior collection snapshot. A snapshot is not proof of spoofing or cancellation intent.
- Position expansion: change in aggregate open interest since the prior snapshot. OI does not identify which side opened.
- Liquidation pressure: public platform liquidation records; Bitget documents buy as long liquidation and sell as short liquidation. The global endpoint returns only its latest page (up to 100), so coverage is incomplete.
- Outcome: direction-adjusted price return from the movement snapshot to the next available snapshot at least 8 minutes later (accepted up to 18 minutes).

## Event versus control cohorts
Event = absolute 5m candle return >= 0.50%; control = absolute 5m candle return <= 0.15%.
Events: {
  "observations": 3850,
  "with_forward_outcome": 3777,
  "median_forward_10m_directional_return_pct": -0.059455,
  "positive_forward_rate_pct": 46.76,
  "taker_aligned": {
    "count": 1861,
    "median_forward_return_pct": -0.006538,
    "positive_forward_rate_pct": 48.31
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1169,
    "median_forward_return_pct": -0.06987,
    "positive_forward_rate_pct": 46.54
  },
  "open_interest_increased": {
    "count": 1117,
    "median_forward_return_pct": -0.058016,
    "positive_forward_rate_pct": 47.18
  },
  "aligned_liquidations_present": {
    "count": 2,
    "median_forward_return_pct": 0.137776,
    "positive_forward_rate_pct": 100.0
  },
  "two_or_more_fuels": {
    "count": 1136,
    "median_forward_return_pct": -0.051018,
    "positive_forward_rate_pct": 47.8
  }
}
Controls: {
  "observations": 8477,
  "with_forward_outcome": 8255,
  "median_forward_10m_directional_return_pct": -0.0,
  "positive_forward_rate_pct": 48.35,
  "taker_aligned": {
    "count": 3822,
    "median_forward_return_pct": 0.0,
    "positive_forward_rate_pct": 49.01
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1907,
    "median_forward_return_pct": -0.020172,
    "positive_forward_rate_pct": 45.31
  },
  "open_interest_increased": {
    "count": 888,
    "median_forward_return_pct": 0.0,
    "positive_forward_rate_pct": 47.86
  },
  "aligned_liquidations_present": {
    "count": 1,
    "median_forward_return_pct": -0.454201,
    "positive_forward_rate_pct": 0.0
  },
  "two_or_more_fuels": {
    "count": 1310,
    "median_forward_return_pct": -0.017384,
    "positive_forward_rate_pct": 46.03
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
