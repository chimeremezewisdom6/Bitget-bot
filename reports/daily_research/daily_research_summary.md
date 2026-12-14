# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-14T05:13:40.182078+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 337
- Current Bitget turnover-watchlist contracts: 115
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2723
- Watch-only RSI conditions (no entry): 4426
- Two-snapshot order-book shadow outcomes: 22851
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 9098
- Checks meeting 40+ same-colour candles: 11

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 810
- Breakout-based trend starts found: 12676 (LONG: 6275; SHORT: 6401)
- Average direction-matching candle share in first hour: 25.8%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 810
- Complete trend events with early-window measurements: 12676

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12676 | 40.6% | 6035/12676 (47.6%) | -0.0185% |
| 10 | 12676 | 32.7% | 6099/12676 (48.1%) | -0.0190% |
| 15 | 12676 | 29.9% | 6106/12676 (48.2%) | -0.0159% |
| 20 | 12676 | 28.6% | 6056/12676 (47.8%) | -0.0190% |
| 30 | 12676 | 27.1% | 6012/12676 (47.4%) | -0.0107% |
| 60 | 12676 | 25.8% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 274
- LONG/SHORT ignition candidates (score at least 4/7): 16
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| INITUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 2.3137% | 2.6938% | -0.6051% | 1.213x | 5/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| POWRUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4535% | -0.3028% | -0.433% | 21.109x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| API3USDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1335% | -0.2001% | -0.0667% | 5.095x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| WIFUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1908% | -1.0407% | -0.9252% | 0.294x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| ARTYUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4778% | -0.5966% | -0.1053% | 2.294x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| KATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3888% | 0.3888% | -1.5043% | 141.021x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| XPINUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2013% | -0.1869% | 0.2699% | 0.147x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| EULUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8571% | 0.5698% | 1.4104% | 4.584x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AXLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1184% | -0.9393% | 0.1899% | 3.7x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1322% | -0.5353% | 0.4009% | 0.113x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYAIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1578% | 0.2281% | 0.9612% | 2.322x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3364% | -1.2088% | 0.7545% | 0.214x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2953% | -0.9897% | -0.7816% | 0.356x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| XMRUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2489% | -0.7233% | -0.5508% | 0.126x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| AKEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6057% | 0.3019% | 1.1975% | 0.163x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MOVRUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3622% | -2.7635% | -7.7463% | 2.638x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| BLURUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.597% | 0.597% | 0.0202% | 1.864x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RENDERUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2435% | -0.927% | -0.9553% | 0.575x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| PENGUUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2355% | -0.8693% | -0.8376% | 0.007x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| MANTRAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.0135% | 0.1367% | 1.9138% | 4.554x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| UNITASUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.2812% | 1.2369% | 1.614% | 5.478x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| QUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3638% | -0.368% | 0.246% | 0.978x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| IDOLUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1975% | 0.8181% | 0.8045% | 2.112x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZAMAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4808% | 0.6623% | 0.5468% | 0.221x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| UAIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6498% | 0.5047% | 0.4521% | 9.001x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BATUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.2981% | -0.8151% | -1.5802% | 0.154x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| ETHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1228% | -1.1201% | -1.4092% | 0.332x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| XRPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2151% | -0.7354% | -0.5359% | 0.236x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ENAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2347% | -0.8821% | -0.8832% | 0.272x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| HYPEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1092% | -1.1893% | -1.0706% | 0.175x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| BARDUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.3008% | -0.5961% | -0.4721% | 0.401x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| AAVEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1164% | -0.6367% | 1.1579% | 0.479x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUMPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4243% | -0.506% | 0.5335% | 0.185x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SANTOSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1679% | 0.1679% | unavailable | 2.782x | 1/0 | OI_HISTORY_UNAVAILABLE |
| TAOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1459% | -0.4779% | -0.3161% | 0.281x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| LINKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5707% | -1.2355% | -1.159% | 0.585x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| XLMUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1184% | -0.5726% | -0.0045% | 0.751x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| PIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3251% | -1.6747% | -2.3514% | 1.504x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| XPLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1233% | -0.8564% | -0.034% | 0.081x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| OGUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5075% | 0.3356% | 1.1209% | 1.169x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| UNIUSDT | LONG | 2026-12-11 09:42 | 35 | 17 | 8 | 35 / 60 | 58.33% | 1.3459%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 7 | RED | 25 | No |
| 1000BONKUSDT | 42 | RED | 11 | No |
| 1000SATSUSDT | 32 | RED | 17 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 42 | RED | 25 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 30 | RED | 27 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 42 | RED | 26 | No |
| AEONUSDT | 20 | GREEN | 3 | No |
| AEROUSDT | 42 | RED | 12 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 42 | GREEN | 26 | No |
| ALGOUSDT | 42 | RED | 31 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 42 | GREEN | 28 | No |
| ALTUSDT | 6 | RED | 8 | No |
| AMDLUSDT | 40 | RED | 15 | No |
| APEUSDT | 30 | GREEN | 13 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 37 | GREEN | 14 | No |
| APTUSDT | 42 | RED | 30 | No |
| ARBUSDT | 42 | RED | 42 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 42 | RED | 11 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 4 | RED | 6 | No |
| ARTYUSDT | 19 | GREEN | 18 | No |
| ARUSDT | 40 | GREEN | 4 | No |
| ARXUSDT | 33 | RED | 16 | No |
| ASTERUSDT | 42 | RED | 16 | No |
| ATOMUSDT | 42 | RED | 22 | No |
| ATUSDT | 20 | GREEN | 23 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 9 | RED | 22 | No |
| AVAXUSDT | 42 | RED | 28 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 6 | GREEN | 28 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 31 | RED | 13 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 16 | GREEN | 9 | No |
| BARDUSDT | 19 | RED | 18 | No |
| BASEDUSDT | 6 | GREEN | 8 | No |
| BATUSDT | 15 | RED | 17 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 42 | RED | 33 | No |
| BEAMUSDT | 35 | RED | 10 | No |
| BEATUSDT | 40 | GREEN | 12 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 42 | GREEN | 15 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 25 | GREEN | 18 | No |
| BILLUSDT | 21 | GREEN | 10 | No |
| BIOUSDT | 7 | RED | 12 | No |
| BIRBUSDT | 21 | RED | 15 | No |
| BLESSUSDT | 42 | RED | 24 | No |
| BLURUSDT | 14 | GREEN | 5 | No |
| BNBUSDT | 42 | RED | 32 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 26 | GREEN | 30 | No |
| BSBUSDT | 30 | RED | 12 | No |
| BSVUSDT | 15 | RED | 2 | No |
| BTCUSDT | 42 | RED | 35 | Yes |
| BTWUSDT | 42 | RED | 32 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 23 | GREEN | 20 | No |
| CCUSDT | 1 | GREEN | 4 | No |
| CFGUSDT | 36 | GREEN | 4 | No |
| CFXUSDT | 19 | RED | 22 | No |
| CHILLGUYUSDT | 2 | GREEN | 16 | No |
| CHIPUSDT | 40 | GREEN | 19 | No |
| CKBUSDT | 30 | GREEN | 25 | No |
| CLANKERUSDT | 3 | GREEN | 13 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 29 | GREEN | 3 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 39 | RED | 14 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 12 | RED | 16 | No |
| CRVUSDT | 42 | RED | 24 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 42 | RED | 14 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 23 | RED | 13 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 37 | RED | 21 | No |
| DATAUSDT | 7 | GREEN | 16 | No |
| DEEPUSDT | 14 | RED | 3 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 42 | RED | 30 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 15 | RED | 17 | No |
| DOSUSDT | 25 | RED | 12 | No |
| DOTUSDT | 42 | RED | 15 | No |
| DYMUSDT | 6 | RED | 18 | No |
| EDGEUSDT | 16 | RED | 5 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 28 | RED | 15 | No |
| ELICEUSDT | 19 | RED | 4 | No |
| ELSAUSDT | 41 | GREEN | 23 | Yes |
| ENAUSDT | 42 | RED | 32 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 37 | RED | 13 | No |
| ERAUSDT | 38 | GREEN | 12 | No |
| ESPUSDT | 23 | RED | 16 | No |
| ETCUSDT | 42 | RED | 22 | No |
| ETHFIUSDT | 42 | RED | 18 | No |
| ETHUSDT | 42 | RED | 34 | No |
| EULUSDT | 30 | GREEN | 12 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 42 | RED | 30 | No |
| FARTCOINUSDT | 42 | RED | 26 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 42 | GREEN | 18 | No |
| FFUSDT | 35 | RED | 19 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 30 | GREEN | 31 | No |
| FILUSDT | 42 | RED | 29 | No |
| FLOCKUSDT | 9 | RED | 10 | No |
| FLOKIUSDT | 38 | RED | 11 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 1 | RED | 20 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| FORMUSDT | 2 | RED | 5 | No |
| GALAUSDT | 42 | RED | 23 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 8 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 18 | GREEN | 8 | No |
| GRAMUSDT | 42 | RED | 16 | No |
| GRASSUSDT | 42 | GREEN | 13 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 39 | RED | 4 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 37 | RED | 7 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 42 | RED | 22 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 32 | GREEN | 12 | No |
| HYPEUSDT | 42 | RED | 39 | No |
| ICNTUSDT | 42 | RED | 31 | No |
| ICPUSDT | 42 | RED | 24 | No |
| IDOLUSDT | 42 | RED | 23 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 42 | GREEN | 38 | Yes |
| INJUSDT | 42 | RED | 28 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 11 | RED | 24 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 22 | GREEN | 3 | No |
| JCTUSDT | 42 | GREEN | 15 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 9 | GREEN | 21 | No |
| JSTUSDT | 15 | RED | 16 | No |
| JTOUSDT | 41 | RED | 29 | No |
| JUPUSDT | 42 | RED | 22 | No |
| KAIAUSDT | 18 | GREEN | 28 | No |
| KAITOUSDT | 41 | RED | 11 | No |
| KASUSDT | 42 | RED | 20 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 32 | RED | 19 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 42 | RED | 24 | No |
| LAUSDT | 11 | RED | 7 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 42 | RED | 11 | No |
| LINEAUSDT | 22 | RED | 9 | No |
| LINKUSDT | 42 | RED | 30 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 42 | RED | 25 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 30 | GREEN | 6 | No |
| LTCUSDT | 42 | RED | 27 | No |
| LUMIAUSDT | 3 | GREEN | 10 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 16 | RED | 9 | No |
| MAGICUSDT | 27 | RED | 22 | No |
| MAGMAUSDT | 36 | RED | 16 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 26 | GREEN | 35 | No |
| MARSCOINUSDT | 42 | RED | 22 | No |
| MASKUSDT | 1 | GREEN | 10 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 32 | GREEN | 8 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 22 | GREEN | 15 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 30 | RED | 15 | No |
| MEUSDT | 26 | RED | 18 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 2 | GREEN | 30 | No |
| MMTUSDT | 42 | GREEN | 22 | No |
| MONUSDT | 42 | RED | 19 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 38 | RED | 9 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 38 | RED | 6 | No |
| MUSDT | 26 | GREEN | 3 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 39 | RED | 17 | No |
| NEARUSDT | 42 | RED | 33 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 27 | RED | 3 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 39 | GREEN | 14 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 13 | RED | 9 | No |
| NOTUSDT | 4 | GREEN | 8 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 3 | GREEN | 3 | No |
| ONDOUSDT | 42 | RED | 27 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 36 | RED | 23 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 42 | RED | 22 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 32 | GREEN | 7 | No |
| OUSDT | 33 | GREEN | 35 | No |
| PARTIUSDT | 17 | GREEN | 13 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 39 | RED | 21 | No |
| PENGUUSDT | 42 | RED | 22 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 42 | RED | 32 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 42 | GREEN | 31 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 42 | RED | 28 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 30 | GREEN | 7 | No |
| PNUTUSDT | 19 | GREEN | 15 | No |
| POLUSDT | 39 | GREEN | 28 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 42 | RED | 29 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 40 | GREEN | 34 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 39 | RED | 15 | No |
| PROSUSDT | 28 | RED | 21 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 42 | RED | 30 | No |
| PYTHUSDT | 42 | RED | 18 | No |
| QNTUSDT | 42 | RED | 28 | No |
| QUSDT | 36 | RED | 9 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 38 | RED | 25 | No |
| RAYUSDT | 42 | RED | 13 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| RENDERUSDT | 42 | RED | 26 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 12 | GREEN | 6 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 42 | GREEN | 23 | No |
| ROBOUSDT | 5 | RED | 5 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 35 | GREEN | 16 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 42 | RED | 22 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 27 | RED | 30 | No |
| SEIUSDT | 42 | GREEN | 15 | No |
| SENTUSDT | 29 | RED | 32 | No |
| SHELLUSDT | 13 | RED | 28 | No |
| SHIBUSDT | 42 | RED | 26 | No |
| SIRENUSDT | 22 | GREEN | 17 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 42 | RED | 29 | No |
| SKYUSDT | 38 | RED | 16 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 42 | RED | 35 | No |
| SOMIUSDT | 6 | GREEN | 8 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 35 | RED | 3 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 19 | RED | 18 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 31 | GREEN | 16 | No |
| STRKUSDT | 42 | GREEN | 34 | No |
| STXUSDT | 42 | RED | 10 | No |
| SUIUSDT | 42 | RED | 33 | No |
| SUSDT | 23 | GREEN | 7 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 26 | RED | 24 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 24 | GREEN | 12 | No |
| TAIKOUSDT | 3 | RED | 30 | No |
| TAOUSDT | 42 | RED | 29 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 42 | RED | 21 | No |
| TLMUSDT | 7 | RED | 6 | No |
| TNSRUSDT | 6 | RED | 23 | No |
| TOWNSUSDT | 1 | RED | 11 | No |
| TRBUSDT | 31 | RED | 10 | No |
| TREEUSDT | 5 | GREEN | 9 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 42 | GREEN | 30 | No |
| TRUSTUSDT | 13 | GREEN | 29 | No |
| TRXUSDT | 42 | GREEN | 11 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 39 | GREEN | 20 | No |
| UBUSDT | 32 | RED | 16 | No |
| UMAUSDT | 10 | RED | 18 | No |
| UNITASUSDT | 36 | GREEN | 15 | No |
| UNIUSDT | 42 | RED | 31 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 13 | RED | 4 | No |
| USELESSUSDT | 42 | RED | 31 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 30 | GREEN | 15 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 42 | GREEN | 15 | No |
| VVVUSDT | 42 | RED | 35 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 5 | RED | 20 | No |
| WIFUSDT | 42 | RED | 23 | No |
| WLDUSDT | 42 | RED | 26 | No |
| WLFIUSDT | 42 | RED | 16 | No |
| WOOUSDT | 20 | RED | 13 | No |
| WUSDT | 14 | RED | 9 | No |
| XANUSDT | 22 | RED | 12 | No |
| XLMUSDT | 42 | RED | 28 | No |
| XMRUSDT | 42 | GREEN | 30 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 42 | RED | 26 | No |
| XRPUSDT | 42 | RED | 34 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 21 | GREEN | 13 | No |
| ZBTUSDT | 5 | RED | 7 | No |
| ZECUSDT | 42 | RED | 33 | No |
| ZENUSDT | 36 | RED | 16 | No |
| ZESTUSDT | 12 | GREEN | 12 | No |
| ZETAUSDT | 30 | RED | 30 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 7 | RED | 8 | No |
| ZKUSDT | 35 | RED | 11 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 42 | RED | 29 | No |
| 牛来USDT | 39 | RED | 2 | No |
| 龙虾USDT | 42 | GREEN | 21 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4699 |
| $1m–$10m 24h futures turnover | 50 | 4997 |
| $10m–$100m 24h futures turnover | 13 | 1228 |
| $100m+ 24h futures turnover | 2 | 559 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7834; negative outcomes: 15017; flat: 0
- Win rate among scored outcomes: 34.3%
- Gross positive outcomes: 59914.240477 USDT
- Gross negative outcomes: 97511.164110 USDT
- Total estimated net after trading fees: -37596.923632 USDT
- Profit factor (gross gains / gross losses): 0.614
- Average winning outcome: 7.647976 USDT
- Average losing outcome: -6.493385 USDT
- Mean estimated net result: -28.70 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2577 | 916 | 1661 | -21.69 |
| breakout | 3378 | 1066 | 2312 | -24.74 |
| ema_volume | 16896 | 5852 | 11044 | -30.55 |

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
