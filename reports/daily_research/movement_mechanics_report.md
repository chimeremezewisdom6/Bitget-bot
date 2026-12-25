# Bitget movement mechanics: live microstructure event study

Generated UTC: 2026-12-25T22:30:40.489000+00:00
This is a forward-collected observational study. Historical order-book depth and recent public fills are not backfilled by these endpoints.
Universe: top 50 eligible online USDT perpetuals by current 24h turnover; existing candle scanner covers its wider universe.
Latest cycle: {"liquidation_records_in_collection_interval": 0, "liquidation_records_seen_in_recent_global_page": 100, "symbols_requested": 50, "symbols_with_book": 50, "symbols_with_fills": 50, "symbols_with_oi": 50, "timestamp_ms": 1798237840489, "timestamp_utc": "2026-12-25T22:30:40.489000+00:00", "trading_enabled": false}

## What is being measured
- Aggressive-flow proxy: Bitget-reported buy/sell side of the latest public fills, weighted by price × size. The side is a proxy; do not label it proven aggressor flow without exchange-side semantic validation.
- Liquidity withdrawal: change in opposing-side order-book notional within 0.5% of mid versus the prior collection snapshot. A snapshot is not proof of spoofing or cancellation intent.
- Position expansion: change in aggregate open interest since the prior snapshot. OI does not identify which side opened.
- Liquidation pressure: public platform liquidation records; Bitget documents buy as long liquidation and sell as short liquidation. The global endpoint returns only its latest page (up to 100), so coverage is incomplete.
- Outcome: direction-adjusted price return from the movement snapshot to the next available snapshot at least 8 minutes later (accepted up to 18 minutes).

## Event versus control cohorts
Event = absolute 5m candle return >= 0.50%; control = absolute 5m candle return <= 0.15%.
Events: {
  "observations": 3388,
  "with_forward_outcome": 3357,
  "median_forward_10m_directional_return_pct": -0.059453,
  "positive_forward_rate_pct": 45.67,
  "taker_aligned": {
    "count": 1686,
    "median_forward_return_pct": -0.058763,
    "positive_forward_rate_pct": 45.26
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 965,
    "median_forward_return_pct": -0.090245,
    "positive_forward_rate_pct": 44.25
  },
  "open_interest_increased": {
    "count": 1048,
    "median_forward_return_pct": -0.067828,
    "positive_forward_rate_pct": 45.8
  },
  "aligned_liquidations_present": {
    "count": 0,
    "median_forward_return_pct": null,
    "positive_forward_rate_pct": null
  },
  "two_or_more_fuels": {
    "count": 1008,
    "median_forward_return_pct": -0.090208,
    "positive_forward_rate_pct": 43.65
  }
}
Controls: {
  "observations": 8254,
  "with_forward_outcome": 8192,
  "median_forward_10m_directional_return_pct": -0.009353,
  "positive_forward_rate_pct": 46.96,
  "taker_aligned": {
    "count": 3801,
    "median_forward_return_pct": -0.006398,
    "positive_forward_rate_pct": 47.36
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1935,
    "median_forward_return_pct": -0.019745,
    "positive_forward_rate_pct": 45.99
  },
  "open_interest_increased": {
    "count": 875,
    "median_forward_return_pct": -0.0,
    "positive_forward_rate_pct": 48.57
  },
  "aligned_liquidations_present": {
    "count": 0,
    "median_forward_return_pct": null,
    "positive_forward_rate_pct": null
  },
  "two_or_more_fuels": {
    "count": 1341,
    "median_forward_return_pct": -0.01677,
    "positive_forward_rate_pct": 46.23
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
