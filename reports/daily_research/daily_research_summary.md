# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-24T21:50:38.771617+00:00
- Session ended UTC: not recorded
- Collector cycles: 101
- Distinct symbols observed: 211
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2355
- Watch-only RSI conditions (no entry): 5392
- Two-snapshot order-book shadow outcomes: 22253
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 21

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 812
- Breakout-based trend starts found: 12679 (LONG: 6246; SHORT: 6433)
- Average direction-matching candle share in first hour: 25.1%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 812
- Complete trend events with early-window measurements: 12679

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12679 | 39.3% | 6189/12679 (48.8%) | 0.0263% |
| 10 | 12679 | 31.4% | 6256/12679 (49.3%) | 0.0449% |
| 15 | 12679 | 28.9% | 6275/12679 (49.5%) | 0.0442% |
| 20 | 12679 | 27.6% | 6206/12679 (48.9%) | 0.0363% |
| 30 | 12679 | 26.3% | 6135/12679 (48.4%) | 0.0391% |
| 60 | 12679 | 25.1% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 19
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| VVVUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -0.3925% | -0.6977% | 0.1804% | 4.967x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| CATIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.3839% | 2.5514% | 1.4928% | 4.746x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PROSUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3726% | 0.56% | 0.6274% | 11.959x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5666% | 1.2061% | 1.0926% | 5.362x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7998% | 0.6388% | 0.3973% | 244.148x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VIRTUALUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4874% | -0.6991% | -0.2527% | 10.592x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| JOEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4525% | 0.6232% | 0.6061% | 1.086x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EGLDUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2857% | 0.8207% | 0.7811% | 13.459x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BREVUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2235% | 0.3036% | 0.155% | 3.401x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BATUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7871% | 0.3994% | 0.2952% | 2.574x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SUPERUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 3.0812% | 6.0519% | 38.5789% | 1.599x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2514% | -0.2514% | -0.3169% | 1.909x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| FFUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.889% | 0.4995% | 0.3096% | 0.712x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ALGOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1886% | -0.2692% | 0.053% | 3.656x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| 龙虾USDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2419% | 0.5907% | 0.6315% | 2.846x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| USELESSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1659% | -0.4056% | -0.7404% | 1.716x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| EVAAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1431% | 2.2334% | 1.9045% | 1.187x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| QNTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4121% | -0.3135% | -0.326% | 1.783x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| TIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1226% | 0.1636% | 0.0507% | 2.723x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MORPHOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.258% | 0.8043% | 1.0028% | 3.081x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ORDIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2183% | 0.1746% | 0.0138% | 6.635x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SANDUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2038% | 0.582% | 1.68% | 1.792x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| NIGHTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2587% | 0.0779% | 0.0327% | 4.051x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1928% | 0.2582% | 0.3864% | 4.549x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2746% | -0.1586% | 0.5388% | 0.151x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BLURUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2038% | 0.2719% | 0.2843% | 0.411x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MUBARAKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1503% | 0.4902% | 0.534% | 1.277x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2343% | -0.1407% | -0.145% | 2.66x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| FLOCKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4947% | 0.4237% | -1.228% | 24.401x | 1/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MIRAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.613% | 0.5745% | 1.0675% | 0.078x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BTCUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1003% | 0.1878% | 0.7406% | 0.743x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1161% | 0.1583% | 0.5505% | 2.358x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BTWUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.544% | -2.4669% | -1.4625% | 0.844x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| DIAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3096% | -0.6173% | -1.4671% | 3.885x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| WLDUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.381% | -0.267% | 0.1802% | 0.607x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1384% | -0.1752% | 0.5835% | 2.144x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.465% | 1.8618% | 1.6989% | 0.9x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FIGHTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6679% | 0.4861% | 0.785% | 0.363x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| UNIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.2208% | -0.1768% | -0.0176% | 7.175x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ALLOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2882% | -0.6795% | -0.6335% | 1.56x | 2/2 | NO_CLEAR_OI_CONFIRMATION |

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
| AAVEUSDT | 88 | GREEN | 32 | No |
| ACEUSDT | 23 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 6 | RED | 12 | No |
| ADAUSDT | 88 | GREEN | 16 | No |
| AEONUSDT | 56 | GREEN | 8 | No |
| AEROUSDT | 88 | RED | 10 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIXBTUSDT | 13 | GREEN | 6 | No |
| AKEUSDT | 88 | GREEN | 27 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 88 | GREEN | 34 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 88 | GREEN | 12 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 74 | GREEN | 16 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 74 | GREEN | 6 | No |
| APTUSDT | 88 | GREEN | 25 | No |
| ARBUSDT | 88 | GREEN | 35 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 58 | GREEN | 10 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 10 | RED | 3 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 83 | GREEN | 7 | No |
| ARXUSDT | 79 | GREEN | 8 | No |
| ASTERUSDT | 88 | GREEN | 19 | No |
| ATOMUSDT | 88 | GREEN | 14 | No |
| ATUSDT | 67 | GREEN | 9 | No |
| AUCTIONUSDT | 12 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 88 | GREEN | 30 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 61 | RED | 14 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 4 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 49 | GREEN | 6 | No |
| BABYUSDT | 47 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 67 | GREEN | 13 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 60 | RED | 15 | No |
| BASEDUSDT | 52 | GREEN | 9 | No |
| BATUSDT | 46 | RED | 10 | No |
| BBUSDT | 25 | GREEN | 10 | No |
| BCHUSDT | 88 | GREEN | 35 | No |
| BEAMUSDT | 76 | GREEN | 3 | No |
| BEATUSDT | 86 | GREEN | 7 | No |
| BERAUSDT | 50 | GREEN | 8 | No |
| BGBUSDT | 88 | RED | 10 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 53 | GREEN | 7 | No |
| BILLUSDT | 66 | RED | 7 | No |
| BIOUSDT | 49 | GREEN | 15 | No |
| BIRBUSDT | 72 | GREEN | 34 | No |
| BLESSUSDT | 88 | GREEN | 22 | No |
| BLURUSDT | 30 | GREEN | 3 | No |
| BNBUSDT | 88 | GREEN | 33 | No |
| BOMEUSDT | 47 | GREEN | 6 | No |
| BREVUSDT | 28 | GREEN | 13 | No |
| BRUSDT | 71 | GREEN | 11 | No |
| BSBUSDT | 76 | GREEN | 7 | No |
| BSVUSDT | 40 | RED | 6 | No |
| BTCUSDT | 88 | GREEN | 34 | Yes |
| BTWUSDT | 88 | RED | 33 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 25 | GREEN | 18 | No |
| CAPUSDT | 69 | GREEN | 40 | Yes |
| CATIUSDT | 10 | GREEN | 7 | No |
| CCUSDT | 21 | RED | 13 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CFGUSDT | 82 | GREEN | 2 | No |
| CFXUSDT | 70 | GREEN | 9 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 86 | GREEN | 18 | No |
| CHZUSDT | 20 | GREEN | 7 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 81 | RED | 9 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 44 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 65 | GREEN | 8 | No |
| COOKIEUSDT | 16 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 64 | RED | 1 | No |
| CROSSUSDT | 12 | RED | 21 | No |
| CROUSDT | 53 | RED | 2 | No |
| CRVUSDT | 88 | GREEN | 15 | No |
| CTRUSDT | 17 | GREEN | 8 | No |
| CTUSDT | 88 | GREEN | 5 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 22 | RED | 7 | No |
| CYSUSDT | 64 | RED | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 83 | GREEN | 5 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 20 | RED | 6 | No |
| DEXEUSDT | 42 | GREEN | 7 | No |
| DGAIUSDT | 30 | GREEN | 3 | No |
| DIAUSDT | 15 | GREEN | 26 | No |
| DOGEUSDT | 88 | GREEN | 34 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 21 | GREEN | 10 | No |
| DOSUSDT | 46 | GREEN | 6 | No |
| DOTUSDT | 88 | GREEN | 10 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 37 | GREEN | 19 | No |
| EDGEUSDT | 61 | GREEN | 9 | No |
| EGLDUSDT | 66 | GREEN | 18 | No |
| EIGENUSDT | 71 | GREEN | 12 | No |
| ELICEUSDT | 34 | GREEN | 3 | No |
| ELSAUSDT | 68 | GREEN | 8 | Yes |
| ENAUSDT | 88 | GREEN | 30 | No |
| ENSOUSDT | 27 | RED | 8 | No |
| ENSUSDT | 68 | RED | 3 | No |
| ERAUSDT | 49 | RED | 6 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 88 | GREEN | 22 | No |
| ETHFIUSDT | 88 | GREEN | 21 | No |
| ETHUSDT | 88 | GREEN | 35 | No |
| EULUSDT | 71 | RED | 5 | No |
| EURUSDUSDT | 17 | RED | 7 | No |
| EVAAUSDT | 88 | GREEN | 29 | No |
| FARTCOINUSDT | 88 | GREEN | 19 | No |
| FCXUSDT | 5 | GREEN | 5 | No |
| FETUSDT | 88 | GREEN | 18 | No |
| FFUSDT | 86 | GREEN | 12 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 81 | RED | 33 | No |
| FILUSDT | 88 | GREEN | 20 | No |
| FLOCKUSDT | 10 | GREEN | 13 | No |
| FLOKIUSDT | 83 | GREEN | 12 | No |
| FLUIDUSDT | 20 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 22 | GREEN | 10 | No |
| FOLKSUSDT | 38 | GREEN | 3 | No |
| FORMUSDT | 31 | GREEN | 8 | No |
| FRAXUSDT | 50 | RED | 31 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 88 | GREEN | 29 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 40 | GREEN | 6 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 54 | GREEN | 3 | No |
| GRAMUSDT | 88 | GREEN | 18 | No |
| GRASSUSDT | 88 | RED | 15 | No |
| GRIFFAINUSDT | 40 | GREEN | 5 | No |
| GRTUSDT | 21 | GREEN | 3 | No |
| GRVTUSDT | 64 | RED | 11 | No |
| GUSDT | 36 | GREEN | 25 | No |
| GWEIUSDT | 78 | GREEN | 26 | No |
| HAEDALUSDT | 33 | GREEN | 9 | No |
| HBARUSDT | 88 | GREEN | 23 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 46 | GREEN | 30 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 33 | GREEN | 15 | No |
| HUSDT | 42 | GREEN | 15 | No |
| HYPEUSDT | 88 | GREEN | 31 | No |
| ICNTUSDT | 88 | RED | 29 | No |
| ICPUSDT | 88 | GREEN | 13 | No |
| IDOLUSDT | 83 | GREEN | 27 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 29 | RED | 7 | No |
| INITUSDT | 88 | GREEN | 30 | Yes |
| INJUSDT | 88 | GREEN | 26 | No |
| INUSDT | 35 | GREEN | 6 | No |
| INXUSDT | 18 | RED | 4 | No |
| IOSTUSDT | 25 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 57 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 60 | GREEN | 15 | No |
| JASMYUSDT | 62 | RED | 7 | No |
| JCTUSDT | 78 | GREEN | 7 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 35 | RED | 7 | No |
| JSTUSDT | 55 | GREEN | 11 | No |
| JTOUSDT | 87 | GREEN | 25 | No |
| JUPUSDT | 88 | GREEN | 16 | No |
| KAIAUSDT | 69 | GREEN | 4 | No |
| KAITOUSDT | 72 | RED | 8 | No |
| KASUSDT | 88 | GREEN | 12 | No |
| KATUSDT | 26 | GREEN | 12 | No |
| KAVAUSDT | 52 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 14 | GREEN | 3 | No |
| KGENUSDT | 24 | RED | 7 | No |
| KITEUSDT | 78 | GREEN | 4 | No |
| KMNOUSDT | 20 | RED | 4 | No |
| KUAISHOUUSDT | 17 | RED | 8 | No |
| LABUSDT | 88 | GREEN | 6 | No |
| LAUSDT | 24 | GREEN | 13 | No |
| LAYERUSDT | 17 | GREEN | 13 | No |
| LDOUSDT | 88 | GREEN | 12 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 88 | RED | 28 | No |
| LISTAUSDT | 59 | RED | 19 | No |
| LITUSDT | 88 | GREEN | 16 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 75 | RED | 7 | No |
| LTCUSDT | 88 | GREEN | 28 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 32 | GREEN | 13 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 42 | RED | 20 | No |
| MAGMAUSDT | 77 | RED | 13 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 77 | GREEN | 13 | No |
| MARSCOINUSDT | 88 | GREEN | 8 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 72 | GREEN | 15 | No |
| MEMEUSDT | 69 | GREEN | 6 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 65 | GREEN | 15 | No |
| MEUSDT | 36 | GREEN | 15 | No |
| MEWUSDT | 10 | RED | 10 | No |
| MINAUSDT | 32 | RED | 6 | No |
| MIRAUSDT | 43 | RED | 15 | No |
| MMTUSDT | 88 | GREEN | 19 | No |
| MONUSDT | 88 | RED | 9 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 84 | GREEN | 7 | No |
| MOVEUSDT | 33 | GREEN | 15 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 2 | RED | 6 | No |
| MUBARAKUSDT | 84 | GREEN | 5 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 31 | GREEN | 5 | No |
| NAORISUSDT | 67 | GREEN | 7 | No |
| NEARUSDT | 88 | GREEN | 31 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 63 | RED | 3 | No |
| NEOUSDT | 20 | GREEN | 7 | No |
| NIGHTUSDT | 84 | RED | 11 | No |
| NILUSDT | 18 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 49 | RED | 22 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 88 | GREEN | 25 | No |
| ONEUSDT | 30 | GREEN | 32 | No |
| ONGUSDT | 20 | RED | 15 | No |
| OPGUSDT | 82 | RED | 6 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 88 | RED | 24 | No |
| ORCAUSDT | 11 | GREEN | 2 | No |
| ORDERUSDT | 19 | GREEN | 5 | No |
| ORDIUSDT | 78 | GREEN | 9 | No |
| OUSDT | 84 | RED | 29 | Yes |
| PARTIUSDT | 63 | GREEN | 0 | No |
| PBRUSDT | 26 | GREEN | 4 | No |
| PENDLEUSDT | 85 | GREEN | 17 | No |
| PENGUUSDT | 88 | GREEN | 18 | No |
| PEOPLEUSDT | 56 | GREEN | 5 | No |
| PEPEUSDT | 88 | GREEN | 32 | Yes |
| PHAUSDT | 28 | GREEN | 6 | No |
| PIEVERSEUSDT | 88 | RED | 34 | No |
| PIPPINUSDT | 22 | RED | 14 | No |
| PIUSDT | 88 | GREEN | 17 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 65 | RED | 8 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 85 | GREEN | 11 | No |
| POLYXUSDT | 15 | RED | 24 | No |
| PONSUSDT | 88 | GREEN | 34 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 86 | GREEN | 25 | No |
| POWRUSDT | 10 | RED | 16 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 85 | GREEN | 20 | No |
| PROSUSDT | 79 | GREEN | 6 | No |
| PROVEUSDT | 17 | GREEN | 1 | No |
| PUMPUSDT | 88 | GREEN | 30 | No |
| PYTHUSDT | 88 | GREEN | 6 | No |
| QNTUSDT | 88 | GREEN | 30 | No |
| QUSDT | 63 | GREEN | 31 | No |
| RAREUSDT | 32 | RED | 4 | No |
| RAVEUSDT | 74 | GREEN | 11 | No |
| RAYUSDT | 88 | GREEN | 11 | No |
| RECALLUSDT | 12 | GREEN | 13 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 88 | GREEN | 17 | No |
| RESOLVUSDT | 54 | GREEN | 10 | No |
| REUSDT | 48 | GREEN | 8 | No |
| REZUSDT | 25 | GREEN | 15 | No |
| RIVERUSDT | 88 | RED | 32 | No |
| ROBOUSDT | 40 | RED | 7 | No |
| RPLUSDT | 6 | RED | 5 | No |
| RUNEUSDT | 81 | GREEN | 12 | No |
| RVNUSDT | 25 | GREEN | 3 | No |
| SAHARAUSDT | 34 | GREEN | 8 | No |
| SANDUSDT | 88 | GREEN | 29 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 73 | RED | 5 | No |
| SEIUSDT | 88 | GREEN | 10 | No |
| SENTUSDT | 70 | GREEN | 11 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 88 | GREEN | 17 | No |
| SIRENUSDT | 68 | RED | 13 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 88 | RED | 35 | No |
| SKYUSDT | 78 | GREEN | 14 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 88 | GREEN | 33 | No |
| SOMIUSDT | 46 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 53 | GREEN | 5 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 47 | GREEN | 9 | No |
| SPKUSDT | 56 | RED | 20 | No |
| SPXUSDT | 25 | GREEN | 7 | No |
| SQDUSDT | 26 | RED | 5 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 76 | GREEN | 11 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 88 | GREEN | 31 | Yes |
| STXUSDT | 88 | GREEN | 12 | No |
| SUIUSDT | 88 | GREEN | 32 | No |
| SUPERUSDT | 2 | GREEN | 26 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 30 | RED | 8 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 31 | RED | 6 | No |
| TAGUSDT | 75 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 88 | GREEN | 27 | No |
| THETAUSDT | 28 | GREEN | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 88 | GREEN | 9 | No |
| TLMUSDT | 27 | RED | 9 | No |
| TNSRUSDT | 24 | GREEN | 18 | No |
| TOSHIUSDT | 10 | GREEN | 6 | No |
| TOWNSUSDT | 27 | RED | 4 | No |
| TRBUSDT | 74 | GREEN | 6 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 20 | RED | 7 | No |
| TRUMPUSDT | 88 | GREEN | 18 | No |
| TRUSTUSDT | 64 | GREEN | 20 | No |
| TRXUSDT | 88 | GREEN | 10 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 16 | RED | 9 | No |
| UAIUSDT | 64 | RED | 13 | No |
| UBUSDT | 59 | GREEN | 13 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 82 | RED | 26 | No |
| UNIUSDT | 88 | GREEN | 27 | No |
| USDBRLUSDT | 27 | RED | 4 | No |
| USDJPYUSDT | 24 | RED | 3 | No |
| USELESSUSDT | 88 | GREEN | 24 | No |
| USUALUSDT | 27 | RED | 19 | No |
| USUSDT | 11 | GREEN | 7 | No |
| VANAUSDT | 71 | GREEN | 9 | No |
| VELVETUSDT | 45 | RED | 10 | No |
| VETUSDT | 50 | RED | 11 | No |
| VIRTUALUSDT | 88 | GREEN | 9 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 88 | GREEN | 28 | No |
| WAXPUSDT | 15 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 38 | GREEN | 8 | No |
| WIFUSDT | 88 | RED | 15 | No |
| WLDUSDT | 88 | GREEN | 31 | No |
| WLFIUSDT | 88 | GREEN | 17 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 64 | GREEN | 20 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 88 | RED | 30 | No |
| XMRUSDT | 88 | GREEN | 23 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 88 | RED | 20 | No |
| XRPUSDT | 88 | GREEN | 29 | Yes |
| XTZUSDT | 31 | GREEN | 20 | No |
| XVGUSDT | 25 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 57 | RED | 16 | No |
| ZBTUSDT | 21 | GREEN | 11 | No |
| ZECUSDT | 88 | GREEN | 33 | No |
| ZENUSDT | 82 | GREEN | 6 | No |
| ZESTUSDT | 43 | RED | 10 | No |
| ZETAUSDT | 81 | GREEN | 17 | No |
| ZILUSDT | 40 | RED | 27 | No |
| ZKCUSDT | 15 | GREEN | 16 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 86 | GREEN | 9 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 88 | GREEN | 21 | No |
| 牛来USDT | 84 | GREEN | 17 | No |
| 龙虾USDT | 83 | RED | 16 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 5000 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 16 | 1600 |
| $100m+ 24h futures turnover | 5 | 500 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 4876; negative outcomes: 17377; flat: 0
- Win rate among scored outcomes: 21.9%
- Gross positive outcomes: 13543.770963 USDT
- Gross negative outcomes: 50693.270746 USDT
- Total estimated net after trading fees: -37149.499782 USDT
- Profit factor (gross gains / gross losses): 0.267
- Average winning outcome: 2.777640 USDT
- Average losing outcome: -2.917263 USDT
- Mean estimated net result: -29.82 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2882 | 643 | 2239 | -26.98 |
| breakout | 4044 | 836 | 3208 | -29.32 |
| ema_volume | 15327 | 3397 | 11930 | -30.48 |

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
