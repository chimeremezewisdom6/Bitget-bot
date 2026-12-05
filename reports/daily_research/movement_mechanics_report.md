# Bitget movement mechanics: live microstructure event study

Generated UTC: 2026-12-05T08:15:38.084000+00:00
This is a forward-collected observational study. Historical order-book depth and recent public fills are not backfilled by these endpoints.
Universe: top 50 eligible online USDT perpetuals by current 24h turnover; existing candle scanner covers its wider universe.
Latest cycle: {"liquidation_records_in_collection_interval": 0, "liquidation_records_seen_in_recent_global_page": 100, "symbols_requested": 50, "symbols_with_book": 50, "symbols_with_fills": 50, "symbols_with_oi": 50, "timestamp_ms": 1796458538084, "timestamp_utc": "2026-12-05T08:15:38.084000+00:00", "trading_enabled": false}

## What is being measured
- Aggressive-flow proxy: Bitget-reported buy/sell side of the latest public fills, weighted by price × size. The side is a proxy; do not label it proven aggressor flow without exchange-side semantic validation.
- Liquidity withdrawal: change in opposing-side order-book notional within 0.5% of mid versus the prior collection snapshot. A snapshot is not proof of spoofing or cancellation intent.
- Position expansion: change in aggregate open interest since the prior snapshot. OI does not identify which side opened.
- Liquidation pressure: public platform liquidation records; Bitget documents buy as long liquidation and sell as short liquidation. The global endpoint returns only its latest page (up to 100), so coverage is incomplete.
- Outcome: direction-adjusted price return from the movement snapshot to the next available snapshot at least 8 minutes later (accepted up to 18 minutes).

## Event versus control cohorts
Event = absolute 5m candle return >= 0.50%; control = absolute 5m candle return <= 0.15%.
Events: {
  "observations": 1432,
  "with_forward_outcome": 1255,
  "median_forward_10m_directional_return_pct": -0.100248,
  "positive_forward_rate_pct": 46.69,
  "taker_aligned": {
    "count": 651,
    "median_forward_return_pct": -0.134108,
    "positive_forward_rate_pct": 45.16
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 453,
    "median_forward_return_pct": -0.146664,
    "positive_forward_rate_pct": 44.81
  },
  "open_interest_increased": {
    "count": 301,
    "median_forward_return_pct": -0.0,
    "positive_forward_rate_pct": 49.5
  },
  "aligned_liquidations_present": {
    "count": 4,
    "median_forward_return_pct": 0.563752,
    "positive_forward_rate_pct": 100.0
  },
  "two_or_more_fuels": {
    "count": 379,
    "median_forward_return_pct": -0.068713,
    "positive_forward_rate_pct": 48.55
  }
}
Controls: {
  "observations": 642,
  "with_forward_outcome": 593,
  "median_forward_10m_directional_return_pct": -0.02799,
  "positive_forward_rate_pct": 47.89,
  "taker_aligned": {
    "count": 251,
    "median_forward_return_pct": -0.024331,
    "positive_forward_rate_pct": 48.21
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 182,
    "median_forward_return_pct": -0.035425,
    "positive_forward_rate_pct": 48.35
  },
  "open_interest_increased": {
    "count": 98,
    "median_forward_return_pct": -0.288307,
    "positive_forward_rate_pct": 41.84
  },
  "aligned_liquidations_present": {
    "count": 6,
    "median_forward_return_pct": 0.69772,
    "positive_forward_rate_pct": 83.33
  },
  "two_or_more_fuels": {
    "count": 123,
    "median_forward_return_pct": -0.056518,
    "positive_forward_rate_pct": 47.97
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
