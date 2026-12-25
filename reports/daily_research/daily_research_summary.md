# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-24T21:50:38.771617+00:00
- Session ended UTC: not recorded
- Collector cycles: 248
- Distinct symbols observed: 226
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2495
- Watch-only RSI conditions (no entry): 5020
- Two-snapshot order-book shadow outcomes: 22485
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 21

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 812
- Breakout-based trend starts found: 12682 (LONG: 6311; SHORT: 6371)
- Average direction-matching candle share in first hour: 24.9%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 812
- Complete trend events with early-window measurements: 12682

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12682 | 39.2% | 6196/12682 (48.9%) | 0.0275% |
| 10 | 12682 | 31.1% | 6260/12682 (49.4%) | 0.0466% |
| 15 | 12682 | 28.7% | 6277/12682 (49.5%) | 0.0452% |
| 20 | 12682 | 27.4% | 6209/12682 (49.0%) | 0.0364% |
| 30 | 12682 | 26.1% | 6127/12682 (48.3%) | 0.0386% |
| 60 | 12682 | 24.9% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 204
- LONG/SHORT ignition candidates (score at least 4/7): 37
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| WLDUSDT | LONG | 8 / 7 | IGNITION_CANDIDATE | 0.4312% | 0.5495% | 0.4917% | 1.678x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| USELESSUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.5834% | 3.1459% | 4.1022% | 12.88x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2053% | 0.494% | 0.4904% | 2.717x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1353% | 0.5308% | 0.4009% | 0.708x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| NEARUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.0987% | 0.387% | 0.3974% | 0.9x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SUIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.0516% | 0.4659% | 0.4827% | 0.098x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.0752% | 0.6048% | 0.6307% | 0.451x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| APTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2003% | 0.3726% | 0.4285% | 0.72x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2532% | 0.3378% | 0.3898% | 0.032x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| EDGEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3481% | 0.5231% | -0.0525% | 4.348x | 1/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BRUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3013% | 0.8408% | 0.3573% | 9.345x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BIRBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2957% | 2.387% | 1.8392% | 0.514x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2549% | 1.0646% | 0.8664% | 1.748x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| HBARUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1914% | 0.4693% | 0.2768% | 1.474x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XMRUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4316% | 1.2159% | 1.0403% | 5.973x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1332% | 0.8798% | 2.2212% | 0.097x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2013% | 0.5048% | 0.6733% | 0.007x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RAYUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1346% | 0.3297% | 0.2626% | 4.195x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BABYUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4065% | 0.4065% | 1.1313% | 266.067x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SAPIENUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1719% | -0.1933% | -0.2161% | 0.021x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| WIFUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0864% | 0.2595% | 0.262% | 0.01x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MONUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.9524% | 0.8323% | -0.1207% | 60.52x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| RUNEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2078% | 0.542% | 0.6483% | 1.036x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2621% | 0.5587% | 0.3935% | 8.797x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BARDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1181% | 0.5931% | 0.3215% | 1.085x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BANUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.7265% | 1.7265% | 3.5978% | 15.326x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TOWNSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.9036% | -2.6627% | -2.1535% | 7.621x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| KAIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3375% | 0.3375% | 1.2506% | 2005.323x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1073% | 0.3225% | 0.3571% | 1.88x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SOLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.0621% | 0.3563% | 0.4228% | 1.525x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BTWUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8958% | 1.5292% | 3.3207% | 1.419x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LINKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0255% | 0.4876% | 0.4939% | 0.571x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.0129% | 0.1807% | 0.159% | 1.761x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FRAXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7197% | 0.5115% | 0.4038% | 3.867x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZILUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4488% | 0.9017% | -1.3055% | 0.509x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| PIEVERSEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5926% | 1.3436% | 1.3613% | 2.958x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4946% | 0.4201% | -0.0223% | 0.67x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| FFUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4435% | -0.397% | -0.1773% | 22.303x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ZROUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.2563% | 0.5003% | 0.4134% | 2.157x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| EGLDUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0782% | 0.9471% | 0.8775% | 0.832x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| HYPEUSDT | LONG | 2026-12-22 08:27 | 42 | 18 | 0 | 42 / 60 | 70.0% | 2.0457%
| ETHUSDT | LONG | 2026-12-22 08:25 | 41 | 19 | 0 | 41 / 60 | 68.33% | 1.482%
| SKYAIUSDT | LONG | 2026-12-22 01:36 | 41 | 19 | 0 | 41 / 60 | 68.33% | 32.4258%
| BTCUSDT | SHORT | 2026-12-22 23:29 | 19 | 41 | 0 | 41 / 60 | 68.33% | 1.2671%
| CAPUSDT | LONG | 2026-12-24 18:09 | 40 | 18 | 2 | 40 / 60 | 66.67% | 2.4931%
| IDOLUSDT | SHORT | 2026-12-21 12:34 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0632%
| SOLUSDT | LONG | 2026-12-22 08:25 | 39 | 19 | 2 | 39 / 60 | 65.0% | 1.1247%
| INITUSDT | SHORT | 2026-12-22 18:07 | 21 | 39 | 0 | 39 / 60 | 65.0% | 4.9941%
| BTWUSDT | SHORT | 2026-12-22 13:35 | 21 | 39 | 0 | 39 / 60 | 65.0% | 8.5703%
| ETHUSDT | SHORT | 2026-12-22 23:39 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.2637%
| HYPEUSDT | SHORT | 2026-12-23 00:05 | 20 | 39 | 1 | 39 / 60 | 65.0% | 1.2704%
| SKYAIUSDT | SHORT | 2026-12-23 05:04 | 21 | 39 | 0 | 39 / 60 | 65.0% | 4.5281%
| OUSDT | SHORT | 2026-12-23 03:03 | 19 | 39 | 2 | 39 / 60 | 65.0% | 8.458%
| TAOUSDT | SHORT | 2026-12-22 23:29 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.6433%
| BTWUSDT | SHORT | 2026-12-24 02:27 | 21 | 39 | 0 | 39 / 60 | 65.0% | 7.1604%
| ARBUSDT | LONG | 2026-12-24 07:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 4.1864%
| SENTUSDT | LONG | 2026-12-24 07:17 | 39 | 14 | 7 | 39 / 60 | 65.0% | 2.6843%
| IDOLUSDT | SHORT | 2026-12-21 11:33 | 21 | 38 | 1 | 38 / 60 | 63.33% | 6.3388%
| BTCUSDT | LONG | 2026-12-22 08:15 | 38 | 22 | 0 | 38 / 60 | 63.33% | 1.1093%
| SKYAIUSDT | SHORT | 2026-12-22 00:22 | 22 | 38 | 0 | 38 / 60 | 63.33% | 8.413%
| POWERUSDT | SHORT | 2026-12-22 19:30 | 22 | 38 | 0 | 38 / 60 | 63.33% | 8.5189%
| OUSDT | SHORT | 2026-12-22 18:40 | 20 | 38 | 2 | 38 / 60 | 63.33% | 8.5921%
| ENAUSDT | SHORT | 2026-12-22 23:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.5572%
| SKYAIUSDT | SHORT | 2026-12-24 19:27 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.1424%
| SKYAIUSDT | SHORT | 2026-12-24 20:50 | 21 | 38 | 1 | 38 / 60 | 63.33% | 0.2237%
| QUSDT | LONG | 2026-12-24 04:25 | 38 | 21 | 1 | 38 / 60 | 63.33% | 0.8881%
| FIGHTUSDT | SHORT | 2026-12-24 17:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 4.2019%
| IDOLUSDT | SHORT | 2026-12-21 13:34 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.3911%
| ETHUSDT | SHORT | 2026-12-22 11:55 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.3781%
| SOLUSDT | SHORT | 2026-12-22 04:36 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.9634%
| INITUSDT | SHORT | 2026-12-21 21:52 | 23 | 37 | 0 | 37 / 60 | 61.67% | 22.1113%
| SKYAIUSDT | LONG | 2026-12-22 07:18 | 37 | 23 | 0 | 37 / 60 | 61.67% | 7.8216%
| NEARUSDT | LONG | 2026-12-22 19:35 | 37 | 23 | 0 | 37 / 60 | 61.67% | 4.7815%
| POWERUSDT | LONG | 2026-12-22 03:36 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.5615%
| SUIUSDT | LONG | 2026-12-22 08:00 | 37 | 20 | 3 | 37 / 60 | 61.67% | 1.143%
| 龙虾USDT | LONG | 2026-12-22 10:50 | 37 | 22 | 1 | 37 / 60 | 61.67% | 2.0307%
| ALGOUSDT | LONG | 2026-12-22 10:36 | 37 | 21 | 2 | 37 / 60 | 61.67% | 1.9929%
| PIEVERSEUSDT | SHORT | 2026-12-22 13:37 | 19 | 37 | 4 | 37 / 60 | 61.67% | 3.2267%
| SOLUSDT | SHORT | 2026-12-23 00:29 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.2142%
| XRPUSDT | SHORT | 2026-12-22 23:49 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.8681%
| ARBUSDT | SHORT | 2026-12-23 01:36 | 20 | 37 | 3 | 37 / 60 | 61.67% | 2.1384%
| TOWNSUSDT | LONG | 2026-12-23 02:11 | 37 | 20 | 3 | 37 / 60 | 61.67% | 12.776%
| BSBUSDT | LONG | 2026-12-23 16:26 | 37 | 23 | 0 | 37 / 60 | 61.67% | 4.6364%
| BCHUSDT | SHORT | 2026-12-23 00:36 | 22 | 37 | 1 | 37 / 60 | 61.67% | 0.6833%
| MMTUSDT | LONG | 2026-12-24 01:00 | 37 | 17 | 6 | 37 / 60 | 61.67% | 4.2272%
| ICNTUSDT | SHORT | 2026-12-24 09:44 | 22 | 37 | 1 | 37 / 60 | 61.67% | 6.8037%
| OPGUSDT | LONG | 2026-12-24 13:18 | 37 | 20 | 3 | 37 / 60 | 61.67% | 9.621%
| ROBOUSDT | LONG | 2026-12-21 13:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 4.4903%
| ZECUSDT | LONG | 2026-12-22 08:46 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.3875%
| SOLUSDT | SHORT | 2026-12-22 11:44 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4028%
| INITUSDT | SHORT | 2026-12-22 10:00 | 24 | 36 | 0 | 36 / 60 | 60.0% | 42.8477%
| HYPEUSDT | SHORT | 2026-12-22 04:28 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.4485%
| HYPEUSDT | SHORT | 2026-12-22 11:49 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.5836%
| PEPEUSDT | SHORT | 2026-12-22 11:45 | 22 | 36 | 2 | 36 / 60 | 60.0% | 0.767%
| OUSDT | SHORT | 2026-12-22 13:23 | 20 | 36 | 4 | 36 / 60 | 60.0% | 3.4022%
| 龙虾USDT | LONG | 2026-12-22 01:12 | 36 | 22 | 2 | 36 / 60 | 60.0% | 10.2205%
| LINKUSDT | LONG | 2026-12-22 07:59 | 36 | 16 | 8 | 36 / 60 | 60.0% | 1.3826%
| BNBUSDT | LONG | 2026-12-22 07:59 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.9084%
| UNIUSDT | LONG | 2026-12-22 08:17 | 36 | 17 | 7 | 36 / 60 | 60.0% | 1.9524%
| TRUSTUSDT | SHORT | 2026-12-22 05:17 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.9177%
| PONSUSDT | SHORT | 2026-12-22 04:24 | 16 | 36 | 8 | 36 / 60 | 60.0% | 3.0279%
| BCHUSDT | SHORT | 2026-12-22 06:44 | 20 | 36 | 4 | 36 / 60 | 60.0% | 1.3775%
| MAGMAUSDT | LONG | 2026-12-22 11:33 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.519%
| ETHUSDT | SHORT | 2026-12-23 13:11 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.5616%
| ZECUSDT | SHORT | 2026-12-22 23:29 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.7787%
| SOLUSDT | SHORT | 2026-12-23 01:48 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.22%
| SOLUSDT | LONG | 2026-12-23 06:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.5301%
| HYPEUSDT | SHORT | 2026-12-23 01:32 | 23 | 36 | 1 | 36 / 60 | 60.0% | 1.3541%
| HYPEUSDT | LONG | 2026-12-23 06:24 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.7511%
| SKYAIUSDT | LONG | 2026-12-23 20:11 | 36 | 23 | 1 | 36 / 60 | 60.0% | 7.7537%
| DIAUSDT | LONG | 2026-12-23 06:50 | 36 | 24 | 0 | 36 / 60 | 60.0% | 26.9143%
| NEARUSDT | SHORT | 2026-12-22 23:41 | 22 | 36 | 2 | 36 / 60 | 60.0% | 1.7215%
| NEARUSDT | LONG | 2026-12-23 16:05 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.3535%
| BTWUSDT | LONG | 2026-12-23 03:38 | 36 | 24 | 0 | 36 / 60 | 60.0% | 9.1109%
| BTWUSDT | SHORT | 2026-12-23 07:45 | 24 | 36 | 0 | 36 / 60 | 60.0% | 8.4617%
| PEPEUSDT | SHORT | 2026-12-23 00:36 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.0019%
| WLDUSDT | SHORT | 2026-12-22 23:41 | 22 | 36 | 2 | 36 / 60 | 60.0% | 1.0556%
| WLDUSDT | LONG | 2026-12-23 17:47 | 36 | 23 | 1 | 36 / 60 | 60.0% | -2.2348%
| POWERUSDT | LONG | 2026-12-23 15:11 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.2632%
| STRKUSDT | SHORT | 2026-12-23 09:46 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.4736%
| BNBUSDT | SHORT | 2026-12-23 14:21 | 22 | 36 | 2 | 36 / 60 | 60.0% | 0.6199%
| XMRUSDT | SHORT | 2026-12-23 08:22 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.1243%
| FRAXUSDT | SHORT | 2026-12-23 20:09 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.5416%
| PIEVERSEUSDT | LONG | 2026-12-23 06:45 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.9101%
| FARTCOINUSDT | LONG | 2026-12-23 07:30 | 36 | 20 | 4 | 36 / 60 | 60.0% | 1.1028%
| SKYAIUSDT | SHORT | 2026-12-23 23:00 | 22 | 36 | 2 | 36 / 60 | 60.0% | 13.2188%
| DIAUSDT | SHORT | 2026-12-24 11:31 | 22 | 36 | 2 | 36 / 60 | 60.0% | 4.4243%
| FIGHTUSDT | SHORT | 2026-12-24 01:34 | 23 | 36 | 1 | 36 / 60 | 60.0% | 4.3358%
| FRAXUSDT | LONG | 2026-12-24 12:30 | 36 | 23 | 1 | 36 / 60 | 60.0% | 6.8438%
| POWERUSDT | SHORT | 2026-12-24 09:09 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.5428%
| TRUSTUSDT | LONG | 2026-12-24 15:48 | 36 | 21 | 3 | 36 / 60 | 60.0% | 6.2827%
| SOLUSDT | LONG | 2026-12-21 21:46 | 35 | 24 | 1 | 35 / 60 | 58.33% | 0.8368%
| HOMEUSDT | LONG | 2026-12-22 15:37 | 35 | 25 | 0 | 35 / 60 | 58.33% | 6.0919%
| INITUSDT | SHORT | 2026-12-22 04:03 | 25 | 35 | 0 | 35 / 60 | 58.33% | 30.0613%
| INITUSDT | SHORT | 2026-12-22 05:10 | 25 | 35 | 0 | 35 / 60 | 58.33% | 18.2329%
| HYPEUSDT | SHORT | 2026-12-22 16:06 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.133%
| NEARUSDT | LONG | 2026-12-22 08:27 | 35 | 23 | 2 | 35 / 60 | 58.33% | 2.3188%
| ENAUSDT | SHORT | 2026-12-22 11:37 | 25 | 35 | 0 | 35 / 60 | 58.33% | 1.4795%
| WLDUSDT | LONG | 2026-12-22 08:34 | 35 | 21 | 4 | 35 / 60 | 58.33% | 4.3727%
| BTWUSDT | LONG | 2026-12-22 16:05 | 35 | 25 | 0 | 35 / 60 | 58.33% | -4.6189%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 23 | GREEN | 7 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 88 | GREEN | 10 | No |
| 1000SATSUSDT | 68 | GREEN | 3 | No |
| 1000XECUSDT | 21 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 15 | GREEN | 4 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 87 | GREEN | 32 | No |
| ACEUSDT | 22 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 5 | RED | 12 | No |
| ADAUSDT | 87 | GREEN | 16 | No |
| AEONUSDT | 56 | GREEN | 8 | No |
| AEROUSDT | 88 | RED | 10 | No |
| AEVOUSDT | 16 | RED | 5 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 25 | No |
| AIXBTUSDT | 13 | GREEN | 6 | No |
| AKEUSDT | 87 | GREEN | 27 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 87 | GREEN | 34 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 88 | GREEN | 12 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 74 | GREEN | 16 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 73 | GREEN | 6 | No |
| APTUSDT | 87 | GREEN | 25 | No |
| ARBUSDT | 87 | GREEN | 35 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 57 | GREEN | 10 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 10 | RED | 3 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 83 | GREEN | 7 | No |
| ARXUSDT | 78 | GREEN | 8 | No |
| ASTERUSDT | 87 | GREEN | 19 | No |
| ATOMUSDT | 87 | GREEN | 14 | No |
| ATUSDT | 66 | GREEN | 9 | No |
| AUCTIONUSDT | 12 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 87 | GREEN | 30 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 61 | RED | 14 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 4 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 49 | GREEN | 6 | No |
| BABYUSDT | 46 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 67 | GREEN | 13 | No |
| BANUSDT | 47 | RED | 31 | No |
| BARDUSDT | 65 | GREEN | 11 | No |
| BASEDUSDT | 57 | GREEN | 19 | No |
| BATUSDT | 46 | RED | 10 | No |
| BBUSDT | 25 | GREEN | 10 | No |
| BCHUSDT | 87 | GREEN | 35 | No |
| BEAMUSDT | 76 | GREEN | 3 | No |
| BEATUSDT | 86 | GREEN | 7 | No |
| BERAUSDT | 50 | GREEN | 8 | No |
| BGBUSDT | 87 | RED | 10 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 53 | GREEN | 7 | No |
| BILLUSDT | 66 | RED | 7 | No |
| BIOUSDT | 49 | GREEN | 15 | No |
| BIRBUSDT | 72 | GREEN | 34 | No |
| BLESSUSDT | 87 | GREEN | 22 | No |
| BLURUSDT | 30 | GREEN | 3 | No |
| BNBUSDT | 87 | GREEN | 33 | No |
| BOMEUSDT | 47 | GREEN | 6 | No |
| BREVUSDT | 28 | GREEN | 13 | No |
| BRUSDT | 71 | GREEN | 11 | No |
| BSBUSDT | 76 | GREEN | 7 | No |
| BSVUSDT | 45 | RED | 4 | No |
| BTCUSDT | 87 | GREEN | 34 | Yes |
| BTWUSDT | 88 | RED | 33 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 25 | GREEN | 18 | No |
| CAPUSDT | 69 | GREEN | 40 | Yes |
| CATIUSDT | 10 | GREEN | 7 | No |
| CCUSDT | 21 | RED | 13 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CFGUSDT | 82 | GREEN | 2 | No |
| CFXUSDT | 70 | GREEN | 9 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 85 | GREEN | 18 | No |
| CHZUSDT | 20 | GREEN | 7 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 81 | RED | 9 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 43 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 70 | GREEN | 11 | No |
| COOKIEUSDT | 16 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 64 | RED | 1 | No |
| CROSSUSDT | 11 | RED | 21 | No |
| CROUSDT | 53 | RED | 2 | No |
| CRVUSDT | 87 | GREEN | 15 | No |
| CTRUSDT | 17 | GREEN | 8 | No |
| CTUSDT | 87 | GREEN | 5 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 21 | RED | 7 | No |
| CYSUSDT | 63 | RED | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 83 | GREEN | 5 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 20 | RED | 6 | No |
| DEXEUSDT | 42 | GREEN | 7 | No |
| DGAIUSDT | 34 | GREEN | 7 | No |
| DIAUSDT | 15 | GREEN | 26 | No |
| DOGEUSDT | 87 | GREEN | 34 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 21 | GREEN | 10 | No |
| DOSUSDT | 45 | GREEN | 6 | No |
| DOTUSDT | 87 | GREEN | 10 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 37 | GREEN | 19 | No |
| EDGEUSDT | 61 | GREEN | 9 | No |
| EGLDUSDT | 64 | GREEN | 18 | No |
| EIGENUSDT | 71 | GREEN | 12 | No |
| ELICEUSDT | 33 | GREEN | 3 | No |
| ELSAUSDT | 67 | GREEN | 8 | Yes |
| ENAUSDT | 87 | GREEN | 30 | No |
| ENSOUSDT | 26 | RED | 8 | No |
| ENSUSDT | 73 | RED | 13 | No |
| ERAUSDT | 49 | RED | 6 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 87 | GREEN | 22 | No |
| ETHFIUSDT | 87 | GREEN | 21 | No |
| ETHUSDT | 87 | GREEN | 35 | No |
| EULUSDT | 71 | RED | 5 | No |
| EURUSDUSDT | 17 | RED | 7 | No |
| EVAAUSDT | 87 | GREEN | 29 | No |
| FARTCOINUSDT | 87 | GREEN | 19 | No |
| FCXUSDT | 5 | GREEN | 5 | No |
| FETUSDT | 87 | GREEN | 18 | No |
| FFUSDT | 85 | GREEN | 12 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 81 | RED | 33 | No |
| FILUSDT | 87 | GREEN | 20 | No |
| FLOCKUSDT | 9 | GREEN | 13 | No |
| FLOKIUSDT | 83 | GREEN | 12 | No |
| FLUIDUSDT | 20 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 27 | RED | 13 | No |
| FOLKSUSDT | 38 | GREEN | 3 | No |
| FORMUSDT | 34 | RED | 14 | No |
| FRAXUSDT | 50 | RED | 31 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 88 | GREEN | 29 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 40 | GREEN | 6 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 54 | GREEN | 3 | No |
| GRAMUSDT | 87 | GREEN | 18 | No |
| GRASSUSDT | 88 | RED | 15 | No |
| GRIFFAINUSDT | 40 | GREEN | 5 | No |
| GRTUSDT | 21 | GREEN | 3 | No |
| GRVTUSDT | 64 | RED | 11 | No |
| GUSDT | 36 | GREEN | 25 | No |
| GWEIUSDT | 78 | GREEN | 26 | No |
| HAEDALUSDT | 33 | GREEN | 9 | No |
| HBARUSDT | 87 | GREEN | 23 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 46 | GREEN | 30 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 33 | GREEN | 15 | No |
| HUSDT | 41 | GREEN | 15 | No |
| HYPEUSDT | 87 | GREEN | 31 | No |
| ICNTUSDT | 87 | RED | 29 | No |
| ICPUSDT | 87 | GREEN | 13 | No |
| IDOLUSDT | 88 | GREEN | 37 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 29 | RED | 7 | No |
| INITUSDT | 87 | GREEN | 30 | Yes |
| INJUSDT | 87 | GREEN | 26 | No |
| INUSDT | 35 | GREEN | 6 | No |
| INXUSDT | 17 | RED | 4 | No |
| IOSTUSDT | 25 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 57 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 59 | GREEN | 15 | No |
| JASMYUSDT | 62 | RED | 7 | No |
| JCTUSDT | 82 | RED | 16 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 7 | RED | 4 | No |
| JOEUSDT | 35 | RED | 7 | No |
| JSTUSDT | 55 | GREEN | 11 | No |
| JTOUSDT | 87 | GREEN | 25 | No |
| JUPUSDT | 87 | GREEN | 16 | No |
| KAIAUSDT | 69 | GREEN | 4 | No |
| KAITOUSDT | 77 | GREEN | 13 | No |
| KASUSDT | 87 | GREEN | 12 | No |
| KATUSDT | 26 | GREEN | 12 | No |
| KAVAUSDT | 57 | GREEN | 10 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 14 | GREEN | 3 | No |
| KGENUSDT | 29 | GREEN | 29 | No |
| KITEUSDT | 78 | GREEN | 4 | No |
| KMNOUSDT | 20 | RED | 4 | No |
| KUAISHOUUSDT | 17 | RED | 8 | No |
| LABUSDT | 88 | GREEN | 6 | No |
| LAUSDT | 24 | GREEN | 13 | No |
| LAYERUSDT | 17 | GREEN | 13 | No |
| LDOUSDT | 87 | GREEN | 12 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 87 | RED | 28 | No |
| LISTAUSDT | 58 | RED | 19 | No |
| LITUSDT | 87 | GREEN | 16 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 74 | RED | 7 | No |
| LTCUSDT | 87 | GREEN | 28 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 31 | GREEN | 13 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 41 | RED | 20 | No |
| MAGMAUSDT | 77 | RED | 13 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 77 | GREEN | 13 | No |
| MARSCOINUSDT | 88 | GREEN | 8 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 72 | GREEN | 15 | No |
| MEMEUSDT | 69 | GREEN | 6 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 65 | GREEN | 15 | No |
| MEUSDT | 34 | GREEN | 15 | No |
| MEWUSDT | 10 | RED | 10 | No |
| MINAUSDT | 32 | RED | 6 | No |
| MIRAUSDT | 43 | RED | 15 | No |
| MMTUSDT | 87 | GREEN | 19 | No |
| MONUSDT | 87 | RED | 9 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 84 | GREEN | 7 | No |
| MOVEUSDT | 33 | GREEN | 15 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 2 | RED | 6 | No |
| MUBARAKUSDT | 83 | GREEN | 5 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | RED | 7 | No |
| NAORISUSDT | 67 | GREEN | 7 | No |
| NEARUSDT | 87 | GREEN | 31 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 63 | RED | 3 | No |
| NEOUSDT | 20 | GREEN | 7 | No |
| NIGHTUSDT | 83 | RED | 11 | No |
| NILUSDT | 18 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 49 | RED | 22 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 87 | GREEN | 25 | No |
| ONEUSDT | 29 | GREEN | 32 | No |
| ONGUSDT | 18 | RED | 15 | No |
| OPGUSDT | 82 | RED | 6 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 88 | RED | 24 | No |
| ORCAUSDT | 11 | GREEN | 2 | No |
| ORDERUSDT | 19 | GREEN | 5 | No |
| ORDIUSDT | 78 | GREEN | 9 | No |
| OUSDT | 84 | RED | 29 | Yes |
| PARTIUSDT | 63 | GREEN | 0 | No |
| PBRUSDT | 25 | GREEN | 4 | No |
| PENDLEUSDT | 85 | GREEN | 17 | No |
| PENGUUSDT | 87 | GREEN | 18 | No |
| PEOPLEUSDT | 56 | GREEN | 5 | No |
| PEPEUSDT | 87 | GREEN | 32 | Yes |
| PHAUSDT | 28 | GREEN | 6 | No |
| PIEVERSEUSDT | 87 | RED | 34 | No |
| PIPPINUSDT | 22 | RED | 14 | No |
| PIUSDT | 87 | GREEN | 17 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 65 | RED | 8 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 85 | GREEN | 11 | No |
| POLYXUSDT | 15 | RED | 24 | No |
| PONSUSDT | 87 | GREEN | 34 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 86 | GREEN | 25 | No |
| POWRUSDT | 10 | RED | 16 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 84 | GREEN | 20 | No |
| PROSUSDT | 77 | GREEN | 6 | No |
| PROVEUSDT | 17 | GREEN | 1 | No |
| PUMPUSDT | 87 | GREEN | 30 | No |
| PYTHUSDT | 87 | GREEN | 6 | No |
| QNTUSDT | 87 | GREEN | 30 | No |
| QUSDT | 63 | GREEN | 31 | No |
| RAREUSDT | 32 | RED | 4 | No |
| RAVEUSDT | 74 | GREEN | 11 | No |
| RAYUSDT | 88 | GREEN | 11 | No |
| RECALLUSDT | 17 | RED | 24 | No |
| REDUSDT | 30 | GREEN | 28 | No |
| RENDERUSDT | 87 | GREEN | 17 | No |
| RESOLVUSDT | 54 | GREEN | 10 | No |
| REUSDT | 53 | RED | 3 | No |
| REZUSDT | 25 | GREEN | 15 | No |
| RIVERUSDT | 88 | RED | 32 | No |
| ROBOUSDT | 40 | RED | 7 | No |
| RPLUSDT | 4 | RED | 5 | No |
| RUNEUSDT | 81 | GREEN | 12 | No |
| RVNUSDT | 25 | GREEN | 3 | No |
| SAHARAUSDT | 32 | GREEN | 8 | No |
| SANDUSDT | 87 | GREEN | 29 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 72 | RED | 5 | No |
| SEIUSDT | 87 | GREEN | 10 | No |
| SENTUSDT | 70 | GREEN | 11 | No |
| SHELLUSDT | 49 | GREEN | 16 | No |
| SHIBUSDT | 87 | GREEN | 17 | No |
| SIRENUSDT | 68 | RED | 13 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 20 | GREEN | 2 | No |
| SKYAIUSDT | 87 | RED | 35 | No |
| SKYUSDT | 77 | GREEN | 14 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 87 | GREEN | 33 | No |
| SOMIUSDT | 46 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 53 | GREEN | 5 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 45 | GREEN | 9 | No |
| SPKUSDT | 56 | RED | 20 | No |
| SPXUSDT | 25 | GREEN | 7 | No |
| SQDUSDT | 25 | RED | 5 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 76 | GREEN | 11 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 88 | GREEN | 31 | Yes |
| STXUSDT | 88 | GREEN | 12 | No |
| SUIUSDT | 87 | GREEN | 32 | No |
| SUPERUSDT | 5 | GREEN | 33 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 30 | RED | 8 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 31 | RED | 6 | No |
| TAGUSDT | 75 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 87 | GREEN | 27 | No |
| THETAUSDT | 28 | GREEN | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 87 | GREEN | 9 | No |
| TLMUSDT | 27 | RED | 9 | No |
| TNSRUSDT | 24 | GREEN | 18 | No |
| TOSHIUSDT | 10 | GREEN | 6 | No |
| TOWNSUSDT | 27 | RED | 4 | No |
| TRBUSDT | 74 | GREEN | 6 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 20 | RED | 7 | No |
| TRUMPUSDT | 87 | GREEN | 18 | No |
| TRUSTUSDT | 64 | GREEN | 20 | No |
| TRXUSDT | 87 | GREEN | 10 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | GREEN | 12 | No |
| UAIUSDT | 69 | GREEN | 26 | No |
| UBUSDT | 58 | GREEN | 13 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 81 | RED | 26 | No |
| UNIUSDT | 87 | GREEN | 27 | No |
| USDBRLUSDT | 26 | RED | 4 | No |
| USDJPYUSDT | 24 | RED | 3 | No |
| USELESSUSDT | 87 | GREEN | 24 | No |
| USUALUSDT | 27 | RED | 19 | No |
| USUSDT | 11 | GREEN | 7 | No |
| VANAUSDT | 71 | GREEN | 9 | No |
| VELVETUSDT | 45 | RED | 10 | No |
| VETUSDT | 50 | RED | 11 | No |
| VIRTUALUSDT | 87 | GREEN | 9 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 87 | GREEN | 28 | No |
| WAXPUSDT | 15 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 38 | GREEN | 8 | No |
| WIFUSDT | 87 | RED | 15 | No |
| WLDUSDT | 87 | GREEN | 31 | No |
| WLFIUSDT | 87 | GREEN | 17 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 64 | GREEN | 20 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 87 | RED | 30 | No |
| XMRUSDT | 87 | GREEN | 23 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 87 | RED | 20 | No |
| XRPUSDT | 87 | GREEN | 29 | Yes |
| XTZUSDT | 31 | GREEN | 20 | No |
| XVGUSDT | 25 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 62 | GREEN | 21 | No |
| ZBTUSDT | 26 | GREEN | 14 | No |
| ZECUSDT | 87 | GREEN | 33 | No |
| ZENUSDT | 80 | GREEN | 6 | No |
| ZESTUSDT | 43 | RED | 10 | No |
| ZETAUSDT | 81 | GREEN | 17 | No |
| ZILUSDT | 40 | RED | 27 | No |
| ZKCUSDT | 15 | GREEN | 16 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 86 | GREEN | 9 | No |
| ZORAUSDT | 11 | RED | 2 | No |
| ZROUSDT | 87 | GREEN | 21 | No |
| 牛来USDT | 83 | GREEN | 17 | No |
| 龙虾USDT | 83 | RED | 16 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4533 |
| $1m–$10m 24h futures turnover | 50 | 4931 |
| $10m–$100m 24h futures turnover | 16 | 1600 |
| $100m+ 24h futures turnover | 5 | 500 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6245; negative outcomes: 16240; flat: 0
- Win rate among scored outcomes: 27.8%
- Gross positive outcomes: 21164.529560 USDT
- Gross negative outcomes: 51664.632599 USDT
- Total estimated net after trading fees: -30500.103039 USDT
- Profit factor (gross gains / gross losses): 0.410
- Average winning outcome: 3.389036 USDT
- Average losing outcome: -3.181320 USDT
- Mean estimated net result: -23.98 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3318 | 929 | 2389 | -22.36 |
| breakout | 2685 | 635 | 2050 | -29.62 |
| ema_volume | 16482 | 4681 | 11801 | -23.39 |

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
