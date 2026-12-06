# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-06T23:40:30.792730+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 220
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2490
- Watch-only RSI conditions (no entry): 4221
- Two-snapshot order-book shadow outcomes: 23289
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 5105
- Checks meeting 40+ same-colour candles: 3

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 802
- Breakout-based trend starts found: 12660 (LONG: 5740; SHORT: 6920)
- Average direction-matching candle share in first hour: 32.7%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 802
- Complete trend events with early-window measurements: 12660

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12660 | 45.9% | 6075/12660 (48.0%) | 0.0313% |
| 10 | 12660 | 38.5% | 6169/12660 (48.7%) | 0.0491% |
| 15 | 12660 | 36.1% | 6224/12660 (49.2%) | 0.0485% |
| 20 | 12660 | 35.0% | 6215/12660 (49.1%) | 0.0369% |
| 30 | 12660 | 33.8% | 6316/12660 (49.9%) | 0.0419% |
| 60 | 12660 | 32.7% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 20
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| FIGHTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.4106% | 1.7129% | 1.6479% | 2.918x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.6077% | -2.4744% | -2.3059% | 1.328x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ICNTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.0757% | 1.6791% | 4.7068% | 13.202x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| TRXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0911% | 0.1063% | 0.0009% | 6.357x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| 龙虾USDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.918% | -1.0921% | -0.9539% | 1.767x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| ASTERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1274% | 0.3831% | 0.3788% | 2.517x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1994% | -0.3907% | -0.3465% | 0.202x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| STABLEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.0678% | -0.7561% | 0.4414% | 4.659x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2759% | -0.4894% | -0.7863% | 14.832x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| MUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5608% | -1.1534% | -1.0402% | 1.585x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ETHUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1773% | -0.2532% | -0.2498% | 0.692x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| POWERUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -5.1111% | -8.0386% | -8.9725% | 4.479x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| NEARUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2183% | -0.2079% | 0.1177% | 1.838x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| ALGOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.2287% | -3.0238% | -1.5974% | 2.17x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| AAVEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1768% | -0.4466% | -0.7059% | 0.323x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| FILUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3152% | 0.4369% | 0.6315% | 0.212x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1209% | -0.6314% | -1.1588% | 3.994x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| BLESSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1563% | -0.9706% | -1.9953% | 0.052x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| VVVUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3591% | -0.4264% | -0.542% | 1.012x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| XANUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.556% | -1.8857% | -0.8441% | 5.172x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| AMDLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0664% | 0.2895% | 1.7975% | 0.034x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MARSCOINUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2128% | -0.5153% | -0.2606% | 0.011x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ELSAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1954% | 0.5337% | 0.452% | 0.796x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4139% | 0.8313% | 0.3571% | 0.448x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6233% | -0.1789% | unavailable | 228.32x | 0/2 | OI_HISTORY_UNAVAILABLE |
| ACEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1389% | 0.5579% | 0.5008% | 0.337x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WOOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1188% | -2.2093% | 0.5072% | 1.053x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| EIGENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1502% | -0.2999% | -0.3332% | 1.686x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| JASMYUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.3691% | 0.0337% | 0.4788% | 1.898x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| STONKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2598% | -0.1201% | 1.7116% | 23.871x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| TRBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2658% | -0.2658% | 0.5717% | Nonex | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| OPGUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1642% | 0.1642% | -0.1295% | 40.385x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| NIGHTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1994% | 0.5783% | 0.6034% | 0.402x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BERAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1647% | -0.4926% | 0.5809% | 0.033x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TRIAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.0% | -1.0% | -1.084% | 15.519x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| CPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0775% | 0.0% | 7.3794% | 25.345x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| ZECUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0817% | 0.7886% | 0.8734% | 0.301x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| HBARUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4007% | -0.1206% | -0.0706% | 0.821x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| LINKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1596% | 0.3731% | 0.3763% | 0.081x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000XECUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.141% | -0.5219% | 0.0215% | 0.133x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| EVAAUSDT | SHORT | 2026-12-04 17:09 | 18 | 41 | 1 | 41 / 60 | 68.33% | 42.2713%
| BEATUSDT | SHORT | 2026-12-04 14:27 | 18 | 41 | 1 | 41 / 60 | 68.33% | 4.7247%
| HBARUSDT | LONG | 2026-12-05 20:54 | 41 | 19 | 0 | 41 / 60 | 68.33% | 4.5269%
| PROMUSDT | LONG | 2026-12-05 07:08 | 41 | 17 | 2 | 41 / 60 | 68.33% | 6.2345%
| ETHUSDT | SHORT | 2026-12-03 23:58 | 19 | 40 | 1 | 40 / 60 | 66.67% | 0.2422%
| PARTIUSDT | SHORT | 2026-12-04 18:10 | 19 | 40 | 1 | 40 / 60 | 66.67% | 19.6536%
| IDOLUSDT | LONG | 2026-12-05 09:24 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.5528%
| EVAAUSDT | SHORT | 2026-12-04 19:39 | 21 | 39 | 0 | 39 / 60 | 65.0% | 30.4195%
| OUSDT | LONG | 2026-12-05 00:11 | 39 | 21 | 0 | 39 / 60 | 65.0% | 23.3917%
| XPLUSDT | SHORT | 2026-12-05 00:18 | 20 | 39 | 1 | 39 / 60 | 65.0% | 8.14%
| BIGTIMEUSDT | SHORT | 2026-12-05 09:57 | 20 | 39 | 1 | 39 / 60 | 65.0% | 3.5193%
| GRAMUSDT | LONG | 2026-12-05 16:47 | 39 | 21 | 0 | 39 / 60 | 65.0% | 4.4487%
| AKEUSDT | LONG | 2026-12-05 13:24 | 39 | 20 | 1 | 39 / 60 | 65.0% | 5.5655%
| PEPEUSDT | LONG | 2026-12-06 10:34 | 39 | 21 | 0 | 39 / 60 | 65.0% | 0.9236%
| EVAAUSDT | LONG | 2026-12-06 06:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 9.2697%
| BTWUSDT | SHORT | 2026-12-06 09:51 | 21 | 39 | 0 | 39 / 60 | 65.0% | 7.3559%
| XLMUSDT | SHORT | 2026-12-06 00:56 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.3362%
| ACTUSDT | LONG | 2026-12-06 02:30 | 39 | 18 | 3 | 39 / 60 | 65.0% | 6.5669%
| BTCUSDT | SHORT | 2026-12-04 14:15 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.9979%
| SOLUSDT | SHORT | 2026-12-04 14:36 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.3994%
| HYPEUSDT | SHORT | 2026-12-04 14:38 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.2274%
| HYPEUSDT | SHORT | 2026-12-05 00:32 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.2978%
| STRKUSDT | LONG | 2026-12-05 13:26 | 38 | 22 | 0 | 38 / 60 | 63.33% | 11.0299%
| ALGOUSDT | LONG | 2026-12-05 13:55 | 38 | 22 | 0 | 38 / 60 | 63.33% | 11.932%
| BTWUSDT | SHORT | 2026-12-05 05:22 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.662%
| BTWUSDT | SHORT | 2026-12-05 19:19 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.5666%
| COMPUSDT | LONG | 2026-12-05 03:26 | 38 | 20 | 2 | 38 / 60 | 63.33% | 9.5902%
| XMRUSDT | SHORT | 2026-12-05 12:19 | 22 | 38 | 0 | 38 / 60 | 63.33% | 5.0202%
| PONSUSDT | SHORT | 2026-12-05 11:49 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.6534%
| ZROUSDT | SHORT | 2026-12-05 15:12 | 19 | 38 | 3 | 38 / 60 | 63.33% | 2.3519%
| POWERUSDT | LONG | 2026-12-05 16:37 | 38 | 19 | 3 | 38 / 60 | 63.33% | 12.6981%
| PEPEUSDT | LONG | 2026-12-06 11:48 | 38 | 21 | 1 | 38 / 60 | 63.33% | 5.072%
| XLMUSDT | LONG | 2026-12-06 19:48 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.1377%
| MEMEUSDT | SHORT | 2026-12-06 08:19 | 19 | 38 | 3 | 38 / 60 | 63.33% | 4.4893%
| BLESSUSDT | LONG | 2026-12-06 07:27 | 38 | 18 | 4 | 38 / 60 | 63.33% | 6.3657%
| ZECUSDT | LONG | 2026-12-04 18:22 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.345%
| EVAAUSDT | LONG | 2026-12-03 23:49 | 37 | 23 | 0 | 37 / 60 | 61.67% | -1.8758%
| STRKUSDT | LONG | 2026-12-04 10:19 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.8037%
| ALGOUSDT | LONG | 2026-12-04 00:23 | 37 | 23 | 0 | 37 / 60 | 61.67% | 3.449%
| BIGTIMEUSDT | LONG | 2026-12-04 03:38 | 37 | 20 | 3 | 37 / 60 | 61.67% | 12.7545%
| FIGHTUSDT | SHORT | 2026-12-04 00:00 | 23 | 37 | 0 | 37 / 60 | 61.67% | 4.0039%
| BLESSUSDT | LONG | 2026-12-04 14:13 | 37 | 23 | 0 | 37 / 60 | 61.67% | 3.3837%
| XMRUSDT | SHORT | 2026-12-04 14:15 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.4089%
| FARTCOINUSDT | SHORT | 2026-12-04 17:35 | 21 | 37 | 2 | 37 / 60 | 61.67% | 3.1994%
| VANAUSDT | SHORT | 2026-12-04 06:57 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.5047%
| ZETAUSDT | LONG | 2026-12-05 07:10 | 37 | 21 | 2 | 37 / 60 | 61.67% | 4.4764%
| ETHUSDT | SHORT | 2026-12-05 11:49 | 23 | 37 | 0 | 37 / 60 | 61.67% | 4.1426%
| SOLUSDT | SHORT | 2026-12-05 12:10 | 23 | 37 | 0 | 37 / 60 | 61.67% | 4.8649%
| EVAAUSDT | LONG | 2026-12-05 00:15 | 37 | 23 | 0 | 37 / 60 | 61.67% | 38.1645%
| PEPEUSDT | LONG | 2026-12-05 13:45 | 37 | 22 | 1 | 37 / 60 | 61.67% | 2.4651%
| STRKUSDT | LONG | 2026-12-05 21:46 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.486%
| ALGOUSDT | LONG | 2026-12-05 15:17 | 37 | 23 | 0 | 37 / 60 | 61.67% | 4.9944%
| BNBUSDT | SHORT | 2026-12-05 11:50 | 23 | 37 | 0 | 37 / 60 | 61.67% | 2.8161%
| CKBUSDT | LONG | 2026-12-05 13:30 | 37 | 23 | 0 | 37 / 60 | 61.67% | 10.8775%
| UNIUSDT | SHORT | 2026-12-05 11:49 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.0562%
| UNIUSDT | LONG | 2026-12-05 16:40 | 37 | 21 | 2 | 37 / 60 | 61.67% | 4.6409%
| GRAMUSDT | SHORT | 2026-12-05 11:49 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.5047%
| PONSUSDT | LONG | 2026-12-05 16:39 | 37 | 21 | 2 | 37 / 60 | 61.67% | 8.8066%
| VANAUSDT | LONG | 2026-12-05 00:17 | 37 | 22 | 1 | 37 / 60 | 61.67% | 3.9147%
| ARXUSDT | LONG | 2026-12-05 18:57 | 37 | 22 | 1 | 37 / 60 | 61.67% | 17.3642%
| ZETAUSDT | LONG | 2026-12-05 07:10 | 37 | 21 | 2 | 37 / 60 | 61.67% | 4.4764%
| ARBUSDT | LONG | 2026-12-06 10:30 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.0972%
| PIEVERSEUSDT | LONG | 2026-12-06 15:15 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.4821%
| METUSDT | LONG | 2026-12-06 10:25 | 37 | 18 | 5 | 37 / 60 | 61.67% | 10.1501%
| PONSUSDT | SHORT | 2026-12-06 15:00 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.054%
| XANUSDT | LONG | 2026-12-06 17:45 | 37 | 21 | 2 | 37 / 60 | 61.67% | 0.1019%
| MANTAUSDT | LONG | 2026-11-25 07:53 | 36 | 13 | 11 | 36 / 60 | 60.0% | 9.0723%
| USUSDT | LONG | 2026-11-25 16:50 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.7262%
| SOLUSDT | SHORT | 2026-12-04 04:58 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.2394%
| ZECUSDT | SHORT | 2026-12-04 13:59 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.3224%
| XRPUSDT | SHORT | 2026-12-04 14:35 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.0075%
| PEPEUSDT | SHORT | 2026-12-04 07:53 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.1688%
| STABLEUSDT | SHORT | 2026-12-04 14:47 | 21 | 36 | 3 | 36 / 60 | 60.0% | 6.7052%
| INJUSDT | SHORT | 2026-12-04 07:37 | 20 | 36 | 4 | 36 / 60 | 60.0% | 0.7348%
| INJUSDT | SHORT | 2026-12-04 21:25 | 20 | 36 | 4 | 36 / 60 | 60.0% | 3.0858%
| XLMUSDT | SHORT | 2026-12-04 03:57 | 21 | 36 | 3 | 36 / 60 | 60.0% | 0.762%
| FILUSDT | SHORT | 2026-12-04 14:35 | 20 | 36 | 4 | 36 / 60 | 60.0% | 2.763%
| PIEVERSEUSDT | LONG | 2026-12-04 18:11 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.1847%
| SHIBUSDT | SHORT | 2026-12-04 14:35 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.7528%
| ARIAUSDT | LONG | 2026-12-04 01:00 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.3009%
| LABUSDT | SHORT | 2026-12-04 14:30 | 18 | 36 | 6 | 36 / 60 | 60.0% | 6.2199%
| SANDUSDT | SHORT | 2026-12-04 07:43 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.2909%
| ZETAUSDT | SHORT | 2026-12-05 09:53 | 22 | 36 | 2 | 36 / 60 | 60.0% | 4.4826%
| SOLUSDT | LONG | 2026-12-05 17:22 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.454%
| EVAAUSDT | LONG | 2026-12-05 17:48 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.535%
| PEPEUSDT | SHORT | 2026-12-05 01:43 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.3866%
| STRKUSDT | LONG | 2026-12-05 03:34 | 36 | 24 | 0 | 36 / 60 | 60.0% | 6.2018%
| ALGOUSDT | LONG | 2026-12-05 11:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.117%
| BNBUSDT | SHORT | 2026-12-05 15:12 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.8891%
| LINKUSDT | SHORT | 2026-12-05 11:50 | 22 | 36 | 2 | 36 / 60 | 60.0% | 3.3738%
| TAOUSDT | SHORT | 2026-12-05 11:50 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.6608%
| INJUSDT | SHORT | 2026-12-05 12:21 | 23 | 36 | 1 | 36 / 60 | 60.0% | 3.9538%
| FARTCOINUSDT | SHORT | 2026-12-05 10:27 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.6135%
| COMPUSDT | SHORT | 2026-12-05 14:45 | 23 | 36 | 1 | 36 / 60 | 60.0% | 4.9236%
| XMRUSDT | SHORT | 2026-12-05 05:56 | 20 | 36 | 4 | 36 / 60 | 60.0% | 3.6425%
| AAVEUSDT | SHORT | 2026-12-05 00:54 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.4377%
| AAVEUSDT | SHORT | 2026-12-05 11:50 | 21 | 36 | 3 | 36 / 60 | 60.0% | 2.7101%
| XPLUSDT | LONG | 2026-12-05 04:27 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.4983%
| ASTERUSDT | SHORT | 2026-12-05 12:13 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.183%
| BLESSUSDT | LONG | 2026-12-05 15:42 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.9628%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 23 | GREEN | 9 | No |
| 1000SATSUSDT | 13 | GREEN | 5 | No |
| 1000XECUSDT | 6 | GREEN | 31 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 23 | GREEN | 27 | No |
| ACEUSDT | 18 | GREEN | 28 | No |
| ACTUSDT | 11 | GREEN | 20 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 23 | GREEN | 27 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 23 | GREEN | 14 | No |
| AEVOUSDT | 6 | GREEN | 1 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 23 | GREEN | 30 | No |
| ALGOUSDT | 23 | RED | 39 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 23 | GREEN | 11 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 23 | GREEN | 21 | No |
| APEUSDT | 11 | GREEN | 8 | No |
| APRUSDT | 23 | GREEN | 16 | No |
| APTUSDT | 23 | GREEN | 30 | No |
| ARBUSDT | 23 | GREEN | 29 | No |
| ARCUSDT | 6 | RED | 4 | No |
| ARIAUSDT | 23 | RED | 25 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 23 | GREEN | 11 | No |
| ARXUSDT | 23 | GREEN | 19 | No |
| ASTERUSDT | 23 | GREEN | 18 | No |
| ATOMUSDT | 23 | GREEN | 12 | No |
| ATUSDT | 12 | RED | 21 | No |
| AVAXUSDT | 23 | GREEN | 26 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 6 | GREEN | 1 | No |
| BABYUSDT | 15 | RED | 19 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 5 | GREEN | 1 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 23 | RED | 30 | No |
| BEAMUSDT | 20 | GREEN | 14 | No |
| BEATUSDT | 23 | GREEN | 22 | No |
| BERAUSDT | 16 | RED | 7 | No |
| BGBUSDT | 23 | GREEN | 17 | No |
| BIGTIMEUSDT | 16 | RED | 24 | No |
| BILLUSDT | 11 | GREEN | 14 | No |
| BIRBUSDT | 10 | GREEN | 7 | No |
| BLESSUSDT | 23 | RED | 27 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 23 | GREEN | 34 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 17 | RED | 13 | No |
| BSBUSDT | 11 | RED | 19 | No |
| BSVUSDT | 6 | RED | 12 | No |
| BTCUSDT | 23 | GREEN | 33 | Yes |
| BTWUSDT | 23 | GREEN | 30 | No |
| BUSDT | 17 | RED | 6 | No |
| CAKEUSDT | 15 | GREEN | 12 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 23 | GREEN | 15 | No |
| CFXUSDT | 10 | GREEN | 7 | No |
| CHIPUSDT | 22 | RED | 10 | No |
| CKBUSDT | 11 | RED | 28 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 5 | RED | 28 | No |
| COMPUSDT | 11 | GREEN | 16 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 22 | RED | 18 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 5 | RED | 16 | No |
| CRVUSDT | 23 | GREEN | 14 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 23 | GREEN | 18 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHUSDT | 18 | RED | 12 | No |
| DEEPUSDT | 6 | GREEN | 0 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 23 | GREEN | 28 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 5 | RED | 8 | No |
| DOSUSDT | 22 | GREEN | 26 | No |
| DOTUSDT | 23 | GREEN | 11 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 17 | GREEN | 19 | No |
| EIGENUSDT | 20 | RED | 6 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 23 | GREEN | 41 | Yes |
| ENAUSDT | 23 | GREEN | 29 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 21 | RED | 10 | No |
| ERAUSDT | 23 | GREEN | 31 | No |
| ESPUSDT | 6 | GREEN | 15 | No |
| ETCUSDT | 23 | GREEN | 9 | No |
| ETHFIUSDT | 23 | GREEN | 24 | No |
| ETHUSDT | 23 | GREEN | 30 | No |
| EULUSDT | 11 | GREEN | 9 | No |
| EURUSDUSDT | 12 | GREEN | 8 | No |
| EVAAUSDT | 23 | RED | 30 | No |
| FARTCOINUSDT | 23 | GREEN | 30 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 23 | GREEN | 16 | No |
| FFUSDT | 16 | RED | 27 | No |
| FIGHTUSDT | 11 | GREEN | 31 | No |
| FILUSDT | 23 | GREEN | 24 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 22 | GREEN | 17 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 16 | RED | 8 | No |
| GALAUSDT | 23 | GREEN | 22 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GMXUSDT | 6 | RED | 3 | No |
| GPSUSDT | 9 | GREEN | 5 | No |
| GRAMUSDT | 23 | GREEN | 25 | No |
| GRASSUSDT | 23 | GREEN | 11 | No |
| GRTUSDT | 15 | RED | 10 | No |
| GRVTUSDT | 23 | GREEN | 14 | No |
| GUSDT | 11 | GREEN | 9 | No |
| GWEIUSDT | 23 | GREEN | 4 | No |
| HAEDALUSDT | 5 | RED | 25 | No |
| HBARUSDT | 23 | GREEN | 29 | No |
| HOMEUSDT | 11 | RED | 7 | No |
| HOTUSDT | 6 | GREEN | 5 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 22 | RED | 11 | No |
| HUSDT | 20 | GREEN | 9 | No |
| HYPEUSDT | 23 | RED | 32 | No |
| ICNTUSDT | 23 | GREEN | 30 | No |
| ICPUSDT | 23 | GREEN | 21 | No |
| IDOLUSDT | 23 | RED | 30 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 23 | RED | 23 | No |
| INJUSDT | 23 | GREEN | 26 | No |
| INXUSDT | 17 | GREEN | 9 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 7 | RED | 14 | No |
| IRYSUSDT | 23 | RED | 18 | No |
| JASMYUSDT | 11 | RED | 26 | No |
| JCTUSDT | 23 | GREEN | 36 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JSTUSDT | 4 | RED | 10 | No |
| JTOUSDT | 22 | GREEN | 11 | No |
| JUPUSDT | 23 | GREEN | 22 | No |
| KAIAUSDT | 11 | RED | 10 | No |
| KAITOUSDT | 23 | GREEN | 6 | No |
| KASUSDT | 23 | RED | 24 | No |
| KAVAUSDT | 20 | GREEN | 8 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 22 | GREEN | 20 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 23 | RED | 23 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 23 | RED | 7 | No |
| LINEAUSDT | 5 | GREEN | 12 | No |
| LINKUSDT | 23 | GREEN | 30 | No |
| LISTAUSDT | 18 | GREEN | 13 | No |
| LITUSDT | 23 | GREEN | 19 | No |
| LPTUSDT | 6 | RED | 1 | No |
| LSKUSDT | 23 | GREEN | 8 | No |
| LTCUSDT | 23 | GREEN | 31 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 5 | GREEN | 30 | No |
| MAGICUSDT | 21 | GREEN | 22 | No |
| MAGMAUSDT | 21 | RED | 19 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 16 | RED | 20 | No |
| MARSCOINUSDT | 23 | RED | 18 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 23 | GREEN | 10 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 11 | GREEN | 31 | No |
| MERLUSDT | 11 | GREEN | 7 | No |
| METUSDT | 18 | GREEN | 17 | No |
| MEUSDT | 20 | RED | 4 | No |
| MINAUSDT | 6 | RED | 6 | No |
| MMTUSDT | 23 | RED | 13 | No |
| MONUSDT | 23 | GREEN | 11 | No |
| MOODENGUSDT | 14 | RED | 11 | No |
| MORPHOUSDT | 19 | RED | 12 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 13 | GREEN | 4 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 23 | GREEN | 11 | No |
| MUSDT | 13 | GREEN | 8 | No |
| MYXUSDT | 22 | RED | 10 | No |
| NAORISUSDT | 23 | GREEN | 11 | No |
| NEARUSDT | 23 | RED | 33 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 13 | GREEN | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 23 | GREEN | 16 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 23 | GREEN | 26 | No |
| ONEUSDT | 13 | RED | 30 | No |
| ONGUSDT | 21 | RED | 9 | No |
| OPGUSDT | 21 | GREEN | 5 | No |
| OPUSDT | 23 | GREEN | 13 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 23 | GREEN | 8 | No |
| OUSDT | 14 | RED | 23 | No |
| PARTIUSDT | 10 | RED | 11 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 23 | GREEN | 17 | No |
| PENGUUSDT | 23 | GREEN | 22 | No |
| PEOPLEUSDT | 22 | GREEN | 12 | No |
| PEPEUSDT | 23 | RED | 34 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 23 | RED | 38 | No |
| PIPPINUSDT | 23 | RED | 15 | No |
| PIUSDT | 23 | GREEN | 15 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 22 | GREEN | 4 | No |
| PNUTUSDT | 12 | RED | 10 | No |
| POLUSDT | 23 | GREEN | 14 | No |
| POLYXUSDT | 6 | GREEN | 5 | No |
| PONSUSDT | 23 | GREEN | 28 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 21 | GREEN | 30 | No |
| PROMUSDT | 23 | RED | 15 | No |
| PROSUSDT | 18 | GREEN | 13 | No |
| PUMPUSDT | 23 | GREEN | 29 | No |
| PYTHUSDT | 23 | RED | 12 | No |
| QNTUSDT | 23 | GREEN | 22 | No |
| QUSDT | 19 | RED | 21 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 21 | GREEN | 17 | No |
| RAYUSDT | 23 | RED | 13 | No |
| RENDERUSDT | 23 | GREEN | 24 | No |
| RESOLVUSDT | 11 | RED | 10 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 23 | GREEN | 23 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 16 | GREEN | 14 | No |
| SAHARAUSDT | 23 | GREEN | 10 | No |
| SANDUSDT | 23 | GREEN | 28 | No |
| SAPIENUSDT | 9 | RED | 12 | No |
| SEIUSDT | 23 | GREEN | 18 | No |
| SENTUSDT | 11 | RED | 18 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 23 | GREEN | 29 | No |
| SIRENUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 23 | GREEN | 25 | No |
| SKYUSDT | 23 | GREEN | 8 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 23 | GREEN | 30 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 2 | GREEN | 9 | No |
| SPACEUSDT | 20 | GREEN | 18 | No |
| SPKUSDT | 20 | RED | 12 | No |
| SPXUSDT | 16 | RED | 3 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 13 | RED | 12 | No |
| STABLEUSDT | 11 | RED | 14 | No |
| STONKUSDT | 14 | GREEN | 23 | No |
| STRKUSDT | 23 | RED | 33 | No |
| STXUSDT | 23 | GREEN | 15 | No |
| SUIUSDT | 23 | GREEN | 32 | No |
| SUSDT | 11 | GREEN | 8 | No |
| SUSHIUSDT | 11 | GREEN | 7 | No |
| SYNUSDT | 12 | RED | 14 | No |
| TAGUSDT | 11 | GREEN | 6 | No |
| TAOUSDT | 23 | RED | 30 | No |
| THETAUSDT | 10 | RED | 4 | No |
| TIAUSDT | 23 | GREEN | 22 | No |
| TLMUSDT | 5 | RED | 5 | No |
| TRBUSDT | 17 | RED | 6 | No |
| TRIAUSDT | 6 | RED | 17 | No |
| TRUMPUSDT | 23 | GREEN | 30 | No |
| TRXUSDT | 23 | GREEN | 20 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 23 | GREEN | 27 | No |
| UBUSDT | 14 | RED | 8 | No |
| UNITASUSDT | 18 | GREEN | 14 | No |
| UNIUSDT | 23 | RED | 28 | No |
| USDBRLUSDT | 23 | GREEN | 20 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 23 | GREEN | 8 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 11 | GREEN | 27 | No |
| VELVETUSDT | 23 | RED | 24 | No |
| VETUSDT | 11 | RED | 6 | No |
| VIRTUALUSDT | 23 | GREEN | 14 | No |
| VVVUSDT | 23 | RED | 25 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 23 | GREEN | 23 | No |
| WLDUSDT | 23 | GREEN | 29 | No |
| WLFIUSDT | 23 | GREEN | 18 | No |
| WOOUSDT | 6 | RED | 16 | No |
| WUSDT | 10 | RED | 19 | No |
| XANUSDT | 11 | RED | 17 | No |
| XLMUSDT | 23 | RED | 30 | No |
| XMRUSDT | 23 | GREEN | 28 | No |
| XPLUSDT | 23 | GREEN | 31 | No |
| XRPUSDT | 23 | RED | 30 | Yes |
| XVGUSDT | 11 | RED | 10 | No |
| ZAMAUSDT | 6 | GREEN | 6 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 23 | RED | 34 | No |
| ZENUSDT | 19 | RED | 10 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZETAUSDT | 11 | GREEN | 25 | No |
| ZKUSDT | 16 | GREEN | 11 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 23 | GREEN | 20 | No |
| 牛来USDT | 23 | GREEN | 6 | No |
| 龙虾USDT | 23 | GREEN | 14 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 3387 |
| $1m–$10m 24h futures turnover | 50 | 4871 |
| $10m–$100m 24h futures turnover | 12 | 2883 |
| $100m+ 24h futures turnover | 6 | 600 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6083; negative outcomes: 17206; flat: 0
- Win rate among scored outcomes: 26.1%
- Gross positive outcomes: 18664.708389 USDT
- Gross negative outcomes: 61821.609107 USDT
- Total estimated net after trading fees: -43156.900719 USDT
- Profit factor (gross gains / gross losses): 0.302
- Average winning outcome: 3.068339 USDT
- Average losing outcome: -3.593026 USDT
- Mean estimated net result: -32.57 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3729 | 891 | 2838 | -33.64 |
| breakout | 2403 | 554 | 1849 | -43.45 |
| ema_volume | 17157 | 4638 | 12519 | -30.81 |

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
