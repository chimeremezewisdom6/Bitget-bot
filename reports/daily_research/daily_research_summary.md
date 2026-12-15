# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-14T05:13:40.182078+00:00
- Session ended UTC: not recorded
- Collector cycles: 4
- Distinct symbols observed: 338
- Current Bitget turnover-watchlist contracts: 115
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2731
- Watch-only RSI conditions (no entry): 4463
- Two-snapshot order-book shadow outcomes: 22806
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 9298
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 811
- Breakout-based trend starts found: 12687 (LONG: 6258; SHORT: 6429)
- Average direction-matching candle share in first hour: 25.6%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 811
- Complete trend events with early-window measurements: 12687

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12687 | 40.5% | 6047/12687 (47.7%) | -0.0132% |
| 10 | 12687 | 32.5% | 6117/12687 (48.2%) | -0.0134% |
| 15 | 12687 | 29.7% | 6120/12687 (48.2%) | -0.0114% |
| 20 | 12687 | 28.4% | 6069/12687 (47.8%) | -0.0149% |
| 30 | 12687 | 26.9% | 6016/12687 (47.4%) | -0.0086% |
| 60 | 12687 | 25.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 264
- LONG/SHORT ignition candidates (score at least 4/7): 25
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ICNTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2703% | 0.724% | 4.2768% | 5.546x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ALGOUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.652% | -0.5331% | -0.815% | 2.329x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| FARTCOINUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.5958% | -0.8174% | -0.9741% | 25.126x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| BLESSUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5569% | 0.8247% | 0.6941% | 1.251x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.5621% | -0.597% | -0.5957% | 52.324x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| HBARUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.3759% | -0.6614% | -0.7008% | 0.584x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| ZBTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.35% | 0.7649% | 0.8406% | 2.395x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| POWRUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4535% | -0.3028% | -0.433% | 21.109x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| PONSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4832% | 0.6428% | 0.6817% | 0.118x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CFXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.426% | 0.8916% | 0.5154% | 0.858x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2083% | -0.4675% | -0.8211% | 1.459x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| API3USDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1335% | -0.2001% | -0.0667% | 5.095x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| FLOCKUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5707% | -0.3676% | -0.4897% | 4.285x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| GRASSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3277% | -0.2376% | -0.211% | 0.051x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| GRAMUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3441% | -0.44% | -0.3331% | 0.124x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ASTERUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5887% | -0.322% | -0.3105% | 0.413x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| DATAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6144% | -0.4615% | 2.2695% | 1.791x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| XPINUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2013% | -0.1869% | 0.2699% | 0.147x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5812% | -0.8069% | -0.2957% | 12.88x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SHELLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4054% | 0.4054% | 0.4612% | 7.698x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ALLOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4924% | -0.6283% | 0.2134% | 0.913x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| MOVRUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3622% | -2.7635% | -7.7463% | 2.638x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| BEATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4387% | 0.1544% | 0.5687% | 1.474x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BEAMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3101% | 1.281% | 1.8027% | 38.091x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4208% | -1.0642% | -1.0424% | 0.504x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| ATOMUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2359% | -0.3535% | -0.1131% | 15.731x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| OGUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5075% | 0.3356% | 1.1209% | 1.169x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| STONKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1162% | 0.3827% | 0.3559% | 2.025x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARIAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1665% | 0.8604% | 0.0761% | 6.493x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.135% | -0.4038% | -0.1204% | 9.873x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| SENTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4011% | -0.8429% | 0.3382% | 0.344x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1395% | -0.2439% | 0.0381% | 0.157x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ELSAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1025% | 0.5525% | 0.689% | 0.135x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| UAIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6498% | 0.5047% | 0.4521% | 9.001x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MORPHOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4199% | -0.2618% | -0.1576% | 0.389x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| COMPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4417% | -0.3537% | -0.2653% | 74.316x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| QUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3638% | -0.368% | 0.246% | 0.978x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BIRBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6329% | 2.4076% | 2.1011% | 0.116x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PROMUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6859% | -1.1964% | -0.5045% | 20.539x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| POWERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1212% | 1.0092% | 2.3106% | 1.222x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ACTUSDT | LONG | 2026-12-11 05:03 | 43 | 16 | 1 | 43 / 60 | 71.67% | 6.1173%
| EVAAUSDT | LONG | 2026-12-11 04:31 | 42 | 18 | 0 | 42 / 60 | 70.0% | 37.6629%
| PEPEUSDT | LONG | 2026-12-11 16:54 | 42 | 17 | 1 | 42 / 60 | 70.0% | 3.2304%
| INITUSDT | LONG | 2026-12-13 13:39 | 41 | 19 | 0 | 41 / 60 | 68.33% | 18.1201%
| BTWUSDT | SHORT | 2026-12-13 21:09 | 19 | 41 | 0 | 41 / 60 | 68.33% | 3.9293%
| XLMUSDT | SHORT | 2026-12-11 13:29 | 19 | 40 | 1 | 40 / 60 | 66.67% | 1.5224%
| BARDUSDT | LONG | 2026-12-11 08:42 | 40 | 14 | 6 | 40 / 60 | 66.67% | 28.6458%
| DOODUSDT | LONG | 2026-12-12 09:05 | 40 | 18 | 2 | 40 / 60 | 66.67% | 9.2671%
| BTWUSDT | LONG | 2026-12-12 09:30 | 40 | 20 | 0 | 40 / 60 | 66.67% | 10.7805%
| POWERUSDT | LONG | 2026-12-12 10:58 | 40 | 20 | 0 | 40 / 60 | 66.67% | 8.1785%
| DOODUSDT | LONG | 2026-12-12 09:05 | 40 | 18 | 2 | 40 / 60 | 66.67% | 9.2671%
| ARIAUSDT | SHORT | 2026-12-12 17:28 | 17 | 40 | 3 | 40 / 60 | 66.67% | 3.5372%
| INITUSDT | SHORT | 2026-12-14 02:44 | 20 | 40 | 0 | 40 / 60 | 66.67% | 16.2409%
| STRKUSDT | LONG | 2026-12-14 02:07 | 40 | 20 | 0 | 40 / 60 | 66.67% | 4.5535%
| SKYAIUSDT | LONG | 2026-12-13 14:25 | 40 | 19 | 1 | 40 / 60 | 66.67% | 9.5991%
| ACTUSDT | SHORT | 2026-12-11 08:18 | 19 | 39 | 2 | 39 / 60 | 65.0% | 6.5979%
| TNSRUSDT | LONG | 2026-12-13 00:04 | 39 | 18 | 3 | 39 / 60 | 65.0% | 21.2102%
| INITUSDT | LONG | 2026-12-13 11:12 | 39 | 20 | 1 | 39 / 60 | 65.0% | 4.1267%
| RIVERUSDT | LONG | 2026-12-11 13:36 | 38 | 20 | 2 | 38 / 60 | 63.33% | 13.8249%
| PROSUSDT | LONG | 2026-12-11 10:50 | 38 | 22 | 0 | 38 / 60 | 63.33% | -2.2158%
| MARSCOINUSDT | LONG | 2026-12-11 10:45 | 38 | 19 | 3 | 38 / 60 | 63.33% | 13.9024%
| ALLOUSDT | LONG | 2026-12-11 10:02 | 38 | 18 | 4 | 38 / 60 | 63.33% | 2.6582%
| ELSAUSDT | LONG | 2026-12-11 08:36 | 38 | 19 | 3 | 38 / 60 | 63.33% | 4.3356%
| PIEVERSEUSDT | SHORT | 2026-12-12 11:04 | 21 | 38 | 1 | 38 / 60 | 63.33% | 2.5983%
| SKYAIUSDT | LONG | 2026-12-12 09:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 4.7373%
| KITEUSDT | SHORT | 2026-12-12 03:16 | 21 | 38 | 1 | 38 / 60 | 63.33% | 10.2006%
| INITUSDT | LONG | 2026-12-12 17:56 | 38 | 20 | 2 | 38 / 60 | 63.33% | 3.7847%
| BTCUSDT | SHORT | 2026-12-14 03:20 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3155%
| INITUSDT | SHORT | 2026-12-14 01:08 | 22 | 38 | 0 | 38 / 60 | 63.33% | 6.7659%
| SKYAIUSDT | SHORT | 2026-12-13 07:33 | 20 | 38 | 2 | 38 / 60 | 63.33% | 4.3586%
| BRUSDT | LONG | 2026-12-14 16:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 2.3783%
| SHELLUSDT | SHORT | 2026-12-11 09:20 | 22 | 37 | 1 | 37 / 60 | 61.67% | 6.4896%
| SHELLUSDT | LONG | 2026-12-11 15:22 | 37 | 22 | 1 | 37 / 60 | 61.67% | 13.198%
| TAGUSDT | LONG | 2026-12-11 04:11 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.2262%
| OPNUSDT | LONG | 2026-12-11 08:07 | 37 | 15 | 8 | 37 / 60 | 61.67% | 8.2413%
| UBUSDT | SHORT | 2026-12-12 05:39 | 22 | 37 | 1 | 37 / 60 | 61.67% | 10.881%
| ETHUSDT | SHORT | 2026-12-14 03:23 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.1675%
| INITUSDT | LONG | 2026-12-13 12:39 | 37 | 23 | 0 | 37 / 60 | 61.67% | 7.0699%
| NEARUSDT | SHORT | 2026-12-13 06:22 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.1748%
| ENAUSDT | LONG | 2026-12-14 01:41 | 37 | 21 | 2 | 37 / 60 | 61.67% | 3.0125%
| SKYAIUSDT | LONG | 2026-12-14 02:18 | 37 | 17 | 6 | 37 / 60 | 61.67% | 2.0838%
| SAPIENUSDT | LONG | 2026-12-14 02:15 | 37 | 22 | 1 | 37 / 60 | 61.67% | 4.4427%
| ZESTUSDT | LONG | 2026-12-09 13:59 | 36 | 21 | 3 | 36 / 60 | 60.0% | 4.2461%
| ETHUSDT | SHORT | 2026-12-11 05:21 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.6744%
| SOLUSDT | LONG | 2026-12-11 00:38 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.5693%
| ATUSDT | LONG | 2026-12-11 07:30 | 36 | 21 | 3 | 36 / 60 | 60.0% | 30.4433%
| WOOUSDT | SHORT | 2026-12-11 06:33 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.963%
| XLMUSDT | LONG | 2026-12-11 03:41 | 36 | 20 | 4 | 36 / 60 | 60.0% | 3.4586%
| CAPUSDT | LONG | 2026-12-11 13:27 | 36 | 19 | 5 | 36 / 60 | 60.0% | 3.5809%
| LINKUSDT | LONG | 2026-12-11 16:57 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.3805%
| TAOUSDT | LONG | 2026-12-11 16:56 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.7644%
| TAGUSDT | LONG | 2026-12-11 05:20 | 36 | 23 | 1 | 36 / 60 | 60.0% | 10.8569%
| SYNUSDT | LONG | 2026-12-11 12:08 | 36 | 21 | 3 | 36 / 60 | 60.0% | 9.7386%
| FFUSDT | LONG | 2026-12-11 13:04 | 36 | 24 | 0 | 36 / 60 | 60.0% | 6.0022%
| BLESSUSDT | LONG | 2026-12-11 06:03 | 36 | 22 | 2 | 36 / 60 | 60.0% | 2.0882%
| AXISUSDT | LONG | 2026-12-11 01:21 | 36 | 23 | 1 | 36 / 60 | 60.0% | 6.0073%
| ERAUSDT | LONG | 2026-12-11 14:52 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.5718%
| MAGMAUSDT | LONG | 2026-12-11 12:35 | 36 | 15 | 9 | 36 / 60 | 60.0% | 2.9212%
| BTCUSDT | LONG | 2026-12-12 19:31 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.0695%
| BTCUSDT | LONG | 2026-12-12 21:29 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.3972%
| ZECUSDT | LONG | 2026-12-13 00:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.4412%
| HYPEUSDT | LONG | 2026-12-12 04:26 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.8407%
| KITEUSDT | LONG | 2026-12-12 11:37 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.415%
| KITEUSDT | LONG | 2026-12-12 17:02 | 36 | 21 | 3 | 36 / 60 | 60.0% | 0.1814%
| 龙虾USDT | SHORT | 2026-12-12 10:39 | 20 | 36 | 4 | 36 / 60 | 60.0% | 3.7072%
| BLESSUSDT | LONG | 2026-12-12 19:05 | 36 | 19 | 5 | 36 / 60 | 60.0% | 3.1016%
| FARTCOINUSDT | LONG | 2026-12-12 16:09 | 36 | 17 | 7 | 36 / 60 | 60.0% | 1.1632%
| TRUSTUSDT | LONG | 2026-12-12 09:11 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.2718%
| ZECUSDT | LONG | 2026-12-14 01:41 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.1821%
| INITUSDT | LONG | 2026-12-13 14:59 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.8576%
| BTWUSDT | SHORT | 2026-12-14 00:03 | 23 | 36 | 1 | 36 / 60 | 60.0% | 1.9061%
| PEPEUSDT | LONG | 2026-12-13 13:10 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.1091%
| PEPEUSDT | LONG | 2026-12-14 00:08 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.7217%
| FIGHTUSDT | LONG | 2026-12-13 12:53 | 36 | 23 | 1 | 36 / 60 | 60.0% | 3.8719%
| ENAUSDT | LONG | 2026-12-13 17:28 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.0444%
| ARBUSDT | LONG | 2026-12-14 01:24 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.0314%
| PIEVERSEUSDT | LONG | 2026-12-13 16:50 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.1261%
| ACTUSDT | LONG | 2026-12-14 03:42 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.5715%
| XPLUSDT | LONG | 2026-12-13 21:32 | 36 | 24 | 0 | 36 / 60 | 60.0% | 5.1781%
| BRUSDT | LONG | 2026-12-14 17:08 | 36 | 24 | 0 | 36 / 60 | 60.0% | 8.6658%
| BIGTIMEUSDT | LONG | 2026-12-15 00:01 | 36 | 21 | 3 | 36 / 60 | 60.0% | 7.4016%
| ARIAUSDT | SHORT | 2026-12-10 01:49 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.6897%
| IDOLUSDT | LONG | 2026-12-09 18:11 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.9666%
| SHELLUSDT | LONG | 2026-12-10 14:40 | 35 | 25 | 0 | 35 / 60 | 58.33% | 8.5572%
| SHELLUSDT | SHORT | 2026-12-11 00:00 | 22 | 35 | 3 | 35 / 60 | 58.33% | 4.0259%
| BTWUSDT | LONG | 2026-12-11 02:23 | 35 | 25 | 0 | 35 / 60 | 58.33% | 9.7403%
| EVAAUSDT | LONG | 2026-12-11 00:52 | 35 | 23 | 2 | 35 / 60 | 58.33% | 2.6773%
| NEARUSDT | SHORT | 2026-12-10 22:37 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.2257%
| NEARUSDT | LONG | 2026-12-11 00:15 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.7231%
| NEARUSDT | LONG | 2026-12-11 08:29 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.4924%
| SHELLUSDT | SHORT | 2026-12-11 00:00 | 22 | 35 | 3 | 35 / 60 | 58.33% | 4.0259%
| ALGOUSDT | SHORT | 2026-12-10 22:30 | 23 | 35 | 2 | 35 / 60 | 58.33% | 3.0909%
| ALGOUSDT | LONG | 2026-12-11 14:23 | 35 | 22 | 3 | 35 / 60 | 58.33% | 3.7773%
| PROSUSDT | LONG | 2026-12-11 09:42 | 35 | 25 | 0 | 35 / 60 | 58.33% | 23.9908%
| WOOUSDT | LONG | 2026-12-11 14:33 | 35 | 23 | 2 | 35 / 60 | 58.33% | -2.6003%
| IOTXUSDT | SHORT | 2026-12-11 08:18 | 24 | 35 | 1 | 35 / 60 | 58.33% | 2.1758%
| XLMUSDT | SHORT | 2026-12-11 07:17 | 24 | 35 | 1 | 35 / 60 | 58.33% | 1.6551%
| XLMUSDT | SHORT | 2026-12-11 08:18 | 24 | 35 | 1 | 35 / 60 | 58.33% | 1.4291%
| CAPUSDT | LONG | 2026-12-11 14:54 | 35 | 25 | 0 | 35 / 60 | 58.33% | 8.3845%
| CAPUSDT | LONG | 2026-12-11 15:54 | 35 | 25 | 0 | 35 / 60 | 58.33% | 4.8731%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 8 | RED | 23 | No |
| 1000BONKUSDT | 43 | RED | 3 | No |
| 1000SATSUSDT | 33 | GREEN | 7 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 43 | RED | 24 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 31 | RED | 27 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 43 | GREEN | 12 | No |
| AEONUSDT | 20 | GREEN | 3 | No |
| AEROUSDT | 43 | RED | 8 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 43 | RED | 29 | No |
| ALGOUSDT | 43 | GREEN | 24 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 43 | RED | 27 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 40 | RED | 15 | No |
| APEUSDT | 31 | GREEN | 6 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 38 | GREEN | 11 | No |
| APTUSDT | 43 | RED | 28 | No |
| ARBUSDT | 43 | GREEN | 31 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 43 | RED | 8 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 4 | RED | 6 | No |
| ARTYUSDT | 20 | RED | 43 | Yes |
| ARUSDT | 40 | GREEN | 4 | No |
| ARXUSDT | 33 | RED | 16 | No |
| ASTERUSDT | 43 | RED | 25 | No |
| ATOMUSDT | 43 | RED | 18 | No |
| ATUSDT | 21 | GREEN | 18 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 43 | RED | 17 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 7 | RED | 26 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 32 | RED | 18 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 17 | GREEN | 7 | No |
| BARDUSDT | 20 | GREEN | 20 | No |
| BASEDUSDT | 7 | RED | 5 | No |
| BATUSDT | 16 | RED | 15 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 43 | GREEN | 31 | No |
| BEAMUSDT | 36 | GREEN | 12 | No |
| BEATUSDT | 41 | RED | 12 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 43 | GREEN | 10 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 26 | RED | 29 | No |
| BILLUSDT | 21 | GREEN | 10 | No |
| BIOUSDT | 8 | RED | 11 | No |
| BIRBUSDT | 22 | GREEN | 26 | No |
| BLESSUSDT | 43 | GREEN | 22 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 43 | RED | 33 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 27 | GREEN | 32 | No |
| BSBUSDT | 31 | RED | 17 | No |
| BSVUSDT | 15 | RED | 2 | No |
| BTCUSDT | 43 | RED | 32 | Yes |
| BTWUSDT | 43 | RED | 32 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 24 | GREEN | 20 | No |
| CCUSDT | 1 | GREEN | 4 | No |
| CFGUSDT | 37 | GREEN | 30 | No |
| CFXUSDT | 20 | GREEN | 32 | No |
| CHILLGUYUSDT | 2 | GREEN | 16 | No |
| CHIPUSDT | 41 | RED | 18 | No |
| CKBUSDT | 31 | GREEN | 24 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 29 | GREEN | 3 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 39 | RED | 14 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 13 | RED | 9 | No |
| CRVUSDT | 43 | RED | 18 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 43 | GREEN | 20 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 24 | GREEN | 15 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 38 | RED | 7 | No |
| DATAUSDT | 8 | GREEN | 25 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 43 | GREEN | 28 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 25 | RED | 12 | No |
| DOTUSDT | 43 | RED | 10 | No |
| DYMUSDT | 7 | RED | 11 | No |
| EDGEUSDT | 16 | RED | 5 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 29 | RED | 8 | No |
| ELICEUSDT | 19 | RED | 4 | No |
| ELSAUSDT | 42 | GREEN | 23 | Yes |
| ENAUSDT | 43 | GREEN | 31 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 38 | RED | 5 | No |
| ERAUSDT | 39 | GREEN | 27 | No |
| ESPUSDT | 24 | GREEN | 12 | No |
| ETCUSDT | 43 | RED | 15 | No |
| ETHFIUSDT | 43 | GREEN | 7 | No |
| ETHUSDT | 43 | RED | 34 | No |
| EULUSDT | 31 | RED | 10 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 43 | GREEN | 30 | No |
| FARTCOINUSDT | 43 | RED | 22 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 43 | RED | 13 | No |
| FFUSDT | 36 | GREEN | 20 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 31 | GREEN | 36 | No |
| FILUSDT | 43 | RED | 26 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 38 | RED | 11 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| FORMUSDT | 2 | RED | 5 | No |
| GALAUSDT | 43 | RED | 9 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 9 | RED | 10 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 19 | GREEN | 11 | No |
| GRAMUSDT | 43 | RED | 13 | No |
| GRASSUSDT | 43 | RED | 4 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 39 | RED | 4 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 38 | GREEN | 8 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 43 | RED | 21 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 32 | GREEN | 12 | No |
| HYPEUSDT | 43 | GREEN | 34 | No |
| ICNTUSDT | 43 | GREEN | 31 | No |
| ICPUSDT | 43 | GREEN | 12 | No |
| IDOLUSDT | 43 | GREEN | 28 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 43 | RED | 30 | Yes |
| INJUSDT | 43 | RED | 27 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 12 | RED | 29 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 22 | GREEN | 3 | No |
| JCTUSDT | 43 | GREEN | 12 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 10 | RED | 19 | No |
| JSTUSDT | 15 | RED | 16 | No |
| JTOUSDT | 42 | RED | 24 | No |
| JUPUSDT | 43 | RED | 30 | No |
| KAIAUSDT | 19 | GREEN | 24 | No |
| KAITOUSDT | 42 | GREEN | 7 | No |
| KASUSDT | 43 | RED | 9 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 33 | GREEN | 21 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 43 | RED | 31 | No |
| LAUSDT | 12 | GREEN | 19 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 43 | RED | 5 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 43 | GREEN | 25 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 43 | GREEN | 21 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 30 | GREEN | 6 | No |
| LTCUSDT | 43 | RED | 29 | No |
| LUMIAUSDT | 4 | RED | 2 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 16 | RED | 9 | No |
| MAGICUSDT | 28 | RED | 13 | No |
| MAGMAUSDT | 37 | GREEN | 15 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 27 | GREEN | 35 | No |
| MARSCOINUSDT | 43 | RED | 20 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 32 | GREEN | 8 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 23 | GREEN | 28 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 30 | RED | 15 | No |
| MEUSDT | 27 | RED | 10 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 3 | RED | 33 | No |
| MMTUSDT | 43 | RED | 11 | No |
| MONUSDT | 43 | GREEN | 23 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 39 | GREEN | 4 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 39 | GREEN | 7 | No |
| MUSDT | 26 | GREEN | 3 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 40 | RED | 14 | No |
| NEARUSDT | 43 | GREEN | 32 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 28 | GREEN | 5 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 39 | GREEN | 14 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 13 | RED | 9 | No |
| NOTUSDT | 4 | GREEN | 8 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 3 | GREEN | 3 | No |
| ONDOUSDT | 43 | RED | 26 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 37 | GREEN | 14 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 43 | RED | 11 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 33 | GREEN | 9 | No |
| OUSDT | 34 | GREEN | 35 | No |
| PARTIUSDT | 18 | GREEN | 9 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 40 | RED | 14 | No |
| PENGUUSDT | 43 | GREEN | 25 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 43 | RED | 33 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 43 | RED | 32 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 43 | GREEN | 35 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 30 | GREEN | 7 | No |
| PNUTUSDT | 19 | GREEN | 15 | No |
| POLUSDT | 40 | RED | 12 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 43 | RED | 29 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 41 | GREEN | 36 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 40 | RED | 10 | No |
| PROSUSDT | 29 | GREEN | 23 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 43 | RED | 25 | No |
| PYTHUSDT | 43 | RED | 6 | No |
| QNTUSDT | 43 | GREEN | 24 | No |
| QUSDT | 36 | RED | 9 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 39 | RED | 19 | No |
| RAYUSDT | 43 | RED | 10 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| RENDERUSDT | 43 | RED | 21 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 13 | RED | 4 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 43 | GREEN | 25 | No |
| ROBOUSDT | 5 | RED | 5 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 36 | RED | 8 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 43 | RED | 21 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 28 | GREEN | 27 | No |
| SEIUSDT | 43 | RED | 14 | No |
| SENTUSDT | 30 | GREEN | 26 | No |
| SHELLUSDT | 14 | GREEN | 24 | No |
| SHIBUSDT | 43 | RED | 15 | No |
| SIRENUSDT | 23 | RED | 5 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 43 | GREEN | 26 | No |
| SKYUSDT | 38 | RED | 16 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 43 | RED | 31 | No |
| SOMIUSDT | 6 | GREEN | 8 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 36 | RED | 6 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 31 | GREEN | 16 | No |
| STRKUSDT | 43 | RED | 36 | No |
| STXUSDT | 43 | GREEN | 4 | No |
| SUIUSDT | 43 | RED | 30 | No |
| SUSDT | 23 | GREEN | 7 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 27 | GREEN | 15 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 25 | RED | 15 | No |
| TAIKOUSDT | 4 | RED | 33 | No |
| TAOUSDT | 43 | RED | 34 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 43 | GREEN | 9 | No |
| TLMUSDT | 7 | RED | 6 | No |
| TNSRUSDT | 7 | RED | 20 | No |
| TOWNSUSDT | 2 | GREEN | 13 | No |
| TRBUSDT | 32 | RED | 3 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 43 | RED | 27 | No |
| TRUSTUSDT | 14 | GREEN | 18 | No |
| TRXUSDT | 43 | GREEN | 14 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 39 | GREEN | 20 | No |
| UBUSDT | 33 | GREEN | 10 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 37 | GREEN | 14 | No |
| UNIUSDT | 43 | GREEN | 22 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 13 | RED | 4 | No |
| USELESSUSDT | 43 | RED | 21 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 31 | GREEN | 12 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 43 | RED | 5 | No |
| VVVUSDT | 43 | GREEN | 23 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 6 | GREEN | 18 | No |
| WIFUSDT | 43 | RED | 14 | No |
| WLDUSDT | 43 | RED | 25 | No |
| WLFIUSDT | 43 | GREEN | 16 | No |
| WOOUSDT | 21 | RED | 13 | No |
| WUSDT | 14 | RED | 9 | No |
| XANUSDT | 23 | GREEN | 11 | No |
| XLMUSDT | 43 | RED | 25 | No |
| XMRUSDT | 43 | GREEN | 29 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 43 | RED | 24 | No |
| XRPUSDT | 43 | GREEN | 31 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 22 | RED | 22 | No |
| ZBTUSDT | 6 | GREEN | 12 | No |
| ZECUSDT | 43 | GREEN | 30 | No |
| ZENUSDT | 37 | RED | 14 | No |
| ZESTUSDT | 12 | GREEN | 12 | No |
| ZETAUSDT | 31 | RED | 29 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 36 | RED | 3 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 43 | RED | 21 | No |
| 牛来USDT | 39 | RED | 2 | No |
| 龙虾USDT | 43 | RED | 11 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4696 |
| $1m–$10m 24h futures turnover | 50 | 4997 |
| $10m–$100m 24h futures turnover | 13 | 1229 |
| $100m+ 24h futures turnover | 2 | 555 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7877; negative outcomes: 14929; flat: 0
- Win rate among scored outcomes: 34.5%
- Gross positive outcomes: 61240.409117 USDT
- Gross negative outcomes: 97690.986720 USDT
- Total estimated net after trading fees: -36450.577603 USDT
- Profit factor (gross gains / gross losses): 0.627
- Average winning outcome: 7.774585 USDT
- Average losing outcome: -6.543706 USDT
- Mean estimated net result: -27.81 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2550 | 925 | 1625 | -17.05 |
| breakout | 3369 | 1061 | 2308 | -24.70 |
| ema_volume | 16887 | 5891 | 10996 | -30.06 |

