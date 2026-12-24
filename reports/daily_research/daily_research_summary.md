# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-24T21:50:38.771617+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 218
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2521
- Watch-only RSI conditions (no entry): 4283
- Two-snapshot order-book shadow outcomes: 23196
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 19

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 812
- Breakout-based trend starts found: 12678 (LONG: 6202; SHORT: 6476)
- Average direction-matching candle share in first hour: 25.3%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 812
- Complete trend events with early-window measurements: 12678

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12678 | 39.5% | 6165/12678 (48.6%) | 0.0232% |
| 10 | 12678 | 31.5% | 6233/12678 (49.2%) | 0.0417% |
| 15 | 12678 | 29.0% | 6246/12678 (49.3%) | 0.0414% |
| 20 | 12678 | 27.7% | 6181/12678 (48.8%) | 0.0344% |
| 30 | 12678 | 26.4% | 6130/12678 (48.4%) | 0.0392% |
| 60 | 12678 | 25.3% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 20
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| BERAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1475% | 0.4438% | 0.479% | 5.273x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MMTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1274% | 0.3191% | 0.4081% | 3.338x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CHIPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1074% | 1.0293% | 1.1916% | 9.004x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| MEGAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1913% | 0.3009% | 0.2715% | 0.075x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1121% | 0.7713% | 0.6238% | 0.418x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CAPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3145% | 1.2271% | 1.0569% | 0.822x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| APTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1144% | 0.2865% | 0.4501% | 1.902x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VIRTUALUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3719% | 0.5901% | 0.5933% | 5.779x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4823% | 0.9117% | 3.6971% | 1.134x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AXISUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3006% | -0.5546% | 0.2939% | 1.98x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SENTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.141% | 0.4954% | 0.4131% | 169.565x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HOMEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2788% | -0.5561% | -0.5945% | 0.986x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| PUMPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2315% | 0.6642% | 0.7232% | 1.486x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0904% | 0.7155% | 0.6211% | 0.032x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6162% | 0.2439% | 1.41% | 0.742x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| QUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3034% | 0.5229% | 0.5394% | 0.758x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0321% | 0.3972% | 0.3549% | 2.908x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1825% | 0.5495% | 0.1599% | 15.138x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.0228% | 0.206% | 0.3144% | 1.558x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2765% | 0.4709% | 0.3894% | 2.675x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0804% | 0.3554% | 0.7918% | 2.487x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CFXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2371% | 0.2032% | 0.2571% | 1.405x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KASUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.2103% | 0.2572% | 2.385x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VETUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2889% | 0.2221% | 0.2154% | 1.26x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GRASSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1418% | 0.1579% | 0.0939% | 4.86x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VELVETUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4277% | 0.4277% | unavailable | Nonex | 1/0 | OI_HISTORY_UNAVAILABLE |
| ORDIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1327% | 0.3993% | 0.4655% | 3.591x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CKBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3103% | 0.6226% | 0.58% | 0.82x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| DASHUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0339% | 0.5112% | 0.4099% | 8.119x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NEOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4858% | 0.5556% | 0.9704% | 0.5x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PYTHUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1976% | 0.3464% | unavailable | 7.576x | 1/0 | OI_HISTORY_UNAVAILABLE |
| STONKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0304% | 0.3206% | 1.0748% | 2.166x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BREVUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6479% | 0.7621% | 1.0137% | 1.068x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| NEARUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0681% | 0.5891% | 0.591% | 0.569x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ADAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0773% | 0.155% | 0.3934% | 2.969x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1186% | -0.2842% | -0.2146% | 0.036x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| HBARUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0852% | 0.3845% | 0.3919% | 0.166x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0696% | 0.0318% | 0.0513% | 2.003x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| FETUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1261% | 0.5063% | 1.0093% | 0.054x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| USELESSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.2703% | 0.8554% | 0.6347% | 3.979x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| HYPEUSDT | LONG | 2026-12-22 08:27 | 42 | 18 | 0 | 42 / 60 | 70.0% | 2.0457%
| ETHUSDT | LONG | 2026-12-22 08:25 | 41 | 19 | 0 | 41 / 60 | 68.33% | 1.482%
| SKYAIUSDT | LONG | 2026-12-22 01:36 | 41 | 19 | 0 | 41 / 60 | 68.33% | 32.4258%
| BTCUSDT | SHORT | 2026-12-22 23:29 | 19 | 41 | 0 | 41 / 60 | 68.33% | 1.2671%
| CAPUSDT | LONG | 2026-12-24 18:09 | 40 | 18 | 2 | 40 / 60 | 66.67% | 2.4931%
| IDOLUSDT | SHORT | 2026-12-21 12:34 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0632%
| SOLUSDT | LONG | 2026-12-22 08:25 | 39 | 19 | 2 | 39 / 60 | 65.0% | 1.1247%
| INITUSDT | SHORT | 2026-12-22 18:07 | 21 | 39 | 0 | 39 / 60 | 65.0% | 4.9941%
| BTWUSDT | SHORT | 2026-12-22 13:35 | 21 | 39 | 0 | 39 / 60 | 65.0% | 8.5703%
| ETHUSDT | SHORT | 2026-12-22 23:39 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.2637%
| HYPEUSDT | SHORT | 2026-12-23 00:05 | 20 | 39 | 1 | 39 / 60 | 65.0% | 1.2704%
| SKYAIUSDT | SHORT | 2026-12-23 05:04 | 21 | 39 | 0 | 39 / 60 | 65.0% | 4.5281%
| OUSDT | SHORT | 2026-12-23 03:03 | 19 | 39 | 2 | 39 / 60 | 65.0% | 8.458%
| TAOUSDT | SHORT | 2026-12-22 23:29 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.6433%
| BTWUSDT | SHORT | 2026-12-24 02:27 | 21 | 39 | 0 | 39 / 60 | 65.0% | 7.1604%
| ARBUSDT | LONG | 2026-12-24 07:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 4.1864%
| SENTUSDT | LONG | 2026-12-24 07:17 | 39 | 14 | 7 | 39 / 60 | 65.0% | 2.6843%
| IDOLUSDT | SHORT | 2026-12-21 11:33 | 21 | 38 | 1 | 38 / 60 | 63.33% | 6.3388%
| BTCUSDT | LONG | 2026-12-22 08:15 | 38 | 22 | 0 | 38 / 60 | 63.33% | 1.1093%
| SKYAIUSDT | SHORT | 2026-12-22 00:22 | 22 | 38 | 0 | 38 / 60 | 63.33% | 8.413%
| POWERUSDT | SHORT | 2026-12-22 19:30 | 22 | 38 | 0 | 38 / 60 | 63.33% | 8.5189%
| OUSDT | SHORT | 2026-12-22 18:40 | 20 | 38 | 2 | 38 / 60 | 63.33% | 8.5921%
| ENAUSDT | SHORT | 2026-12-22 23:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.5572%
| SKYAIUSDT | SHORT | 2026-12-24 19:27 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.1424%
| SKYAIUSDT | SHORT | 2026-12-24 20:50 | 21 | 38 | 1 | 38 / 60 | 63.33% | 0.2237%
| QUSDT | LONG | 2026-12-24 04:25 | 38 | 21 | 1 | 38 / 60 | 63.33% | 0.8881%
| FIGHTUSDT | SHORT | 2026-12-24 17:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 4.2019%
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
| MMTUSDT | LONG | 2026-12-24 01:00 | 37 | 17 | 6 | 37 / 60 | 61.67% | 4.2272%
| ICNTUSDT | SHORT | 2026-12-24 09:44 | 22 | 37 | 1 | 37 / 60 | 61.67% | 6.8037%
| OPGUSDT | LONG | 2026-12-24 13:18 | 37 | 20 | 3 | 37 / 60 | 61.67% | 9.621%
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
| SKYAIUSDT | SHORT | 2026-12-23 23:00 | 22 | 36 | 2 | 36 / 60 | 60.0% | 13.2188%
| DIAUSDT | SHORT | 2026-12-24 11:31 | 22 | 36 | 2 | 36 / 60 | 60.0% | 4.4243%
| FIGHTUSDT | SHORT | 2026-12-24 01:34 | 23 | 36 | 1 | 36 / 60 | 60.0% | 4.3358%
| FRAXUSDT | LONG | 2026-12-24 12:30 | 36 | 23 | 1 | 36 / 60 | 60.0% | 6.8438%
| POWERUSDT | SHORT | 2026-12-24 09:09 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.5428%
| TRUSTUSDT | LONG | 2026-12-24 15:48 | 36 | 21 | 3 | 36 / 60 | 60.0% | 6.2827%
| SOLUSDT | LONG | 2026-12-21 21:46 | 35 | 24 | 1 | 35 / 60 | 58.33% | 0.8368%
| HOMEUSDT | LONG | 2026-12-22 15:37 | 35 | 25 | 0 | 35 / 60 | 58.33% | 6.0919%
| INITUSDT | SHORT | 2026-12-22 04:03 | 25 | 35 | 0 | 35 / 60 | 58.33% | 30.0613%
| INITUSDT | SHORT | 2026-12-22 05:10 | 25 | 35 | 0 | 35 / 60 | 58.33% | 18.2329%
| HYPEUSDT | SHORT | 2026-12-22 16:06 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.133%
| NEARUSDT | LONG | 2026-12-22 08:27 | 35 | 23 | 2 | 35 / 60 | 58.33% | 2.3188%
| ENAUSDT | SHORT | 2026-12-22 11:37 | 25 | 35 | 0 | 35 / 60 | 58.33% | 1.4795%
| WLDUSDT | LONG | 2026-12-22 08:34 | 35 | 21 | 4 | 35 / 60 | 58.33% | 4.3727%
| BTWUSDT | LONG | 2026-12-22 16:05 | 35 | 25 | 0 | 35 / 60 | 58.33% | -4.6189%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 28 | GREEN | 7 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 88 | GREEN | 10 | No |
| 1000SATSUSDT | 68 | GREEN | 3 | No |
| 1000XECUSDT | 21 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 88 | GREEN | 29 | No |
| ACEUSDT | 25 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 88 | GREEN | 17 | No |
| AEONUSDT | 58 | GREEN | 8 | No |
| AEROUSDT | 88 | RED | 13 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 2 | GREEN | 9 | No |
| AIXBTUSDT | 13 | GREEN | 6 | No |
| AKEUSDT | 88 | GREEN | 24 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 88 | GREEN | 30 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 88 | GREEN | 15 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 76 | GREEN | 16 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 74 | GREEN | 8 | No |
| APTUSDT | 88 | GREEN | 22 | No |
| ARBUSDT | 88 | GREEN | 35 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 60 | GREEN | 10 | No |
| ARKMUSDT | 2 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 8 | GREEN | 4 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 83 | GREEN | 4 | No |
| ARXUSDT | 81 | GREEN | 9 | No |
| ASTERUSDT | 88 | GREEN | 19 | No |
| ATOMUSDT | 88 | RED | 15 | No |
| ATUSDT | 69 | GREEN | 8 | No |
| AUCTIONUSDT | 12 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 88 | GREEN | 29 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 61 | RED | 13 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 20 | GREEN | 6 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 49 | GREEN | 6 | No |
| BABYUSDT | 50 | RED | 6 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 67 | GREEN | 14 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 62 | RED | 15 | No |
| BASEDUSDT | 52 | GREEN | 9 | No |
| BATUSDT | 46 | RED | 12 | No |
| BBUSDT | 23 | GREEN | 9 | No |
| BCHUSDT | 88 | GREEN | 35 | No |
| BEAMUSDT | 76 | GREEN | 3 | No |
| BEATUSDT | 86 | RED | 9 | No |
| BERAUSDT | 50 | GREEN | 7 | No |
| BGBUSDT | 88 | RED | 12 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 53 | GREEN | 7 | No |
| BILLUSDT | 66 | RED | 7 | No |
| BIOUSDT | 49 | GREEN | 15 | No |
| BIRBUSDT | 70 | GREEN | 32 | No |
| BLESSUSDT | 88 | GREEN | 24 | No |
| BLURUSDT | 30 | GREEN | 3 | No |
| BNBUSDT | 88 | GREEN | 30 | No |
| BOMEUSDT | 44 | GREEN | 26 | No |
| BREVUSDT | 28 | GREEN | 13 | No |
| BRUSDT | 71 | GREEN | 10 | No |
| BSBUSDT | 74 | GREEN | 9 | No |
| BSVUSDT | 40 | RED | 6 | No |
| BTCUSDT | 87 | GREEN | 31 | Yes |
| BTWUSDT | 88 | GREEN | 30 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 25 | GREEN | 18 | No |
| CAPUSDT | 69 | GREEN | 40 | Yes |
| CATIUSDT | 8 | GREEN | 8 | No |
| CCUSDT | 21 | RED | 13 | No |
| CELOUSDT | 8 | GREEN | 7 | No |
| CFGUSDT | 82 | RED | 3 | No |
| CFXUSDT | 68 | GREEN | 12 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 86 | GREEN | 19 | No |
| CHZUSDT | 18 | GREEN | 5 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 79 | RED | 13 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 46 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 65 | GREEN | 8 | No |
| COOKIEUSDT | 19 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 66 | RED | 1 | No |
| CROSSUSDT | 14 | RED | 21 | No |
| CROUSDT | 51 | RED | 3 | No |
| CRVUSDT | 88 | RED | 16 | No |
| CSTOCKUSDT | 2 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 88 | GREEN | 4 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 22 | RED | 8 | No |
| CYSUSDT | 64 | RED | 17 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 83 | RED | 6 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 20 | RED | 6 | No |
| DEXEUSDT | 44 | GREEN | 7 | No |
| DGAIUSDT | 32 | GREEN | 3 | No |
| DIAUSDT | 13 | RED | 29 | No |
| DOGEUSDT | 88 | GREEN | 33 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 23 | GREEN | 10 | No |
| DOSUSDT | 46 | GREEN | 6 | No |
| DOTUSDT | 88 | GREEN | 8 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 37 | GREEN | 19 | No |
| EDGEUSDT | 61 | GREEN | 10 | No |
| EGLDUSDT | 64 | GREEN | 15 | No |
| EIGENUSDT | 74 | GREEN | 11 | No |
| ELICEUSDT | 36 | GREEN | 3 | No |
| ELSAUSDT | 70 | GREEN | 8 | Yes |
| ENAUSDT | 87 | GREEN | 31 | No |
| ENSOUSDT | 29 | RED | 8 | No |
| ENSUSDT | 70 | RED | 3 | No |
| ERAUSDT | 51 | RED | 6 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 88 | GREEN | 20 | No |
| ETHFIUSDT | 88 | GREEN | 20 | No |
| ETHUSDT | 87 | GREEN | 30 | No |
| EULUSDT | 71 | RED | 5 | No |
| EURUSDUSDT | 17 | RED | 7 | No |
| EVAAUSDT | 87 | GREEN | 30 | No |
| FARTCOINUSDT | 88 | GREEN | 18 | No |
| FCXUSDT | 7 | GREEN | 5 | No |
| FETUSDT | 88 | RED | 16 | No |
| FFUSDT | 84 | RED | 9 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 79 | RED | 34 | No |
| FILUSDT | 88 | GREEN | 21 | No |
| FLOCKUSDT | 7 | GREEN | 9 | No |
| FLOKIUSDT | 83 | GREEN | 12 | No |
| FLUIDUSDT | 20 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 22 | GREEN | 10 | No |
| FOLKSUSDT | 38 | GREEN | 3 | No |
| FORMUSDT | 29 | GREEN | 5 | No |
| FRAXUSDT | 48 | RED | 33 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 88 | GREEN | 31 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 40 | GREEN | 6 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 56 | GREEN | 3 | No |
| GRAMUSDT | 88 | GREEN | 18 | No |
| GRASSUSDT | 88 | RED | 17 | No |
| GRIFFAINUSDT | 38 | GREEN | 5 | No |
| GRTUSDT | 23 | GREEN | 3 | No |
| GRVTUSDT | 66 | RED | 11 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 78 | GREEN | 27 | No |
| HAEDALUSDT | 33 | GREEN | 9 | No |
| HBARUSDT | 88 | GREEN | 24 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 44 | RED | 33 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 35 | GREEN | 15 | No |
| HUSDT | 44 | GREEN | 15 | No |
| HYPEUSDT | 87 | GREEN | 31 | No |
| ICNTUSDT | 88 | RED | 31 | No |
| ICPUSDT | 88 | GREEN | 10 | No |
| IDOLUSDT | 85 | GREEN | 27 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 29 | RED | 7 | No |
| INITUSDT | 88 | RED | 33 | Yes |
| INJUSDT | 88 | GREEN | 25 | No |
| INUSDT | 33 | GREEN | 5 | No |
| INXUSDT | 20 | RED | 4 | No |
| IOSTUSDT | 27 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 57 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 60 | GREEN | 12 | No |
| JASMYUSDT | 62 | RED | 7 | No |
| JCTUSDT | 80 | GREEN | 7 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 33 | RED | 7 | No |
| JSTUSDT | 55 | GREEN | 11 | No |
| JTOUSDT | 87 | GREEN | 25 | No |
| JUPUSDT | 88 | GREEN | 15 | No |
| KAIAUSDT | 67 | GREEN | 4 | No |
| KAITOUSDT | 74 | RED | 8 | No |
| KASUSDT | 88 | RED | 13 | No |
| KATUSDT | 26 | GREEN | 12 | No |
| KAVAUSDT | 54 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 16 | GREEN | 3 | No |
| KGENUSDT | 26 | RED | 7 | No |
| KITEUSDT | 78 | RED | 4 | No |
| KMNOUSDT | 20 | RED | 4 | No |
| KUAISHOUUSDT | 19 | RED | 8 | No |
| LABUSDT | 88 | GREEN | 9 | No |
| LAUSDT | 27 | GREEN | 13 | No |
| LAYERUSDT | 17 | GREEN | 13 | No |
| LDOUSDT | 88 | RED | 14 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 88 | RED | 28 | No |
| LISTAUSDT | 59 | RED | 19 | No |
| LITUSDT | 88 | GREEN | 16 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 75 | RED | 7 | No |
| LTCUSDT | 88 | GREEN | 27 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 34 | GREEN | 13 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 77 | RED | 11 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 75 | GREEN | 13 | No |
| MARSCOINUSDT | 88 | GREEN | 6 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 8 | GREEN | 1 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 72 | GREEN | 12 | No |
| MELANIAUSDT | 2 | GREEN | 3 | No |
| MEMEUSDT | 67 | GREEN | 11 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 65 | GREEN | 14 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MEWUSDT | 8 | RED | 13 | No |
| MINAUSDT | 32 | RED | 6 | No |
| MIRAUSDT | 41 | RED | 13 | No |
| MMTUSDT | 88 | GREEN | 21 | No |
| MONUSDT | 88 | GREEN | 8 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 84 | GREEN | 7 | No |
| MOVEUSDT | 33 | GREEN | 15 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 4 | RED | 6 | No |
| MUBARAKUSDT | 84 | GREEN | 4 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 33 | GREEN | 5 | No |
| NAORISUSDT | 69 | GREEN | 7 | No |
| NEARUSDT | 87 | GREEN | 30 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 65 | RED | 3 | No |
| NEOUSDT | 18 | RED | 7 | No |
| NIGHTUSDT | 84 | GREEN | 10 | No |
| NILUSDT | 20 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 47 | RED | 23 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| NUUSDT | 2 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 88 | GREEN | 24 | No |
| ONEUSDT | 32 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 83 | GREEN | 8 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 88 | RED | 26 | No |
| ORCAUSDT | 13 | GREEN | 2 | No |
| ORDERUSDT | 19 | GREEN | 5 | No |
| ORDIUSDT | 78 | GREEN | 11 | No |
| OUSDT | 82 | RED | 28 | Yes |
| PARTIUSDT | 63 | GREEN | 0 | No |
| PBRUSDT | 30 | GREEN | 4 | No |
| PENDLEUSDT | 85 | RED | 17 | No |
| PENGUUSDT | 88 | GREEN | 16 | No |
| PEOPLEUSDT | 61 | GREEN | 5 | No |
| PEPEUSDT | 88 | GREEN | 32 | Yes |
| PHAUSDT | 28 | GREEN | 5 | No |
| PIEVERSEUSDT | 87 | RED | 32 | No |
| PIPPINUSDT | 24 | RED | 14 | No |
| PIUSDT | 88 | GREEN | 16 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 65 | RED | 8 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 85 | GREEN | 9 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 88 | GREEN | 34 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 86 | GREEN | 24 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 85 | GREEN | 19 | No |
| PROSUSDT | 77 | GREEN | 7 | No |
| PROVEUSDT | 15 | GREEN | 1 | No |
| PUMPUSDT | 88 | GREEN | 28 | No |
| PYTHUSDT | 88 | RED | 7 | No |
| QNTUSDT | 88 | GREEN | 29 | No |
| QUSDT | 63 | GREEN | 29 | No |
| RAREUSDT | 34 | RED | 4 | No |
| RAVEUSDT | 71 | GREEN | 7 | No |
| RAYUSDT | 88 | GREEN | 13 | No |
| RECALLUSDT | 12 | GREEN | 13 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 88 | GREEN | 16 | No |
| RESOLVUSDT | 52 | GREEN | 9 | No |
| REUSDT | 50 | GREEN | 8 | No |
| REZUSDT | 25 | GREEN | 15 | No |
| RIVERUSDT | 91 | RED | 30 | No |
| ROBOUSDT | 38 | GREEN | 7 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 81 | RED | 15 | No |
| RVNUSDT | 23 | GREEN | 5 | No |
| SAHARAUSDT | 38 | GREEN | 8 | No |
| SANDUSDT | 88 | GREEN | 30 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 73 | GREEN | 3 | No |
| SEIUSDT | 88 | GREEN | 8 | No |
| SENTUSDT | 70 | GREEN | 12 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 88 | GREEN | 16 | No |
| SIRENUSDT | 66 | RED | 15 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 88 | RED | 39 | No |
| SKYUSDT | 78 | GREEN | 15 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 87 | GREEN | 29 | No |
| SOMIUSDT | 44 | RED | 9 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 55 | GREEN | 5 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 45 | GREEN | 8 | No |
| SPKUSDT | 56 | GREEN | 19 | No |
| SPXUSDT | 26 | GREEN | 6 | No |
| SQDUSDT | 30 | RED | 5 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 74 | RED | 11 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 88 | GREEN | 31 | Yes |
| STXUSDT | 88 | GREEN | 12 | No |
| SUIUSDT | 88 | GREEN | 30 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 30 | RED | 8 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 29 | RED | 6 | No |
| TAGUSDT | 73 | GREEN | 6 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 88 | GREEN | 26 | No |
| THETAUSDT | 28 | GREEN | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 88 | GREEN | 8 | No |
| TLMUSDT | 25 | RED | 10 | No |
| TNSRUSDT | 22 | GREEN | 16 | No |
| TOSHIUSDT | 8 | GREEN | 8 | No |
| TOWNSUSDT | 25 | GREEN | 5 | No |
| TRBUSDT | 72 | RED | 6 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 18 | RED | 7 | No |
| TRUMPUSDT | 88 | RED | 19 | No |
| TRUSTUSDT | 62 | GREEN | 20 | No |
| TRXUSDT | 88 | RED | 10 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 18 | RED | 9 | No |
| UAIUSDT | 66 | RED | 13 | No |
| UBUSDT | 60 | GREEN | 13 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 82 | GREEN | 26 | No |
| UNIUSDT | 88 | GREEN | 25 | No |
| USDBRLUSDT | 29 | RED | 4 | No |
| USDJPYUSDT | 26 | RED | 3 | No |
| USELESSUSDT | 88 | GREEN | 22 | No |
| USUALUSDT | 24 | RED | 8 | No |
| USUSDT | 11 | GREEN | 7 | No |
| VANAUSDT | 69 | GREEN | 8 | No |
| VELVETUSDT | 45 | RED | 11 | No |
| VETUSDT | 48 | RED | 12 | No |
| VIRTUALUSDT | 88 | GREEN | 7 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 88 | RED | 27 | No |
| WAXPUSDT | 13 | RED | 4 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 36 | GREEN | 7 | No |
| WIFUSDT | 88 | RED | 17 | No |
| WLDUSDT | 88 | GREEN | 26 | No |
| WLFIUSDT | 88 | GREEN | 16 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 62 | GREEN | 19 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 88 | RED | 34 | No |
| XMRUSDT | 88 | RED | 24 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 88 | RED | 20 | No |
| XRPUSDT | 87 | RED | 27 | Yes |
| XTZUSDT | 29 | GREEN | 20 | No |
| XVGUSDT | 27 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 57 | RED | 16 | No |
| ZBTUSDT | 21 | GREEN | 11 | No |
| ZECUSDT | 87 | GREEN | 31 | No |
| ZENUSDT | 80 | GREEN | 5 | No |
| ZESTUSDT | 45 | RED | 10 | No |
| ZETAUSDT | 79 | GREEN | 18 | No |
| ZILUSDT | 38 | RED | 28 | No |
| ZKCUSDT | 15 | GREEN | 16 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 84 | GREEN | 8 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 88 | GREEN | 21 | No |
| 牛来USDT | 84 | RED | 15 | No |
| 龙虾USDT | 83 | RED | 18 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4527 |
| $1m–$10m 24h futures turnover | 50 | 4989 |
| $10m–$100m 24h futures turnover | 16 | 1794 |
| $100m+ 24h futures turnover | 5 | 403 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6351; negative outcomes: 16845; flat: 0
- Win rate among scored outcomes: 27.4%
- Gross positive outcomes: 20557.498838 USDT
- Gross negative outcomes: 63733.857762 USDT
- Total estimated net after trading fees: -43176.358924 USDT
- Profit factor (gross gains / gross losses): 0.323
- Average winning outcome: 3.236892 USDT
- Average losing outcome: -3.783548 USDT
- Mean estimated net result: -33.28 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2727 | 714 | 2013 | -37.51 |
| breakout | 3105 | 771 | 2334 | -32.32 |
| ema_volume | 17364 | 4866 | 12498 | -32.79 |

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
