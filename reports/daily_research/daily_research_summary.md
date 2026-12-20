# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-20T19:33:15.691952+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 221
- Current Bitget turnover-watchlist contracts: 123
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2581
- Watch-only RSI conditions (no entry): 3791
- Two-snapshot order-book shadow outcomes: 23628
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 15320
- Checks meeting 40+ same-colour candles: 13

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 816
- Breakout-based trend starts found: 12683 (LONG: 6536; SHORT: 6147)
- Average direction-matching candle share in first hour: 26.0%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 816
- Complete trend events with early-window measurements: 12683

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12683 | 40.6% | 5860/12683 (46.2%) | -0.0283% |
| 10 | 12683 | 32.6% | 5960/12683 (47.0%) | -0.0221% |
| 15 | 12683 | 30.1% | 5891/12683 (46.4%) | -0.0298% |
| 20 | 12683 | 28.8% | 5845/12683 (46.1%) | -0.0344% |
| 30 | 12683 | 27.4% | 5870/12683 (46.3%) | -0.0266% |
| 60 | 12683 | 26.0% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 203
- LONG/SHORT ignition candidates (score at least 4/7): 13
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| APRUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.5596% | 1.7422% | 0.9058% | 2.755x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WOOUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.791% | -1.6797% | -1.1072% | 3.273x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| ALLOUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3919% | -0.7808% | -0.3322% | 1.533x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| FRAXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2607% | 0.7697% | 0.4113% | 0.249x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4157% | -0.3743% | -0.2761% | 0.345x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| GRIFFAINUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.9318% | -2.4859% | 0.7314% | 1.995x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4038% | 1.6626% | 1.4146% | 2.022x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| UNITASUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.8333% | -1.6529% | 4.337% | 0.012x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BRUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.8316% | -1.4171% | -0.941% | 21.302x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| INITUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5888% | -1.3045% | -0.9028% | 4.258x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| PEPEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2549% | 0.0295% | 0.2765% | 0.609x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| USELESSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.784% | -0.8139% | -0.9119% | 2.552x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ICPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2646% | 0.2646% | -0.3094% | 9.574x | 2/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| KASUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3259% | -0.4649% | -0.1836% | 2.074x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| BLESSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2096% | -0.5847% | -0.6192% | 0.182x | 2/1 | NO_CLEAR_OI_CONFIRMATION |
| FORMUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4946% | -0.4946% | -0.0497% | 32.961x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| PYTHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4561% | -0.2969% | 0.2051% | 4.033x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EDGEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0% | -0.5329% | 0.3075% | 2.698x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| NIGHTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1466% | 0.0735% | 0.349% | 8.051x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AXISUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.179% | -0.3574% | unavailable | 2.927x | 0/1 | OI_HISTORY_UNAVAILABLE |
| SEIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3537% | -0.3857% | -0.4771% | 4.967x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| DASHUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.2375% | 0.0681% | 0.6227% | 12.895x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BGBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0496% | 0.0331% | 0.0045% | 3.301x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RUNEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.325% | 0.2381% | 0.2418% | 7.81x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CTRUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1826% | -0.9063% | 0.4165% | 0.066x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| USUALUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3373% | -0.3373% | 0.542% | 1.222x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LABUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4589% | -0.964% | -0.4994% | 0.977x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| MAGICUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2543% | -0.5913% | -0.6634% | 2.529x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| MAGMAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1397% | -0.4447% | -0.2966% | 3.714x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| BTWUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -2.5545% | -8.164% | -9.2472% | 1.038x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| HYPEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.2072% | 0.0433% | 0.471% | 3.121x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| CYSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3465% | 1.3296% | 2.7911% | 1.411x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RESOLVUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.2428% | -0.9144% | 4.6823% | 0.916x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| POWERUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.634% | -1.3396% | -0.8775% | 0.7x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| BARDUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2367% | -0.3546% | -0.1411% | 0.601x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| TAOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0811% | 0.0058% | 0.3028% | 1.534x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0574% | -0.0861% | 0.0194% | 1.174x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| PROSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.716% | 0.4101% | -0.3647% | 1.145x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| PROMUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3086% | -1.3101% | -1.9953% | 0.045x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| FARTCOINUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3291% | -0.2396% | 0.5997% | 0.018x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| BLESSUSDT | LONG | 2026-12-18 00:10 | 42 | 18 | 0 | 42 / 60 | 70.0% | 33.7396%
| ALGOUSDT | SHORT | 2026-12-18 13:24 | 19 | 40 | 1 | 40 / 60 | 66.67% | 2.8922%
| PIEVERSEUSDT | LONG | 2026-12-17 19:16 | 40 | 20 | 0 | 40 / 60 | 66.67% | 3.5166%
| BANUSDT | SHORT | 2026-12-18 09:37 | 19 | 40 | 1 | 40 / 60 | 66.67% | 12.1867%
| LISTAUSDT | LONG | 2026-12-18 07:03 | 39 | 20 | 1 | 39 / 60 | 65.0% | 0.741%
| FRAXUSDT | LONG | 2026-12-17 21:34 | 39 | 21 | 0 | 39 / 60 | 65.0% | 5.254%
| PEPEUSDT | LONG | 2026-12-18 21:50 | 39 | 20 | 1 | 39 / 60 | 65.0% | 1.7958%
| LISTAUSDT | SHORT | 2026-12-19 02:15 | 21 | 39 | 0 | 39 / 60 | 65.0% | 10.0715%
| RIVERUSDT | LONG | 2026-12-19 01:50 | 39 | 17 | 4 | 39 / 60 | 65.0% | 13.4293%
| TAOUSDT | LONG | 2026-12-19 06:49 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.5144%
| BTWUSDT | SHORT | 2026-12-20 09:06 | 21 | 39 | 0 | 39 / 60 | 65.0% | 18.3881%
| BTCUSDT | SHORT | 2026-12-17 23:07 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.7722%
| ETHUSDT | SHORT | 2026-12-18 12:06 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3533%
| STRKUSDT | LONG | 2026-12-18 17:01 | 38 | 22 | 0 | 38 / 60 | 63.33% | 0.3827%
| BANUSDT | LONG | 2026-12-18 05:05 | 38 | 21 | 1 | 38 / 60 | 63.33% | 2.3363%
| LISTAUSDT | LONG | 2026-12-19 04:10 | 38 | 21 | 1 | 38 / 60 | 63.33% | 11.1248%
| FILUSDT | LONG | 2026-12-18 21:30 | 38 | 22 | 0 | 38 / 60 | 63.33% | 2.3736%
| ENAUSDT | LONG | 2026-12-19 20:53 | 38 | 20 | 2 | 38 / 60 | 63.33% | 6.3108%
| HYPEUSDT | SHORT | 2026-12-20 01:44 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3042%
| ZECUSDT | SHORT | 2026-12-18 08:04 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.0104%
| HYPEUSDT | LONG | 2026-12-18 03:31 | 37 | 21 | 2 | 37 / 60 | 61.67% | 0.3556%
| RIVERUSDT | LONG | 2026-12-18 07:38 | 37 | 20 | 3 | 37 / 60 | 61.67% | -0.8621%
| AKEUSDT | LONG | 2026-12-18 16:07 | 37 | 23 | 0 | 37 / 60 | 61.67% | 3.3032%
| PIEVERSEUSDT | LONG | 2026-12-18 08:01 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.8881%
| EVAAUSDT | LONG | 2026-12-18 12:01 | 37 | 19 | 4 | 37 / 60 | 61.67% | 4.782%
| BANUSDT | SHORT | 2026-12-18 10:45 | 21 | 37 | 2 | 37 / 60 | 61.67% | 3.4946%
| PIUSDT | LONG | 2026-12-18 14:19 | 37 | 22 | 1 | 37 / 60 | 61.67% | 2.1784%
| NMRUSDT | LONG | 2026-12-18 08:06 | 37 | 21 | 2 | 37 / 60 | 61.67% | 0.6319%
| FFUSDT | LONG | 2026-12-18 15:07 | 37 | 20 | 3 | 37 / 60 | 61.67% | 9.516%
| PROSUSDT | LONG | 2026-12-18 16:02 | 37 | 19 | 4 | 37 / 60 | 61.67% | 4.797%
| SKYAIUSDT | LONG | 2026-12-18 15:08 | 37 | 18 | 5 | 37 / 60 | 61.67% | 6.4535%
| BTCUSDT | SHORT | 2026-12-19 17:06 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.5416%
| HYPEUSDT | LONG | 2026-12-18 21:48 | 37 | 23 | 0 | 37 / 60 | 61.67% | 0.7609%
| OUSDT | SHORT | 2026-12-19 01:56 | 23 | 37 | 0 | 37 / 60 | 61.67% | 4.128%
| XMRUSDT | LONG | 2026-12-19 10:53 | 37 | 20 | 3 | 37 / 60 | 61.67% | 2.7959%
| FRAXUSDT | LONG | 2026-12-20 12:46 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.4911%
| ALGOUSDT | SHORT | 2026-12-20 11:47 | 21 | 37 | 2 | 37 / 60 | 61.67% | 1.503%
| PIEVERSEUSDT | SHORT | 2026-12-20 02:47 | 23 | 37 | 0 | 37 / 60 | 61.67% | 2.1033%
| TRUMPUSDT | LONG | 2026-12-20 13:09 | 37 | 22 | 1 | 37 / 60 | 61.67% | -0.3031%
| XMRUSDT | LONG | 2026-12-20 03:59 | 37 | 19 | 4 | 37 / 60 | 61.67% | 0.2249%
| IDOLUSDT | LONG | 2026-12-17 12:40 | 36 | 19 | 5 | 36 / 60 | 60.0% | 4.3026%
| BTCUSDT | LONG | 2026-12-18 06:01 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.0439%
| ETHUSDT | SHORT | 2026-12-17 23:14 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.7664%
| HYPEUSDT | SHORT | 2026-12-18 02:16 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.6181%
| OUSDT | LONG | 2026-12-17 19:13 | 36 | 24 | 0 | 36 / 60 | 60.0% | 11.4693%
| LISTAUSDT | LONG | 2026-12-18 10:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.9988%
| LISTAUSDT | LONG | 2026-12-18 16:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | -2.4998%
| ENAUSDT | SHORT | 2026-12-18 09:07 | 23 | 36 | 1 | 36 / 60 | 60.0% | 1.4449%
| FRAXUSDT | LONG | 2026-12-18 03:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.4235%
| NEARUSDT | SHORT | 2026-12-18 13:16 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4616%
| SIRENUSDT | LONG | 2026-12-17 21:26 | 36 | 19 | 5 | 36 / 60 | 60.0% | 7.4038%
| BCHUSDT | SHORT | 2026-12-18 12:50 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.1317%
| PONSUSDT | SHORT | 2026-12-17 19:48 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.2094%
| PONSUSDT | SHORT | 2026-12-17 23:00 | 21 | 36 | 3 | 36 / 60 | 60.0% | 3.9275%
| PONSUSDT | SHORT | 2026-12-18 05:56 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.0102%
| XMRUSDT | LONG | 2026-12-18 15:49 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.734%
| BEATUSDT | LONG | 2026-12-17 20:34 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.5%
| ETHUSDT | LONG | 2026-12-19 07:33 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.4941%
| ETHUSDT | SHORT | 2026-12-19 16:31 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.5927%
| PEPEUSDT | LONG | 2026-12-19 00:27 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.6605%
| PEPEUSDT | LONG | 2026-12-19 07:27 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.9329%
| ENAUSDT | LONG | 2026-12-18 20:53 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.865%
| EVAAUSDT | LONG | 2026-12-19 01:11 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.2108%
| BTWUSDT | SHORT | 2026-12-19 07:15 | 24 | 36 | 0 | 36 / 60 | 60.0% | 5.7619%
| PONSUSDT | LONG | 2026-12-19 00:34 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.1581%
| BIRBUSDT | LONG | 2026-12-19 07:23 | 36 | 13 | 11 | 36 / 60 | 60.0% | 2.7061%
| ZECUSDT | SHORT | 2026-12-20 09:48 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.1745%
| HYPEUSDT | LONG | 2026-12-20 00:29 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.018%
| HYPEUSDT | SHORT | 2026-12-20 09:36 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4154%
| NEARUSDT | LONG | 2026-12-19 21:05 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.8851%
| STRKUSDT | SHORT | 2026-12-20 10:01 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.0562%
| OUSDT | LONG | 2026-12-20 08:31 | 36 | 23 | 1 | 36 / 60 | 60.0% | -0.1807%
| ARBUSDT | LONG | 2026-12-20 02:34 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.6385%
| ALGOUSDT | LONG | 2026-12-20 16:33 | 36 | 20 | 4 | 36 / 60 | 60.0% | 3.0628%
| VETUSDT | SHORT | 2026-12-20 06:10 | 23 | 36 | 1 | 36 / 60 | 60.0% | 3.1591%
| AKEUSDT | SHORT | 2026-12-20 09:32 | 24 | 36 | 0 | 36 / 60 | 60.0% | 16.3015%
| PIEVERSEUSDT | SHORT | 2026-12-19 21:39 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.6567%
| EVAAUSDT | SHORT | 2026-12-20 15:01 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.082%
| INJUSDT | LONG | 2026-12-19 21:00 | 36 | 20 | 4 | 36 / 60 | 60.0% | 1.7626%
| FIGHTUSDT | LONG | 2026-12-20 12:48 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.4053%
| SOLUSDT | SHORT | 2026-12-18 01:20 | 24 | 35 | 1 | 35 / 60 | 58.33% | 1.1444%
| HYPEUSDT | LONG | 2026-12-18 04:32 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.3446%
| OUSDT | SHORT | 2026-12-18 00:04 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.5131%
| OUSDT | SHORT | 2026-12-18 07:38 | 25 | 35 | 0 | 35 / 60 | 58.33% | 7.0213%
| LISTAUSDT | LONG | 2026-12-18 04:53 | 35 | 21 | 4 | 35 / 60 | 58.33% | 1.3082%
| LISTAUSDT | LONG | 2026-12-18 05:59 | 35 | 22 | 3 | 35 / 60 | 58.33% | 2.2583%
| LISTAUSDT | LONG | 2026-12-18 11:19 | 35 | 25 | 0 | 35 / 60 | 58.33% | 5.3208%
| CAPUSDT | SHORT | 2026-12-17 20:59 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.6286%
| POWERUSDT | LONG | 2026-12-17 22:19 | 35 | 24 | 1 | 35 / 60 | 58.33% | -0.7634%
| ICNTUSDT | LONG | 2026-12-18 08:13 | 35 | 24 | 1 | 35 / 60 | 58.33% | 3.4032%
| FIGHTUSDT | LONG | 2026-12-18 04:50 | 35 | 24 | 1 | 35 / 60 | 58.33% | -0.6023%
| BTWUSDT | LONG | 2026-12-18 10:24 | 35 | 25 | 0 | 35 / 60 | 58.33% | 2.0289%
| AKEUSDT | LONG | 2026-12-18 07:43 | 35 | 24 | 1 | 35 / 60 | 58.33% | 4.0197%
| ALGOUSDT | LONG | 2026-12-18 14:44 | 35 | 24 | 1 | 35 / 60 | 58.33% | 1.5123%
| ARXUSDT | LONG | 2026-12-18 14:53 | 35 | 24 | 1 | 35 / 60 | 58.33% | 10.2336%
| LTCUSDT | LONG | 2026-12-18 16:42 | 35 | 20 | 5 | 35 / 60 | 58.33% | 0.0243%
| EVAAUSDT | SHORT | 2026-12-17 23:00 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.0476%
| XLMUSDT | LONG | 2026-12-17 21:47 | 35 | 23 | 2 | 35 / 60 | 58.33% | 0.156%
| XLMUSDT | SHORT | 2026-12-18 13:13 | 21 | 35 | 4 | 35 / 60 | 58.33% | 0.6819%
| BCHUSDT | SHORT | 2026-12-18 09:01 | 19 | 35 | 6 | 35 / 60 | 58.33% | 0.9425%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 19 | GREEN | 3 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 69 | GREEN | 6 | No |
| 1000SATSUSDT | 54 | GREEN | 6 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 69 | RED | 20 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 69 | GREEN | 16 | No |
| AEONUSDT | 42 | GREEN | 5 | No |
| AEROUSDT | 69 | GREEN | 24 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 69 | GREEN | 29 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 69 | RED | 30 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 69 | RED | 18 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 60 | RED | 4 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 55 | RED | 27 | No |
| APTUSDT | 69 | RED | 16 | No |
| ARBUSDT | 69 | GREEN | 27 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 33 | GREEN | 3 | Yes |
| ARUSDT | 64 | RED | 7 | No |
| ARXUSDT | 59 | GREEN | 13 | No |
| ASTERUSDT | 69 | GREEN | 15 | No |
| ATOMUSDT | 69 | RED | 14 | No |
| ATUSDT | 47 | RED | 9 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 69 | GREEN | 18 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 16 | GREEN | 2 | No |
| AXISUSDT | 42 | GREEN | 5 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 29 | GREEN | 9 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 48 | GREEN | 20 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 46 | GREEN | 13 | No |
| BASEDUSDT | 33 | GREEN | 13 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 69 | RED | 26 | No |
| BEAMUSDT | 62 | RED | 5 | No |
| BEATUSDT | 67 | RED | 15 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 69 | GREEN | 7 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 33 | GREEN | 11 | No |
| BILLUSDT | 47 | RED | 10 | No |
| BIOUSDT | 30 | GREEN | 11 | No |
| BIRBUSDT | 48 | GREEN | 21 | No |
| BLESSUSDT | 69 | GREEN | 28 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 69 | GREEN | 29 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 53 | RED | 12 | No |
| BSBUSDT | 51 | RED | 19 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 69 | RED | 32 | Yes |
| BTWUSDT | 69 | GREEN | 30 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 50 | GREEN | 16 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 63 | GREEN | 12 | No |
| CFXUSDT | 46 | GREEN | 9 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 67 | RED | 12 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 57 | RED | 25 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 34 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 46 | GREEN | 8 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 60 | RED | 1 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 34 | RED | 3 | No |
| CRVUSDT | 69 | GREEN | 10 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 8 | GREEN | 26 | No |
| CTUSDT | 69 | RED | 7 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 45 | GREEN | 32 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 64 | GREEN | 10 | No |
| DATAUSDT | 29 | GREEN | 3 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 21 | GREEN | 0 | No |
| DOGEUSDT | 69 | RED | 26 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 69 | GREEN | 5 | No |
| DYMUSDT | 27 | GREEN | 11 | No |
| EDGEUSDT | 42 | RED | 12 | No |
| EGLDUSDT | 42 | GREEN | 26 | No |
| EIGENUSDT | 52 | GREEN | 11 | No |
| ELICEUSDT | 29 | RED | 6 | No |
| ELSAUSDT | 67 | RED | 11 | Yes |
| ENAUSDT | 69 | GREEN | 29 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 64 | GREEN | 3 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 69 | RED | 20 | No |
| ETHFIUSDT | 69 | GREEN | 17 | No |
| ETHUSDT | 69 | RED | 31 | No |
| EULUSDT | 52 | GREEN | 2 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 69 | GREEN | 33 | No |
| FARTCOINUSDT | 69 | GREEN | 22 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 69 | RED | 15 | No |
| FFUSDT | 62 | GREEN | 10 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 57 | GREEN | 34 | No |
| FILUSDT | 69 | GREEN | 14 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 64 | RED | 18 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 10 | GREEN | 2 | No |
| FRAXUSDT | 26 | GREEN | 26 | No |
| GALAUSDT | 69 | GREEN | 10 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 21 | GREEN | 15 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 39 | GREEN | 1 | No |
| GRAMUSDT | 69 | GREEN | 8 | No |
| GRASSUSDT | 69 | RED | 4 | No |
| GRIFFAINUSDT | 16 | RED | 21 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 59 | GREEN | 5 | No |
| GUSDT | 26 | GREEN | 8 | No |
| GWEIUSDT | 58 | GREEN | 9 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 69 | RED | 19 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 69 | GREEN | 37 | No |
| ICNTUSDT | 69 | RED | 26 | No |
| ICPUSDT | 69 | GREEN | 10 | No |
| IDOLUSDT | 68 | GREEN | 13 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 15 | GREEN | 12 | No |
| INFYUSDT | 20 | GREEN | 4 | No |
| INITUSDT | 69 | RED | 32 | Yes |
| INJUSDT | 69 | GREEN | 23 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 38 | GREEN | 2 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 41 | GREEN | 15 | No |
| JASMYUSDT | 43 | RED | 5 | No |
| JCTUSDT | 64 | GREEN | 12 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 36 | GREEN | 6 | No |
| JTOUSDT | 68 | RED | 20 | No |
| JUPUSDT | 69 | RED | 12 | No |
| KAIAUSDT | 45 | GREEN | 3 | No |
| KAITOUSDT | 67 | RED | 3 | No |
| KASUSDT | 69 | GREEN | 7 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 48 | GREEN | 6 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 18 | GREEN | 3 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 59 | GREEN | 4 | No |
| KMNOUSDT | 6 | GREEN | 5 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 69 | RED | 16 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 69 | GREEN | 11 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 69 | GREEN | 23 | No |
| LISTAUSDT | 40 | RED | 27 | No |
| LITUSDT | 69 | GREEN | 15 | No |
| LPTUSDT | 32 | GREEN | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 56 | RED | 9 | No |
| LTCUSDT | 69 | GREEN | 30 | No |
| LUMIAUSDT | 30 | RED | 5 | No |
| LUNAUSDT | 6 | GREEN | 29 | No |
| LUNCUSDT | 28 | RED | 18 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 42 | GREEN | 19 | No |
| MAGMAUSDT | 58 | GREEN | 4 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 53 | RED | 12 | No |
| MARSCOINUSDT | 69 | GREEN | 23 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 53 | GREEN | 9 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 48 | RED | 15 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 56 | RED | 8 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 22 | GREEN | 9 | No |
| MIRAUSDT | 23 | RED | 9 | No |
| MMTUSDT | 69 | GREEN | 27 | No |
| MONUSDT | 69 | GREEN | 3 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 65 | RED | 9 | No |
| MOVEUSDT | 23 | RED | 4 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 65 | RED | 11 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 58 | RED | 9 | No |
| NEARUSDT | 69 | GREEN | 30 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 48 | GREEN | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 65 | RED | 11 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 25 | GREEN | 16 | No |
| NTSKUSDT | 18 | RED | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 69 | RED | 32 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 63 | GREEN | 6 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 69 | GREEN | 12 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 59 | GREEN | 7 | No |
| OUSDT | 60 | RED | 30 | Yes |
| PARTIUSDT | 43 | RED | 7 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 66 | RED | 17 | No |
| PENGUUSDT | 69 | GREEN | 23 | No |
| PEOPLEUSDT | 52 | GREEN | 7 | No |
| PEPEUSDT | 69 | RED | 30 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 69 | RED | 36 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 69 | RED | 14 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 55 | RED | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 66 | GREEN | 13 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 69 | GREEN | 32 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 67 | RED | 31 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 8 | GREEN | 6 | No |
| PROMUSDT | 66 | RED | 20 | No |
| PROSUSDT | 55 | GREEN | 13 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 69 | RED | 28 | No |
| PYTHUSDT | 69 | GREEN | 7 | No |
| QNTUSDT | 69 | RED | 14 | No |
| QUSDT | 44 | RED | 3 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 55 | RED | 22 | No |
| RAYUSDT | 69 | GREEN | 6 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 69 | GREEN | 14 | No |
| RESOLVUSDT | 30 | GREEN | 31 | No |
| REUSDT | 39 | RED | 5 | No |
| REZUSDT | 10 | GREEN | 10 | No |
| RIVERUSDT | 69 | RED | 28 | No |
| ROBOUSDT | 15 | GREEN | 16 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 62 | GREEN | 7 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 69 | RED | 18 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 54 | GREEN | 4 | No |
| SEIUSDT | 69 | GREEN | 8 | No |
| SENTUSDT | 56 | RED | 4 | No |
| SHELLUSDT | 40 | RED | 6 | No |
| SHIBUSDT | 69 | GREEN | 9 | No |
| SIRENUSDT | 44 | GREEN | 20 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 69 | GREEN | 32 | No |
| SKYUSDT | 59 | GREEN | 6 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 69 | GREEN | 29 | No |
| SOMIUSDT | 31 | RED | 10 | No |
| SONICUSDT | 15 | GREEN | 6 | No |
| SOONUSDT | 39 | GREEN | 12 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 47 | RED | 19 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 57 | GREEN | 9 | No |
| STRKUSDT | 69 | GREEN | 39 | No |
| STXUSDT | 69 | GREEN | 3 | No |
| SUIUSDT | 69 | GREEN | 22 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 53 | GREEN | 17 | No |
| SYRUPUSDT | 6 | GREEN | 4 | No |
| TAGUSDT | 51 | RED | 6 | No |
| TAIKOUSDT | 30 | GREEN | 11 | No |
| TAOUSDT | 69 | GREEN | 25 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 69 | GREEN | 10 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 49 | RED | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 69 | GREEN | 19 | No |
| TRUSTUSDT | 40 | RED | 22 | No |
| TRXUSDT | 69 | GREEN | 16 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 65 | RED | 14 | No |
| UBUSDT | 53 | RED | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 63 | GREEN | 6 | No |
| UNIUSDT | 69 | RED | 24 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 69 | GREEN | 31 | No |
| USUALUSDT | 18 | GREEN | 5 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 57 | RED | 3 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 26 | RED | 30 | No |
| VIRTUALUSDT | 69 | GREEN | 10 | No |
| VTHOUSDT | 21 | GREEN | 12 | No |
| VVVUSDT | 69 | GREEN | 36 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 13 | RED | 14 | No |
| WIFUSDT | 69 | GREEN | 14 | No |
| WLDUSDT | 69 | RED | 23 | No |
| WLFIUSDT | 69 | RED | 8 | No |
| WOOUSDT | 47 | GREEN | 19 | No |
| WUSDT | 40 | GREEN | 6 | No |
| XANUSDT | 44 | GREEN | 5 | No |
| XLMUSDT | 69 | GREEN | 18 | No |
| XMRUSDT | 69 | GREEN | 29 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 69 | RED | 17 | No |
| XRPUSDT | 69 | GREEN | 30 | Yes |
| XTZUSDT | 11 | RED | 6 | No |
| XVGUSDT | 25 | RED | 9 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 42 | GREEN | 22 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 69 | GREEN | 34 | No |
| ZENUSDT | 57 | GREEN | 6 | No |
| ZESTUSDT | 33 | GREEN | 6 | No |
| ZETAUSDT | 57 | GREEN | 21 | No |
| ZILUSDT | 16 | RED | 13 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 62 | GREEN | 5 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 69 | RED | 14 | No |
| 牛来USDT | 65 | GREEN | 24 | No |
| 龙虾USDT | 63 | GREEN | 8 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4901 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 20 | 1604 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 8028; negative outcomes: 15600; flat: 0
- Win rate among scored outcomes: 34.0%
- Gross positive outcomes: 28890.090758 USDT
- Gross negative outcomes: 59319.514937 USDT
- Total estimated net after trading fees: -30429.424179 USDT
- Profit factor (gross gains / gross losses): 0.487
- Average winning outcome: 3.598666 USDT
- Average losing outcome: -3.802533 USDT
- Mean estimated net result: -22.48 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3267 | 855 | 2412 | -29.79 |
| breakout | 3786 | 1636 | 2150 | -11.08 |
| ema_volume | 16575 | 5537 | 11038 | -23.64 |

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