## Legacy Trader discussion records

Older trader discussion records, if present in the repository, are historical and unverified. The Bitget-only collector does not fetch, update or use them in research conclusions.

## Limitations

- The collector uses Bitget USDT perpetual market endpoints only. It samples the highest-turnover eligible contracts plus selected contracts from the current provisional four-band watchlist; market capitalisation is not inferred from ticker symbols.
- Bitget futures endpoints do not provide circulating market cap; this report groups coins by Bitget 24h futures turnover instead.
- GitHub scheduled runs may be delayed or skipped; cycles and timestamps show actual collection, not guaranteed continuous monitoring.
- Funding is not included in the automatic short-horizon net P&L. Fees are estimated from instrument metadata and may differ from the account's actual fee tier.
- Any ticker-only legacy outcomes are reference-price calculations and are kept separate from two-snapshot order-book shadow outcomes.
- Small samples, repeated signals, correlated coins and changing regimes can distort apparent performance.
- No Demo or Live orders were placed.

## Research files

- market_observations.jsonl — timestamped ticker/order-book summaries.
- candles_1m.jsonl — de-duplicated one-minute candles (local runtime file, not committed).
- trend_first_hour_backtest.jsonl — rolling 24-hour breakout trend starts and first-hour candle-colour counts.
- trend_early_window_backtest.jsonl — separate 5/10/15/20/30/60-minute candle-window measurements and continuation outcomes.
- trend_ignition.jsonl — per-cycle LONG/SHORT trend-development scores combining Bitget 1m candle structure, turnover acceleration and historical 5m open interest.
- shadow_experiments.jsonl — signals, partial entry/exit records, book-walk outcomes and unavailable evaluations.
- collection_errors.jsonl — Bitget API and processing failures.
