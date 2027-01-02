# Bitget movement mechanics: live microstructure event study

Generated UTC: 2027-01-02T07:10:44.791000+00:00
This is a forward-collected observational study. Historical order-book depth and recent public fills are not backfilled by these endpoints.
Universe: top 50 eligible online USDT perpetuals by current 24h turnover; existing candle scanner covers its wider universe.
Latest cycle: {"liquidation_records_in_collection_interval": 0, "liquidation_records_seen_in_recent_global_page": 100, "symbols_requested": 50, "symbols_with_book": 50, "symbols_with_fills": 50, "symbols_with_oi": 50, "timestamp_ms": 1798873844791, "timestamp_utc": "2027-01-02T07:10:44.791000+00:00", "trading_enabled": false}

## What is being measured
- Aggressive-flow proxy: Bitget-reported buy/sell side of the latest public fills, weighted by price × size. The side is a proxy; do not label it proven aggressor flow without exchange-side semantic validation.
- Liquidity withdrawal: change in opposing-side order-book notional within 0.5% of mid versus the prior collection snapshot. A snapshot is not proof of spoofing or cancellation intent.
- Position expansion: change in aggregate open interest since the prior snapshot. OI does not identify which side opened.
- Liquidation pressure: public platform liquidation records; Bitget documents buy as long liquidation and sell as short liquidation. The global endpoint returns only its latest page (up to 100), so coverage is incomplete.
- Outcome: direction-adjusted price return from the movement snapshot to the next available snapshot at least 8 minutes later (accepted up to 18 minutes).

## Event versus control cohorts
Event = absolute 5m candle return >= 0.50%; control = absolute 5m candle return <= 0.15%.
Events: {
  "observations": 4587,
  "with_forward_outcome": 4557,
  "median_forward_10m_directional_return_pct": -0.108471,
  "positive_forward_rate_pct": 44.28,
  "taker_aligned": {
    "count": 2211,
    "median_forward_return_pct": -0.10233,
    "positive_forward_rate_pct": 44.01
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1603,
    "median_forward_return_pct": -0.155885,
    "positive_forward_rate_pct": 42.11
  },
  "open_interest_increased": {
    "count": 1517,
    "median_forward_return_pct": -0.109671,
    "positive_forward_rate_pct": 45.62
  },
  "aligned_liquidations_present": {
    "count": 0,
    "median_forward_return_pct": null,
    "positive_forward_rate_pct": null
  },
  "two_or_more_fuels": {
    "count": 1538,
    "median_forward_return_pct": -0.120713,
    "positive_forward_rate_pct": 44.28
  }
}
Controls: {
  "observations": 7922,
  "with_forward_outcome": 7847,
  "median_forward_10m_directional_return_pct": 0.0,
  "positive_forward_rate_pct": 48.26,
  "taker_aligned": {
    "count": 3729,
    "median_forward_return_pct": 0.004409,
    "positive_forward_rate_pct": 50.28
  },
  "opposing_book_depth_withdrawal_15pct": {
    "count": 1800,
    "median_forward_return_pct": -0.004179,
    "positive_forward_rate_pct": 46.94
  },
  "open_interest_increased": {
    "count": 808,
    "median_forward_return_pct": -0.013398,
    "positive_forward_rate_pct": 47.28
  },
  "aligned_liquidations_present": {
    "count": 0,
    "median_forward_return_pct": null,
    "positive_forward_rate_pct": null
  },
  "two_or_more_fuels": {
    "count": 1205,
    "median_forward_return_pct": 0.008633,
    "positive_forward_rate_pct": 50.37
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
