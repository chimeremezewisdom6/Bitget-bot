# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-23T21:15:38.518135+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 217
- Current Bitget turnover-watchlist contracts: 122
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2472
- Watch-only RSI conditions (no entry): 4423
- Two-snapshot order-book shadow outcomes: 23105
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 19162
- Checks meeting 40+ same-colour candles: 18

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 815
- Breakout-based trend starts found: 12685 (LONG: 5840; SHORT: 6845)
- Average direction-matching candle share in first hour: 25.1%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 815
- Complete trend events with early-window measurements: 12685

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12685 | 39.6% | 6159/12685 (48.6%) | 0.0218% |
| 10 | 12685 | 31.5% | 6231/12685 (49.1%) | 0.0349% |
| 15 | 12685 | 28.9% | 6219/12685 (49.0%) | 0.0395% |
| 20 | 12685 | 27.5% | 6207/12685 (48.9%) | 0.0371% |
| 30 | 12685 | 26.2% | 6199/12685 (48.9%) | 0.0411% |
| 60 | 12685 | 25.1% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 14
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| GRASSUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2306% | -0.7943% | -0.706% | 2.454x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| FIGHTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.2077% | -1.1593% | -1.0598% | 0.818x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| TLMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.3021% | 1.5666% | 0.8002% | 0.873x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MONUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2375% | 0.2375% | 0.6032% | 14.989x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.265% | -0.8691% | -0.4627% | 0.578x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| STONKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4522% | -0.5854% | 0.5927% | 1.519x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ROBOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1619% | -0.4439% | -0.4834% | 0.525x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ARXUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.566% | -0.566% | 0.7915% | 1.595x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5581% | 1.5966% | 2.2912% | 4.04x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ALGOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3427% | -0.5913% | -0.6342% | 2.328x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| ARBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1411% | -0.5619% | -0.5776% | 0.087x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| LDOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5216% | -1.0844% | -0.9451% | 14.382x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| BSBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4218% | 0.9081% | 0.571% | 0.146x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| POLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.0356% | -0.5309% | -0.3679% | 2.456x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| SANDUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.29% | -0.6501% | -0.5678% | 0.507x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| ETCUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1022% | -0.5292% | -0.7824% | 11.478x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| STXUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6067% | -1.3143% | -1.3388% | 8.487x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| BASEDUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2153% | 0.1821% | 0.2659% | 0.039x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VELVETUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.4013% | 0.358% | 2.337x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CFXUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2338% | -0.5659% | -0.795% | 2.462x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| CTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3129% | -0.3454% | -0.8953% | 16.469x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| ZETAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3965% | 0.93% | 1.4498% | 0.608x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1314% | -0.5559% | -0.7245% | 1.631x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| FFUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2399% | -0.8584% | -0.8921% | 0.274x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ATUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6977% | 0.9324% | -0.0914% | 4.831x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| HAEDALUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2745% | -0.3429% | -0.6715% | 35.544x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| MORPHOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7391% | -1.4736% | -1.2415% | 15.678x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| AEONUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2882% | 0.578% | 0.0721% | 15.39x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SOLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1205% | -0.7004% | -0.9022% | 0.175x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SKYAIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5057% | 3.2615% | 2.4337% | 0.437x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| BTWUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -4.7835% | 2.1869% | 1.1204% | 1.657x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| DOGEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1418% | -0.1616% | -0.5775% | 0.143x | 4/0 | NO_CLEAR_OI_CONFIRMATION |
| POWERUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5707% | 0.4559% | 0.2947% | 0.58x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| STRKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2864% | -0.4146% | -0.8232% | 1.709x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| TAOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2206% | -0.1426% | 1.1806% | 0.265x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0552% | -0.365% | -0.7808% | 0.192x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| XMRUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0243% | -0.7609% | -0.9288% | 0.123x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| MMTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3444% | 0.6911% | 1.3629% | 1.216x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9666% | -1.2389% | -1.1228% | 0.449x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| FRAXUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.2668% | -1.8181% | -2.1623% | 10.756x | 2/3 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| HYPEUSDT | LONG | 2026-12-22 08:27 | 42 | 18 | 0 | 42 / 60 | 70.0% | 2.0457%
| ETHUSDT | LONG | 2026-12-22 08:25 | 41 | 19 | 0 | 41 / 60 | 68.33% | 1.482%
| SKYAIUSDT | LONG | 2026-12-22 01:36 | 41 | 19 | 0 | 41 / 60 | 68.33% | 32.4258%
| BTCUSDT | SHORT | 2026-12-22 23:29 | 19 | 41 | 0 | 41 / 60 | 68.33% | 1.2671%
| INITUSDT | SHORT | 2026-12-21 10:50 | 20 | 40 | 0 | 40 / 60 | 66.67% | 12.9584%
| TRUSTUSDT | LONG | 2026-12-21 13:49 | 40 | 20 | 0 | 40 / 60 | 66.67% | 0.4679%
| IDOLUSDT | SHORT | 2026-12-21 12:34 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0632%
| INITUSDT | SHORT | 2026-12-21 11:51 | 21 | 39 | 0 | 39 / 60 | 65.0% | 10.6538%
| IDOLUSDT | SHORT | 2026-12-21 12:34 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0632%
| SOLUSDT | LONG | 2026-12-22 08:25 | 39 | 19 | 2 | 39 / 60 | 65.0% | 1.1247%
| INITUSDT | SHORT | 2026-12-22 18:07 | 21 | 39 | 0 | 39 / 60 | 65.0% | 4.9941%
| BTWUSDT | SHORT | 2026-12-22 13:35 | 21 | 39 | 0 | 39 / 60 | 65.0% | 8.5703%
| ETHUSDT | SHORT | 2026-12-22 23:39 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.2637%
| HYPEUSDT | SHORT | 2026-12-23 00:05 | 20 | 39 | 1 | 39 / 60 | 65.0% | 1.2704%
| SKYAIUSDT | SHORT | 2026-12-23 05:04 | 21 | 39 | 0 | 39 / 60 | 65.0% | 4.5281%
| OUSDT | SHORT | 2026-12-23 03:03 | 19 | 39 | 2 | 39 / 60 | 65.0% | 8.458%
| TAOUSDT | SHORT | 2026-12-22 23:29 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.6433%
| IDOLUSDT | SHORT | 2026-12-21 11:33 | 21 | 38 | 1 | 38 / 60 | 63.33% | 6.3388%
| INITUSDT | LONG | 2026-12-21 18:21 | 38 | 22 | 0 | 38 / 60 | 63.33% | 23.63%
| SKYAIUSDT | SHORT | 2026-12-21 17:16 | 22 | 38 | 0 | 38 / 60 | 63.33% | 10.5727%
| FRAXUSDT | LONG | 2026-12-21 02:14 | 38 | 19 | 3 | 38 / 60 | 63.33% | 5.7595%
| MAGMAUSDT | LONG | 2026-12-21 09:15 | 38 | 21 | 1 | 38 / 60 | 63.33% | 4.6508%
| PONSUSDT | LONG | 2026-12-21 03:50 | 38 | 22 | 0 | 38 / 60 | 63.33% | 2.3462%
| FOGOUSDT | LONG | 2026-12-21 13:02 | 38 | 20 | 2 | 38 / 60 | 63.33% | 12.1784%
| IDOLUSDT | SHORT | 2026-12-21 11:33 | 21 | 38 | 1 | 38 / 60 | 63.33% | 6.3388%
| BTCUSDT | LONG | 2026-12-22 08:15 | 38 | 22 | 0 | 38 / 60 | 63.33% | 1.1093%
| SKYAIUSDT | SHORT | 2026-12-22 00:22 | 22 | 38 | 0 | 38 / 60 | 63.33% | 8.413%
| POWERUSDT | SHORT | 2026-12-22 19:30 | 22 | 38 | 0 | 38 / 60 | 63.33% | 8.5189%
| OUSDT | SHORT | 2026-12-22 18:40 | 20 | 38 | 2 | 38 / 60 | 63.33% | 8.5921%
| ENAUSDT | SHORT | 2026-12-22 23:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.5572%
| IDOLUSDT | SHORT | 2026-12-21 13:34 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.3911%
| BTWUSDT | LONG | 2026-12-21 19:05 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.5647%
| FRAXUSDT | LONG | 2026-12-21 06:26 | 37 | 23 | 0 | 37 / 60 | 61.67% | 13.2539%
| ENAUSDT | LONG | 2026-12-21 13:58 | 37 | 20 | 3 | 37 / 60 | 61.67% | 0.426%
| FIGHTUSDT | SHORT | 2026-12-21 01:58 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.8864%
| PONSUSDT | SHORT | 2026-12-21 05:15 | 19 | 37 | 4 | 37 / 60 | 61.67% | 1.4625%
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
| ROBOUSDT | LONG | 2026-12-21 13:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 4.4903%
| HOMEUSDT | LONG | 2026-12-21 12:39 | 36 | 24 | 0 | 36 / 60 | 60.0% | 23.1049%
| FIGHTUSDT | SHORT | 2026-12-21 13:39 | 23 | 36 | 1 | 36 / 60 | 60.0% | 1.0373%
| FIGHTUSDT | SHORT | 2026-12-21 15:13 | 23 | 36 | 1 | 36 / 60 | 60.0% | 8.2356%
| CYSUSDT | SHORT | 2026-12-21 12:45 | 23 | 36 | 1 | 36 / 60 | 60.0% | 3.2869%
| GWEIUSDT | LONG | 2026-12-21 12:45 | 36 | 20 | 4 | 36 / 60 | 60.0% | 10.1277%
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
| BTCUSDT | SHORT | 2026-12-20 21:37 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.5447%
| ZECUSDT | SHORT | 2026-12-21 05:15 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.8016%
| HYPEUSDT | SHORT | 2026-12-21 17:14 | 25 | 35 | 0 | 35 / 60 | 58.33% | 1.1589%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 28 | GREEN | 7 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 85 | RED | 10 | No |
| 1000SATSUSDT | 65 | GREEN | 3 | No |
| 1000XECUSDT | 18 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 85 | GREEN | 28 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 85 | GREEN | 21 | No |
| AEONUSDT | 58 | GREEN | 7 | No |
| AEROUSDT | 85 | RED | 28 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 13 | GREEN | 6 | No |
| AKEUSDT | 85 | RED | 22 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 85 | GREEN | 31 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 85 | GREEN | 13 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 76 | GREEN | 19 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 71 | GREEN | 8 | No |
| APTUSDT | 85 | GREEN | 23 | No |
| ARBUSDT | 85 | RED | 29 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 80 | GREEN | 14 | No |
| ARXUSDT | 73 | GREEN | 13 | No |
| ASTERUSDT | 85 | GREEN | 16 | No |
| ATOMUSDT | 85 | RED | 19 | No |
| ATUSDT | 63 | GREEN | 9 | No |
| AUCTIONUSDT | 12 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 85 | GREEN | 25 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 58 | GREEN | 9 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 15 | GREEN | 16 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 46 | GREEN | 8 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 64 | RED | 13 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 60 | GREEN | 16 | No |
| BASEDUSDT | 49 | GREEN | 9 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 85 | RED | 28 | No |
| BEAMUSDT | 71 | RED | 3 | No |
| BEATUSDT | 81 | GREEN | 30 | No |
| BERAUSDT | 45 | GREEN | 24 | No |
| BGBUSDT | 85 | RED | 7 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 48 | RED | 20 | No |
| BILLUSDT | 61 | GREEN | 16 | No |
| BIOUSDT | 46 | GREEN | 13 | No |
| BIRBUSDT | 64 | GREEN | 16 | No |
| BLESSUSDT | 85 | RED | 13 | No |
| BLURUSDT | 25 | GREEN | 1 | No |
| BNBUSDT | 85 | RED | 29 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 25 | GREEN | 3 | No |
| BRUSDT | 66 | GREEN | 10 | No |
| BSBUSDT | 68 | GREEN | 21 | No |
| BSVUSDT | 37 | RED | 7 | No |
| BTCUSDT | 85 | GREEN | 32 | Yes |
| BTWUSDT | 85 | GREEN | 30 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 25 | GREEN | 18 | No |
| CAPUSDT | 66 | RED | 37 | No |
| CCUSDT | 21 | RED | 13 | No |
| CFGUSDT | 79 | RED | 3 | No |
| CFXUSDT | 62 | GREEN | 14 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 83 | RED | 11 | No |
| CHZUSDT | 12 | GREEN | 11 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 73 | GREEN | 9 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 49 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 62 | RED | 7 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 69 | RED | 1 | No |
| CROSSUSDT | 17 | RED | 21 | No |
| CROUSDT | 43 | GREEN | 10 | No |
| CRVUSDT | 85 | RED | 13 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 85 | RED | 16 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 19 | RED | 18 | No |
| CYSUSDT | 61 | RED | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 80 | RED | 6 | No |
| DATAUSDT | 45 | GREEN | 8 | No |
| DEEPUSDT | 20 | RED | 6 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 32 | GREEN | 3 | No |
| DIAUSDT | 7 | GREEN | 27 | No |
| DOGEUSDT | 85 | GREEN | 32 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 26 | GREEN | 10 | No |
| DOSUSDT | 43 | GREEN | 8 | No |
| DOTUSDT | 85 | GREEN | 11 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 37 | GREEN | 19 | No |
| EDGEUSDT | 58 | GREEN | 13 | No |
| EGLDUSDT | 58 | GREEN | 11 | No |
| EIGENUSDT | 68 | GREEN | 10 | No |
| ELICEUSDT | 39 | GREEN | 3 | No |
| ELSAUSDT | 73 | GREEN | 8 | Yes |
| ENAUSDT | 85 | RED | 30 | No |
| ENSOUSDT | 27 | GREEN | 13 | No |
| ENSUSDT | 73 | RED | 3 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 85 | RED | 16 | No |
| ETHFIUSDT | 85 | RED | 14 | No |
| ETHUSDT | 85 | GREEN | 30 | No |
| EULUSDT | 66 | GREEN | 16 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 85 | GREEN | 26 | No |
| FARTCOINUSDT | 85 | GREEN | 21 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 85 | GREEN | 13 | No |
| FFUSDT | 78 | GREEN | 19 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 73 | RED | 28 | No |
| FILUSDT | 85 | RED | 23 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 78 | GREEN | 23 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 17 | GREEN | 8 | No |
| FOGOUSDT | 19 | GREEN | 10 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 26 | RED | 5 | No |
| FRAXUSDT | 42 | RED | 36 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 85 | RED | 7 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 37 | GREEN | 5 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 56 | GREEN | 3 | No |
| GRAMUSDT | 85 | GREEN | 16 | No |
| GRASSUSDT | 85 | GREEN | 17 | No |
| GRIFFAINUSDT | 32 | GREEN | 16 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 69 | RED | 11 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 75 | RED | 12 | No |
| HAEDALUSDT | 30 | GREEN | 9 | No |
| HBARUSDT | 85 | RED | 22 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 38 | GREEN | 35 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 38 | GREEN | 15 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 85 | RED | 38 | No |
| ICNTUSDT | 85 | RED | 27 | No |
| ICPUSDT | 85 | RED | 15 | No |
| IDOLUSDT | 83 | RED | 25 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 32 | RED | 9 | No |
| INFYUSDT | 29 | RED | 7 | No |
| INITUSDT | 85 | RED | 33 | Yes |
| INJUSDT | 85 | GREEN | 23 | No |
| INUSDT | 25 | GREEN | 6 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 54 | RED | 11 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 57 | RED | 13 | No |
| JASMYUSDT | 59 | RED | 7 | No |
| JCTUSDT | 80 | GREEN | 6 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 50 | GREEN | 16 | No |
| JTOUSDT | 84 | GREEN | 24 | No |
| JUPUSDT | 85 | RED | 17 | No |
| KAIAUSDT | 61 | RED | 9 | No |
| KAITOUSDT | 74 | RED | 6 | No |
| KASUSDT | 85 | GREEN | 15 | No |
| KATUSDT | 23 | GREEN | 17 | No |
| KAVAUSDT | 57 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 26 | RED | 9 | No |
| KITEUSDT | 75 | GREEN | 7 | No |
| KMNOUSDT | 17 | RED | 4 | No |
| KUAISHOUUSDT | 22 | RED | 8 | No |
| LABUSDT | 85 | GREEN | 12 | No |
| LAUSDT | 29 | GREEN | 13 | No |
| LAYERUSDT | 14 | GREEN | 10 | No |
| LDOUSDT | 85 | RED | 26 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 85 | GREEN | 28 | No |
| LISTAUSDT | 56 | RED | 10 | No |
| LITUSDT | 85 | RED | 17 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 72 | RED | 6 | No |
| LTCUSDT | 85 | RED | 30 | No |
| LUMIAUSDT | 44 | GREEN | 24 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 32 | RED | 20 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 74 | GREEN | 9 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 69 | RED | 5 | No |
| MARSCOINUSDT | 85 | RED | 11 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 67 | GREEN | 20 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 61 | GREEN | 13 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 60 | RED | 7 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 29 | RED | 3 | No |
| MIRAUSDT | 35 | RED | 18 | No |
| MMTUSDT | 85 | GREEN | 27 | No |
| MONUSDT | 85 | GREEN | 16 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 81 | RED | 19 | No |
| MOVEUSDT | 33 | GREEN | 15 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 81 | GREEN | 5 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 67 | GREEN | 4 | No |
| NEARUSDT | 85 | GREEN | 30 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 63 | GREEN | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 81 | RED | 7 | No |
| NILUSDT | 23 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 41 | GREEN | 15 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 85 | GREEN | 23 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 79 | RED | 20 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 85 | RED | 12 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 19 | GREEN | 5 | No |
| ORDIUSDT | 75 | RED | 6 | No |
| OUSDT | 76 | GREEN | 32 | Yes |
| PARTIUSDT | 60 | GREEN | 0 | No |
| PBRUSDT | 27 | GREEN | 3 | No |
| PENDLEUSDT | 82 | GREEN | 17 | No |
| PENGUUSDT | 85 | RED | 25 | No |
| PEOPLEUSDT | 61 | GREEN | 5 | No |
| PEPEUSDT | 85 | RED | 34 | Yes |
| PHAUSDT | 25 | RED | 7 | No |
| PIEVERSEUSDT | 85 | RED | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 85 | RED | 19 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 62 | GREEN | 6 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 82 | GREEN | 8 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 85 | RED | 32 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 83 | RED | 34 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 82 | GREEN | 9 | No |
| PROSUSDT | 71 | GREEN | 18 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 85 | RED | 37 | No |
| PYTHUSDT | 85 | RED | 10 | No |
| QNTUSDT | 85 | RED | 17 | No |
| QUSDT | 60 | GREEN | 31 | No |
| RAREUSDT | 37 | RED | 4 | No |
| RAVEUSDT | 71 | GREEN | 7 | No |
| RAYUSDT | 85 | GREEN | 5 | No |
| RECALLUSDT | 12 | GREEN | 13 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 85 | RED | 20 | No |
| RESOLVUSDT | 46 | GREEN | 7 | No |
| REUSDT | 53 | GREEN | 8 | No |
| REZUSDT | 22 | RED | 17 | No |
| RIVERUSDT | 85 | GREEN | 29 | No |
| ROBOUSDT | 32 | RED | 4 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 76 | GREEN | 17 | No |
| RVNUSDT | 17 | RED | 18 | No |
| SAHARAUSDT | 38 | GREEN | 8 | No |
| SANDUSDT | 85 | RED | 25 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 70 | GREEN | 5 | No |
| SEIUSDT | 85 | GREEN | 10 | No |
| SENTUSDT | 65 | GREEN | 13 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 85 | GREEN | 20 | No |
| SIRENUSDT | 60 | GREEN | 7 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 85 | GREEN | 37 | No |
| SKYUSDT | 75 | RED | 26 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 85 | RED | 35 | No |
| SOMIUSDT | 38 | RED | 7 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 55 | RED | 7 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 39 | GREEN | 9 | No |
| SPKUSDT | 51 | RED | 15 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 30 | RED | 5 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 68 | RED | 11 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 85 | GREEN | 30 | Yes |
| STXUSDT | 85 | RED | 11 | No |
| SUIUSDT | 85 | RED | 31 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 30 | RED | 8 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 21 | GREEN | 12 | No |
| TAGUSDT | 67 | GREEN | 6 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 85 | RED | 29 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 85 | GREEN | 15 | No |
| TLMUSDT | 19 | GREEN | 23 | No |
| TNSRUSDT | 14 | GREEN | 13 | No |
| TOWNSUSDT | 19 | RED | 18 | No |
| TRBUSDT | 66 | GREEN | 8 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 85 | RED | 26 | No |
| TRUSTUSDT | 56 | GREEN | 20 | No |
| TRXUSDT | 85 | GREEN | 9 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 69 | RED | 13 | No |
| UBUSDT | 63 | GREEN | 13 | No |
| UMAUSDT | 18 | RED | 12 | No |
| UNITASUSDT | 79 | RED | 11 | No |
| UNIUSDT | 85 | RED | 29 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 85 | RED | 28 | No |
| USUALUSDT | 22 | GREEN | 6 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 61 | RED | 2 | No |
| VELVETUSDT | 42 | GREEN | 13 | No |
| VETUSDT | 42 | GREEN | 10 | No |
| VIRTUALUSDT | 85 | GREEN | 16 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 85 | GREEN | 33 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 30 | GREEN | 10 | No |
| WIFUSDT | 85 | GREEN | 20 | No |
| WLDUSDT | 85 | GREEN | 29 | No |
| WLFIUSDT | 85 | RED | 14 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 56 | RED | 5 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 85 | RED | 26 | No |
| XMRUSDT | 85 | RED | 32 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 85 | GREEN | 18 | No |
| XRPUSDT | 85 | GREEN | 28 | Yes |
| XTZUSDT | 21 | GREEN | 12 | No |
| XVGUSDT | 30 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 57 | RED | 16 | No |
| ZBTUSDT | 21 | GREEN | 11 | No |
| ZECUSDT | 85 | RED | 32 | No |
| ZENUSDT | 74 | RED | 3 | No |
| ZESTUSDT | 45 | GREEN | 17 | No |
| ZETAUSDT | 73 | GREEN | 23 | No |
| ZILUSDT | 32 | GREEN | 18 | No |
| ZKCUSDT | 15 | GREEN | 16 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 78 | RED | 10 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 85 | RED | 22 | No |
| 牛来USDT | 81 | RED | 10 | No |
| 龙虾USDT | 80 | GREEN | 22 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4525 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 18 | 1506 |
| $100m+ 24h futures turnover | 4 | 400 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6141; negative outcomes: 16964; flat: 0
- Win rate among scored outcomes: 26.6%
- Gross positive outcomes: 19144.505741 USDT
- Gross negative outcomes: 59079.718818 USDT
- Total estimated net after trading fees: -39935.213077 USDT
- Profit factor (gross gains / gross losses): 0.324
- Average winning outcome: 3.117490 USDT
- Average losing outcome: -3.482653 USDT
- Mean estimated net result: -30.77 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3296 | 531 | 2765 | -48.35 |
| breakout | 3471 | 1177 | 2294 | -16.02 |
| ema_volume | 16338 | 4433 | 11905 | -30.36 |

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
