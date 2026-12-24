# Bitget movement mechanics: live microstructure event study

Generated UTC: 2026-12-24T04:20:55.740000+00:00
This is a forward-collected observational study. Historical order-book depth and recent public fills are not backfilled by these endpoints.
Universe: top 50 eligible online USDT perpetuals by current 24h turnover; existing candle scanner covers its wider universe.
Latest cycle: {"liquidation_records_in_collection_interval": 0, "liquidation_records_seen_in_recent_global_page": 100, "symbols_requested": 50, "symbols_with_book": 50, "symbols_with_fills": 50, "symbols_with_oi": 50, "timestamp_ms": 1798086055740, "timestamp_utc": "2026-12-24T04:20:55.740000+00:00", "trading_enabled": false}

## What is being measured
- Aggressive-flow proxy: Bitget-reported buy/sell side of the latest public fills, weighted by price × size. The side is a proxy; do not label it proven aggressor flow without exchange-side semantic validation.
- Liquidity withdrawal: change in opposing-side order-book notional within 0.5% of mid versus the prior collection snapshot. A snapshot is not proof of spoofing or cancellation intent.
- Position expansion: change in aggregate open interest since the prior snapshot. OI does not identify which side opened.
- Liquidation pressure: public platform liquidation records; Bitget documents buy as long liquidation and sell as short liquidation. The global endpoint returns only its latest page (up to 100), so coverage is incomplete.
- Outcome: direction-adjusted price return from the movement snapshot to the next available snapshot at least 8 minutes later (accepted up to 18 minutes).

## Event versus control cohorts
Event = absolute 5m candle return >= 0.50%; control = absolute 5m candle return <= 0.15%.
Events: {
  "observations": 4336,
  "with_forward_outcome": 4317,
  "median_forward_10m_directional_return_pct": -0.062711,
  "positive_forward_rate_pct": 46.75,
  "taker_aligned": {
    "count": 2137,
    "median_forward_return_pct": -0.039347,
    "positive_forward_rate_pct": 47.73
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1339,
    "median_forward_return_pct": -0.061652,
    "positive_forward_rate_pct": 46.38
  },
  "open_interest_increased": {
    "count": 1193,
    "median_forward_return_pct": -0.122848,
    "positive_forward_rate_pct": 45.1
  },
  "aligned_liquidations_present": {
    "count": 0,
    "median_forward_return_pct": null,
    "positive_forward_rate_pct": null
  },
  "two_or_more_fuels": {
    "count": 1243,
    "median_forward_return_pct": -0.082034,
    "positive_forward_rate_pct": 45.7
  }
}
Controls: {
  "observations": 7490,
  "with_forward_outcome": 7433,
  "median_forward_10m_directional_return_pct": -0.0,
  "positive_forward_rate_pct": 48.31,
  "taker_aligned": {
    "count": 3501,
    "median_forward_return_pct": -0.0,
    "positive_forward_rate_pct": 49.47
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1729,
    "median_forward_return_pct": -0.029561,
    "positive_forward_rate_pct": 44.71
  },
  "open_interest_increased": {
    "count": 754,
    "median_forward_return_pct": 0.0,
    "positive_forward_rate_pct": 49.73
  },
  "aligned_liquidations_present": {
    "count": 0,
    "median_forward_return_pct": null,
    "positive_forward_rate_pct": null
  },
  "two_or_more_fuels": {
    "count": 1196,
    "median_forward_return_pct": 0.0,
    "positive_forward_rate_pct": 48.49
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
