# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-20T19:33:15.691952+00:00
- Session ended UTC: not recorded
- Collector cycles: 263
- Distinct symbols observed: 230
- Current Bitget turnover-watchlist contracts: 123
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2591
- Watch-only RSI conditions (no entry): 3882
- Two-snapshot order-book shadow outcomes: 23527
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 16361
- Checks meeting 40+ same-colour candles: 15

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 819
- Breakout-based trend starts found: 12685 (LONG: 6401; SHORT: 6284)
- Average direction-matching candle share in first hour: 25.1%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 819
- Complete trend events with early-window measurements: 12685

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12685 | 40.0% | 5834/12685 (46.0%) | -0.0282% |
| 10 | 12685 | 31.9% | 5920/12685 (46.7%) | -0.0223% |
| 15 | 12685 | 29.4% | 5856/12685 (46.2%) | -0.0296% |
| 20 | 12685 | 28.0% | 5822/12685 (45.9%) | -0.0363% |
| 30 | 12685 | 26.6% | 5830/12685 (46.0%) | -0.0278% |
| 60 | 12685 | 25.1% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 38
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| USELESSUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.4263% | 0.3322% | 0.1397% | 3.072x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.4982% | 0.5665% | 0.799% | 0.938x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5179% | 0.5179% | 0.535% | 12.241x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ATOMUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4239% | 0.5698% | 0.5184% | 4.165x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SAHARAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4587% | 0.4858% | 0.418% | 3.319x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5071% | 0.4117% | 0.5546% | 6.141x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XTZUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.441% | 0.9418% | 1.8157% | 0.25x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2044% | 1.5327% | 1.198% | 1.525x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GRVTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5653% | 0.4613% | 0.2805% | 8.201x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2588% | 0.1655% | 0.4069% | 0.685x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.289% | 0.2407% | 0.2497% | 0.251x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| APTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3469% | 0.26% | 0.2604% | 2.094x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HBARUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2012% | 0.2236% | 0.4061% | 4.107x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ICPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3514% | 0.4926% | 0.4877% | 0.421x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.296% | 0.2491% | 0.3455% | 0.194x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| COMPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3229% | 0.2151% | 0.394% | 111.039x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FLOKIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3287% | 0.1312% | 0.1109% | 0.194x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1258% | 0.2147% | 0.0395% | 1.692x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MMTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.458% | 0.9977% | 0.7714% | 1.594x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XLMUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2788% | 0.2788% | 0.1709% | 4.187x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.23% | 0.1532% | 0.2932% | 0.282x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BCHUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2183% | 0.0287% | 0.0368% | 2.002x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CRVUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.313% | 0.1563% | -0.2528% | 1.649x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| 牛来USDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1712% | 0.343% | 0.8201% | 0.082x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| DASHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2514% | 0.1076% | 0.1713% | 5.471x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4444% | 0.6682% | 0.4934% | 0.226x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| NIGHTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2569% | 0.154% | 0.1774% | 0.147x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6237% | 0.2939% | 0.4035% | 0.973x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TRBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3646% | 0.2398% | 0.641% | 0.025x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RAYUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2664% | 0.2664% | 0.2405% | 0.492x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SOLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2726% | 0.1169% | -0.0292% | 1.859x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BTWUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 2.5038% | 3.345% | 2.9615% | 2.159x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SUIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2489% | 0.071% | -0.0738% | 1.629x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| UNIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3043% | 0.0701% | -0.2479% | 1.693x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| TAOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2226% | 0.1202% | 0.0431% | 0.425x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3631% | -0.8134% | -0.6581% | 0.153x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| FARTCOINUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1716% | 0.281% | 0.2328% | 2.925x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XMRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4646% | 1.1546% | 0.6068% | 0.7x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GRAMUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3752% | 0.2081% | 0.2329% | 37.788x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZILUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4785% | 0.5988% | 0.4398% | 0.056x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| IDOLUSDT | SHORT | 2026-12-21 12:34 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0632%
| BTCUSDT | SHORT | 2026-12-17 23:07 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.7722%
| ETHUSDT | SHORT | 2026-12-18 12:06 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3533%
| STRKUSDT | LONG | 2026-12-18 17:01 | 38 | 22 | 0 | 38 / 60 | 63.33% | 0.3827%
| BANUSDT | LONG | 2026-12-18 05:05 | 38 | 21 | 1 | 38 / 60 | 63.33% | 2.3363%
| LISTAUSDT | LONG | 2026-12-19 04:10 | 38 | 21 | 1 | 38 / 60 | 63.33% | 11.1248%
| FILUSDT | LONG | 2026-12-18 21:30 | 38 | 22 | 0 | 38 / 60 | 63.33% | 2.3736%
| ENAUSDT | LONG | 2026-12-19 20:53 | 38 | 20 | 2 | 38 / 60 | 63.33% | 6.3108%
| HYPEUSDT | SHORT | 2026-12-20 01:44 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3042%
| IDOLUSDT | SHORT | 2026-12-21 11:33 | 21 | 38 | 1 | 38 / 60 | 63.33% | 6.3388%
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
| IDOLUSDT | SHORT | 2026-12-21 13:34 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.3911%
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
| ROBOUSDT | LONG | 2026-12-21 13:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 4.4903%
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

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 23 | GREEN | 3 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 73 | GREEN | 5 | No |
| 1000SATSUSDT | 58 | GREEN | 5 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 73 | RED | 20 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 73 | GREEN | 14 | No |
| AEONUSDT | 46 | GREEN | 4 | No |
| AEROUSDT | 73 | GREEN | 28 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 73 | GREEN | 29 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 73 | RED | 30 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 73 | RED | 16 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 65 | RED | 4 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 59 | GREEN | 25 | No |
| APTUSDT | 73 | GREEN | 12 | No |
| ARBUSDT | 73 | RED | 25 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 68 | RED | 6 | No |
| ARXUSDT | 63 | GREEN | 8 | No |
| ASTERUSDT | 73 | GREEN | 14 | No |
| ATOMUSDT | 73 | RED | 11 | No |
| ATUSDT | 51 | RED | 10 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 73 | RED | 14 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 16 | GREEN | 2 | No |
| AXISUSDT | 46 | RED | 5 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 34 | RED | 25 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 52 | RED | 19 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 50 | GREEN | 14 | No |
| BASEDUSDT | 37 | GREEN | 10 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 73 | GREEN | 20 | No |
| BEAMUSDT | 66 | GREEN | 5 | No |
| BEATUSDT | 71 | RED | 18 | No |
| BERAUSDT | 35 | GREEN | 4 | No |
| BGBUSDT | 73 | GREEN | 5 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 38 | RED | 15 | No |
| BILLUSDT | 51 | RED | 13 | No |
| BIOUSDT | 34 | GREEN | 8 | No |
| BIRBUSDT | 52 | RED | 19 | No |
| BLESSUSDT | 73 | RED | 30 | No |
| BLURUSDT | 20 | RED | 10 | No |
| BNBUSDT | 73 | GREEN | 27 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 57 | RED | 11 | No |
| BSBUSDT | 56 | GREEN | 29 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 73 | RED | 32 | Yes |
| BTWUSDT | 73 | GREEN | 30 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 54 | GREEN | 16 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 67 | GREEN | 9 | No |
| CFXUSDT | 50 | GREEN | 8 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 71 | RED | 13 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 61 | RED | 27 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 39 | GREEN | 9 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 50 | GREEN | 6 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 64 | GREEN | 1 | No |
| CROSSUSDT | 17 | RED | 21 | No |
| CROUSDT | 38 | GREEN | 4 | No |
| CRVUSDT | 73 | GREEN | 8 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 73 | GREEN | 8 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 49 | GREEN | 32 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 68 | GREEN | 11 | No |
| DATAUSDT | 33 | GREEN | 3 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 25 | RED | 1 | No |
| DOGEUSDT | 73 | RED | 26 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 31 | GREEN | 29 | No |
| DOTUSDT | 73 | GREEN | 4 | No |
| DRIFTUSDT | 5 | RED | 28 | No |
| DYMUSDT | 32 | GREEN | 19 | No |
| EDGEUSDT | 46 | RED | 10 | No |
| EGLDUSDT | 46 | RED | 27 | No |
| EIGENUSDT | 56 | GREEN | 14 | No |
| ELICEUSDT | 34 | GREEN | 9 | No |
| ELSAUSDT | 67 | RED | 11 | Yes |
| ENAUSDT | 73 | GREEN | 30 | No |
| ENSOUSDT | 17 | GREEN | 31 | No |
| ENSUSDT | 68 | RED | 4 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 34 | RED | 20 | No |
| ETCUSDT | 73 | RED | 18 | No |
| ETHFIUSDT | 73 | GREEN | 20 | No |
| ETHUSDT | 73 | RED | 32 | No |
| EULUSDT | 56 | RED | 3 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 73 | GREEN | 29 | No |
| FARTCOINUSDT | 73 | GREEN | 19 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 73 | RED | 17 | No |
| FFUSDT | 66 | RED | 12 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 61 | GREEN | 33 | No |
| FILUSDT | 73 | RED | 11 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 68 | RED | 19 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 7 | RED | 16 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 14 | GREEN | 1 | No |
| FRAXUSDT | 30 | GREEN | 27 | No |
| FUSDT | 5 | RED | 22 | No |
| GALAUSDT | 73 | GREEN | 8 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 25 | RED | 14 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 44 | RED | 11 | No |
| GRAMUSDT | 73 | GREEN | 6 | No |
| GRASSUSDT | 73 | RED | 3 | No |
| GRIFFAINUSDT | 20 | RED | 23 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 64 | GREEN | 25 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 63 | GREEN | 9 | No |
| HAEDALUSDT | 18 | GREEN | 17 | No |
| HBARUSDT | 73 | GREEN | 19 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 26 | GREEN | 14 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 28 | RED | 26 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 73 | GREEN | 32 | No |
| ICNTUSDT | 73 | RED | 27 | No |
| ICPUSDT | 73 | GREEN | 9 | No |
| IDOLUSDT | 73 | GREEN | 31 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 20 | GREEN | 7 | No |
| INFYUSDT | 24 | GREEN | 3 | No |
| INITUSDT | 73 | RED | 35 | Yes |
| INJUSDT | 73 | GREEN | 22 | No |
| INUSDT | 20 | GREEN | 31 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 42 | RED | 5 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 45 | GREEN | 13 | No |
| JASMYUSDT | 47 | RED | 9 | No |
| JCTUSDT | 68 | GREEN | 9 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 40 | GREEN | 6 | No |
| JTOUSDT | 72 | GREEN | 18 | No |
| JUPUSDT | 73 | RED | 11 | No |
| KAIAUSDT | 49 | RED | 5 | No |
| KAITOUSDT | 67 | RED | 3 | No |
| KASUSDT | 73 | GREEN | 6 | No |
| KATUSDT | 11 | RED | 28 | No |
| KAVAUSDT | 52 | GREEN | 7 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 63 | GREEN | 0 | No |
| KMNOUSDT | 10 | GREEN | 7 | No |
| KUAISHOUUSDT | 17 | RED | 16 | No |
| LABUSDT | 73 | RED | 15 | No |
| LAUSDT | 19 | RED | 15 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 73 | GREEN | 7 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 73 | GREEN | 21 | No |
| LISTAUSDT | 44 | RED | 27 | No |
| LITUSDT | 73 | GREEN | 13 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 60 | RED | 8 | No |
| LTCUSDT | 73 | GREEN | 25 | No |
| LUMIAUSDT | 34 | RED | 5 | No |
| LUNAUSDT | 10 | GREEN | 27 | No |
| LUNCUSDT | 32 | RED | 20 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 62 | RED | 5 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 57 | GREEN | 11 | No |
| MARSCOINUSDT | 73 | GREEN | 16 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 57 | GREEN | 8 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 49 | RED | 24 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 60 | RED | 7 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 22 | GREEN | 9 | No |
| MIRAUSDT | 23 | RED | 9 | No |
| MMTUSDT | 73 | GREEN | 27 | No |
| MONUSDT | 73 | GREEN | 2 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 69 | RED | 8 | No |
| MOVEUSDT | 28 | GREEN | 13 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 69 | RED | 10 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 62 | RED | 6 | No |
| NEARUSDT | 73 | RED | 31 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 53 | RED | 8 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 69 | RED | 11 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 29 | GREEN | 16 | No |
| NTSKUSDT | 23 | GREEN | 8 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 73 | RED | 31 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 67 | RED | 8 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 73 | GREEN | 10 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 12 | GREEN | 22 | No |
| ORDIUSDT | 63 | GREEN | 7 | No |
| OUSDT | 64 | GREEN | 29 | Yes |
| PARTIUSDT | 48 | RED | 14 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 70 | RED | 18 | No |
| PENGUUSDT | 73 | GREEN | 18 | No |
| PEOPLEUSDT | 56 | GREEN | 4 | No |
| PEPEUSDT | 73 | GREEN | 30 | Yes |
| PHAUSDT | 13 | GREEN | 27 | No |
| PIEVERSEUSDT | 73 | RED | 34 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 73 | RED | 14 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 55 | RED | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 70 | GREEN | 13 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 73 | GREEN | 32 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 71 | RED | 31 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 70 | RED | 20 | No |
| PROSUSDT | 59 | GREEN | 13 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 73 | RED | 27 | No |
| PYTHUSDT | 73 | RED | 8 | No |
| QNTUSDT | 73 | GREEN | 11 | No |
| QUSDT | 48 | RED | 6 | No |
| RAREUSDT | 32 | GREEN | 21 | No |
| RAVEUSDT | 59 | RED | 16 | No |
| RAYUSDT | 73 | GREEN | 3 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 73 | GREEN | 9 | No |
| RESOLVUSDT | 34 | GREEN | 30 | No |
| REUSDT | 43 | RED | 2 | No |
| REZUSDT | 15 | RED | 16 | No |
| RIVERUSDT | 73 | RED | 26 | No |
| ROBOUSDT | 20 | RED | 36 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 66 | GREEN | 7 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 33 | GREEN | 20 | No |
| SANDUSDT | 73 | GREEN | 17 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 58 | GREEN | 6 | No |
| SEIUSDT | 73 | GREEN | 7 | No |
| SENTUSDT | 60 | RED | 6 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 73 | GREEN | 9 | No |
| SIRENUSDT | 48 | GREEN | 18 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 73 | RED | 32 | No |
| SKYUSDT | 63 | GREEN | 4 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 73 | GREEN | 31 | No |
| SOMIUSDT | 31 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 43 | GREEN | 10 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 51 | RED | 15 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 25 | GREEN | 7 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 61 | RED | 8 | No |
| STRKUSDT | 73 | GREEN | 39 | Yes |
| STXUSDT | 73 | GREEN | 3 | No |
| SUIUSDT | 73 | GREEN | 27 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 11 | GREEN | 22 | No |
| TAGUSDT | 55 | RED | 7 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 73 | GREEN | 24 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 73 | RED | 8 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 54 | GREEN | 6 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 73 | GREEN | 15 | No |
| TRUSTUSDT | 44 | RED | 19 | No |
| TRXUSDT | 73 | GREEN | 15 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 69 | RED | 13 | No |
| UBUSDT | 53 | RED | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 67 | GREEN | 7 | No |
| UNIUSDT | 73 | RED | 24 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 73 | RED | 31 | No |
| USUALUSDT | 22 | GREEN | 6 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 61 | RED | 2 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 30 | RED | 27 | No |
| VIRTUALUSDT | 73 | GREEN | 9 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 73 | GREEN | 36 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 18 | GREEN | 29 | No |
| WIFUSDT | 73 | GREEN | 15 | No |
| WLDUSDT | 73 | RED | 21 | No |
| WLFIUSDT | 73 | RED | 5 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 44 | RED | 6 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 73 | GREEN | 18 | No |
| XMRUSDT | 73 | GREEN | 29 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 73 | RED | 17 | No |
| XRPUSDT | 73 | RED | 26 | Yes |
| XTZUSDT | 16 | GREEN | 27 | No |
| XVGUSDT | 30 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 47 | RED | 11 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 73 | GREEN | 34 | No |
| ZENUSDT | 62 | RED | 10 | No |
| ZESTUSDT | 33 | GREEN | 6 | No |
| ZETAUSDT | 61 | GREEN | 17 | No |
| ZILUSDT | 20 | GREEN | 13 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 66 | GREEN | 3 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 73 | RED | 11 | No |
| 牛来USDT | 69 | GREEN | 20 | No |
| 龙虾USDT | 68 | RED | 30 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4898 |
| $1m–$10m 24h futures turnover | 50 | 4800 |
| $10m–$100m 24h futures turnover | 20 | 2000 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5694; negative outcomes: 17833; flat: 0
- Win rate among scored outcomes: 24.2%
- Gross positive outcomes: 30123.672069 USDT
- Gross negative outcomes: 71444.142143 USDT
- Total estimated net after trading fees: -41320.470074 USDT
- Profit factor (gross gains / gross losses): 0.422
- Average winning outcome: 5.290424 USDT
- Average losing outcome: -4.006288 USDT
- Mean estimated net result: -30.87 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3364 | 785 | 2579 | -35.80 |
| breakout | 2793 | 531 | 2262 | -37.01 |
| ema_volume | 17370 | 4378 | 12992 | -28.93 |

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
