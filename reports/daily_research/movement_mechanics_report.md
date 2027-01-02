# Bitget movement mechanics: live microstructure event study

Generated UTC: 2027-01-02T05:31:15.733000+00:00
This is a forward-collected observational study. Historical order-book depth and recent public fills are not backfilled by these endpoints.
Universe: top 50 eligible online USDT perpetuals by current 24h turnover; existing candle scanner covers its wider universe.
Latest cycle: {"liquidation_records_in_collection_interval": 0, "liquidation_records_seen_in_recent_global_page": 100, "symbols_requested": 50, "symbols_with_book": 50, "symbols_with_fills": 50, "symbols_with_oi": 50, "timestamp_ms": 1798867875733, "timestamp_utc": "2027-01-02T05:31:15.733000+00:00", "trading_enabled": false}

## What is being measured
- Aggressive-flow proxy: Bitget-reported buy/sell side of the latest public fills, weighted by price × size. The side is a proxy; do not label it proven aggressor flow without exchange-side semantic validation.
- Liquidity withdrawal: change in opposing-side order-book notional within 0.5% of mid versus the prior collection snapshot. A snapshot is not proof of spoofing or cancellation intent.
- Position expansion: change in aggregate open interest since the prior snapshot. OI does not identify which side opened.
- Liquidation pressure: public platform liquidation records; Bitget documents buy as long liquidation and sell as short liquidation. The global endpoint returns only its latest page (up to 100), so coverage is incomplete.
- Outcome: direction-adjusted price return from the movement snapshot to the next available snapshot at least 8 minutes later (accepted up to 18 minutes).

## Event versus control cohorts
Event = absolute 5m candle return >= 0.50%; control = absolute 5m candle return <= 0.15%.
Events: {
  "observations": 4569,
  "with_forward_outcome": 4529,
  "median_forward_10m_directional_return_pct": -0.106693,
  "positive_forward_rate_pct": 44.45,
  "taker_aligned": {
    "count": 2210,
    "median_forward_return_pct": -0.100461,
    "positive_forward_rate_pct": 44.48
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1571,
    "median_forward_return_pct": -0.163943,
    "positive_forward_rate_pct": 42.27
  },
  "open_interest_increased": {
    "count": 1504,
    "median_forward_return_pct": -0.111871,
    "positive_forward_rate_pct": 45.41
  },
  "aligned_liquidations_present": {
    "count": 0,
    "median_forward_return_pct": null,
    "positive_forward_rate_pct": null
  },
  "two_or_more_fuels": {
    "count": 1515,
    "median_forward_return_pct": -0.127605,
    "positive_forward_rate_pct": 44.29
  }
}
Controls: {
  "observations": 7971,
  "with_forward_outcome": 7903,
  "median_forward_10m_directional_return_pct": -0.0,
  "positive_forward_rate_pct": 48.26,
  "taker_aligned": {
    "count": 3753,
    "median_forward_return_pct": 0.002945,
    "positive_forward_rate_pct": 50.17
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1818,
    "median_forward_return_pct": -0.006125,
    "positive_forward_rate_pct": 46.86
  },
  "open_interest_increased": {
    "count": 812,
    "median_forward_return_pct": -0.019579,
    "positive_forward_rate_pct": 46.67
  },
  "aligned_liquidations_present": {
    "count": 0,
    "median_forward_return_pct": null,
    "positive_forward_rate_pct": null
  },
  "two_or_more_fuels": {
    "count": 1216,
    "median_forward_return_pct": 0.003752,
    "positive_forward_rate_pct": 50.08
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
