# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-13T02:14:55.353131+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 326
- Current Bitget turnover-watchlist contracts: 117
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2716
- Watch-only RSI conditions (no entry): 4359
- Two-snapshot order-book shadow outcomes: 22925
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 8498
- Checks meeting 40+ same-colour candles: 10

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 805
- Breakout-based trend starts found: 12688 (LONG: 6276; SHORT: 6412)
- Average direction-matching candle share in first hour: 27.2%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 805
- Complete trend events with early-window measurements: 12688

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12688 | 41.6% | 6178/12688 (48.7%) | -0.0086% |
| 10 | 12688 | 33.9% | 6212/12688 (49.0%) | -0.0079% |
| 15 | 12688 | 31.3% | 6188/12688 (48.8%) | -0.0075% |
| 20 | 12688 | 30.0% | 6134/12688 (48.3%) | -0.0193% |
| 30 | 12688 | 28.6% | 6128/12688 (48.3%) | -0.0069% |
| 60 | 12688 | 27.2% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 278
- LONG/SHORT ignition candidates (score at least 4/7): 40
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| BNBUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.2129% | -0.2239% | -0.2371% | 1.98x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| XLMUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.1865% | -0.4449% | -0.8312% | 3.188x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ARBUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.2316% | -0.3018% | -0.336% | 2.521x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ZROUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.6245% | -0.903% | -0.4793% | 138.446x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| KAIAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4374% | 0.9592% | 1.6364% | 7.228x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MAGMAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3492% | 0.6015% | 0.5634% | 2.645x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4446% | -0.463% | 2.4159% | 1.117x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3404% | -0.4675% | -0.1741% | 238.003x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| JTOUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3896% | -0.3249% | -0.5195% | 54.023x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ZENUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5595% | -0.8369% | 0.9533% | 0.768x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| IDOLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5993% | 0.5357% | 0.6316% | 7.654x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3133% | -0.2594% | -0.1445% | 4.333x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| AVAXUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1896% | -0.2239% | -0.2642% | 2.557x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| ONDOUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3277% | -0.281% | -0.1163% | 6.618x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| PIEVERSEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6541% | 0.6911% | 0.9129% | 2.679x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FFUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5599% | 0.8299% | 0.2333% | 1.928x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| API3USDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1335% | -0.2001% | -0.0667% | 5.095x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| SPACEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.6077% | 1.6077% | 1.4217% | 0.502x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BARDUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6536% | 0.7853% | -0.1274% | 2.087x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| AXISUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5046% | 0.4152% | -3.1426% | 0.149x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| PENDLEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3658% | -0.3658% | 0.0708% | 22.441x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| EULUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.3141% | -1.1842% | 1.9706% | 6.358x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| MEGAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5999% | -1.2694% | -1.3623% | 1.646x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| REZUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3982% | 0.6789% | -0.3834% | 0.594x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MMTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1784% | -0.3562% | -0.3698% | 1.247x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| CFGUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1311% | 0.1969% | unavailable | 3.3x | 1/0 | OI_HISTORY_UNAVAILABLE |
| SQDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.5534% | 3.5644% | 3.3129% | 2.198x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2084% | -0.2377% | -0.2339% | 3.464x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ENAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2398% | -0.2298% | -0.3169% | 2.693x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| UMAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4049% | -1.8182% | -0.2427% | 1.138x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| WLDUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2883% | -0.5273% | -0.6836% | 0.437x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| FETUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2334% | -0.3497% | 0.0234% | 8.637x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TAOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3437% | -0.4108% | -0.2388% | 0.863x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| WLFIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6192% | -0.4651% | -0.5148% | 1.384x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| BLESSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.1649% | 0.5933% | 0.4127% | 1.727x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1494% | -0.1991% | -0.0868% | 0.328x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| KATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3888% | 0.3888% | -1.5043% | 141.021x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MOVRUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3622% | -2.7635% | -7.7463% | 2.638x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| JUPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.0499% | -0.2988% | 0.0018% | 5.021x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| XPINUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2013% | -0.1869% | 0.2699% | 0.147x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| INITUSDT | LONG | 2026-12-09 13:12 | 45 | 14 | 1 | 45 / 60 | 75.0% | 8.0119%
| ACTUSDT | LONG | 2026-12-11 05:03 | 43 | 16 | 1 | 43 / 60 | 71.67% | 6.1173%
| EVAAUSDT | LONG | 2026-12-11 04:31 | 42 | 18 | 0 | 42 / 60 | 70.0% | 37.6629%
| PEPEUSDT | LONG | 2026-12-11 16:54 | 42 | 17 | 1 | 42 / 60 | 70.0% | 3.2304%
| PEPEUSDT | SHORT | 2026-12-10 00:47 | 18 | 41 | 1 | 41 / 60 | 68.33% | 1.2082%
| SKYAIUSDT | SHORT | 2026-12-10 06:09 | 19 | 41 | 0 | 41 / 60 | 68.33% | 22.3795%
| NMRUSDT | LONG | 2026-12-09 14:08 | 41 | 15 | 4 | 41 / 60 | 68.33% | 1.3812%
| BTCUSDT | SHORT | 2026-12-10 08:11 | 20 | 40 | 0 | 40 / 60 | 66.67% | 1.5282%
| PONSUSDT | LONG | 2026-12-09 22:52 | 40 | 20 | 0 | 40 / 60 | 66.67% | 7.6997%
| XLMUSDT | SHORT | 2026-12-11 13:29 | 19 | 40 | 1 | 40 / 60 | 66.67% | 1.5224%
| BARDUSDT | LONG | 2026-12-11 08:42 | 40 | 14 | 6 | 40 / 60 | 66.67% | 28.6458%
| DOODUSDT | LONG | 2026-12-12 09:05 | 40 | 18 | 2 | 40 / 60 | 66.67% | 9.2671%
| BTWUSDT | LONG | 2026-12-12 09:30 | 40 | 20 | 0 | 40 / 60 | 66.67% | 10.7805%
| POWERUSDT | LONG | 2026-12-12 10:58 | 40 | 20 | 0 | 40 / 60 | 66.67% | 8.1785%
| DOODUSDT | LONG | 2026-12-12 09:05 | 40 | 18 | 2 | 40 / 60 | 66.67% | 9.2671%
| ARIAUSDT | SHORT | 2026-12-12 17:28 | 17 | 40 | 3 | 40 / 60 | 66.67% | 3.5372%
| ETHUSDT | SHORT | 2026-12-10 08:11 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.5119%
| ZECUSDT | SHORT | 2026-12-09 16:35 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.4346%
| HYPEUSDT | LONG | 2026-12-09 12:18 | 39 | 21 | 0 | 39 / 60 | 65.0% | 2.3413%
| ACTUSDT | SHORT | 2026-12-11 08:18 | 19 | 39 | 2 | 39 / 60 | 65.0% | 6.5979%
| TNSRUSDT | LONG | 2026-12-13 00:04 | 39 | 18 | 3 | 39 / 60 | 65.0% | 21.2102%
| ALLOUSDT | LONG | 2026-12-09 14:34 | 38 | 22 | 0 | 38 / 60 | 63.33% | 6.7958%
| ALLOUSDT | SHORT | 2026-12-09 23:33 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.5728%
| BNBUSDT | LONG | 2026-12-09 12:04 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.5127%
| BNBUSDT | SHORT | 2026-12-10 08:10 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.4232%
| SKYAIUSDT | LONG | 2026-12-09 12:49 | 38 | 21 | 1 | 38 / 60 | 63.33% | 0.0264%
| FFUSDT | SHORT | 2026-12-09 11:45 | 22 | 38 | 0 | 38 / 60 | 63.33% | 8.581%
| INJUSDT | LONG | 2026-12-09 16:05 | 38 | 21 | 1 | 38 / 60 | 63.33% | 0.7076%
| BCHUSDT | SHORT | 2026-12-10 08:10 | 20 | 38 | 2 | 38 / 60 | 63.33% | 1.224%
| RIVERUSDT | LONG | 2026-12-11 13:36 | 38 | 20 | 2 | 38 / 60 | 63.33% | 13.8249%
| PROSUSDT | LONG | 2026-12-11 10:50 | 38 | 22 | 0 | 38 / 60 | 63.33% | -2.2158%
| MARSCOINUSDT | LONG | 2026-12-11 10:45 | 38 | 19 | 3 | 38 / 60 | 63.33% | 13.9024%
| ALLOUSDT | LONG | 2026-12-11 10:02 | 38 | 18 | 4 | 38 / 60 | 63.33% | 2.6582%
| ELSAUSDT | LONG | 2026-12-11 08:36 | 38 | 19 | 3 | 38 / 60 | 63.33% | 4.3356%
| PIEVERSEUSDT | SHORT | 2026-12-12 11:04 | 21 | 38 | 1 | 38 / 60 | 63.33% | 2.5983%
| SKYAIUSDT | LONG | 2026-12-12 09:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 4.7373%
| KITEUSDT | SHORT | 2026-12-12 03:16 | 21 | 38 | 1 | 38 / 60 | 63.33% | 10.2006%
| INITUSDT | LONG | 2026-12-12 17:56 | 38 | 20 | 2 | 38 / 60 | 63.33% | 3.7847%
| SOLUSDT | SHORT | 2026-12-10 00:24 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.2939%
| ZETAUSDT | LONG | 2026-12-09 14:11 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.1123%
| ALLOUSDT | LONG | 2026-12-10 04:18 | 37 | 23 | 0 | 37 / 60 | 61.67% | 0.559%
| BTWUSDT | LONG | 2026-12-09 18:33 | 37 | 23 | 0 | 37 / 60 | 61.67% | 0.9329%
| KATUSDT | LONG | 2026-12-09 20:57 | 37 | 17 | 6 | 37 / 60 | 61.67% | 4.2297%
| UMAUSDT | LONG | 2026-12-10 09:24 | 37 | 23 | 0 | 37 / 60 | 61.67% | 33.6131%
| BCHUSDT | LONG | 2026-12-09 12:36 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.3198%
| CAPUSDT | LONG | 2026-12-09 12:24 | 37 | 20 | 3 | 37 / 60 | 61.67% | 5.2347%
| ICNTUSDT | SHORT | 2026-12-09 13:08 | 19 | 37 | 4 | 37 / 60 | 61.67% | 2.6392%
| XMRUSDT | LONG | 2026-12-09 21:25 | 37 | 15 | 8 | 37 / 60 | 61.67% | 0.9546%
| SHELLUSDT | SHORT | 2026-12-11 09:20 | 22 | 37 | 1 | 37 / 60 | 61.67% | 6.4896%
| SHELLUSDT | LONG | 2026-12-11 15:22 | 37 | 22 | 1 | 37 / 60 | 61.67% | 13.198%
| TAGUSDT | LONG | 2026-12-11 04:11 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.2262%
| OPNUSDT | LONG | 2026-12-11 08:07 | 37 | 15 | 8 | 37 / 60 | 61.67% | 8.2413%
| UBUSDT | SHORT | 2026-12-12 05:39 | 22 | 37 | 1 | 37 / 60 | 61.67% | 10.881%
| SOLUSDT | SHORT | 2026-12-10 01:27 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.3028%
| ZECUSDT | LONG | 2026-12-09 21:27 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.7515%
| HYPEUSDT | LONG | 2026-12-09 22:10 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.5642%
| ALLOUSDT | LONG | 2026-12-09 16:03 | 36 | 24 | 0 | 36 / 60 | 60.0% | 7.1895%
| FIGHTUSDT | LONG | 2026-12-09 15:34 | 36 | 23 | 1 | 36 / 60 | 60.0% | 6.8292%
| FIGHTUSDT | SHORT | 2026-12-09 21:07 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.4096%
| BTWUSDT | LONG | 2026-12-10 05:28 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.9509%
| PONSUSDT | SHORT | 2026-12-10 09:24 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.2026%
| ALGOUSDT | LONG | 2026-12-09 20:07 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.0265%
| CAPUSDT | LONG | 2026-12-09 15:44 | 36 | 23 | 1 | 36 / 60 | 60.0% | 3.6766%
| BLESSUSDT | SHORT | 2026-12-09 16:02 | 22 | 36 | 2 | 36 / 60 | 60.0% | 4.511%
| XMRUSDT | LONG | 2026-12-09 14:13 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.9738%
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
| QNTUSDT | LONG | 2026-12-08 08:45 | 35 | 17 | 8 | 35 / 60 | 58.33% | 1.989%
| IDOLUSDT | LONG | 2026-12-08 14:11 | 35 | 21 | 4 | 35 / 60 | 58.33% | -0.5989%
| INXUSDT | LONG | 2026-12-08 12:07 | 35 | 23 | 2 | 35 / 60 | 58.33% | 4.6894%
| BTCUSDT | LONG | 2026-12-09 12:26 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.782%
| ETHUSDT | SHORT | 2026-12-10 00:20 | 24 | 35 | 1 | 35 / 60 | 58.33% | 0.8018%
| SOLUSDT | LONG | 2026-12-09 12:36 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.4773%
| XRPUSDT | SHORT | 2026-12-10 08:06 | 22 | 35 | 3 | 35 / 60 | 58.33% | 1.6163%
| ENAUSDT | SHORT | 2026-12-10 00:58 | 23 | 35 | 2 | 35 / 60 | 58.33% | 0.9036%
| ALLOUSDT | LONG | 2026-12-09 12:02 | 35 | 25 | 0 | 35 / 60 | 58.33% | 4.0368%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 4 | GREEN | 28 | No |
| 1000BONKUSDT | 39 | RED | 6 | No |
| 1000SATSUSDT | 29 | RED | 5 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 39 | RED | 28 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 27 | RED | 34 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 39 | GREEN | 15 | No |
| AEONUSDT | 18 | RED | 16 | No |
| AEROUSDT | 39 | RED | 12 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 39 | RED | 26 | No |
| ALGOUSDT | 39 | GREEN | 29 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 39 | GREEN | 21 | No |
| ALTUSDT | 5 | RED | 4 | No |
| AMDLUSDT | 37 | RED | 6 | No |
| APEUSDT | 27 | RED | 7 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 36 | GREEN | 7 | No |
| APTUSDT | 39 | RED | 23 | No |
| ARBUSDT | 39 | RED | 31 | No |
| ARCUSDT | 15 | GREEN | 12 | No |
| ARIAUSDT | 39 | RED | 19 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 2 | RED | 7 | No |
| ARTYUSDT | 16 | RED | 15 | No |
| ARUSDT | 38 | RED | 8 | No |
| ARXUSDT | 33 | RED | 16 | No |
| ASTERUSDT | 39 | RED | 15 | No |
| ATOMUSDT | 39 | RED | 14 | No |
| ATUSDT | 17 | GREEN | 26 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 7 | GREEN | 10 | No |
| AVAXUSDT | 39 | RED | 27 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 23 | GREEN | 5 | No |
| AXLUSDT | 3 | GREEN | 3 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 28 | GREEN | 5 | No |
| BANANAS31USDT | 7 | GREEN | 7 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 14 | GREEN | 6 | No |
| BARDUSDT | 16 | GREEN | 17 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 12 | RED | 7 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 39 | GREEN | 29 | No |
| BEAMUSDT | 32 | RED | 6 | No |
| BEATUSDT | 39 | GREEN | 12 | No |
| BERAUSDT | 27 | GREEN | 12 | No |
| BGBUSDT | 39 | RED | 14 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 25 | GREEN | 18 | No |
| BILLUSDT | 20 | GREEN | 17 | No |
| BIOUSDT | 6 | GREEN | 1 | No |
| BIRBUSDT | 18 | GREEN | 32 | No |
| BLESSUSDT | 39 | GREEN | 28 | No |
| BLURUSDT | 14 | GREEN | 5 | No |
| BNBUSDT | 39 | RED | 31 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 25 | GREEN | 15 | No |
| BSBUSDT | 27 | RED | 10 | No |
| BSVUSDT | 15 | RED | 2 | No |
| BTCUSDT | 39 | RED | 33 | Yes |
| BTWUSDT | 39 | GREEN | 30 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 20 | GREEN | 20 | No |
| CCUSDT | 1 | GREEN | 4 | No |
| CFGUSDT | 35 | GREEN | 4 | No |
| CFXUSDT | 16 | RED | 32 | No |
| CHILLGUYUSDT | 2 | GREEN | 16 | No |
| CHIPUSDT | 39 | RED | 6 | No |
| CKBUSDT | 27 | GREEN | 29 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 27 | RED | 6 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 37 | GREEN | 4 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 11 | RED | 3 | No |
| CRVUSDT | 39 | RED | 11 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 39 | GREEN | 10 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 34 | GREEN | 7 | No |
| DATAUSDT | 4 | GREEN | 26 | No |
| DEEPUSDT | 12 | RED | 3 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 39 | RED | 26 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 12 | GREEN | 11 | No |
| DOSUSDT | 25 | RED | 12 | No |
| DOTUSDT | 39 | RED | 8 | No |
| DYMUSDT | 3 | RED | 12 | No |
| EDGEUSDT | 16 | RED | 5 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 27 | RED | 8 | No |
| ELICEUSDT | 17 | GREEN | 4 | No |
| ELSAUSDT | 38 | GREEN | 11 | Yes |
| ENAUSDT | 39 | RED | 34 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 34 | GREEN | 27 | No |
| ERAUSDT | 37 | RED | 10 | No |
| ESPUSDT | 21 | RED | 3 | No |
| ETCUSDT | 39 | GREEN | 31 | No |
| ETHFIUSDT | 39 | RED | 11 | No |
| ETHUSDT | 39 | RED | 33 | No |
| EULUSDT | 27 | GREEN | 23 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 39 | RED | 30 | No |
| FARTCOINUSDT | 39 | RED | 28 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 39 | RED | 9 | No |
| FFUSDT | 32 | GREEN | 12 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 27 | RED | 33 | No |
| FILUSDT | 39 | RED | 27 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 35 | GREEN | 4 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FLUXUSDT | 3 | GREEN | 7 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| FORMUSDT | 2 | RED | 5 | No |
| GALAUSDT | 39 | GREEN | 3 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 5 | RED | 26 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 18 | GREEN | 8 | No |
| GRAMUSDT | 39 | RED | 8 | No |
| GRASSUSDT | 39 | GREEN | 11 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 39 | RED | 4 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 34 | GREEN | 22 | No |
| HAEDALUSDT | 11 | RED | 11 | No |
| HBARUSDT | 39 | RED | 24 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 32 | GREEN | 12 | No |
| HYPEUSDT | 39 | RED | 33 | No |
| ICNTUSDT | 39 | RED | 28 | No |
| ICPUSDT | 39 | RED | 13 | No |
| IDOLUSDT | 39 | RED | 23 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 39 | GREEN | 35 | Yes |
| INJUSDT | 39 | RED | 24 | No |
| INUSDT | 13 | GREEN | 5 | No |
| INXUSDT | 18 | RED | 3 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 8 | RED | 13 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 22 | GREEN | 3 | No |
| JCTUSDT | 39 | GREEN | 9 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 6 | GREEN | 31 | No |
| JSTUSDT | 12 | GREEN | 6 | No |
| JTOUSDT | 38 | RED | 14 | No |
| JUPUSDT | 39 | RED | 20 | No |
| KAIAUSDT | 15 | RED | 17 | No |
| KAITOUSDT | 38 | GREEN | 4 | No |
| KASUSDT | 39 | RED | 15 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 29 | GREEN | 20 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 39 | RED | 12 | No |
| LAUSDT | 11 | RED | 7 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 39 | GREEN | 0 | No |
| LINEAUSDT | 19 | RED | 4 | No |
| LINKUSDT | 39 | RED | 34 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 39 | RED | 26 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 29 | RED | 7 | No |
| LTCUSDT | 39 | GREEN | 28 | No |
| LUMIAUSDT | 2 | RED | 7 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 16 | RED | 9 | No |
| MAGICUSDT | 26 | GREEN | 28 | No |
| MAGMAUSDT | 35 | GREEN | 6 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 23 | GREEN | 18 | No |
| MARSCOINUSDT | 39 | GREEN | 16 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 30 | RED | 14 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 22 | GREEN | 15 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 27 | GREEN | 10 | No |
| MEUSDT | 25 | GREEN | 21 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MMTUSDT | 39 | RED | 12 | No |
| MONUSDT | 39 | RED | 17 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 35 | GREEN | 13 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 35 | GREEN | 7 | No |
| MUSDT | 26 | GREEN | 3 | No |
| MYXUSDT | 34 | GREEN | 13 | No |
| NAORISUSDT | 36 | RED | 13 | No |
| NEARUSDT | 39 | RED | 33 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 26 | RED | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 37 | RED | 6 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 11 | RED | 17 | No |
| NOTUSDT | 2 | RED | 3 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 3 | GREEN | 3 | No |
| ONDOUSDT | 39 | RED | 17 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 33 | GREEN | 10 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 39 | RED | 6 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 31 | GREEN | 6 | No |
| OUSDT | 30 | GREEN | 20 | No |
| PARTIUSDT | 14 | GREEN | 26 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 37 | GREEN | 10 | No |
| PENGUUSDT | 39 | GREEN | 21 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 39 | GREEN | 34 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 39 | RED | 33 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 39 | RED | 31 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 29 | GREEN | 2 | No |
| PNUTUSDT | 16 | RED | 6 | No |
| POLUSDT | 36 | GREEN | 1 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 39 | GREEN | 31 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 37 | GREEN | 31 | No |
| POWRUSDT | 3 | RED | 6 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 36 | RED | 10 | No |
| PROSUSDT | 25 | RED | 26 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 39 | RED | 27 | No |
| PYTHUSDT | 39 | RED | 12 | No |
| QNTUSDT | 39 | GREEN | 15 | No |
| QUSDT | 34 | RED | 10 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 35 | GREEN | 21 | No |
| RAYUSDT | 39 | GREEN | 9 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| RENDERUSDT | 39 | RED | 19 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 12 | GREEN | 6 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 39 | GREEN | 33 | No |
| ROBOUSDT | 5 | RED | 5 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 32 | RED | 14 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 39 | RED | 13 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 24 | GREEN | 8 | No |
| SEIUSDT | 39 | RED | 12 | No |
| SENTUSDT | 26 | GREEN | 9 | No |
| SHELLUSDT | 10 | RED | 32 | No |
| SHIBUSDT | 39 | RED | 15 | No |
| SIRENUSDT | 21 | GREEN | 7 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 39 | GREEN | 36 | No |
| SKYUSDT | 35 | RED | 14 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 39 | GREEN | 30 | No |
| SOMIUSDT | 6 | GREEN | 8 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 30 | RED | 13 | No |
| SPKUSDT | 32 | RED | 21 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 16 | GREEN | 32 | No |
| SSVUSDT | 17 | RED | 12 | No |
| STABLEUSDT | 20 | GREEN | 14 | No |
| STONKUSDT | 29 | GREEN | 10 | No |
| STRKUSDT | 39 | GREEN | 29 | No |
| STXUSDT | 39 | RED | 9 | No |
| SUIUSDT | 39 | GREEN | 24 | No |
| SUSDT | 21 | GREEN | 3 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 23 | RED | 29 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 21 | GREEN | 12 | No |
| TAOUSDT | 39 | RED | 30 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 39 | GREEN | 14 | No |
| TLMUSDT | 7 | RED | 6 | No |
| TNSRUSDT | 3 | GREEN | 28 | No |
| TRBUSDT | 28 | RED | 8 | No |
| TREEUSDT | 2 | RED | 11 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 39 | RED | 25 | No |
| TRUSTUSDT | 10 | RED | 16 | No |
| TRXUSDT | 39 | GREEN | 12 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 39 | GREEN | 20 | No |
| UBUSDT | 29 | RED | 19 | No |
| UMAUSDT | 7 | GREEN | 20 | No |
| UNITASUSDT | 33 | RED | 8 | No |
| UNIUSDT | 39 | RED | 23 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 13 | RED | 4 | No |
| USELESSUSDT | 39 | RED | 18 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 27 | GREEN | 11 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 39 | RED | 9 | No |
| VVVUSDT | 39 | RED | 24 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 4 | GREEN | 3 | No |
| WIFUSDT | 39 | RED | 14 | No |
| WLDUSDT | 39 | RED | 25 | No |
| WLFIUSDT | 39 | RED | 22 | No |
| WOOUSDT | 17 | RED | 20 | No |
| WUSDT | 12 | GREEN | 11 | No |
| XANUSDT | 22 | RED | 12 | No |
| XLMUSDT | 39 | RED | 28 | No |
| XMRUSDT | 39 | GREEN | 25 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 39 | GREEN | 21 | No |
| XRPUSDT | 39 | GREEN | 28 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 18 | GREEN | 20 | No |
| ZBTUSDT | 4 | RED | 2 | No |
| ZECUSDT | 39 | RED | 30 | No |
| ZENUSDT | 33 | GREEN | 11 | No |
| ZESTUSDT | 12 | GREEN | 12 | No |
| ZETAUSDT | 27 | RED | 24 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 6 | GREEN | 8 | No |
| ZKUSDT | 32 | RED | 6 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 39 | RED | 16 | No |
| 牛来USDT | 39 | RED | 2 | No |
| 龙虾USDT | 39 | RED | 11 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4695 |
| $1m–$10m 24h futures turnover | 50 | 4997 |
| $10m–$100m 24h futures turnover | 15 | 1225 |
| $100m+ 24h futures turnover | 2 | 571 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7678; negative outcomes: 15247; flat: 0
- Win rate among scored outcomes: 33.5%
- Gross positive outcomes: 53537.505782 USDT
- Gross negative outcomes: 94882.255332 USDT
- Total estimated net after trading fees: -41344.749550 USDT
- Profit factor (gross gains / gross losses): 0.564
- Average winning outcome: 6.972845 USDT
- Average losing outcome: -6.223011 USDT
- Mean estimated net result: -31.65 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2613 | 882 | 1731 | -37.46 |
| breakout | 3350 | 1051 | 2299 | -25.03 |
| ema_volume | 16962 | 5745 | 11217 | -32.07 |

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
