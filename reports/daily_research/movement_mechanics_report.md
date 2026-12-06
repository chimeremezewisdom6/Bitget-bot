# Bitget movement mechanics: live microstructure event study

Generated UTC: 2026-12-06T01:06:13.247000+00:00
This is a forward-collected observational study. Historical order-book depth and recent public fills are not backfilled by these endpoints.
Universe: top 50 eligible online USDT perpetuals by current 24h turnover; existing candle scanner covers its wider universe.
Latest cycle: {"liquidation_records_in_collection_interval": 0, "liquidation_records_seen_in_recent_global_page": 100, "symbols_requested": 50, "symbols_with_book": 50, "symbols_with_fills": 50, "symbols_with_oi": 50, "timestamp_ms": 1796519173247, "timestamp_utc": "2026-12-06T01:06:13.247000+00:00", "trading_enabled": false}

## What is being measured
- Aggressive-flow proxy: Bitget-reported buy/sell side of the latest public fills, weighted by price × size. The side is a proxy; do not label it proven aggressor flow without exchange-side semantic validation.
- Liquidity withdrawal: change in opposing-side order-book notional within 0.5% of mid versus the prior collection snapshot. A snapshot is not proof of spoofing or cancellation intent.
- Position expansion: change in aggregate open interest since the prior snapshot. OI does not identify which side opened.
- Liquidation pressure: public platform liquidation records; Bitget documents buy as long liquidation and sell as short liquidation. The global endpoint returns only its latest page (up to 100), so coverage is incomplete.
- Outcome: direction-adjusted price return from the movement snapshot to the next available snapshot at least 8 minutes later (accepted up to 18 minutes).

## Event versus control cohorts
Event = absolute 5m candle return >= 0.50%; control = absolute 5m candle return <= 0.15%.
Events: {
  "observations": 5237,
  "with_forward_outcome": 5057,
  "median_forward_10m_directional_return_pct": 0.005855,
  "positive_forward_rate_pct": 50.05,
  "taker_aligned": {
    "count": 2514,
    "median_forward_return_pct": 0.041041,
    "positive_forward_rate_pct": 51.47
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1788,
    "median_forward_return_pct": -0.022469,
    "positive_forward_rate_pct": 48.66
  },
  "open_interest_increased": {
    "count": 1282,
    "median_forward_return_pct": 0.082619,
    "positive_forward_rate_pct": 52.34
  },
  "aligned_liquidations_present": {
    "count": 4,
    "median_forward_return_pct": 0.563752,
    "positive_forward_rate_pct": 100.0
  },
  "two_or_more_fuels": {
    "count": 1509,
    "median_forward_return_pct": 0.063783,
    "positive_forward_rate_pct": 52.42
  }
}
Controls: {
  "observations": 2662,
  "with_forward_outcome": 2594,
  "median_forward_10m_directional_return_pct": -0.02434,
  "positive_forward_rate_pct": 47.69,
  "taker_aligned": {
    "count": 1119,
    "median_forward_return_pct": -0.031379,
    "positive_forward_rate_pct": 46.74
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 804,
    "median_forward_return_pct": -0.015973,
    "positive_forward_rate_pct": 47.89
  },
  "open_interest_increased": {
    "count": 362,
    "median_forward_return_pct": -0.012382,
    "positive_forward_rate_pct": 48.9
  },
  "aligned_liquidations_present": {
    "count": 6,
    "median_forward_return_pct": 0.69772,
    "positive_forward_rate_pct": 83.33
  },
  "two_or_more_fuels": {
    "count": 532,
    "median_forward_return_pct": -0.028931,
    "positive_forward_rate_pct": 46.99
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
