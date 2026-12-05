# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-05T23:05:35.041891+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 219
- Current Bitget turnover-watchlist contracts: 135
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2559
- Watch-only RSI conditions (no entry): 3688
- Two-snapshot order-book shadow outcomes: 23753
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 4277
- Checks meeting 40+ same-colour candles: 2

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 803
- Breakout-based trend starts found: 12672 (LONG: 5373; SHORT: 7299)
- Average direction-matching candle share in first hour: 33.2%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 803
- Complete trend events with early-window measurements: 12672

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12672 | 46.5% | 6348/12672 (50.1%) | 0.0745% |
| 10 | 12672 | 39.1% | 6446/12672 (50.9%) | 0.0925% |
| 15 | 12672 | 36.6% | 6538/12672 (51.6%) | 0.0994% |
| 20 | 12672 | 35.5% | 6472/12672 (51.1%) | 0.0737% |
| 30 | 12672 | 34.2% | 6466/12672 (51.0%) | 0.0632% |
| 60 | 12672 | 33.2% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 211
- LONG/SHORT ignition candidates (score at least 4/7): 20
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| DOSUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.828% | -0.7437% | -0.6614% | 2.034x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| EVAAUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -3.9073% | -9.594% | -10.1798% | 1.789x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| BTWUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.3555% | 1.5774% | 1.3624% | 2.278x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ALLOUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4291% | -1.028% | -0.167% | 3.087x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| RENDERUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2998% | 0.7529% | 1.1401% | 5.882x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ACTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2657% | 0.8122% | 0.2866% | 3.972x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -6.2455% | -6.9385% | -1.9407% | 26.853x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| CTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1929% | -0.1993% | 1.9624% | 2.515x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4593% | 1.0084% | 0.919% | 0.206x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5318% | 0.8524% | 0.7029% | 4.345x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| NAORISUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.428% | -1.5933% | -1.432% | 81.796x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| POWERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6931% | 2.4764% | 1.7436% | 2.634x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KAIAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.587% | -0.587% | unavailable | Nonex | 0/2 | OI_HISTORY_UNAVAILABLE |
| CFGUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3386% | -1.7967% | 0.4308% | 20.801x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NEIROCTOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5414% | -1.2631% | -1.3164% | 9.72x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| APTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0% | 0.4092% | 0.4891% | 1.99x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XLMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4335% | 1.3829% | 1.2937% | 0.904x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1374% | 0.7256% | 0.154% | 2.504x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.636% | 1.6476% | 1.816% | 1.246x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PEOPLEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1358% | -0.4602% | -0.3688% | 0.424x | 2/1 | NO_CLEAR_OI_CONFIRMATION |
| ZKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6734% | -1.0067% | -1.7646% | 5.075x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| LABUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 2.0097% | 1.5152% | 1.4655% | 21.228x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6481% | 0.6753% | 0.5277% | 0.077x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| NIGHTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6152% | 0.4251% | 0.3559% | 0.389x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BOMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.7598% | 0.2868% | 0.928% | 0.09x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ATOMUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2741% | 0.7138% | 2.3734% | 26.058x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| 1MBABYDOGEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3035% | 0.6088% | 1.4961% | 0.787x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.2425% | 1.8388% | 2.2762% | 2.399x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| HUMAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1992% | 0.3992% | -0.863% | 4.203x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| PLUMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1202% | 0.4825% | 0.3999% | 7.961x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5416% | 1.6426% | 1.2331% | 1.499x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MOODENGUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.5124% | 0.5073% | 1.814x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PROMUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5503% | 0.3432% | 0.2822% | 1.37x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.4916% | 0.721% | 0.6024% | 2.938x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SAHARAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9395% | -1.3162% | -1.6057% | 32.498x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| FLOKIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.372% | 0.3723% | 2.532x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.178% | 0.3016% | -0.0161% | 2.387x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ENAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.034% | 0.6278% | 0.6456% | 1.225x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ONDOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0901% | 0.4529% | 0.3375% | 0.657x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4872% | 2.0282% | 1.4052% | 1.144x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| EVAAUSDT | SHORT | 2026-12-04 17:09 | 18 | 41 | 1 | 41 / 60 | 68.33% | 42.2713%
| BEATUSDT | SHORT | 2026-12-04 14:27 | 18 | 41 | 1 | 41 / 60 | 68.33% | 4.7247%
| HBARUSDT | LONG | 2026-12-05 20:54 | 41 | 19 | 0 | 41 / 60 | 68.33% | 4.5269%
| PROMUSDT | LONG | 2026-12-05 07:08 | 41 | 17 | 2 | 41 / 60 | 68.33% | 6.2345%
| SOLUSDT | LONG | 2026-11-24 22:04 | 40 | 20 | 0 | 40 / 60 | 66.67% | 0.3963%
| PROSUSDT | LONG | 2026-11-25 06:48 | 40 | 20 | 0 | 40 / 60 | 66.67% | 11.0494%
| ETHUSDT | SHORT | 2026-12-03 23:58 | 19 | 40 | 1 | 40 / 60 | 66.67% | 0.2422%
| PARTIUSDT | SHORT | 2026-12-04 18:10 | 19 | 40 | 1 | 40 / 60 | 66.67% | 19.6536%
| IDOLUSDT | LONG | 2026-12-05 09:24 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.5528%
| EVAAUSDT | SHORT | 2026-11-25 01:53 | 20 | 39 | 1 | 39 / 60 | 65.0% | 3.5352%
| PONSUSDT | LONG | 2026-11-25 16:54 | 39 | 21 | 0 | 39 / 60 | 65.0% | 5.3471%
| EVAAUSDT | SHORT | 2026-12-04 19:39 | 21 | 39 | 0 | 39 / 60 | 65.0% | 30.4195%
| OUSDT | LONG | 2026-12-05 00:11 | 39 | 21 | 0 | 39 / 60 | 65.0% | 23.3917%
| XPLUSDT | SHORT | 2026-12-05 00:18 | 20 | 39 | 1 | 39 / 60 | 65.0% | 8.14%
| BIGTIMEUSDT | SHORT | 2026-12-05 09:57 | 20 | 39 | 1 | 39 / 60 | 65.0% | 3.5193%
| GRAMUSDT | LONG | 2026-12-05 16:47 | 39 | 21 | 0 | 39 / 60 | 65.0% | 4.4487%
| AKEUSDT | LONG | 2026-12-05 13:24 | 39 | 20 | 1 | 39 / 60 | 65.0% | 5.5655%
| LABUSDT | LONG | 2026-11-23 13:56 | 38 | 22 | 0 | 38 / 60 | 63.33% | 4.0981%
| UAIUSDT | LONG | 2026-11-23 13:57 | 38 | 22 | 0 | 38 / 60 | 63.33% | 3.1938%
| INITUSDT | SHORT | 2026-11-25 18:23 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.2657%
| CYSUSDT | LONG | 2026-11-25 01:58 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.6903%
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
| HYPEUSDT | LONG | 2026-11-25 16:25 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.3505%
| EVAAUSDT | LONG | 2026-11-25 09:38 | 37 | 23 | 0 | 37 / 60 | 61.67% | 8.8695%
| BLESSUSDT | SHORT | 2026-11-25 16:12 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.6164%
| PIEVERSEUSDT | SHORT | 2026-11-25 07:39 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.4411%
| OPGUSDT | LONG | 2026-11-25 15:33 | 37 | 20 | 3 | 37 / 60 | 61.67% | 2.6731%
| TAOUSDT | LONG | 2026-11-25 16:56 | 37 | 22 | 1 | 37 / 60 | 61.67% | 3.3353%
| BCHUSDT | LONG | 2026-11-25 16:57 | 37 | 22 | 1 | 37 / 60 | 61.67% | 2.486%
| FILUSDT | LONG | 2026-11-25 16:25 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.6985%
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
| USELESSUSDT | LONG | 2026-11-24 00:15 | 36 | 21 | 3 | 36 / 60 | 60.0% | 1.7788%
| TRXUSDT | LONG | 2026-11-23 13:55 | 36 | 22 | 2 | 36 / 60 | 60.0% | 0.9622%
| INITUSDT | SHORT | 2026-11-23 19:57 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.2959%
| MAGMAUSDT | SHORT | 2026-11-24 01:06 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.2651%
| MYXUSDT | LONG | 2026-11-23 13:55 | 36 | 23 | 1 | 36 / 60 | 60.0% | 6.5704%
| MANTAUSDT | LONG | 2026-11-25 07:53 | 36 | 13 | 11 | 36 / 60 | 60.0% | 9.0723%
| ETHUSDT | SHORT | 2026-11-24 23:11 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4291%
| ZECUSDT | LONG | 2026-11-25 03:20 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.2881%
| HYPEUSDT | SHORT | 2026-11-25 00:00 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.238%
| HYPEUSDT | SHORT | 2026-11-25 13:45 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.6024%
| PEPEUSDT | SHORT | 2026-11-25 12:37 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.2481%
| LISTAUSDT | LONG | 2026-11-25 06:54 | 36 | 24 | 0 | 36 / 60 | 60.0% | 8.6771%
| PIEVERSEUSDT | SHORT | 2026-11-25 00:42 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.3168%
| BNBUSDT | LONG | 2026-11-25 16:21 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.7472%
| SKYAIUSDT | LONG | 2026-11-25 03:49 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.4003%
| SKYAIUSDT | LONG | 2026-11-25 05:04 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.2892%
| BTWUSDT | LONG | 2026-11-25 05:46 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.0053%
| BTWUSDT | LONG | 2026-11-25 06:49 | 36 | 24 | 0 | 36 / 60 | 60.0% | 5.9231%
| XPLUSDT | LONG | 2026-11-25 16:55 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.4929%
| MONUSDT | LONG | 2026-11-25 02:34 | 36 | 18 | 6 | 36 / 60 | 60.0% | 3.8257%
| PENGUUSDT | SHORT | 2026-11-25 14:34 | 22 | 36 | 2 | 36 / 60 | 60.0% | -0.7404%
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

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 20 | RED | 9 | No |
| 1000SATSUSDT | 10 | RED | 13 | No |
| 1MBABYDOGEUSDT | 8 | RED | 9 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 20 | GREEN | 22 | No |
| ACEUSDT | 12 | RED | 33 | No |
| ACTUSDT | 8 | GREEN | 24 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 20 | RED | 24 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 20 | GREEN | 10 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 20 | RED | 31 | No |
| ALGOUSDT | 20 | RED | 31 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 20 | RED | 17 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 20 | RED | 17 | No |
| APEUSDT | 8 | RED | 10 | No |
| APRUSDT | 20 | RED | 17 | No |
| APTUSDT | 20 | GREEN | 30 | No |
| ARBUSDT | 20 | RED | 33 | No |
| ARIAUSDT | 20 | GREEN | 31 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 20 | RED | 18 | No |
| ARXUSDT | 20 | RED | 26 | No |
| ASTERUSDT | 20 | GREEN | 18 | No |
| ATOMUSDT | 20 | RED | 14 | No |
| ATUSDT | 12 | RED | 21 | No |
| AVAXUSDT | 20 | RED | 33 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 8 | RED | 12 | No |
| BABYUSDT | 15 | RED | 19 | No |
| BANKUSDT | 20 | RED | 13 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 20 | GREEN | 30 | No |
| BEAMUSDT | 14 | RED | 11 | No |
| BEATUSDT | 20 | GREEN | 16 | No |
| BERAUSDT | 13 | GREEN | 5 | No |
| BGBUSDT | 20 | RED | 15 | No |
| BIGTIMEUSDT | 13 | RED | 16 | No |
| BILLUSDT | 8 | RED | 17 | No |
| BIRBUSDT | 8 | GREEN | 9 | No |
| BLESSUSDT | 20 | RED | 27 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 20 | RED | 32 | No |
| BOMEUSDT | 20 | RED | 14 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 11 | RED | 32 | No |
| BSBUSDT | 8 | RED | 10 | No |
| BTCUSDT | 20 | RED | 35 | Yes |
| BTWUSDT | 20 | GREEN | 34 | No |
| BUSDT | 14 | RED | 6 | No |
| CAKEUSDT | 9 | GREEN | 30 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 20 | RED | 4 | No |
| CFXUSDT | 5 | RED | 24 | No |
| CHIPUSDT | 17 | RED | 24 | No |
| CKBUSDT | 8 | GREEN | 35 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 5 | RED | 28 | No |
| COMPUSDT | 8 | RED | 24 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 19 | RED | 6 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 5 | RED | 16 | No |
| CRVUSDT | 20 | GREEN | 15 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 20 | GREEN | 19 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 20 | RED | 16 | No |
| DASHUSDT | 15 | RED | 19 | No |
| DEXEUSDT | 20 | GREEN | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 20 | RED | 31 | No |
| DOGSUSDT | 8 | GREEN | 9 | No |
| DOODUSDT | 5 | RED | 8 | No |
| DOSUSDT | 18 | RED | 16 | No |
| DOTUSDT | 20 | GREEN | 10 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 14 | GREEN | 18 | No |
| EIGENUSDT | 17 | RED | 11 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 20 | RED | 9 | No |
| ENAUSDT | 20 | GREEN | 29 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 18 | RED | 11 | No |
| ERAUSDT | 17 | RED | 29 | No |
| ETCUSDT | 20 | RED | 20 | No |
| ETHFIUSDT | 20 | RED | 19 | No |
| ETHUSDT | 20 | RED | 33 | No |
| EULUSDT | 8 | RED | 22 | No |
| EURUSDUSDT | 9 | RED | 11 | No |
| EVAAUSDT | 20 | RED | 34 | No |
| FARTCOINUSDT | 20 | RED | 28 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 20 | GREEN | 13 | No |
| FFUSDT | 13 | RED | 17 | No |
| FIGHTUSDT | 8 | GREEN | 30 | No |
| FILUSDT | 20 | RED | 34 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 20 | GREEN | 17 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 12 | GREEN | 13 | No |
| GALAUSDT | 20 | RED | 21 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GPSUSDT | 9 | GREEN | 5 | No |
| GRAMUSDT | 20 | RED | 23 | No |
| GRASSUSDT | 20 | RED | 11 | No |
| GRTUSDT | 10 | RED | 12 | No |
| GRVTUSDT | 20 | RED | 12 | No |
| GUSDT | 8 | GREEN | 10 | No |
| GWEIUSDT | 20 | GREEN | 6 | No |
| HAEDALUSDT | 5 | RED | 25 | No |
| HBARUSDT | 20 | GREEN | 31 | No |
| HOMEUSDT | 8 | RED | 14 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 20 | GREEN | 9 | No |
| HUSDT | 18 | GREEN | 8 | No |
| HYPEUSDT | 20 | GREEN | 31 | No |
| ICNTUSDT | 20 | GREEN | 18 | No |
| ICPUSDT | 20 | GREEN | 22 | No |
| IDOLUSDT | 20 | RED | 35 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 20 | GREEN | 30 | No |
| INJUSDT | 20 | GREEN | 29 | No |
| INXUSDT | 12 | GREEN | 15 | No |
| IOSTUSDT | 18 | GREEN | 17 | No |
| IOTAUSDT | 2 | RED | 17 | No |
| IRYSUSDT | 20 | GREEN | 30 | No |
| JASMYUSDT | 8 | RED | 1 | No |
| JCTUSDT | 20 | RED | 26 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JSTUSDT | 2 | GREEN | 11 | No |
| JTOUSDT | 19 | RED | 15 | No |
| JUPUSDT | 20 | GREEN | 18 | No |
| KAIAUSDT | 9 | RED | 8 | No |
| KAITOUSDT | 20 | GREEN | 9 | No |
| KASUSDT | 20 | GREEN | 15 | No |
| KAVAUSDT | 17 | GREEN | 19 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 20 | GREEN | 23 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 20 | GREEN | 21 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 20 | GREEN | 7 | No |
| LINKUSDT | 20 | GREEN | 28 | No |
| LISTAUSDT | 12 | GREEN | 35 | No |
| LITUSDT | 20 | RED | 16 | No |
| LSKUSDT | 20 | RED | 11 | No |
| LTCUSDT | 20 | RED | 32 | No |
| LUNCUSDT | 20 | RED | 4 | No |
| LYNUSDT | 5 | GREEN | 30 | No |
| MAGICUSDT | 16 | GREEN | 22 | No |
| MAGMAUSDT | 18 | RED | 10 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 14 | RED | 17 | No |
| MARSCOINUSDT | 20 | RED | 16 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 20 | RED | 15 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 8 | GREEN | 31 | No |
| MERLUSDT | 8 | GREEN | 9 | No |
| METUSDT | 15 | GREEN | 8 | No |
| MEUSDT | 18 | GREEN | 3 | No |
| MMTUSDT | 20 | RED | 20 | No |
| MONUSDT | 20 | GREEN | 9 | No |
| MOODENGUSDT | 12 | RED | 10 | No |
| MORPHOUSDT | 16 | RED | 6 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 11 | GREEN | 7 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 20 | RED | 10 | No |
| MUSDT | 10 | GREEN | 10 | No |
| MYXUSDT | 19 | RED | 14 | No |
| NAORISUSDT | 20 | GREEN | 18 | No |
| NEARUSDT | 20 | RED | 33 | No |
| NEIROCTOUSDT | 8 | RED | 13 | No |
| NEMUSDT | 13 | GREEN | 4 | No |
| NEOUSDT | 5 | GREEN | 29 | No |
| NIGHTUSDT | 20 | RED | 22 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 20 | RED | 26 | No |
| ONEUSDT | 13 | RED | 30 | No |
| ONGUSDT | 19 | RED | 10 | No |
| OPGUSDT | 15 | RED | 21 | No |
| OPUSDT | 20 | RED | 23 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 20 | GREEN | 11 | No |
| OUSDT | 11 | RED | 30 | No |
| PARTIUSDT | 8 | RED | 11 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 20 | RED | 20 | No |
| PENGUUSDT | 20 | RED | 21 | No |
| PEOPLEUSDT | 19 | RED | 19 | No |
| PEPEUSDT | 20 | GREEN | 31 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 20 | RED | 33 | No |
| PIPPINUSDT | 17 | RED | 24 | No |
| PIUSDT | 20 | RED | 19 | No |
| PIXELUSDT | 8 | RED | 8 | No |
| PLUMEUSDT | 20 | GREEN | 4 | No |
| PNUTUSDT | 10 | RED | 9 | No |
| POLUSDT | 20 | RED | 16 | No |
| PONSUSDT | 20 | RED | 29 | No |
| POPCATUSDT | 10 | RED | 25 | No |
| POWERUSDT | 18 | GREEN | 28 | No |
| PROMUSDT | 20 | GREEN | 8 | No |
| PROSUSDT | 16 | RED | 12 | No |
| PUMPUSDT | 20 | RED | 32 | No |
| PYTHUSDT | 20 | RED | 18 | No |
| QNTUSDT | 20 | GREEN | 24 | No |
| QUSDT | 17 | RED | 19 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 18 | RED | 16 | No |
| RAYUSDT | 20 | RED | 13 | No |
| RENDERUSDT | 20 | RED | 26 | No |
| RESOLVUSDT | 8 | RED | 26 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 20 | GREEN | 26 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 13 | RED | 15 | No |
| SAHARAUSDT | 17 | RED | 29 | No |
| SANDUSDT | 20 | RED | 26 | No |
| SAPIENUSDT | 9 | RED | 12 | No |
| SEIUSDT | 20 | GREEN | 21 | No |
| SENTUSDT | 5 | GREEN | 13 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 20 | RED | 33 | No |
| SIRENUSDT | 12 | RED | 17 | No |
| SKYAIUSDT | 20 | RED | 14 | No |
| SKYUSDT | 20 | RED | 17 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SOLUSDT | 20 | RED | 31 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 2 | GREEN | 9 | No |
| SPACEUSDT | 17 | GREEN | 27 | No |
| SPKUSDT | 14 | RED | 31 | No |
| SPXUSDT | 11 | GREEN | 17 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 7 | RED | 32 | No |
| STABLEUSDT | 8 | GREEN | 14 | No |
| STONKUSDT | 11 | GREEN | 13 | No |
| STRKUSDT | 20 | GREEN | 34 | No |
| STXUSDT | 20 | GREEN | 8 | No |
| SUIUSDT | 20 | RED | 30 | No |
| SUSDT | 8 | GREEN | 23 | No |
| SUSHIUSDT | 8 | RED | 9 | No |
| SYNUSDT | 10 | RED | 15 | No |
| TAGUSDT | 5 | RED | 27 | No |
| TAOUSDT | 20 | RED | 32 | No |
| THETAUSDT | 8 | RED | 4 | No |
| TIAUSDT | 20 | RED | 20 | No |
| TRBUSDT | 14 | GREEN | 17 | No |
| TRUMPUSDT | 20 | RED | 33 | No |
| TRXUSDT | 20 | GREEN | 17 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 19 | RED | 7 | No |
| UAIUSDT | 20 | RED | 28 | No |
| UBUSDT | 13 | RED | 8 | No |
| UNITASUSDT | 12 | RED | 18 | No |
| UNIUSDT | 20 | RED | 31 | No |
| USDBRLUSDT | 20 | RED | 3 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 20 | RED | 21 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 8 | RED | 31 | No |
| VELVETUSDT | 17 | RED | 29 | No |
| VETUSDT | 5 | GREEN | 22 | No |
| VIRTUALUSDT | 20 | RED | 21 | No |
| VVVUSDT | 20 | RED | 24 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 20 | GREEN | 29 | No |
| WLDUSDT | 20 | RED | 31 | No |
| WLFIUSDT | 20 | RED | 25 | No |
| WUSDT | 8 | RED | 15 | No |
| XANUSDT | 5 | RED | 36 | No |
| XLMUSDT | 20 | GREEN | 37 | No |
| XMRUSDT | 20 | RED | 30 | No |
| XPLUSDT | 20 | RED | 27 | No |
| XRPUSDT | 20 | RED | 29 | Yes |
| XVGUSDT | 5 | GREEN | 14 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 20 | RED | 33 | No |
| ZENUSDT | 16 | RED | 16 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZETAUSDT | 8 | GREEN | 27 | No |
| ZKUSDT | 13 | RED | 25 | No |
| ZORAUSDT | 2 | RED | 3 | No |
| ZROUSDT | 20 | RED | 22 | No |
| 牛来USDT | 20 | RED | 5 | No |
| 龙虾USDT | 20 | RED | 19 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4070 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 29 | 2027 |
| $100m+ 24h futures turnover | 6 | 600 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 9886; negative outcomes: 13867; flat: 0
- Win rate among scored outcomes: 41.6%
- Gross positive outcomes: 55608.238894 USDT
- Gross negative outcomes: 66554.893572 USDT
- Total estimated net after trading fees: -10946.654678 USDT
- Profit factor (gross gains / gross losses): 0.836
- Average winning outcome: 5.624948 USDT
- Average losing outcome: -4.799516 USDT
- Mean estimated net result: -6.40 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2205 | 833 | 1372 | -20.20 |
| breakout | 3083 | 1362 | 1721 | 6.16 |
| ema_volume | 18465 | 7691 | 10774 | -6.84 |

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
