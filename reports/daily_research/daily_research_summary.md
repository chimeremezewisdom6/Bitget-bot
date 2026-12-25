# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-25T22:25:33.586390+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 224
- Current Bitget turnover-watchlist contracts: 115
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2316
- Watch-only RSI conditions (no entry): 5816
- Two-snapshot order-book shadow outcomes: 21868
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 21

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 816
- Breakout-based trend starts found: 12692 (LONG: 6516; SHORT: 6176)
- Average direction-matching candle share in first hour: 24.7%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 816
- Complete trend events with early-window measurements: 12692

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12692 | 39.1% | 5998/12692 (47.3%) | -0.0016% |
| 10 | 12692 | 31.0% | 6070/12692 (47.8%) | 0.0130% |
| 15 | 12692 | 28.5% | 6078/12692 (47.9%) | 0.0133% |
| 20 | 12692 | 27.3% | 5980/12692 (47.1%) | 0.0049% |
| 30 | 12692 | 25.9% | 5953/12692 (46.9%) | 0.0124% |
| 60 | 12692 | 24.7% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 203
- LONG/SHORT ignition candidates (score at least 4/7): 7
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| FRAXUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8108% | 0.9495% | 0.9541% | 1.015x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RAVEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2542% | -0.2879% | -0.2771% | 0.197x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| PUMPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3803% | -1.1635% | -1.2517% | 2.134x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| ARBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1954% | -0.9145% | -0.651% | 0.482x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| OUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3642% | 0.312% | 0.3574% | 2.946x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MMTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2011% | 0.2683% | 0.5229% | 3.025x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SHIBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1561% | -0.5595% | 0.5111% | 0.277x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ALLOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2727% | 0.3425% | 0.0843% | 1.502x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DASHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2299% | -0.2626% | -0.1249% | 0.937x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| PENDLEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2362% | -0.6951% | -0.5586% | 0.805x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| EIGENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2837% | -0.8463% | -1.0815% | 3.699x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| XTZUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1034% | -0.5147% | -0.3461% | 0.077x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| AXISUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3459% | 0.8623% | 0.0913% | 23.086x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AXSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1845% | -0.5515% | -0.5548% | 3.352x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| NEOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7067% | -0.7067% | -0.7296% | 9.501x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| LABUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0451% | 0.3622% | 0.3859% | 14.617x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| STRKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4904% | -0.5015% | -4.0113% | 9.896x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| DOGEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1194% | -0.3762% | 0.2855% | 2.239x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.18% | 0.3204% | 0.4212% | 0.65x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| TAOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1285% | 0.035% | 0.2612% | 5.697x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2276% | 0.2748% | 0.202% | 0.585x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ZILUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.457% | -0.457% | -0.9814% | 1.906x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| FIGHTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9059% | -0.5039% | -0.474% | 0.375x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| XMRUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2958% | -0.6882% | -1.3492% | 0.86x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| PONSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1584% | -0.7726% | -1.0784% | 0.314x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| BATUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.7698% | 0.2553% | 0.2851% | 2.125x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| USELESSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.164% | -1.9599% | -1.4978% | 1.895x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| POWERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5504% | 0.8881% | 0.9415% | 1.604x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FFUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1878% | 0.3999% | -0.061% | 4.662x | 1/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| OPUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.0308% | -0.4301% | -0.7058% | 1.523x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| ZROUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.4568% | -0.6915% | -0.3355% | 0.195x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| PENGUUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | -0.0602% | -0.6282% | -0.5517% | 1.826x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| RENDERUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | 0.0383% | -0.5514% | -0.7671% | 5.136x | 2/1 | NO_CLEAR_OI_CONFIRMATION |
| LITUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.8576% | -1.409% | -1.5062% | 2.905x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| RAYUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | -0.0944% | -0.3259% | 0.4701% | 0.48x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | 0.0% | -0.7952% | -0.7333% | 1.91x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| ASTERUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | 0.0744% | -0.3211% | -0.2234% | 1.597x | 2/1 | NO_CLEAR_OI_CONFIRMATION |
| BABYUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | 0.202% | 0.0% | -0.1811% | 1.939x | 1/0 | NO_CLEAR_OI_CONFIRMATION |
| VIRTUALUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.2481% | -0.4926% | -0.6321% | 18.046x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| MORPHOUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | -0.1013% | -0.2339% | -0.403% | 22.623x | 0/1 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| SKYAIUSDT | LONG | 2026-12-25 02:00 | 42 | 18 | 0 | 42 / 60 | 70.0% | 20.0709%
| BTCUSDT | SHORT | 2026-12-22 23:29 | 19 | 41 | 0 | 41 / 60 | 68.33% | 1.2671%
| CAPUSDT | LONG | 2026-12-24 18:09 | 40 | 18 | 2 | 40 / 60 | 66.67% | 2.4931%
| USELESSUSDT | LONG | 2026-12-25 17:59 | 40 | 17 | 3 | 40 / 60 | 66.67% | 6.2795%
| ETHUSDT | SHORT | 2026-12-22 23:39 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.2637%
| HYPEUSDT | SHORT | 2026-12-23 00:05 | 20 | 39 | 1 | 39 / 60 | 65.0% | 1.2704%
| SKYAIUSDT | SHORT | 2026-12-23 05:04 | 21 | 39 | 0 | 39 / 60 | 65.0% | 4.5281%
| OUSDT | SHORT | 2026-12-23 03:03 | 19 | 39 | 2 | 39 / 60 | 65.0% | 8.458%
| TAOUSDT | SHORT | 2026-12-22 23:29 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.6433%
| BTWUSDT | SHORT | 2026-12-24 02:27 | 21 | 39 | 0 | 39 / 60 | 65.0% | 7.1604%
| ARBUSDT | LONG | 2026-12-24 07:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 4.1864%
| SENTUSDT | LONG | 2026-12-24 07:17 | 39 | 14 | 7 | 39 / 60 | 65.0% | 2.6843%
| PEPEUSDT | LONG | 2026-12-25 09:39 | 39 | 19 | 2 | 39 / 60 | 65.0% | 2.5907%
| ENAUSDT | SHORT | 2026-12-22 23:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.5572%
| SKYAIUSDT | SHORT | 2026-12-24 19:27 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.1424%
| SKYAIUSDT | SHORT | 2026-12-24 20:50 | 21 | 38 | 1 | 38 / 60 | 63.33% | 0.2237%
| QUSDT | LONG | 2026-12-24 04:25 | 38 | 21 | 1 | 38 / 60 | 63.33% | 0.8881%
| FIGHTUSDT | SHORT | 2026-12-24 17:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 4.2019%
| SUPERUSDT | LONG | 2026-12-25 05:34 | 38 | 19 | 3 | 38 / 60 | 63.33% | 18.4267%
| BIRBUSDT | LONG | 2026-12-25 14:41 | 38 | 22 | 0 | 38 / 60 | 63.33% | -1.1274%
| FIGHTUSDT | SHORT | 2026-12-25 06:32 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.8125%
| XMRUSDT | LONG | 2026-12-25 21:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 3.0373%
| SOLUSDT | SHORT | 2026-12-23 00:29 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.2142%
| XRPUSDT | SHORT | 2026-12-22 23:49 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.8681%
| ARBUSDT | SHORT | 2026-12-23 01:36 | 20 | 37 | 3 | 37 / 60 | 61.67% | 2.1384%
| TOWNSUSDT | LONG | 2026-12-23 02:11 | 37 | 20 | 3 | 37 / 60 | 61.67% | 12.776%
| BSBUSDT | LONG | 2026-12-23 16:26 | 37 | 23 | 0 | 37 / 60 | 61.67% | 4.6364%
| BCHUSDT | SHORT | 2026-12-23 00:36 | 22 | 37 | 1 | 37 / 60 | 61.67% | 0.6833%
| MMTUSDT | LONG | 2026-12-24 01:00 | 37 | 17 | 6 | 37 / 60 | 61.67% | 4.2272%
| ICNTUSDT | SHORT | 2026-12-24 09:44 | 22 | 37 | 1 | 37 / 60 | 61.67% | 6.8037%
| OPGUSDT | LONG | 2026-12-24 13:18 | 37 | 20 | 3 | 37 / 60 | 61.67% | 9.621%
| SKYAIUSDT | SHORT | 2026-12-25 15:21 | 23 | 37 | 0 | 37 / 60 | 61.67% | 10.2634%
| HYPEUSDT | SHORT | 2026-12-25 06:50 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.5975%
| GWEIUSDT | LONG | 2026-12-25 15:32 | 37 | 16 | 7 | 37 / 60 | 61.67% | 7.5338%
| PONSUSDT | LONG | 2026-12-25 05:45 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.388%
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
| CATIUSDT | LONG | 2026-12-25 06:53 | 36 | 21 | 3 | 36 / 60 | 60.0% | 1.662%
| CATIUSDT | SHORT | 2026-12-25 20:19 | 24 | 36 | 0 | 36 / 60 | 60.0% | 14.312%
| HYPEUSDT | SHORT | 2026-12-25 15:09 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.0073%
| HOMEUSDT | SHORT | 2026-12-24 23:27 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.2318%
| EVAAUSDT | LONG | 2026-12-25 05:11 | 36 | 23 | 1 | 36 / 60 | 60.0% | 4.9114%
| CAPUSDT | LONG | 2026-12-25 15:15 | 36 | 22 | 2 | 36 / 60 | 60.0% | 0.2378%
| RIVERUSDT | LONG | 2026-12-25 16:45 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.7098%
| FIGHTUSDT | LONG | 2026-12-25 04:52 | 36 | 24 | 0 | 36 / 60 | 60.0% | 5.7932%
| BTCUSDT | SHORT | 2026-12-23 00:32 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.3338%
| BTCUSDT | SHORT | 2026-12-23 14:24 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.8683%
| ETHUSDT | SHORT | 2026-12-23 10:00 | 25 | 35 | 0 | 35 / 60 | 58.33% | -0.155%
| SKYAIUSDT | SHORT | 2026-12-23 09:12 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.6851%
| DIAUSDT | SHORT | 2026-12-23 08:31 | 23 | 35 | 2 | 35 / 60 | 58.33% | 25.1486%
| ENAUSDT | LONG | 2026-12-23 16:46 | 35 | 22 | 3 | 35 / 60 | 58.33% | 2.246%
| INITUSDT | LONG | 2026-12-22 22:20 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.7374%
| PEPEUSDT | SHORT | 2026-12-22 23:25 | 25 | 35 | 0 | 35 / 60 | 58.33% | 1.3164%
| SUIUSDT | SHORT | 2026-12-23 00:31 | 23 | 35 | 2 | 35 / 60 | 58.33% | 0.9554%
| SUIUSDT | LONG | 2026-12-23 08:24 | 35 | 21 | 4 | 35 / 60 | 58.33% | 0.7994%
| WLDUSDT | SHORT | 2026-12-23 18:49 | 21 | 35 | 4 | 35 / 60 | 58.33% | 1.026%
| BNBUSDT | SHORT | 2026-12-22 23:23 | 24 | 35 | 1 | 35 / 60 | 58.33% | 0.8269%
| ARBUSDT | SHORT | 2026-12-22 23:29 | 24 | 35 | 1 | 35 / 60 | 58.33% | 1.0783%
| TOWNSUSDT | LONG | 2026-12-23 03:11 | 35 | 23 | 2 | 35 / 60 | 58.33% | 3.9945%
| XMRUSDT | SHORT | 2026-12-22 23:25 | 24 | 35 | 1 | 35 / 60 | 58.33% | 0.5688%
| QUSDT | LONG | 2026-12-23 18:46 | 35 | 25 | 0 | 35 / 60 | 58.33% | 10.4351%
| QUSDT | LONG | 2026-12-23 19:50 | 35 | 25 | 0 | 35 / 60 | 58.33% | 4.5089%
| ICNTUSDT | SHORT | 2026-12-23 06:44 | 23 | 35 | 2 | 35 / 60 | 58.33% | 1.1194%
| EGLDUSDT | LONG | 2026-12-23 02:44 | 35 | 23 | 2 | 35 / 60 | 58.33% | 1.479%
| VELVETUSDT | LONG | 2026-12-23 07:40 | 35 | 25 | 0 | 35 / 60 | 58.33% | 4.5184%
| ETHUSDT | LONG | 2026-12-24 15:08 | 35 | 25 | 0 | 35 / 60 | 58.33% | -0.9378%
| ZECUSDT | LONG | 2026-12-24 13:22 | 35 | 25 | 0 | 35 / 60 | 58.33% | -0.2858%
| SOLUSDT | LONG | 2026-12-24 05:15 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.6479%
| DIAUSDT | LONG | 2026-12-24 00:55 | 35 | 24 | 1 | 35 / 60 | 58.33% | 5.7128%
| HOMEUSDT | LONG | 2026-12-24 03:31 | 35 | 25 | 0 | 35 / 60 | 58.33% | -0.7407%
| BTWUSDT | LONG | 2026-12-24 00:56 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.942%
| STRKUSDT | LONG | 2026-12-24 14:43 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.7911%
| STRKUSDT | LONG | 2026-12-24 16:19 | 35 | 25 | 0 | 35 / 60 | 58.33% | 3.1894%
| INITUSDT | SHORT | 2026-12-24 02:57 | 25 | 35 | 0 | 35 / 60 | 58.33% | -2.1957%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 20 | GREEN | 7 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 87 | GREEN | 16 | No |
| 1000SATSUSDT | 68 | GREEN | 3 | No |
| 1000XECUSDT | 21 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 15 | GREEN | 4 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 5 | GREEN | 10 | No |
| AAVEUSDT | 87 | RED | 30 | No |
| ACEUSDT | 19 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 2 | RED | 12 | No |
| ADAUSDT | 87 | RED | 22 | No |
| AEONUSDT | 53 | GREEN | 8 | No |
| AEROUSDT | 88 | GREEN | 13 | No |
| AEVOUSDT | 19 | RED | 8 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 8 | GREEN | 14 | No |
| AIXBTUSDT | 13 | GREEN | 6 | No |
| AKEUSDT | 87 | GREEN | 22 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 87 | RED | 36 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 88 | RED | 11 | No |
| ALTUSDT | 6 | RED | 8 | No |
| AMDLUSDT | 70 | GREEN | 16 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 73 | RED | 6 | No |
| APTUSDT | 87 | GREEN | 24 | No |
| ARBUSDT | 87 | GREEN | 33 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 54 | GREEN | 10 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 13 | RED | 8 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 83 | GREEN | 3 | No |
| ARXUSDT | 75 | GREEN | 8 | No |
| ASTERUSDT | 87 | GREEN | 10 | No |
| ATOMUSDT | 87 | RED | 14 | No |
| ATUSDT | 66 | GREEN | 30 | No |
| AUCTIONUSDT | 12 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 87 | GREEN | 26 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 61 | GREEN | 9 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 28 | RED | 8 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 49 | GREEN | 6 | No |
| BABYUSDT | 46 | GREEN | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 66 | RED | 6 | No |
| BANUSDT | 50 | RED | 14 | No |
| BARDUSDT | 65 | RED | 11 | No |
| BASEDUSDT | 60 | GREEN | 3 | No |
| BATUSDT | 49 | GREEN | 25 | No |
| BBUSDT | 25 | GREEN | 10 | No |
| BCHUSDT | 87 | RED | 33 | No |
| BEAMUSDT | 73 | GREEN | 3 | No |
| BEATUSDT | 83 | GREEN | 7 | No |
| BERAUSDT | 50 | GREEN | 8 | No |
| BGBUSDT | 87 | RED | 13 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 53 | GREEN | 7 | No |
| BILLUSDT | 66 | RED | 7 | No |
| BIOUSDT | 49 | GREEN | 15 | No |
| BIRBUSDT | 75 | RED | 26 | No |
| BLESSUSDT | 87 | RED | 25 | No |
| BLURUSDT | 28 | GREEN | 3 | No |
| BNBUSDT | 87 | RED | 30 | No |
| BOMEUSDT | 44 | GREEN | 6 | No |
| BREVUSDT | 28 | GREEN | 8 | No |
| BRUSDT | 74 | RED | 14 | No |
| BSBUSDT | 79 | GREEN | 1 | No |
| BSVUSDT | 47 | GREEN | 3 | No |
| BTCUSDT | 87 | GREEN | 30 | Yes |
| BTWUSDT | 87 | GREEN | 31 | Yes |
| BUSDT | 20 | GREEN | 6 | No |
| CAKEUSDT | 26 | GREEN | 9 | No |
| CAPUSDT | 69 | RED | 25 | Yes |
| CATIUSDT | 13 | RED | 34 | No |
| CCUSDT | 21 | RED | 13 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CFGUSDT | 81 | RED | 6 | No |
| CFXUSDT | 73 | GREEN | 12 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 86 | RED | 18 | No |
| CHZUSDT | 23 | RED | 9 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 84 | RED | 13 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 41 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 73 | RED | 6 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 61 | RED | 1 | No |
| CROSSUSDT | 8 | RED | 21 | No |
| CROUSDT | 53 | RED | 2 | No |
| CRVUSDT | 87 | GREEN | 21 | No |
| CTRUSDT | 17 | GREEN | 8 | No |
| CTUSDT | 87 | RED | 6 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 18 | RED | 7 | No |
| CYSUSDT | 63 | RED | 6 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 84 | GREEN | 20 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 20 | RED | 6 | No |
| DEXEUSDT | 39 | GREEN | 7 | No |
| DGAIUSDT | 31 | GREEN | 7 | No |
| DIAUSDT | 18 | RED | 26 | No |
| DOGEUSDT | 87 | RED | 29 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 21 | GREEN | 10 | No |
| DOSUSDT | 45 | GREEN | 6 | No |
| DOTUSDT | 87 | RED | 16 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 37 | GREEN | 19 | No |
| EDGEUSDT | 64 | GREEN | 8 | No |
| EGLDUSDT | 64 | RED | 21 | No |
| EIGENUSDT | 71 | GREEN | 17 | No |
| ELICEUSDT | 31 | GREEN | 3 | No |
| ELSAUSDT | 64 | GREEN | 8 | Yes |
| ENAUSDT | 87 | RED | 29 | No |
| ENSOUSDT | 23 | RED | 8 | No |
| ENSUSDT | 73 | GREEN | 3 | No |
| ERAUSDT | 46 | RED | 6 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 87 | GREEN | 20 | No |
| ETHFIUSDT | 87 | RED | 19 | No |
| ETHUSDT | 87 | GREEN | 30 | No |
| EULUSDT | 71 | RED | 5 | No |
| EURUSDUSDT | 17 | RED | 7 | No |
| EVAAUSDT | 87 | RED | 30 | No |
| FARTCOINUSDT | 87 | RED | 30 | No |
| FCXUSDT | 2 | GREEN | 5 | No |
| FETUSDT | 87 | RED | 19 | No |
| FFUSDT | 85 | GREEN | 15 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 84 | RED | 35 | No |
| FILUSDT | 87 | RED | 29 | No |
| FLOCKUSDT | 10 | GREEN | 3 | No |
| FLOKIUSDT | 80 | GREEN | 12 | No |
| FLUIDUSDT | 20 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 30 | RED | 12 | No |
| FOLKSUSDT | 38 | GREEN | 3 | No |
| FORMUSDT | 37 | GREEN | 8 | No |
| FRAXUSDT | 53 | GREEN | 34 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 88 | RED | 16 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 40 | GREEN | 6 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 51 | GREEN | 3 | No |
| GRAMUSDT | 87 | RED | 19 | No |
| GRASSUSDT | 88 | GREEN | 9 | No |
| GRIFFAINUSDT | 40 | GREEN | 5 | No |
| GRTUSDT | 21 | GREEN | 3 | No |
| GRVTUSDT | 61 | RED | 11 | No |
| GUSDT | 39 | GREEN | 4 | No |
| GWEIUSDT | 78 | GREEN | 33 | No |
| HAEDALUSDT | 33 | GREEN | 9 | No |
| HBARUSDT | 87 | RED | 26 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 49 | GREEN | 32 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 4 | RED | 2 | No |
| HUMAUSDT | 29 | GREEN | 15 | No |
| HUSDT | 38 | GREEN | 15 | No |
| HYPEUSDT | 87 | GREEN | 31 | No |
| ICNTUSDT | 87 | RED | 30 | No |
| ICPUSDT | 87 | GREEN | 18 | No |
| IDOLUSDT | 87 | GREEN | 30 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 29 | RED | 7 | No |
| INITUSDT | 87 | RED | 32 | Yes |
| INJUSDT | 87 | RED | 25 | No |
| INUSDT | 35 | GREEN | 6 | No |
| INXUSDT | 14 | RED | 4 | No |
| IOSTUSDT | 22 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 57 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 59 | RED | 17 | No |
| JASMYUSDT | 62 | RED | 7 | No |
| JCTUSDT | 82 | RED | 8 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 4 | RED | 4 | No |
| JOEUSDT | 38 | GREEN | 9 | No |
| JSTUSDT | 55 | GREEN | 11 | No |
| JTOUSDT | 87 | RED | 24 | No |
| JUPUSDT | 87 | GREEN | 15 | No |
| KAIAUSDT | 72 | RED | 13 | No |
| KAITOUSDT | 74 | GREEN | 13 | No |
| KASUSDT | 88 | RED | 19 | No |
| KATUSDT | 26 | GREEN | 12 | No |
| KAVAUSDT | 60 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 11 | GREEN | 3 | No |
| KGENUSDT | 29 | GREEN | 5 | No |
| KITEUSDT | 77 | RED | 5 | No |
| KMNOUSDT | 20 | RED | 4 | No |
| KUAISHOUUSDT | 14 | RED | 8 | No |
| LABUSDT | 88 | GREEN | 8 | No |
| LAUSDT | 24 | GREEN | 13 | No |
| LAYERUSDT | 17 | GREEN | 13 | No |
| LDOUSDT | 87 | GREEN | 11 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 87 | GREEN | 29 | No |
| LISTAUSDT | 58 | GREEN | 14 | No |
| LITUSDT | 88 | GREEN | 26 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 75 | RED | 9 | No |
| LTCUSDT | 87 | GREEN | 31 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 28 | GREEN | 13 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 39 | RED | 20 | No |
| MAGMAUSDT | 74 | RED | 13 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 79 | RED | 18 | No |
| MARSCOINUSDT | 87 | GREEN | 9 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MDTUSDT | 1 | GREEN | 3 | No |
| MEGAUSDT | 72 | RED | 9 | No |
| MEMEUSDT | 72 | RED | 12 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 63 | GREEN | 15 | No |
| MEUSDT | 31 | GREEN | 15 | No |
| MEWUSDT | 10 | RED | 10 | No |
| MINAUSDT | 32 | RED | 6 | No |
| MIRAUSDT | 43 | RED | 15 | No |
| MMTUSDT | 87 | RED | 19 | No |
| MONUSDT | 87 | GREEN | 15 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 84 | GREEN | 15 | No |
| MOVEUSDT | 33 | GREEN | 15 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MUBARAKUSDT | 80 | GREEN | 5 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 64 | GREEN | 7 | No |
| NEARUSDT | 87 | GREEN | 30 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 61 | RED | 3 | No |
| NEOUSDT | 23 | GREEN | 5 | No |
| NIGHTUSDT | 83 | RED | 14 | No |
| NILUSDT | 15 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 52 | RED | 20 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 87 | RED | 19 | No |
| ONEUSDT | 27 | GREEN | 32 | No |
| ONGUSDT | 15 | RED | 15 | No |
| OPGUSDT | 84 | RED | 8 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 87 | RED | 27 | No |
| ORCAUSDT | 8 | GREEN | 2 | No |
| ORDERUSDT | 16 | GREEN | 5 | No |
| ORDIUSDT | 77 | RED | 17 | No |
| OUSDT | 87 | RED | 22 | Yes |
| PARTIUSDT | 63 | GREEN | 0 | No |
| PBRUSDT | 22 | GREEN | 4 | No |
| PENDLEUSDT | 85 | GREEN | 28 | No |
| PENGUUSDT | 87 | RED | 27 | No |
| PEOPLEUSDT | 55 | GREEN | 5 | No |
| PEPEUSDT | 87 | GREEN | 32 | Yes |
| PHAUSDT | 28 | GREEN | 7 | No |
| PIEVERSEUSDT | 87 | RED | 32 | No |
| PIPPINUSDT | 18 | RED | 14 | No |
| PIUSDT | 87 | GREEN | 27 | No |
| PIXELUSDT | 18 | GREEN | 21 | No |
| PLUMEUSDT | 65 | RED | 10 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 85 | GREEN | 12 | No |
| POLYXUSDT | 18 | RED | 12 | No |
| PONSUSDT | 87 | GREEN | 30 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 86 | GREEN | 22 | No |
| POWRUSDT | 13 | RED | 7 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 84 | GREEN | 10 | No |
| PROSUSDT | 74 | GREEN | 6 | No |
| PROVEUSDT | 17 | GREEN | 1 | No |
| PUMPUSDT | 87 | RED | 30 | No |
| PYTHUSDT | 87 | GREEN | 10 | No |
| QNTUSDT | 87 | RED | 17 | No |
| QUSDT | 63 | GREEN | 11 | No |
| RAREUSDT | 29 | RED | 4 | No |
| RAVEUSDT | 74 | GREEN | 11 | No |
| RAYUSDT | 88 | GREEN | 23 | No |
| RECALLUSDT | 20 | GREEN | 21 | No |
| REDUSDT | 33 | RED | 4 | No |
| RENDERUSDT | 87 | RED | 22 | No |
| RESOLVUSDT | 57 | GREEN | 11 | No |
| REUSDT | 52 | GREEN | 0 | No |
| REZUSDT | 25 | GREEN | 15 | No |
| RIVERUSDT | 88 | RED | 29 | No |
| ROBOUSDT | 40 | RED | 7 | No |
| RPLUSDT | 1 | RED | 5 | No |
| RUNEUSDT | 84 | GREEN | 11 | No |
| RVNUSDT | 28 | RED | 9 | No |
| SAHARAUSDT | 29 | GREEN | 8 | No |
| SANDUSDT | 87 | GREEN | 23 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 73 | GREEN | 3 | No |
| SEIUSDT | 87 | RED | 12 | No |
| SENTUSDT | 73 | RED | 19 | No |
| SHELLUSDT | 52 | RED | 7 | No |
| SHIBUSDT | 87 | GREEN | 20 | No |
| SIRENUSDT | 71 | RED | 10 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 23 | RED | 5 | No |
| SKYAIUSDT | 87 | RED | 32 | No |
| SKYUSDT | 77 | GREEN | 14 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 87 | RED | 31 | No |
| SOMIUSDT | 46 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 50 | GREEN | 5 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 45 | RED | 4 | No |
| SPKUSDT | 56 | RED | 22 | No |
| SPXUSDT | 25 | GREEN | 7 | No |
| SQDUSDT | 21 | RED | 5 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 79 | GREEN | 6 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 88 | RED | 32 | Yes |
| STXUSDT | 88 | GREEN | 11 | No |
| SUIUSDT | 87 | RED | 34 | No |
| SUPERUSDT | 8 | RED | 15 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 30 | RED | 8 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 34 | GREEN | 4 | No |
| TAGUSDT | 75 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 87 | GREEN | 29 | No |
| THETAUSDT | 28 | GREEN | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 87 | GREEN | 25 | No |
| TLMUSDT | 27 | RED | 9 | No |
| TNSRUSDT | 27 | RED | 12 | No |
| TOSHIUSDT | 10 | GREEN | 6 | No |
| TOWNSUSDT | 30 | GREEN | 12 | No |
| TRBUSDT | 76 | RED | 5 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 20 | RED | 7 | No |
| TRUMPUSDT | 87 | RED | 33 | No |
| TRUSTUSDT | 67 | GREEN | 9 | No |
| TRXUSDT | 87 | GREEN | 10 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 22 | RED | 6 | No |
| UAIUSDT | 69 | RED | 17 | No |
| UBUSDT | 58 | GREEN | 13 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 82 | GREEN | 22 | No |
| UNIUSDT | 87 | RED | 27 | No |
| USDBRLUSDT | 23 | RED | 4 | No |
| USDJPYUSDT | 22 | RED | 3 | No |
| USELESSUSDT | 87 | RED | 29 | No |
| USUALUSDT | 27 | RED | 9 | No |
| USUSDT | 11 | GREEN | 7 | No |
| VANAUSDT | 71 | GREEN | 9 | No |
| VELVETUSDT | 41 | RED | 10 | No |
| VETUSDT | 53 | RED | 15 | No |
| VIRTUALUSDT | 87 | RED | 9 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 87 | RED | 37 | No |
| WAXPUSDT | 15 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 41 | GREEN | 2 | No |
| WIFUSDT | 87 | RED | 20 | No |
| WLDUSDT | 87 | GREEN | 28 | No |
| WLFIUSDT | 87 | GREEN | 13 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 67 | RED | 32 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 87 | GREEN | 28 | No |
| XMRUSDT | 87 | GREEN | 32 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 87 | GREEN | 17 | No |
| XRPUSDT | 87 | RED | 33 | Yes |
| XTZUSDT | 34 | RED | 20 | No |
| XVGUSDT | 25 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 62 | GREEN | 21 | No |
| ZBTUSDT | 28 | GREEN | 17 | No |
| ZECUSDT | 87 | RED | 31 | No |
| ZENUSDT | 78 | GREEN | 6 | No |
| ZESTUSDT | 43 | RED | 10 | No |
| ZETAUSDT | 84 | GREEN | 20 | No |
| ZILUSDT | 43 | RED | 21 | No |
| ZKCUSDT | 15 | GREEN | 16 | No |
| ZKPUSDT | 9 | GREEN | 1 | No |
| ZKUSDT | 88 | GREEN | 11 | No |
| ZORAUSDT | 11 | RED | 2 | No |
| ZROUSDT | 87 | RED | 24 | No |
| 牛来USDT | 83 | RED | 21 | No |
| 龙虾USDT | 83 | RED | 13 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4482 |
| $1m–$10m 24h futures turnover | 50 | 4929 |
| $10m–$100m 24h futures turnover | 12 | 1588 |
| $100m+ 24h futures turnover | 3 | 494 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 4863; negative outcomes: 17005; flat: 0
- Win rate among scored outcomes: 22.2%
- Gross positive outcomes: 15482.440826 USDT
- Gross negative outcomes: 48197.851943 USDT
- Total estimated net after trading fees: -32715.411117 USDT
- Profit factor (gross gains / gross losses): 0.321
- Average winning outcome: 3.183722 USDT
- Average losing outcome: -2.834334 USDT
- Mean estimated net result: -26.59 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2860 | 411 | 2449 | -33.53 |
| breakout | 3393 | 803 | 2590 | -22.80 |
| ema_volume | 15615 | 3649 | 11966 | -26.15 |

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
