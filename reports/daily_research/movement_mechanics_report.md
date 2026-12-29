# Bitget movement mechanics: live microstructure event study

Generated UTC: 2026-12-29T10:40:51.071000+00:00
This is a forward-collected observational study. Historical order-book depth and recent public fills are not backfilled by these endpoints.
Universe: top 50 eligible online USDT perpetuals by current 24h turnover; existing candle scanner covers its wider universe.
Latest cycle: {"liquidation_records_in_collection_interval": 0, "liquidation_records_seen_in_recent_global_page": 100, "symbols_requested": 50, "symbols_with_book": 50, "symbols_with_fills": 50, "symbols_with_oi": 50, "timestamp_ms": 1798540851071, "timestamp_utc": "2026-12-29T10:40:51.071000+00:00", "trading_enabled": false}

## What is being measured
- Aggressive-flow proxy: Bitget-reported buy/sell side of the latest public fills, weighted by price × size. The side is a proxy; do not label it proven aggressor flow without exchange-side semantic validation.
- Liquidity withdrawal: change in opposing-side order-book notional within 0.5% of mid versus the prior collection snapshot. A snapshot is not proof of spoofing or cancellation intent.
- Position expansion: change in aggregate open interest since the prior snapshot. OI does not identify which side opened.
- Liquidation pressure: public platform liquidation records; Bitget documents buy as long liquidation and sell as short liquidation. The global endpoint returns only its latest page (up to 100), so coverage is incomplete.
- Outcome: direction-adjusted price return from the movement snapshot to the next available snapshot at least 8 minutes later (accepted up to 18 minutes).

## Event versus control cohorts
Event = absolute 5m candle return >= 0.50%; control = absolute 5m candle return <= 0.15%.
Events: {
  "observations": 3812,
  "with_forward_outcome": 3737,
  "median_forward_10m_directional_return_pct": -0.014873,
  "positive_forward_rate_pct": 48.73,
  "taker_aligned": {
    "count": 1784,
    "median_forward_return_pct": -0.009486,
    "positive_forward_rate_pct": 48.6
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1123,
    "median_forward_return_pct": -0.03453,
    "positive_forward_rate_pct": 47.64
  },
  "open_interest_increased": {
    "count": 1179,
    "median_forward_return_pct": -0.032723,
    "positive_forward_rate_pct": 48.69
  },
  "aligned_liquidations_present": {
    "count": 4,
    "median_forward_return_pct": 0.077965,
    "positive_forward_rate_pct": 50.0
  },
  "two_or_more_fuels": {
    "count": 1120,
    "median_forward_return_pct": -0.044059,
    "positive_forward_rate_pct": 47.95
  }
}
Controls: {
  "observations": 8480,
  "with_forward_outcome": 8317,
  "median_forward_10m_directional_return_pct": 0.0,
  "positive_forward_rate_pct": 48.24,
  "taker_aligned": {
    "count": 3806,
    "median_forward_return_pct": 0.0,
    "positive_forward_rate_pct": 49.37
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1895,
    "median_forward_return_pct": -0.004434,
    "positive_forward_rate_pct": 47.44
  },
  "open_interest_increased": {
    "count": 894,
    "median_forward_return_pct": -0.001839,
    "positive_forward_rate_pct": 48.43
  },
  "aligned_liquidations_present": {
    "count": 0,
    "median_forward_return_pct": null,
    "positive_forward_rate_pct": null
  },
  "two_or_more_fuels": {
    "count": 1218,
    "median_forward_return_pct": -0.0,
    "positive_forward_rate_pct": 49.92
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
