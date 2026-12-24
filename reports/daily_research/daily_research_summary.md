# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-24T21:50:38.771617+00:00
- Session ended UTC: not recorded
- Collector cycles: 4
- Distinct symbols observed: 217
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2512
- Watch-only RSI conditions (no entry): 4297
- Two-snapshot order-book shadow outcomes: 23191
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 20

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

- Coins with usable candle/OI analysis: 200
- LONG/SHORT ignition candidates (score at least 4/7): 25
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ZROUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.499% | 0.7422% | 0.6235% | 5.895x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2566% | 0.6116% | 0.3548% | 9.475x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| 龙虾USDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9166% | 0.6838% | 0.4059% | 175.651x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SPKUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4537% | -0.6468% | -0.5078% | 0.102x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| PLUMEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.454% | -0.3409% | -0.4006% | 2.476x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| EIGENUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2869% | 0.2869% | 0.4716% | 0.824x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BREVUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.177% | 0.826% | 1.0493% | 2.136x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.14% | 0.7134% | 0.3596% | 13.823x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.0632% | 0.5232% | 0.402% | 1.735x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CHIPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4826% | 1.4618% | 1.4538% | 5.192x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PROMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2006% | 0.536% | 0.8314% | 3.692x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KASUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2099% | 0.2941% | 0.2994% | 1.95x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2302% | 0.2302% | 0.4502% | 1.859x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SAPIENUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4715% | -0.2026% | -0.1824% | 4.091x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| FFUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4512% | 0.3797% | 0.3985% | 5.554x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NEOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2762% | 0.7634% | 0.7711% | 1.456x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3902% | 0.3902% | 0.376% | 3.389x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | 0.0853% | 0.272% | 0.387% | 1.718x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.352% | -1.2089% | -0.9472% | 2.626x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| BIRBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0672% | 0.0961% | 0.307% | 0.511x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| UNIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2945% | 0.3399% | 0.3343% | 1.221x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ICNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4877% | 0.2128% | 0.279% | 3.816x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FETUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5038% | 0.7576% | 1.1333% | 0.854x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1196% | 0.2095% | 0.2634% | 6.239x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| OPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2639% | 0.295% | 0.4645% | 5.074x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUSTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0611% | -0.1832% | -0.082% | 6.337x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| TIAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.0417% | 0.5884% | 2.663x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LISTAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.2224% | -1.5101% | -0.8948% | 3.981x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| PIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1261% | 0.1808% | 0.6106% | 2.222x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000BONKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0514% | 0.1543% | 0.4814% | 12.394x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| POLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0884% | 0.1592% | 0.2785% | 26.614x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WIFUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.1742% | 0.2777% | 22.85x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SANDUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1401% | 0.2806% | 0.3054% | 2.268x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0108% | 0.1946% | 0.3272% | 14.716x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BLURUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.6845% | 0.426% | 3.065x | 0/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4564% | 0.8399% | 2.742% | 0.277x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LSKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0845% | 0.0% | 1.0011% | 63.574x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| RENDERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0287% | 0.2782% | 0.3273% | 3.352x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3312% | -0.2368% | 0.06% | 6.61x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RESOLVUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3641% | 0.486% | -0.0664% | 9.211x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |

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
| 1000BONKUSDT | 88 | RED | 10 | No |
| 1000SATSUSDT | 68 | GREEN | 3 | No |
| 1000XECUSDT | 21 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 88 | GREEN | 30 | No |
| ACEUSDT | 24 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 88 | RED | 16 | No |
| AEONUSDT | 57 | GREEN | 8 | No |
| AEROUSDT | 88 | RED | 12 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 1 | GREEN | 9 | No |
| AIXBTUSDT | 13 | GREEN | 6 | No |
| AKEUSDT | 88 | GREEN | 26 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 88 | GREEN | 32 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 88 | GREEN | 15 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 75 | GREEN | 16 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 74 | GREEN | 8 | No |
| APTUSDT | 88 | GREEN | 23 | No |
| ARBUSDT | 88 | GREEN | 35 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 59 | GREEN | 10 | No |
| ARKMUSDT | 1 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 9 | GREEN | 3 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 83 | GREEN | 6 | No |
| ARXUSDT | 82 | GREEN | 8 | No |
| ASTERUSDT | 88 | GREEN | 18 | No |
| ATOMUSDT | 88 | RED | 14 | No |
| ATUSDT | 70 | GREEN | 8 | No |
| AUCTIONUSDT | 12 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 88 | GREEN | 30 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 61 | RED | 15 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 20 | GREEN | 6 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 49 | GREEN | 6 | No |
| BABYUSDT | 51 | RED | 6 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 67 | GREEN | 13 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 61 | RED | 15 | No |
| BASEDUSDT | 52 | GREEN | 9 | No |
| BATUSDT | 46 | RED | 11 | No |
| BBUSDT | 24 | GREEN | 9 | No |
| BCHUSDT | 88 | GREEN | 34 | No |
| BEAMUSDT | 76 | GREEN | 4 | No |
| BEATUSDT | 86 | RED | 8 | No |
| BERAUSDT | 50 | GREEN | 8 | No |
| BGBUSDT | 88 | RED | 10 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 53 | GREEN | 7 | No |
| BILLUSDT | 66 | RED | 7 | No |
| BIOUSDT | 49 | GREEN | 15 | No |
| BIRBUSDT | 71 | GREEN | 34 | No |
| BLESSUSDT | 88 | GREEN | 21 | No |
| BLURUSDT | 30 | GREEN | 3 | No |
| BNBUSDT | 88 | GREEN | 32 | No |
| BOMEUSDT | 43 | GREEN | 26 | No |
| BREVUSDT | 28 | GREEN | 12 | No |
| BRUSDT | 71 | GREEN | 9 | No |
| BSBUSDT | 75 | GREEN | 7 | No |
| BSVUSDT | 40 | RED | 6 | No |
| BTCUSDT | 87 | GREEN | 32 | Yes |
| BTWUSDT | 88 | RED | 31 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 25 | GREEN | 18 | No |
| CAPUSDT | 69 | GREEN | 40 | Yes |
| CATIUSDT | 9 | GREEN | 7 | No |
| CCUSDT | 21 | RED | 13 | No |
| CELOUSDT | 9 | GREEN | 8 | No |
| CFGUSDT | 82 | RED | 2 | No |
| CFXUSDT | 69 | GREEN | 10 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 86 | GREEN | 18 | No |
| CHZUSDT | 19 | GREEN | 6 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 80 | RED | 13 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 45 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 65 | GREEN | 8 | No |
| COOKIEUSDT | 18 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 65 | RED | 1 | No |
| CROSSUSDT | 13 | RED | 21 | No |
| CROUSDT | 52 | GREEN | 2 | No |
| CRVUSDT | 88 | RED | 16 | No |
| CSTOCKUSDT | 1 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 88 | RED | 6 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 22 | RED | 8 | No |
| CYSUSDT | 64 | RED | 15 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 83 | RED | 6 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 20 | RED | 6 | No |
| DEXEUSDT | 43 | GREEN | 7 | No |
| DGAIUSDT | 31 | GREEN | 3 | No |
| DIAUSDT | 14 | RED | 29 | No |
| DOGEUSDT | 88 | GREEN | 34 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 23 | GREEN | 10 | No |
| DOSUSDT | 46 | GREEN | 5 | No |
| DOTUSDT | 88 | GREEN | 9 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 37 | GREEN | 19 | No |
| EDGEUSDT | 61 | GREEN | 10 | No |
| EGLDUSDT | 65 | GREEN | 16 | No |
| EIGENUSDT | 74 | GREEN | 10 | No |
| ELICEUSDT | 35 | GREEN | 3 | No |
| ELSAUSDT | 69 | GREEN | 8 | Yes |
| ENAUSDT | 87 | GREEN | 30 | No |
| ENSOUSDT | 28 | RED | 8 | No |
| ENSUSDT | 69 | RED | 3 | No |
| ERAUSDT | 50 | RED | 6 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 88 | GREEN | 20 | No |
| ETHFIUSDT | 88 | GREEN | 20 | No |
| ETHUSDT | 87 | GREEN | 31 | No |
| EULUSDT | 71 | RED | 5 | No |
| EURUSDUSDT | 17 | RED | 7 | No |
| EVAAUSDT | 87 | GREEN | 29 | No |
| FARTCOINUSDT | 88 | RED | 19 | No |
| FCXUSDT | 6 | GREEN | 5 | No |
| FETUSDT | 88 | GREEN | 16 | No |
| FFUSDT | 85 | GREEN | 9 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 80 | RED | 33 | No |
| FILUSDT | 88 | GREEN | 20 | No |
| FLOCKUSDT | 6 | GREEN | 9 | No |
| FLOKIUSDT | 83 | GREEN | 11 | No |
| FLUIDUSDT | 20 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 22 | GREEN | 10 | No |
| FOLKSUSDT | 38 | GREEN | 3 | No |
| FORMUSDT | 29 | GREEN | 5 | No |
| FRAXUSDT | 49 | RED | 32 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 88 | GREEN | 32 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 40 | GREEN | 6 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 55 | GREEN | 3 | No |
| GRAMUSDT | 88 | GREEN | 17 | No |
| GRASSUSDT | 88 | RED | 16 | No |
| GRIFFAINUSDT | 39 | GREEN | 6 | No |
| GRTUSDT | 22 | GREEN | 3 | No |
| GRVTUSDT | 65 | RED | 11 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 78 | GREEN | 27 | No |
| HAEDALUSDT | 33 | GREEN | 9 | No |
| HBARUSDT | 88 | GREEN | 23 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 45 | RED | 33 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 34 | GREEN | 15 | No |
| HUSDT | 43 | GREEN | 15 | No |
| HYPEUSDT | 87 | GREEN | 30 | No |
| ICNTUSDT | 88 | RED | 30 | No |
| ICPUSDT | 88 | GREEN | 10 | No |
| IDOLUSDT | 84 | GREEN | 27 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 29 | RED | 7 | No |
| INITUSDT | 88 | RED | 31 | Yes |
| INJUSDT | 88 | GREEN | 25 | No |
| INUSDT | 34 | GREEN | 6 | No |
| INXUSDT | 19 | RED | 4 | No |
| IOSTUSDT | 26 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 57 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 60 | GREEN | 13 | No |
| JASMYUSDT | 62 | RED | 7 | No |
| JCTUSDT | 79 | GREEN | 7 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 34 | RED | 7 | No |
| JSTUSDT | 55 | GREEN | 11 | No |
| JTOUSDT | 87 | GREEN | 24 | No |
| JUPUSDT | 88 | RED | 15 | No |
| KAIAUSDT | 68 | GREEN | 4 | No |
| KAITOUSDT | 73 | RED | 8 | No |
| KASUSDT | 88 | RED | 12 | No |
| KATUSDT | 26 | GREEN | 12 | No |
| KAVAUSDT | 53 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 15 | GREEN | 3 | No |
| KGENUSDT | 25 | RED | 7 | No |
| KITEUSDT | 78 | GREEN | 4 | No |
| KMNOUSDT | 20 | RED | 4 | No |
| KUAISHOUUSDT | 18 | RED | 8 | No |
| LABUSDT | 88 | GREEN | 6 | No |
| LAUSDT | 26 | GREEN | 13 | No |
| LAYERUSDT | 17 | GREEN | 13 | No |
| LDOUSDT | 88 | RED | 15 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 88 | RED | 29 | No |
| LISTAUSDT | 59 | RED | 22 | No |
| LITUSDT | 88 | GREEN | 15 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 75 | RED | 6 | No |
| LTCUSDT | 88 | GREEN | 28 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 33 | GREEN | 13 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 77 | RED | 11 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 76 | GREEN | 13 | No |
| MARSCOINUSDT | 88 | GREEN | 6 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 9 | GREEN | 0 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 72 | GREEN | 14 | No |
| MELANIAUSDT | 1 | GREEN | 3 | No |
| MEMEUSDT | 68 | GREEN | 8 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 65 | GREEN | 14 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MEWUSDT | 9 | RED | 12 | No |
| MINAUSDT | 32 | RED | 6 | No |
| MIRAUSDT | 42 | RED | 13 | No |
| MMTUSDT | 88 | GREEN | 20 | No |
| MONUSDT | 88 | GREEN | 8 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 84 | GREEN | 7 | No |
| MOVEUSDT | 33 | GREEN | 15 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 3 | RED | 6 | No |
| MUBARAKUSDT | 84 | GREEN | 3 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 32 | GREEN | 5 | No |
| NAORISUSDT | 68 | GREEN | 7 | No |
| NEARUSDT | 87 | GREEN | 30 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 64 | RED | 3 | No |
| NEOUSDT | 19 | GREEN | 6 | No |
| NIGHTUSDT | 84 | RED | 11 | No |
| NILUSDT | 19 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 48 | RED | 25 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| NUUSDT | 1 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 88 | GREEN | 24 | No |
| ONEUSDT | 31 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 83 | GREEN | 7 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 88 | RED | 24 | No |
| ORCAUSDT | 12 | GREEN | 2 | No |
| ORDERUSDT | 19 | GREEN | 5 | No |
| ORDIUSDT | 78 | GREEN | 9 | No |
| OUSDT | 83 | RED | 31 | Yes |
| PARTIUSDT | 63 | GREEN | 0 | No |
| PBRUSDT | 30 | GREEN | 4 | No |
| PENDLEUSDT | 85 | RED | 17 | No |
| PENGUUSDT | 88 | GREEN | 16 | No |
| PEOPLEUSDT | 60 | GREEN | 5 | No |
| PEPEUSDT | 88 | GREEN | 31 | Yes |
| PHAUSDT | 28 | GREEN | 5 | No |
| PIEVERSEUSDT | 87 | RED | 33 | No |
| PIPPINUSDT | 23 | RED | 14 | No |
| PIUSDT | 88 | GREEN | 15 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 65 | RED | 7 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 85 | GREEN | 9 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 88 | GREEN | 32 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 86 | RED | 26 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 85 | GREEN | 19 | No |
| PROSUSDT | 78 | GREEN | 6 | No |
| PROVEUSDT | 16 | GREEN | 1 | No |
| PUMPUSDT | 88 | GREEN | 28 | No |
| PYTHUSDT | 88 | RED | 7 | No |
| QNTUSDT | 88 | GREEN | 29 | No |
| QUSDT | 63 | GREEN | 31 | No |
| RAREUSDT | 33 | RED | 4 | No |
| RAVEUSDT | 70 | GREEN | 7 | No |
| RAYUSDT | 88 | GREEN | 11 | No |
| RECALLUSDT | 12 | GREEN | 13 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 88 | GREEN | 16 | No |
| RESOLVUSDT | 53 | GREEN | 9 | No |
| REUSDT | 49 | GREEN | 8 | No |
| REZUSDT | 25 | GREEN | 15 | No |
| RIVERUSDT | 92 | RED | 31 | No |
| ROBOUSDT | 39 | RED | 7 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 81 | GREEN | 13 | No |
| RVNUSDT | 24 | GREEN | 3 | No |
| SAHARAUSDT | 38 | GREEN | 8 | No |
| SANDUSDT | 88 | GREEN | 27 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 73 | RED | 4 | No |
| SEIUSDT | 88 | GREEN | 9 | No |
| SENTUSDT | 70 | GREEN | 10 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 88 | GREEN | 16 | No |
| SIRENUSDT | 67 | GREEN | 13 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 88 | RED | 37 | No |
| SKYUSDT | 78 | GREEN | 15 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 87 | GREEN | 29 | No |
| SOMIUSDT | 45 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 54 | GREEN | 5 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 46 | GREEN | 9 | No |
| SPKUSDT | 56 | RED | 19 | No |
| SPXUSDT | 26 | GREEN | 7 | No |
| SQDUSDT | 30 | RED | 5 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 75 | GREEN | 11 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 88 | GREEN | 30 | Yes |
| STXUSDT | 88 | GREEN | 12 | No |
| SUIUSDT | 88 | GREEN | 30 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 30 | RED | 8 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 30 | RED | 6 | No |
| TAGUSDT | 74 | RED | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 88 | GREEN | 26 | No |
| THETAUSDT | 28 | GREEN | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 88 | GREEN | 8 | No |
| TLMUSDT | 26 | RED | 10 | No |
| TNSRUSDT | 23 | GREEN | 17 | No |
| TOSHIUSDT | 9 | GREEN | 7 | No |
| TOWNSUSDT | 26 | RED | 5 | No |
| TRBUSDT | 73 | RED | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 19 | RED | 7 | No |
| TRUMPUSDT | 88 | GREEN | 18 | No |
| TRUSTUSDT | 63 | GREEN | 19 | No |
| TRXUSDT | 88 | RED | 10 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 17 | RED | 9 | No |
| UAIUSDT | 65 | RED | 13 | No |
| UBUSDT | 60 | GREEN | 13 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 82 | RED | 25 | No |
| UNIUSDT | 88 | RED | 26 | No |
| USDBRLUSDT | 28 | RED | 4 | No |
| USDJPYUSDT | 25 | RED | 3 | No |
| USELESSUSDT | 88 | GREEN | 23 | No |
| USUALUSDT | 23 | RED | 8 | No |
| USUSDT | 11 | GREEN | 7 | No |
| VANAUSDT | 70 | GREEN | 9 | No |
| VELVETUSDT | 45 | RED | 10 | No |
| VETUSDT | 49 | RED | 13 | No |
| VIRTUALUSDT | 88 | GREEN | 9 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 88 | GREEN | 26 | No |
| WAXPUSDT | 14 | GREEN | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 37 | GREEN | 9 | No |
| WIFUSDT | 88 | RED | 17 | No |
| WLDUSDT | 88 | GREEN | 28 | No |
| WLFIUSDT | 88 | GREEN | 16 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 63 | GREEN | 18 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 88 | RED | 32 | No |
| XMRUSDT | 88 | RED | 24 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 88 | RED | 20 | No |
| XRPUSDT | 87 | RED | 27 | Yes |
| XTZUSDT | 30 | GREEN | 18 | No |
| XVGUSDT | 26 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 57 | RED | 16 | No |
| ZBTUSDT | 21 | GREEN | 11 | No |
| ZECUSDT | 87 | GREEN | 30 | No |
| ZENUSDT | 81 | GREEN | 5 | No |
| ZESTUSDT | 44 | RED | 10 | No |
| ZETAUSDT | 80 | GREEN | 16 | No |
| ZILUSDT | 39 | RED | 30 | No |
| ZKCUSDT | 15 | GREEN | 16 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 85 | GREEN | 8 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 88 | GREEN | 18 | No |
| 牛来USDT | 84 | GREEN | 16 | No |
| 龙虾USDT | 83 | RED | 18 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4530 |
| $1m–$10m 24h futures turnover | 50 | 4989 |
| $10m–$100m 24h futures turnover | 16 | 1792 |
| $100m+ 24h futures turnover | 5 | 404 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6348; negative outcomes: 16843; flat: 0
- Win rate among scored outcomes: 27.4%
- Gross positive outcomes: 20522.354511 USDT
- Gross negative outcomes: 63728.895696 USDT
- Total estimated net after trading fees: -43206.541186 USDT
- Profit factor (gross gains / gross losses): 0.322
- Average winning outcome: 3.232885 USDT
- Average losing outcome: -3.783702 USDT
- Mean estimated net result: -33.31 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2727 | 714 | 2013 | -37.51 |
| breakout | 3105 | 771 | 2334 | -32.32 |
| ema_volume | 17359 | 4863 | 12496 | -32.83 |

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
