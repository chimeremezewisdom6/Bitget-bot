# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-20T19:33:15.691952+00:00
- Session ended UTC: not recorded
- Collector cycles: 4
- Distinct symbols observed: 221
- Current Bitget turnover-watchlist contracts: 123
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2564
- Watch-only RSI conditions (no entry): 3859
- Two-snapshot order-book shadow outcomes: 23577
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 15920
- Checks meeting 40+ same-colour candles: 15

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 816
- Breakout-based trend starts found: 12683 (LONG: 6531; SHORT: 6152)
- Average direction-matching candle share in first hour: 25.9%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 816
- Complete trend events with early-window measurements: 12683

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12683 | 40.6% | 5860/12683 (46.2%) | -0.0269% |
| 10 | 12683 | 32.6% | 5959/12683 (47.0%) | -0.0209% |
| 15 | 12683 | 30.1% | 5891/12683 (46.4%) | -0.0283% |
| 20 | 12683 | 28.8% | 5848/12683 (46.1%) | -0.0333% |
| 30 | 12683 | 27.4% | 5870/12683 (46.3%) | -0.0258% |
| 60 | 12683 | 25.9% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 204
- LONG/SHORT ignition candidates (score at least 4/7): 22
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| BLESSUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -1.854% | -3.0931% | -2.9596% | 4.807x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| LITUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3212% | 0.4018% | -0.3272% | 6.36x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| PRLUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.9011% | -2.0873% | -1.9437% | 83.351x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| CYSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.0507% | 2.1473% | 3.9547% | 0.803x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TAOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4348% | 0.2314% | 0.3655% | 3.548x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.214% | 0.214% | -2.2701% | 0.022x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BCHUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2493% | 0.233% | 0.2359% | 0.006x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2188% | 0.2188% | 0.7128% | 1.608x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WOOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5708% | -1.359% | -1.1118% | 0.082x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| JTOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3331% | 0.4% | 0.6751% | 21.13x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2333% | 0.3373% | 0.2249% | 0.512x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RUNEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1728% | 0.1728% | 0.7462% | 12.988x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MAGICUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2316% | -0.5589% | -0.7471% | 0.688x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| NAORISUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2361% | 0.2361% | 0.5291% | 112.288x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DGAIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3175% | -0.3175% | -0.0643% | 0.291x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| BILLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3113% | 0.3397% | 0.1593% | 5.178x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MAGMAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.135% | -0.5805% | -0.6277% | 2.383x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| BTWUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 4.1957% | 10.9989% | 10.3788% | 0.855x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2506% | 0.1095% | 0.3541% | 2.183x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ONDOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6141% | 1.4972% | 2.316% | 0.444x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| HBARUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.336% | 0.3782% | 0.2839% | 7.167x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| REZUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3973% | 0.3176% | 0.3498% | 1.349x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NIGHTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0245% | -0.4399% | 0.2834% | 30.087x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.884% | 1.0464% | 1.2134% | 0.453x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| UNITASUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 1.9608% | 1.1111% | 2.3885% | 390.956x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| 0GUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.8811% | -0.8811% | -0.0037% | Nonex | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| KMNOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | -0.169% | 0.881% | 16.768x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SYNUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1538% | 0.2962% | 0.3% | 0.115x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LUNCUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4353% | -0.4608% | -0.7498% | 1.979x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| HYPEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1504% | -0.1965% | -0.2148% | 0.405x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| OUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3881% | -0.8211% | -0.9949% | 0.366x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| LISTAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.087% | -0.0109% | 1.2367% | 0.217x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| XMRUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3465% | 0.2942% | 0.4% | 0.708x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| JCTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1256% | -0.625% | -0.8873% | 74.879x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| FLOKIUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.2514% | 0.1884% | 0.2449% | 0.012x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| DOTUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.0% | -0.1692% | -0.2028% | 3.54x | 0/0 | NO_CLEAR_OI_CONFIRMATION |
| PENDLEUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.1618% | 0.097% | 0.0606% | 3.81x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LUNAUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.7006% | -0.224% | -0.7098% | 0.609x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| CHIPUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | 0.169% | -0.2804% | -0.3364% | 3.789x | 2/0 | NO_CLEAR_OI_CONFIRMATION |
| EDGEUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.6819% | 0.6329% | 0.7368% | 0.786x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 0GUSDT | 22 | GREEN | 3 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 72 | GREEN | 6 | No |
| 1000SATSUSDT | 57 | GREEN | 7 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 72 | RED | 19 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 72 | GREEN | 16 | No |
| AEONUSDT | 45 | GREEN | 5 | No |
| AEROUSDT | 72 | GREEN | 28 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 72 | GREEN | 28 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 72 | RED | 30 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 72 | GREEN | 17 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 62 | GREEN | 3 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 58 | RED | 26 | No |
| APTUSDT | 72 | GREEN | 15 | No |
| ARBUSDT | 72 | RED | 27 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 36 | GREEN | 2 | Yes |
| ARUSDT | 67 | RED | 8 | No |
| ARXUSDT | 62 | GREEN | 9 | No |
| ASTERUSDT | 72 | GREEN | 16 | No |
| ATOMUSDT | 72 | GREEN | 12 | No |
| ATUSDT | 50 | RED | 10 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 72 | RED | 15 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 16 | GREEN | 2 | No |
| AXISUSDT | 45 | RED | 6 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 29 | GREEN | 9 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 51 | GREEN | 19 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 49 | GREEN | 15 | No |
| BASEDUSDT | 36 | GREEN | 11 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 72 | RED | 21 | No |
| BEAMUSDT | 65 | GREEN | 5 | No |
| BEATUSDT | 70 | RED | 17 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 72 | GREEN | 8 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 33 | GREEN | 11 | No |
| BILLUSDT | 50 | RED | 13 | No |
| BIOUSDT | 33 | GREEN | 10 | No |
| BIRBUSDT | 51 | GREEN | 19 | No |
| BLESSUSDT | 72 | RED | 29 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 72 | GREEN | 28 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 56 | RED | 13 | No |
| BSBUSDT | 51 | RED | 19 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 72 | GREEN | 30 | Yes |
| BTWUSDT | 72 | RED | 31 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 53 | GREEN | 16 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 66 | GREEN | 10 | No |
| CFXUSDT | 49 | GREEN | 10 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 70 | RED | 12 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 60 | RED | 26 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 34 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 49 | GREEN | 7 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 63 | GREEN | 1 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 37 | GREEN | 3 | No |
| CRVUSDT | 72 | GREEN | 10 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 11 | GREEN | 24 | No |
| CTUSDT | 72 | RED | 8 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 48 | GREEN | 33 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 67 | RED | 13 | No |
| DATAUSDT | 32 | GREEN | 3 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 24 | GREEN | 0 | No |
| DOGEUSDT | 72 | RED | 25 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 72 | GREEN | 5 | No |
| DYMUSDT | 27 | GREEN | 11 | No |
| EDGEUSDT | 45 | GREEN | 11 | No |
| EGLDUSDT | 45 | RED | 26 | No |
| EIGENUSDT | 55 | GREEN | 14 | No |
| ELICEUSDT | 29 | RED | 6 | No |
| ELSAUSDT | 67 | RED | 11 | Yes |
| ENAUSDT | 72 | GREEN | 30 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 67 | RED | 4 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 72 | RED | 17 | No |
| ETHFIUSDT | 72 | GREEN | 20 | No |
| ETHUSDT | 72 | RED | 31 | No |
| EULUSDT | 55 | RED | 3 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 72 | GREEN | 30 | No |
| FARTCOINUSDT | 72 | GREEN | 21 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 72 | RED | 16 | No |
| FFUSDT | 65 | RED | 12 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 60 | GREEN | 32 | No |
| FILUSDT | 72 | RED | 12 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 67 | RED | 19 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 13 | GREEN | 2 | No |
| FRAXUSDT | 29 | RED | 28 | No |
| GALAUSDT | 72 | GREEN | 9 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 24 | GREEN | 14 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 39 | GREEN | 1 | No |
| GRAMUSDT | 72 | GREEN | 6 | No |
| GRASSUSDT | 72 | RED | 3 | No |
| GRIFFAINUSDT | 19 | RED | 22 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 59 | GREEN | 5 | No |
| GUSDT | 27 | RED | 4 | No |
| GWEIUSDT | 58 | GREEN | 9 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 72 | GREEN | 19 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 72 | GREEN | 34 | No |
| ICNTUSDT | 72 | RED | 26 | No |
| ICPUSDT | 72 | GREEN | 11 | No |
| IDOLUSDT | 68 | GREEN | 13 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 15 | GREEN | 12 | No |
| INFYUSDT | 23 | GREEN | 4 | No |
| INITUSDT | 72 | RED | 34 | Yes |
| INJUSDT | 72 | GREEN | 24 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 41 | RED | 4 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 44 | GREEN | 16 | No |
| JASMYUSDT | 43 | RED | 5 | No |
| JCTUSDT | 67 | GREEN | 11 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 39 | GREEN | 7 | No |
| JTOUSDT | 71 | GREEN | 19 | No |
| JUPUSDT | 72 | RED | 12 | No |
| KAIAUSDT | 48 | RED | 5 | No |
| KAITOUSDT | 67 | RED | 3 | No |
| KASUSDT | 72 | GREEN | 8 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 51 | GREEN | 7 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 62 | GREEN | 3 | No |
| KMNOUSDT | 9 | GREEN | 6 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 72 | RED | 15 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 72 | GREEN | 9 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 72 | GREEN | 21 | No |
| LISTAUSDT | 43 | RED | 28 | No |
| LITUSDT | 72 | GREEN | 13 | No |
| LPTUSDT | 35 | GREEN | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 59 | GREEN | 9 | No |
| LTCUSDT | 72 | GREEN | 29 | No |
| LUMIAUSDT | 33 | GREEN | 5 | No |
| LUNAUSDT | 9 | GREEN | 29 | No |
| LUNCUSDT | 31 | RED | 22 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 45 | GREEN | 19 | No |
| MAGMAUSDT | 61 | RED | 4 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 56 | GREEN | 12 | No |
| MARSCOINUSDT | 72 | GREEN | 18 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 56 | GREEN | 9 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 48 | RED | 15 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 59 | RED | 7 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 22 | GREEN | 9 | No |
| MIRAUSDT | 23 | RED | 9 | No |
| MMTUSDT | 72 | GREEN | 28 | No |
| MONUSDT | 72 | GREEN | 3 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 68 | RED | 8 | No |
| MOVEUSDT | 23 | RED | 4 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 68 | RED | 10 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 61 | GREEN | 7 | No |
| NEARUSDT | 72 | GREEN | 32 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 48 | GREEN | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 68 | RED | 11 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 28 | GREEN | 17 | No |
| NTSKUSDT | 18 | RED | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 72 | RED | 30 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 66 | RED | 8 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 72 | GREEN | 13 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 62 | GREEN | 9 | No |
| OUSDT | 63 | GREEN | 30 | Yes |
| PARTIUSDT | 43 | RED | 7 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 69 | RED | 17 | No |
| PENGUUSDT | 72 | GREEN | 22 | No |
| PEOPLEUSDT | 55 | GREEN | 7 | No |
| PEPEUSDT | 72 | GREEN | 30 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 72 | RED | 34 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 72 | RED | 15 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 55 | RED | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 69 | GREEN | 14 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 72 | GREEN | 33 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 70 | RED | 31 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 11 | GREEN | 4 | No |
| PROMUSDT | 69 | RED | 21 | No |
| PROSUSDT | 58 | GREEN | 12 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 72 | RED | 27 | No |
| PYTHUSDT | 72 | RED | 9 | No |
| QNTUSDT | 72 | GREEN | 13 | No |
| QUSDT | 47 | RED | 7 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 58 | RED | 16 | No |
| RAYUSDT | 72 | GREEN | 5 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 72 | GREEN | 12 | No |
| RESOLVUSDT | 33 | GREEN | 31 | No |
| REUSDT | 42 | RED | 2 | No |
| REZUSDT | 13 | RED | 15 | No |
| RIVERUSDT | 72 | RED | 28 | No |
| ROBOUSDT | 15 | GREEN | 16 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 65 | GREEN | 7 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 72 | RED | 16 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 57 | RED | 5 | No |
| SEIUSDT | 72 | GREEN | 7 | No |
| SENTUSDT | 59 | GREEN | 4 | No |
| SHELLUSDT | 43 | RED | 6 | No |
| SHIBUSDT | 72 | GREEN | 10 | No |
| SIRENUSDT | 47 | GREEN | 20 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 72 | RED | 31 | No |
| SKYUSDT | 62 | GREEN | 4 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 72 | GREEN | 32 | No |
| SOMIUSDT | 31 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 42 | GREEN | 11 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 50 | RED | 16 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 60 | GREEN | 8 | No |
| STRKUSDT | 72 | GREEN | 39 | Yes |
| STXUSDT | 72 | GREEN | 4 | No |
| SUIUSDT | 72 | GREEN | 27 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 56 | GREEN | 14 | No |
| SYRUPUSDT | 6 | GREEN | 4 | No |
| TAGUSDT | 54 | RED | 7 | No |
| TAIKOUSDT | 33 | GREEN | 10 | No |
| TAOUSDT | 72 | GREEN | 26 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 72 | RED | 9 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 49 | RED | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 72 | GREEN | 15 | No |
| TRUSTUSDT | 43 | RED | 21 | No |
| TRXUSDT | 72 | GREEN | 15 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 68 | RED | 15 | No |
| UBUSDT | 53 | RED | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 66 | GREEN | 7 | No |
| UNIUSDT | 72 | RED | 23 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 72 | RED | 32 | No |
| USUALUSDT | 21 | RED | 5 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 60 | RED | 3 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 29 | RED | 26 | No |
| VIRTUALUSDT | 72 | GREEN | 10 | No |
| VTHOUSDT | 24 | GREEN | 9 | No |
| VVVUSDT | 72 | GREEN | 34 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 13 | RED | 14 | No |
| WIFUSDT | 72 | GREEN | 15 | No |
| WLDUSDT | 72 | RED | 21 | No |
| WLFIUSDT | 72 | RED | 7 | No |
| WOOUSDT | 50 | RED | 16 | No |
| WUSDT | 43 | GREEN | 7 | No |
| XANUSDT | 47 | GREEN | 5 | No |
| XLMUSDT | 72 | GREEN | 18 | No |
| XMRUSDT | 72 | GREEN | 29 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 72 | RED | 16 | No |
| XRPUSDT | 72 | GREEN | 25 | Yes |
| XTZUSDT | 11 | RED | 6 | No |
| XVGUSDT | 25 | RED | 9 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 42 | GREEN | 22 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 72 | GREEN | 34 | No |
| ZENUSDT | 57 | GREEN | 6 | No |
| ZESTUSDT | 33 | GREEN | 6 | No |
| ZETAUSDT | 60 | GREEN | 20 | No |
| ZILUSDT | 19 | RED | 13 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 65 | GREEN | 5 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 72 | GREEN | 11 | No |
| 牛来USDT | 68 | GREEN | 22 | No |
| 龙虾USDT | 63 | GREEN | 8 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4904 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 20 | 1616 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 8018; negative outcomes: 15559; flat: 0
- Win rate among scored outcomes: 34.0%
- Gross positive outcomes: 28963.667458 USDT
- Gross negative outcomes: 59167.661096 USDT
- Total estimated net after trading fees: -30203.993638 USDT
- Profit factor (gross gains / gross losses): 0.490
- Average winning outcome: 3.612331 USDT
- Average losing outcome: -3.802793 USDT
- Mean estimated net result: -22.35 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3258 | 858 | 2400 | -29.74 |
| breakout | 3777 | 1630 | 2147 | -11.01 |
| ema_volume | 16542 | 5530 | 11012 | -23.48 |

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
