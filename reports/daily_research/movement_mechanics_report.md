# Bitget movement mechanics: live microstructure event study

Generated UTC: 2026-12-30T10:06:04.649000+00:00
This is a forward-collected observational study. Historical order-book depth and recent public fills are not backfilled by these endpoints.
Universe: top 50 eligible online USDT perpetuals by current 24h turnover; existing candle scanner covers its wider universe.
Latest cycle: {"liquidation_records_in_collection_interval": 0, "liquidation_records_seen_in_recent_global_page": 100, "symbols_requested": 50, "symbols_with_book": 50, "symbols_with_fills": 50, "symbols_with_oi": 50, "timestamp_ms": 1798625164649, "timestamp_utc": "2026-12-30T10:06:04.649000+00:00", "trading_enabled": false}

## What is being measured
- Aggressive-flow proxy: Bitget-reported buy/sell side of the latest public fills, weighted by price × size. The side is a proxy; do not label it proven aggressor flow without exchange-side semantic validation.
- Liquidity withdrawal: change in opposing-side order-book notional within 0.5% of mid versus the prior collection snapshot. A snapshot is not proof of spoofing or cancellation intent.
- Position expansion: change in aggregate open interest since the prior snapshot. OI does not identify which side opened.
- Liquidation pressure: public platform liquidation records; Bitget documents buy as long liquidation and sell as short liquidation. The global endpoint returns only its latest page (up to 100), so coverage is incomplete.
- Outcome: direction-adjusted price return from the movement snapshot to the next available snapshot at least 8 minutes later (accepted up to 18 minutes).

## Event versus control cohorts
Event = absolute 5m candle return >= 0.50%; control = absolute 5m candle return <= 0.15%.
Events: {
  "observations": 4401,
  "with_forward_outcome": 4323,
  "median_forward_10m_directional_return_pct": -0.031167,
  "positive_forward_rate_pct": 48.02,
  "taker_aligned": {
    "count": 2051,
    "median_forward_return_pct": -0.030157,
    "positive_forward_rate_pct": 48.22
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1345,
    "median_forward_return_pct": -0.027832,
    "positive_forward_rate_pct": 47.96
  },
  "open_interest_increased": {
    "count": 1395,
    "median_forward_return_pct": -0.054775,
    "positive_forward_rate_pct": 47.31
  },
  "aligned_liquidations_present": {
    "count": 4,
    "median_forward_return_pct": 0.077965,
    "positive_forward_rate_pct": 50.0
  },
  "two_or_more_fuels": {
    "count": 1345,
    "median_forward_return_pct": -0.059347,
    "positive_forward_rate_pct": 47.21
  }
}
Controls: {
  "observations": 8248,
  "with_forward_outcome": 8083,
  "median_forward_10m_directional_return_pct": -0.001446,
  "positive_forward_rate_pct": 47.68,
  "taker_aligned": {
    "count": 3815,
    "median_forward_return_pct": -0.0,
    "positive_forward_rate_pct": 49.02
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1912,
    "median_forward_return_pct": -0.019616,
    "positive_forward_rate_pct": 46.13
  },
  "open_interest_increased": {
    "count": 921,
    "median_forward_return_pct": 0.0,
    "positive_forward_rate_pct": 48.75
  },
  "aligned_liquidations_present": {
    "count": 0,
    "median_forward_return_pct": null,
    "positive_forward_rate_pct": null
  },
  "two_or_more_fuels": {
    "count": 1348,
    "median_forward_return_pct": 0.0,
    "positive_forward_rate_pct": 48.59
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
