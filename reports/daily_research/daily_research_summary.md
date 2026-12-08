# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-08T00:50:39.768581+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 240
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2579
- Watch-only RSI conditions (no entry): 3934
- Two-snapshot order-book shadow outcomes: 23487
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 6498
- Checks meeting 40+ same-colour candles: 7

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 794
- Breakout-based trend starts found: 12672 (LONG: 6231; SHORT: 6441)
- Average direction-matching candle share in first hour: 31.3%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 794
- Complete trend events with early-window measurements: 12672

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12672 | 45.0% | 6074/12672 (47.9%) | 0.0067% |
| 10 | 12672 | 37.5% | 6121/12672 (48.3%) | 0.0135% |
| 15 | 12672 | 35.0% | 6116/12672 (48.3%) | 0.0096% |
| 20 | 12672 | 33.9% | 6066/12672 (47.9%) | -0.0081% |
| 30 | 12672 | 32.6% | 6105/12672 (48.2%) | -0.0072% |
| 60 | 12672 | 31.3% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 222
- LONG/SHORT ignition candidates (score at least 4/7): 26
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| OPGUSDT | LONG | 8 / 7 | IGNITION_CANDIDATE | 1.0518% | 2.2814% | 2.9608% | 1.749x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1995% | 0.5506% | 0.2599% | 3.375x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| COAIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8827% | 1.2658% | 0.7279% | 53.51x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LPTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.2758% | 4.9847% | 3.4332% | 1.623x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| METUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2481% | 0.4975% | 0.3352% | 2.394x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000XECUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2561% | -0.8697% | -1.1406% | 26.249x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| NAORISUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.0764% | -1.0764% | -0.473% | 12.036x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| INITUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 2.5281% | 4.1839% | 4.0304% | 0.822x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HAEDALUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5861% | -0.9489% | -1.412% | 5.705x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| RUNEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2702% | 0.5418% | 0.2568% | 1.309x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.0132% | -0.6192% | 0.5749% | 1.645x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| FETUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2208% | 0.5537% | 0.9426% | 1.455x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AWEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9243% | 1.1664% | 0.7444% | 0.481x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| QUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.9634% | -0.9189% | -0.0226% | 11.876x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| APEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.3667% | 0.907% | -3.1594% | 0.379x | 5/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| CAKEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1829% | -0.7124% | -0.6953% | 1.159x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| FLOKIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2086% | -0.4854% | -0.5675% | 0.706x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| DOGEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0611% | 0.5523% | 0.3287% | 0.264x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYAIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6231% | -1.2141% | -0.9571% | 1.116x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| GUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6209% | -0.7851% | -1.406% | 0.44x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| KASUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0% | 1.4421% | 1.0112% | 1.539x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1182% | -0.2633% | -0.4415% | 0.923x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| MUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6006% | 0.4213% | -0.6682% | 3.233x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ACEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.1858% | 1.4531% | 0.5008% | 1.067x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SENTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2919% | -0.4165% | -0.8656% | 0.316x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| MOVRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.4591% | 1.0149% | -1.9757% | 1.149x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BIGTIMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.511% | 0.0925% | -0.0542% | 4.818x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MORPHOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1401% | 0.5926% | 0.5197% | 1.196x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARIAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.5649% | 1.4235% | 1.3894% | 8.422x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| BILLUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2554% | 0.7702% | 0.4268% | 0.481x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LYNUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | -2.2941% | -3.2608% | 2.192x | 4/1 | NO_CLEAR_OI_CONFIRMATION |
| APRUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1853% | 0.6515% | 0.9175% | 1.404x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PLUMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1124% | 0.225% | 0.0% | 2.423x | 1/0 | NO_CLEAR_OI_CONFIRMATION |
| 1MCHEEMSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3783% | -0.552% | -4.2459% | 0.061x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| INUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6519% | -0.6519% | -0.723% | 0.317x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| HUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.083% | -5.5172% | -13.8857% | 0.257x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| SOONUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2694% | -0.5819% | -0.594% | 1.483x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| CFGUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6123% | 0.6548% | 0.1779% | 1.505x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TAGUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7243% | -1.3253% | -0.5939% | 0.015x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| POWERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 4.8535% | 0.8891% | -4.2225% | 3.125x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| HBARUSDT | LONG | 2026-12-05 20:54 | 41 | 19 | 0 | 41 / 60 | 68.33% | 4.5269%
| PROMUSDT | LONG | 2026-12-05 07:08 | 41 | 17 | 2 | 41 / 60 | 68.33% | 6.2345%
| IDOLUSDT | LONG | 2026-12-05 09:24 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.5528%
| POWERUSDT | SHORT | 2026-12-07 10:22 | 19 | 40 | 1 | 40 / 60 | 66.67% | 4.8176%
| HYPEUSDT | SHORT | 2026-12-07 12:44 | 20 | 40 | 0 | 40 / 60 | 66.67% | 2.7784%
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
| ELSAUSDT | LONG | 2026-12-07 15:54 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.7511%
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
| HYPEUSDT | SHORT | 2026-12-07 09:36 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.425%
| ALGOUSDT | SHORT | 2026-12-07 11:55 | 20 | 38 | 2 | 38 / 60 | 63.33% | 3.8599%
| ENAUSDT | SHORT | 2026-12-07 22:49 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.4169%
| XLMUSDT | SHORT | 2026-12-07 23:33 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.5341%
| NMRUSDT | LONG | 2026-12-08 05:55 | 38 | 19 | 3 | 38 / 60 | 63.33% | 13.5729%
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
| ZECUSDT | SHORT | 2026-12-07 13:03 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.1323%
| STRKUSDT | SHORT | 2026-12-07 08:29 | 23 | 37 | 0 | 37 / 60 | 61.67% | 7.2518%
| ZETAUSDT | LONG | 2026-12-07 10:37 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.0051%
| NEARUSDT | SHORT | 2026-12-07 12:03 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.5767%
| NEARUSDT | LONG | 2026-12-07 19:27 | 37 | 23 | 0 | 37 / 60 | 61.67% | 0.7865%
| PIEVERSEUSDT | LONG | 2026-12-07 10:03 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.2481%
| PIEVERSEUSDT | LONG | 2026-12-07 11:04 | 37 | 23 | 0 | 37 / 60 | 61.67% | 8.5258%
| BTWUSDT | SHORT | 2026-12-07 07:33 | 23 | 37 | 0 | 37 / 60 | 61.67% | 5.5794%
| BTWUSDT | SHORT | 2026-12-07 18:40 | 22 | 37 | 1 | 37 / 60 | 61.67% | 4.2379%
| CKBUSDT | LONG | 2026-12-07 09:25 | 37 | 19 | 4 | 37 / 60 | 61.67% | 10.0297%
| BLESSUSDT | LONG | 2026-12-07 08:37 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.5313%
| SKYAIUSDT | LONG | 2026-12-07 07:38 | 37 | 22 | 1 | 37 / 60 | 61.67% | 18.7581%
| SAPIENUSDT | SHORT | 2026-12-07 09:50 | 23 | 37 | 0 | 37 / 60 | 61.67% | 7.9497%
| MEMEUSDT | SHORT | 2026-12-07 12:27 | 18 | 37 | 5 | 37 / 60 | 61.67% | 2.2507%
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
| AKEUSDT | LONG | 2026-12-05 17:23 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.8057%
| USELESSUSDT | LONG | 2026-12-05 13:36 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.8547%
| VIRTUALUSDT | SHORT | 2026-12-05 15:34 | 20 | 36 | 4 | 36 / 60 | 60.0% | 1.5807%
| CYSUSDT | SHORT | 2026-12-05 00:42 | 23 | 36 | 1 | 36 / 60 | 60.0% | -1.4516%
| ZETAUSDT | SHORT | 2026-12-05 09:53 | 22 | 36 | 2 | 36 / 60 | 60.0% | 4.4826%
| MEGAUSDT | LONG | 2026-12-05 21:11 | 36 | 18 | 6 | 36 / 60 | 60.0% | 4.865%
| ZECUSDT | SHORT | 2026-12-06 09:23 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.47%
| STRKUSDT | LONG | 2026-12-06 09:25 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.5025%
| POWERUSDT | LONG | 2026-12-06 14:25 | 36 | 24 | 0 | 36 / 60 | 60.0% | 15.7848%
| HYPEUSDT | LONG | 2026-12-06 09:12 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.3552%
| BTWUSDT | SHORT | 2026-12-06 19:33 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.9383%
| XLMUSDT | LONG | 2026-12-06 11:41 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.0933%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 29 | GREEN | 6 | No |
| 1000SATSUSDT | 19 | GREEN | 11 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 6 | GREEN | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 29 | GREEN | 32 | No |
| ACEUSDT | 24 | GREEN | 19 | No |
| ACTUSDT | 17 | RED | 21 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 29 | GREEN | 19 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 29 | RED | 16 | No |
| AEVOUSDT | 10 | GREEN | 1 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 29 | GREEN | 35 | No |
| ALGOUSDT | 29 | GREEN | 31 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 29 | GREEN | 20 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 29 | GREEN | 18 | No |
| APEUSDT | 17 | GREEN | 20 | No |
| APRUSDT | 29 | GREEN | 32 | No |
| APTUSDT | 29 | GREEN | 22 | No |
| ARBUSDT | 29 | GREEN | 30 | No |
| ARCUSDT | 12 | GREEN | 18 | No |
| ARIAUSDT | 29 | GREEN | 25 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 9 | RED | 3 | No |
| ARUSDT | 29 | RED | 11 | No |
| ARXUSDT | 29 | RED | 9 | No |
| ASTERUSDT | 29 | GREEN | 15 | No |
| ATOMUSDT | 29 | RED | 15 | No |
| ATUSDT | 12 | RED | 21 | No |
| AUSDT | 7 | GREEN | 10 | No |
| AVAXUSDT | 29 | GREEN | 34 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 12 | GREEN | 27 | No |
| B2USDT | 7 | GREEN | 10 | No |
| BABYUSDT | 22 | GREEN | 4 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 5 | GREEN | 1 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 5 | RED | 13 | No |
| BBUSDT | 6 | GREEN | 32 | No |
| BCHUSDT | 29 | GREEN | 31 | No |
| BEAMUSDT | 26 | RED | 7 | No |
| BEATUSDT | 29 | RED | 29 | No |
| BERAUSDT | 22 | GREEN | 10 | No |
| BGBUSDT | 29 | GREEN | 16 | No |
| BICOUSDT | 7 | GREEN | 4 | No |
| BIGTIMEUSDT | 22 | GREEN | 23 | No |
| BILLUSDT | 17 | RED | 16 | No |
| BIRBUSDT | 15 | RED | 11 | No |
| BLESSUSDT | 29 | RED | 30 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 29 | GREEN | 30 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 21 | RED | 14 | No |
| BSBUSDT | 17 | RED | 19 | No |
| BSVUSDT | 10 | RED | 13 | No |
| BTCUSDT | 29 | GREEN | 35 | Yes |
| BTWUSDT | 29 | GREEN | 30 | No |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 11 | GREEN | 8 | No |
| CFGUSDT | 29 | GREEN | 8 | No |
| CFXUSDT | 11 | GREEN | 10 | No |
| CHIPUSDT | 29 | RED | 10 | No |
| CKBUSDT | 17 | GREEN | 28 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 11 | GREEN | 11 | No |
| COMPUSDT | 17 | RED | 11 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 28 | RED | 25 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 11 | RED | 3 | No |
| CRVUSDT | 29 | GREEN | 11 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 29 | GREEN | 22 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHUSDT | 24 | GREEN | 8 | No |
| DEEPUSDT | 10 | RED | 1 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 29 | GREEN | 27 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 6 | RED | 21 | No |
| DOSUSDT | 23 | GREEN | 20 | No |
| DOTUSDT | 29 | GREEN | 10 | No |
| EDGEUSDT | 8 | GREEN | 10 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 26 | RED | 5 | No |
| ELICEUSDT | 11 | RED | 6 | No |
| ELSAUSDT | 29 | RED | 20 | Yes |
| ENAUSDT | 29 | GREEN | 30 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 27 | GREEN | 10 | No |
| ERAUSDT | 29 | GREEN | 20 | No |
| ESPUSDT | 12 | RED | 30 | No |
| ETCUSDT | 29 | GREEN | 17 | No |
| ETHFIUSDT | 29 | GREEN | 18 | No |
| ETHUSDT | 29 | GREEN | 35 | No |
| EULUSDT | 17 | GREEN | 7 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 29 | RED | 29 | No |
| FARTCOINUSDT | 29 | GREEN | 23 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 29 | GREEN | 16 | No |
| FFUSDT | 22 | RED | 31 | No |
| FIGHTUSDT | 17 | GREEN | 36 | No |
| FILUSDT | 29 | GREEN | 26 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 28 | RED | 16 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 20 | RED | 11 | No |
| GALAUSDT | 29 | RED | 12 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 16 | GREEN | 7 | No |
| GRAMUSDT | 29 | RED | 19 | No |
| GRASSUSDT | 29 | GREEN | 26 | No |
| GRTUSDT | 15 | RED | 10 | No |
| GRVTUSDT | 29 | GREEN | 17 | No |
| GUSDT | 17 | GREEN | 17 | No |
| GWEIUSDT | 29 | RED | 6 | No |
| HAEDALUSDT | 11 | RED | 11 | No |
| HBARUSDT | 29 | RED | 20 | No |
| HOMEUSDT | 16 | RED | 19 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 22 | RED | 11 | No |
| HUSDT | 27 | GREEN | 30 | No |
| HYPEUSDT | 29 | GREEN | 33 | No |
| ICNTUSDT | 29 | GREEN | 14 | No |
| ICPUSDT | 29 | RED | 12 | No |
| IDOLUSDT | 29 | RED | 19 | No |
| INFYUSDT | 10 | RED | 3 | No |
| INITUSDT | 29 | GREEN | 37 | No |
| INJUSDT | 29 | RED | 28 | No |
| INUSDT | 6 | RED | 6 | No |
| INXUSDT | 17 | GREEN | 9 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 11 | RED | 14 | No |
| IRYSUSDT | 28 | GREEN | 15 | No |
| JASMYUSDT | 17 | GREEN | 12 | No |
| JCTUSDT | 29 | GREEN | 21 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JSTUSDT | 9 | RED | 12 | No |
| JTOUSDT | 28 | GREEN | 11 | No |
| JUPUSDT | 29 | GREEN | 17 | No |
| KAIAUSDT | 11 | RED | 10 | No |
| KAITOUSDT | 29 | GREEN | 12 | No |
| KASUSDT | 29 | GREEN | 26 | No |
| KAVAUSDT | 26 | RED | 9 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 22 | GREEN | 20 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 29 | GREEN | 26 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 29 | GREEN | 6 | No |
| LINEAUSDT | 12 | GREEN | 10 | No |
| LINKUSDT | 29 | GREEN | 29 | No |
| LISTAUSDT | 22 | GREEN | 10 | No |
| LITUSDT | 29 | GREEN | 8 | No |
| LPTUSDT | 11 | GREEN | 35 | No |
| LSKUSDT | 27 | GREEN | 7 | No |
| LTCUSDT | 29 | GREEN | 25 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 12 | GREEN | 32 | No |
| MAGICUSDT | 26 | GREEN | 28 | No |
| MAGMAUSDT | 27 | RED | 19 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 16 | RED | 20 | No |
| MARSCOINUSDT | 29 | GREEN | 29 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 25 | GREEN | 8 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 17 | RED | 30 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METUSDT | 24 | GREEN | 4 | No |
| MEUSDT | 25 | GREEN | 21 | No |
| MINAUSDT | 11 | RED | 10 | No |
| MMTUSDT | 29 | GREEN | 10 | No |
| MONUSDT | 29 | RED | 17 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 25 | GREEN | 10 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 14 | GREEN | 27 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 29 | RED | 16 | No |
| MUSDT | 19 | RED | 15 | No |
| MYXUSDT | 28 | GREEN | 9 | No |
| NAORISUSDT | 29 | GREEN | 21 | No |
| NEARUSDT | 29 | GREEN | 32 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 20 | GREEN | 1 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 29 | RED | 18 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NMRUSDT | 1 | GREEN | 32 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 29 | GREEN | 21 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 21 | RED | 9 | No |
| OPGUSDT | 27 | GREEN | 28 | No |
| OPUSDT | 29 | GREEN | 16 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 27 | GREEN | 8 | No |
| OUSDT | 20 | RED | 17 | No |
| PARTIUSDT | 10 | RED | 11 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 29 | GREEN | 22 | No |
| PENGUUSDT | 29 | GREEN | 16 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 29 | GREEN | 30 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 29 | GREEN | 31 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 29 | RED | 13 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 29 | GREEN | 2 | No |
| PNUTUSDT | 12 | RED | 10 | No |
| POLUSDT | 29 | GREEN | 18 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 29 | GREEN | 31 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 27 | GREEN | 30 | No |
| PROMUSDT | 29 | RED | 21 | No |
| PROSUSDT | 18 | GREEN | 13 | No |
| PROVEUSDT | 5 | GREEN | 10 | No |
| PUMPUSDT | 29 | GREEN | 28 | No |
| PYTHUSDT | 29 | RED | 9 | No |
| QNTUSDT | 29 | RED | 22 | No |
| QUSDT | 26 | GREEN | 13 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 27 | RED | 19 | No |
| RAYUSDT | 29 | GREEN | 17 | No |
| RENDERUSDT | 29 | GREEN | 21 | No |
| RESOLVUSDT | 17 | GREEN | 11 | No |
| REUSDT | 12 | GREEN | 6 | No |
| REZUSDT | 1 | GREEN | 16 | No |
| RIVERUSDT | 29 | GREEN | 31 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 22 | GREEN | 24 | No |
| SAHARAUSDT | 27 | GREEN | 10 | No |
| SANDUSDT | 29 | GREEN | 24 | No |
| SAPIENUSDT | 16 | GREEN | 18 | No |
| SEIUSDT | 29 | GREEN | 16 | No |
| SENTUSDT | 17 | RED | 24 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 29 | GREEN | 24 | No |
| SIRENUSDT | 21 | GREEN | 7 | No |
| SKYAIUSDT | 29 | RED | 27 | No |
| SKYUSDT | 27 | GREEN | 7 | No |
| SLXUSDT | 6 | GREEN | 17 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 29 | GREEN | 34 | No |
| SOMIUSDT | 1 | GREEN | 10 | No |
| SOONUSDT | 16 | RED | 19 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 26 | GREEN | 16 | No |
| SPKUSDT | 26 | RED | 7 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 17 | RED | 12 | No |
| STABLEUSDT | 16 | RED | 16 | No |
| STONKUSDT | 20 | RED | 21 | No |
| STRKUSDT | 29 | RED | 32 | No |
| STXUSDT | 29 | GREEN | 13 | No |
| SUIUSDT | 29 | GREEN | 29 | No |
| SUSDT | 15 | GREEN | 9 | No |
| SUSHIUSDT | 15 | GREEN | 8 | No |
| SYNUSDT | 17 | RED | 17 | No |
| TAGUSDT | 15 | GREEN | 2 | No |
| TAOUSDT | 29 | GREEN | 31 | No |
| THETAUSDT | 16 | GREEN | 10 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 29 | RED | 23 | No |
| TLMUSDT | 5 | RED | 5 | No |
| TRBUSDT | 22 | RED | 21 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 29 | GREEN | 32 | No |
| TRXUSDT | 29 | GREEN | 13 | No |
| TSTOCKUSDT | 1 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 29 | RED | 30 | No |
| UBUSDT | 21 | GREEN | 15 | No |
| UNITASUSDT | 24 | GREEN | 5 | No |
| UNIUSDT | 29 | GREEN | 27 | No |
| USDBRLUSDT | 28 | GREEN | 14 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 29 | GREEN | 28 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 17 | GREEN | 24 | No |
| VELVETUSDT | 29 | GREEN | 17 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 29 | RED | 13 | No |
| VVVUSDT | 29 | GREEN | 25 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 29 | GREEN | 24 | No |
| WLDUSDT | 29 | GREEN | 21 | No |
| WLFIUSDT | 29 | GREEN | 10 | No |
| WOOUSDT | 10 | RED | 21 | No |
| WUSDT | 10 | RED | 19 | No |
| XANUSDT | 17 | GREEN | 16 | No |
| XLMUSDT | 29 | RED | 28 | No |
| XMRUSDT | 29 | GREEN | 30 | No |
| XPINUSDT | 7 | GREEN | 12 | No |
| XPLUSDT | 29 | RED | 26 | No |
| XRPUSDT | 29 | GREEN | 27 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 10 | RED | 6 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 29 | GREEN | 32 | No |
| ZENUSDT | 24 | GREEN | 15 | No |
| ZESTUSDT | 6 | GREEN | 32 | No |
| ZETAUSDT | 17 | GREEN | 30 | No |
| ZKPUSDT | 6 | GREEN | 8 | No |
| ZKUSDT | 22 | GREEN | 15 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 29 | GREEN | 28 | No |
| 牛来USDT | 29 | GREEN | 12 | No |
| 龙虾USDT | 29 | RED | 13 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4685 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 14 | 1204 |
| $100m+ 24h futures turnover | 5 | 598 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7473; negative outcomes: 16014; flat: 0
- Win rate among scored outcomes: 31.8%
- Gross positive outcomes: 35141.118172 USDT
- Gross negative outcomes: 83147.835914 USDT
- Total estimated net after trading fees: -48006.717742 USDT
- Profit factor (gross gains / gross losses): 0.423
- Average winning outcome: 4.702411 USDT
- Average losing outcome: -5.192197 USDT
- Mean estimated net result: -36.14 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2898 | 937 | 1961 | -40.94 |
| breakout | 3252 | 941 | 2311 | -35.41 |
| ema_volume | 17337 | 5595 | 11742 | -35.47 |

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
