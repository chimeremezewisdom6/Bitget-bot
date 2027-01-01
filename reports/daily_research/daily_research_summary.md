# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2027-01-01T01:45:37.272592+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 217
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2415
- Watch-only RSI conditions (no entry): 5016
- Two-snapshot order-book shadow outcomes: 22569
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 52
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 14

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 811
- Breakout-based trend starts found: 12669 (LONG: 6207; SHORT: 6462)
- Average direction-matching candle share in first hour: 27.8%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 811
- Complete trend events with early-window measurements: 12669

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12669 | 41.7% | 5905/12669 (46.6%) | 0.0624% |
| 10 | 12669 | 34.3% | 5958/12669 (47.0%) | 0.0609% |
| 15 | 12669 | 31.7% | 5966/12669 (47.1%) | 0.0636% |
| 20 | 12669 | 30.5% | 6000/12669 (47.4%) | 0.0479% |
| 30 | 12669 | 29.1% | 6063/12669 (47.9%) | 0.0566% |
| 60 | 12669 | 27.8% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 20
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ICNTUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -1.5308% | -3.4522% | -3.354% | 3.805x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SOMIUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.4386% | -2.0496% | -2.0772% | 1.521x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| FFUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1326% | -1.9957% | -1.5216% | 0.121x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| XAIUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.1623% | -0.3256% | -0.1093% | 0.12x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| CFGUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -2.213% | -2.8113% | 0.7011% | 0.418x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FLUIDUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -2.1561% | -1.5707% | 1.1406% | 2.357x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3256% | 0.445% | 0.5299% | 7.973x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ACUUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.7252% | -1.8674% | -1.5247% | 0.223x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| LDOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0939% | 0.4237% | 0.4199% | 1.083x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CCUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.8248% | -0.6081% | -0.3887% | 0.042x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| WUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5745% | -0.6696% | 0.3072% | 0.052x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| MUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.4039% | -5.8603% | -2.1548% | 2.389x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| PRLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.641% | -0.3215% | 0.4716% | 12.108x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| AVNTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.2271% | -0.9059% | -0.5165% | 0.105x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| SPKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4679% | -0.2011% | 0.1846% | 0.224x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| PROVEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | 0.2918% | 0.782% | 0.6304% | 0.342x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.336% | -0.5471% | -1.0456% | 5.104x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| BCHUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1206% | -0.126% | -0.1471% | 31.784x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| FILUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3102% | -0.4866% | 0.2821% | 0.009x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| KGENUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.31% | -0.3509% | 1.5064% | 5.654x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CETUSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.0936% | -0.8225% | 0.4353% | 0.043x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KMNOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2395% | 1.7996% | 3.0405% | 1.41x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EIGENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1473% | -0.2941% | -0.9909% | 26.249x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| ROBOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2197% | 0.2197% | 0.9879% | 1.706x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| POLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4208% | -0.4208% | -0.0314% | 357.107x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| GRVTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9369% | -0.7524% | -0.1973% | 54.952x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| AXISUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7618% | -1.9836% | 1.57% | 1.099x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| MOVEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1113% | -0.3331% | -1.2275% | 0.058x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| EGLDUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.367% | -0.2857% | 0.5691% | 0.139x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| TRBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6621% | -0.5416% | -0.3229% | 914.501x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| USDJPYUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0061% | 0.0061% | 0.0061% | 1.6x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SANDUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0728% | 0.0364% | -0.1653% | 2.247x | 1/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| JCTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1383% | 0.277% | 0.4112% | 0.0x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VTHOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.2593% | 0.1041% | 0.3709% | 1.883x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BTCUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1273% | -0.1527% | -0.2151% | 1.403x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ETHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2391% | -0.2673% | -0.2748% | 0.97x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| MAGMAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9344% | -0.3431% | 0.3863% | 0.595x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0136% | -0.0542% | 0.0651% | 1.054x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| TRIAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.0294% | -0.8544% | -1.3987% | 1.814x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| MINAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6029% | -0.9016% | -1.1544% | 2.445x | 1/3 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| POWERUSDT | SHORT | 2026-12-29 04:48 | 16 | 44 | 0 | 44 / 60 | 73.33% | -7.2171%
| FRAXUSDT | SHORT | 2026-12-29 05:24 | 17 | 43 | 0 | 43 / 60 | 71.67% | 34.7799%
| BANANAUSDT | LONG | 2026-12-30 04:25 | 43 | 17 | 0 | 43 / 60 | 71.67% | 58.2727%
| HOMEUSDT | SHORT | 2026-12-31 11:56 | 18 | 42 | 0 | 42 / 60 | 70.0% | 10.1263%
| WLDUSDT | SHORT | 2026-12-31 14:05 | 15 | 42 | 3 | 42 / 60 | 70.0% | 5.6692%
| YBUSDT | SHORT | 2026-12-30 08:48 | 18 | 41 | 1 | 41 / 60 | 68.33% | 6.528%
| PUMPUSDT | LONG | 2026-12-31 11:46 | 41 | 16 | 3 | 41 / 60 | 68.33% | 5.1191%
| BTCUSDT | SHORT | 2026-12-29 10:11 | 20 | 40 | 0 | 40 / 60 | 66.67% | 0.6455%
| MAGMAUSDT | LONG | 2026-12-29 10:22 | 40 | 20 | 0 | 40 / 60 | 66.67% | 19.7205%
| ETHUSDT | SHORT | 2026-12-31 15:20 | 20 | 40 | 0 | 40 / 60 | 66.67% | 1.5047%
| TRIAUSDT | LONG | 2026-12-31 13:21 | 40 | 18 | 2 | 40 / 60 | 66.67% | 17.1713%
| RIVERUSDT | LONG | 2026-12-29 20:35 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.8594%
| PIEVERSEUSDT | SHORT | 2026-12-29 21:37 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.4235%
| REDUSDT | LONG | 2026-12-30 08:49 | 39 | 21 | 0 | 39 / 60 | 65.0% | 30.9829%
| FIGHTUSDT | SHORT | 2026-12-30 11:04 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0399%
| ROBOUSDT | LONG | 2026-12-30 04:21 | 39 | 19 | 2 | 39 / 60 | 65.0% | 8.2684%
| SOLUSDT | LONG | 2026-12-31 11:10 | 39 | 21 | 0 | 39 / 60 | 65.0% | 0.9045%
| HOMEUSDT | SHORT | 2026-12-31 08:02 | 21 | 39 | 0 | 39 / 60 | 65.0% | 3.256%
| SUIUSDT | SHORT | 2026-12-31 13:54 | 18 | 39 | 3 | 39 / 60 | 65.0% | 1.6028%
| INITUSDT | LONG | 2026-12-31 08:39 | 39 | 20 | 1 | 39 / 60 | 65.0% | 1.8937%
| FIGHTUSDT | SHORT | 2026-12-29 05:06 | 21 | 38 | 1 | 38 / 60 | 63.33% | -0.4726%
| FRAXUSDT | SHORT | 2026-12-29 23:30 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.6223%
| TRUSTUSDT | LONG | 2026-12-29 03:21 | 38 | 22 | 0 | 38 / 60 | 63.33% | 13.8835%
| PIEVERSEUSDT | SHORT | 2026-12-29 22:39 | 21 | 38 | 1 | 38 / 60 | 63.33% | 0.1868%
| MAGMAUSDT | LONG | 2026-12-30 15:10 | 38 | 22 | 0 | 38 / 60 | 63.33% | 34.4052%
| BANANAUSDT | SHORT | 2026-12-30 08:40 | 22 | 38 | 0 | 38 / 60 | 63.33% | 7.4126%
| RIVERUSDT | SHORT | 2026-12-30 15:50 | 21 | 38 | 1 | 38 / 60 | 63.33% | 3.8053%
| AVNTUSDT | LONG | 2026-12-30 02:20 | 38 | 20 | 2 | 38 / 60 | 63.33% | 8.7298%
| STONKUSDT | LONG | 2026-12-30 06:22 | 38 | 21 | 1 | 38 / 60 | 63.33% | 6.9363%
| SOLUSDT | SHORT | 2026-12-31 15:04 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.3553%
| XRPUSDT | SHORT | 2026-12-31 14:20 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.1766%
| STRKUSDT | LONG | 2026-12-31 23:03 | 38 | 22 | 0 | 38 / 60 | 63.33% | -0.7669%
| MINAUSDT | LONG | 2026-12-31 06:16 | 38 | 22 | 0 | 38 / 60 | 63.33% | 15.8158%
| PEPEUSDT | SHORT | 2026-12-31 13:54 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.852%
| BTWUSDT | LONG | 2026-12-31 15:22 | 38 | 21 | 1 | 38 / 60 | 63.33% | 8.0269%
| ZAMAUSDT | LONG | 2026-12-31 05:46 | 38 | 22 | 0 | 38 / 60 | 63.33% | 1.7237%
| SKYAIUSDT | SHORT | 2026-12-29 01:55 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.497%
| BANKUSDT | LONG | 2026-12-29 04:33 | 37 | 21 | 2 | 37 / 60 | 61.67% | 15.0574%
| BANKUSDT | LONG | 2026-12-29 14:06 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.9474%
| RIVERUSDT | LONG | 2026-12-29 13:03 | 37 | 21 | 2 | 37 / 60 | 61.67% | 8.2734%
| RIVERUSDT | LONG | 2026-12-29 21:52 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.5117%
| FIGHTUSDT | LONG | 2026-12-29 11:29 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.9526%
| POWERUSDT | SHORT | 2026-12-29 18:48 | 21 | 37 | 2 | 37 / 60 | 61.67% | 3.3311%
| TRUSTUSDT | SHORT | 2026-12-29 08:07 | 22 | 37 | 1 | 37 / 60 | 61.67% | 10.7974%
| PIEVERSEUSDT | LONG | 2026-12-29 14:42 | 37 | 23 | 0 | 37 / 60 | 61.67% | 4.8457%
| ARIAUSDT | SHORT | 2026-12-29 15:23 | 21 | 37 | 2 | 37 / 60 | 61.67% | 8.0012%
| NEARUSDT | SHORT | 2026-12-30 03:18 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.9438%
| HYPEUSDT | SHORT | 2026-12-30 06:59 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.6107%
| SKYAIUSDT | SHORT | 2026-12-30 05:17 | 21 | 37 | 2 | 37 / 60 | 61.67% | 6.563%
| SKYAIUSDT | LONG | 2026-12-30 08:19 | 37 | 23 | 0 | 37 / 60 | 61.67% | 15.1499%
| RIVERUSDT | LONG | 2026-12-30 14:01 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.6434%
| ICNTUSDT | SHORT | 2026-12-30 09:22 | 19 | 37 | 4 | 37 / 60 | 61.67% | 9.4992%
| INITUSDT | SHORT | 2026-12-30 02:17 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.106%
| BTCUSDT | SHORT | 2026-12-31 15:41 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.7355%
| HYPEUSDT | LONG | 2026-12-31 09:51 | 37 | 22 | 1 | 37 / 60 | 61.67% | 1.3748%
| TAOUSDT | LONG | 2026-12-31 09:48 | 37 | 22 | 1 | 37 / 60 | 61.67% | 1.5372%
| RIVERUSDT | SHORT | 2026-12-31 17:40 | 23 | 37 | 0 | 37 / 60 | 61.67% | 11.6727%
| SKYAIUSDT | SHORT | 2026-12-31 18:27 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.0589%
| C98USDT | LONG | 2026-12-31 23:40 | 37 | 23 | 0 | 37 / 60 | 61.67% | 19.2261%
| ARBUSDT | SHORT | 2026-12-31 14:28 | 23 | 37 | 0 | 37 / 60 | 61.67% | 2.0002%
| LINKUSDT | SHORT | 2026-12-31 15:19 | 21 | 37 | 2 | 37 / 60 | 61.67% | 2.3356%
| XLMUSDT | SHORT | 2026-12-31 15:35 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.5486%
| OUSDT | LONG | 2026-12-31 13:33 | 37 | 20 | 3 | 37 / 60 | 61.67% | 7.4257%
| BANUSDT | SHORT | 2026-12-31 16:13 | 22 | 37 | 1 | 37 / 60 | 61.67% | 8.2484%
| ZAMAUSDT | LONG | 2026-12-31 03:55 | 37 | 20 | 3 | 37 / 60 | 61.67% | 4.5124%
| ETHUSDT | SHORT | 2026-12-29 15:07 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.0719%
| BANKUSDT | SHORT | 2026-12-29 11:14 | 23 | 36 | 1 | 36 / 60 | 60.0% | 8.3961%
| ICNTUSDT | LONG | 2026-12-29 06:22 | 36 | 22 | 2 | 36 / 60 | 60.0% | 10.7047%
| BTWUSDT | SHORT | 2026-12-29 03:31 | 24 | 36 | 0 | 36 / 60 | 60.0% | 9.6961%
| FIGHTUSDT | SHORT | 2026-12-29 18:05 | 22 | 36 | 2 | 36 / 60 | 60.0% | 9.2605%
| STRKUSDT | SHORT | 2026-12-29 20:30 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.3453%
| TRUSTUSDT | SHORT | 2026-12-29 05:35 | 24 | 36 | 0 | 36 / 60 | 60.0% | 4.7542%
| TAOUSDT | SHORT | 2026-12-29 15:07 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.4018%
| BNBUSDT | SHORT | 2026-12-29 15:21 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.0984%
| BANUSDT | LONG | 2026-12-29 09:33 | 36 | 22 | 2 | 36 / 60 | 60.0% | -0.9942%
| PENGUUSDT | LONG | 2026-12-29 11:08 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.6733%
| FFUSDT | SHORT | 2026-12-29 10:01 | 21 | 36 | 3 | 36 / 60 | 60.0% | 4.4664%
| FOGOUSDT | LONG | 2026-12-29 12:32 | 36 | 22 | 2 | 36 / 60 | 60.0% | 7.0751%
| IDOLUSDT | SHORT | 2026-12-29 15:06 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.3243%
| ETHUSDT | SHORT | 2026-12-30 16:46 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.2703%
| ETHUSDT | LONG | 2026-12-30 23:37 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.5084%
| MAGMAUSDT | LONG | 2026-12-30 16:37 | 36 | 24 | 0 | 36 / 60 | 60.0% | 10.5594%
| MAGMAUSDT | SHORT | 2026-12-30 18:03 | 24 | 36 | 0 | 36 / 60 | 60.0% | 18.0955%
| SOLUSDT | LONG | 2026-12-30 23:37 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.8638%
| BANANAUSDT | LONG | 2026-12-30 03:20 | 36 | 24 | 0 | 36 / 60 | 60.0% | 13.1905%
| BANANAUSDT | LONG | 2026-12-30 15:23 | 36 | 24 | 0 | 36 / 60 | 60.0% | 13.7334%
| HOMEUSDT | SHORT | 2026-12-30 11:01 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.1096%
| HOMEUSDT | SHORT | 2026-12-30 18:04 | 23 | 36 | 1 | 36 / 60 | 60.0% | 3.8368%
| ALGOUSDT | SHORT | 2026-12-30 11:46 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.0394%
| FIGHTUSDT | SHORT | 2026-12-30 07:52 | 24 | 36 | 0 | 36 / 60 | 60.0% | -3.2932%
| AIOUSDT | LONG | 2026-12-30 08:06 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.433%
| AIOUSDT | LONG | 2026-12-30 15:29 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.3988%
| XLMUSDT | LONG | 2026-12-30 21:30 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.1513%
| BEATUSDT | LONG | 2026-12-30 17:04 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.2761%
| ZAMAUSDT | LONG | 2026-12-30 09:50 | 36 | 24 | 0 | 36 / 60 | 60.0% | -1.2965%
| FILUSDT | LONG | 2026-12-30 05:07 | 36 | 19 | 5 | 36 / 60 | 60.0% | 1.8395%
| MAGICUSDT | LONG | 2026-12-30 10:35 | 36 | 24 | 0 | 36 / 60 | 60.0% | -1.4066%
| PONSUSDT | LONG | 2026-12-30 23:56 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.0906%
| HAEDALUSDT | LONG | 2026-12-30 04:07 | 36 | 21 | 3 | 36 / 60 | 60.0% | 8.4856%
| ETHUSDT | SHORT | 2026-12-31 08:11 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.0269%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 30 | RED | 11 | No |
| 1000000MOGUSDT | 23 | GREEN | 2 | No |
| 1000BONKUSDT | 85 | GREEN | 3 | No |
| 1000SATSUSDT | 39 | GREEN | 3 | No |
| 1000XECUSDT | 10 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 5 | GREEN | 4 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 84 | RED | 28 | Yes |
| ACHUSDT | 20 | GREEN | 14 | No |
| ACTUSDT | 23 | GREEN | 18 | No |
| ACUUSDT | 11 | GREEN | 18 | Yes |
| ADAUSDT | 84 | RED | 16 | No |
| AEONUSDT | 42 | GREEN | 8 | No |
| AEROUSDT | 84 | RED | 13 | No |
| AEVOUSDT | 30 | GREEN | 12 | No |
| AIOUSDT | 26 | RED | 13 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 84 | RED | 19 | No |
| AKTUSDT | 15 | RED | 17 | No |
| ALGOUSDT | 84 | GREEN | 24 | No |
| ALLOUSDT | 84 | RED | 15 | No |
| ALTUSDT | 12 | RED | 8 | No |
| AMDLUSDT | 42 | GREEN | 16 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 19 | RED | 10 | No |
| API3USDT | 12 | RED | 10 | No |
| APRUSDT | 74 | GREEN | 10 | No |
| APTUSDT | 84 | RED | 22 | No |
| ARBUSDT | 84 | RED | 31 | Yes |
| ARCUSDT | 11 | GREEN | 11 | No |
| ARIAUSDT | 39 | RED | 17 | No |
| ARKMUSDT | 11 | GREEN | 15 | No |
| ARKUSDT | 26 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 20 | GREEN | 2 | Yes |
| ARUSDT | 81 | GREEN | 8 | No |
| ARXUSDT | 71 | RED | 25 | No |
| ASTERUSDT | 85 | GREEN | 7 | No |
| ATHUSDT | 20 | RED | 12 | No |
| ATOMUSDT | 84 | RED | 19 | No |
| ATUSDT | 84 | RED | 8 | No |
| AUCTIONUSDT | 20 | GREEN | 2 | No |
| AUSDT | 3 | GREEN | 8 | No |
| AVAXUSDT | 84 | RED | 24 | No |
| AVNTUSDT | 21 | GREEN | 17 | No |
| AWEUSDT | 23 | GREEN | 11 | No |
| AXISUSDT | 73 | RED | 26 | No |
| AXLUSDT | 24 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| B2USDT | 46 | RED | 13 | No |
| BABYUSDT | 44 | GREEN | 8 | No |
| BANANAS31USDT | 8 | RED | 6 | No |
| BANANAUSDT | 21 | GREEN | 33 | No |
| BANKUSDT | 81 | RED | 31 | No |
| BANUSDT | 64 | RED | 33 | No |
| BARDUSDT | 84 | RED | 30 | No |
| BASEDUSDT | 83 | RED | 11 | No |
| BATUSDT | 69 | GREEN | 12 | No |
| BBUSDT | 10 | GREEN | 10 | No |
| BCHUSDT | 84 | GREEN | 18 | No |
| BEAMUSDT | 75 | GREEN | 7 | No |
| BEATUSDT | 78 | GREEN | 23 | No |
| BERAUSDT | 58 | GREEN | 17 | No |
| BGBUSDT | 84 | RED | 4 | No |
| BICOUSDT | 10 | GREEN | 6 | No |
| BIGTIMEUSDT | 59 | GREEN | 18 | No |
| BILLUSDT | 76 | GREEN | 20 | No |
| BIOUSDT | 69 | RED | 15 | No |
| BIRBUSDT | 84 | RED | 8 | No |
| BLESSUSDT | 84 | GREEN | 21 | No |
| BLURUSDT | 26 | GREEN | 31 | No |
| BNBUSDT | 84 | RED | 30 | No |
| BOMEUSDT | 45 | GREEN | 25 | No |
| BREVUSDT | 41 | RED | 6 | No |
| BRUSDT | 66 | GREEN | 4 | No |
| BSBUSDT | 64 | GREEN | 3 | No |
| BSVUSDT | 32 | GREEN | 3 | No |
| BTCUSDT | 84 | RED | 32 | No |
| BTWUSDT | 84 | GREEN | 34 | No |
| C98USDT | 6 | RED | 31 | No |
| CAKEUSDT | 12 | RED | 4 | No |
| CAPUSDT | 83 | RED | 19 | Yes |
| CARVUSDT | 5 | RED | 9 | No |
| CATIUSDT | 41 | RED | 7 | No |
| CCUSDT | 51 | RED | 25 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CETUSUSDT | 16 | GREEN | 14 | No |
| CFGUSDT | 83 | GREEN | 12 | No |
| CFXUSDT | 78 | RED | 20 | No |
| CHILLGUYUSDT | 5 | RED | 10 | No |
| CHIPUSDT | 83 | GREEN | 9 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 84 | GREEN | 14 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 30 | RED | 8 | No |
| COAIUSDT | 20 | RED | 5 | No |
| COMPUSDT | 58 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 26 | RED | 22 | No |
| CPUSDT | 37 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 52 | RED | 8 | No |
| CRVUSDT | 85 | GREEN | 12 | No |
| CTRUSDT | 30 | GREEN | 3 | No |
| CTUSDT | 83 | GREEN | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 77 | GREEN | 9 | No |
| DASHUSDT | 85 | RED | 13 | No |
| DATAUSDT | 43 | GREEN | 6 | No |
| DEEPUSDT | 8 | RED | 6 | No |
| DEXEUSDT | 25 | GREEN | 7 | No |
| DGAIUSDT | 25 | GREEN | 7 | No |
| DIAUSDT | 45 | RED | 16 | No |
| DOGEUSDT | 84 | RED | 26 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 19 | RED | 8 | No |
| DOSUSDT | 52 | GREEN | 16 | No |
| DOTUSDT | 84 | GREEN | 2 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 58 | RED | 6 | No |
| EDGEUSDT | 81 | RED | 6 | No |
| EGLDUSDT | 76 | RED | 13 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 80 | GREEN | 12 | No |
| ELICEUSDT | 27 | RED | 4 | No |
| ELSAUSDT | 60 | RED | 3 | No |
| ENAUSDT | 84 | RED | 34 | No |
| ENJUSDT | 11 | RED | 29 | No |
| ENSOUSDT | 25 | GREEN | 9 | No |
| ENSUSDT | 53 | RED | 6 | No |
| ERAUSDT | 41 | GREEN | 9 | No |
| ESPUSDT | 28 | GREEN | 19 | No |
| ETCUSDT | 84 | GREEN | 11 | No |
| ETHFIUSDT | 84 | GREEN | 11 | No |
| ETHUSDT | 84 | GREEN | 31 | No |
| EULUSDT | 68 | GREEN | 33 | No |
| EVAAUSDT | 84 | RED | 26 | No |
| FARTCOINUSDT | 84 | GREEN | 22 | No |
| FCXUSDT | 6 | GREEN | 2 | No |
| FETUSDT | 84 | GREEN | 14 | No |
| FFUSDT | 84 | RED | 28 | No |
| FIGHTUSDT | 84 | RED | 27 | No |
| FILUSDT | 84 | RED | 25 | No |
| FLOCKUSDT | 12 | GREEN | 3 | No |
| FLOKIUSDT | 71 | GREEN | 17 | No |
| FLUIDUSDT | 31 | GREEN | 27 | No |
| FLUXUSDT | 23 | RED | 5 | No |
| FOGOUSDT | 57 | GREEN | 13 | No |
| FOLKSUSDT | 35 | GREEN | 15 | No |
| FORMUSDT | 47 | RED | 14 | No |
| FRAXUSDT | 81 | GREEN | 29 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 85 | GREEN | 1 | No |
| GENIUSUSDT | 55 | RED | 4 | No |
| GIGGLEUSDT | 43 | GREEN | 15 | No |
| GMTUSDT | 8 | RED | 5 | No |
| GPSUSDT | 51 | GREEN | 18 | No |
| GRAMUSDT | 85 | RED | 12 | No |
| GRASSUSDT | 85 | RED | 18 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 25 | RED | 14 | No |
| GRVTUSDT | 56 | RED | 26 | No |
| GUSDT | 30 | RED | 9 | No |
| GWEIUSDT | 79 | RED | 7 | No |
| HAEDALUSDT | 47 | GREEN | 15 | No |
| HBARUSDT | 84 | RED | 23 | No |
| HOLOUSDT | 20 | RED | 21 | No |
| HOMEUSDT | 56 | RED | 34 | No |
| HUMAUSDT | 30 | GREEN | 26 | No |
| HUSDT | 35 | RED | 9 | No |
| HYPERUSDT | 25 | GREEN | 23 | No |
| HYPEUSDT | 84 | RED | 35 | No |
| ICNTUSDT | 84 | RED | 35 | No |
| ICPUSDT | 84 | GREEN | 13 | No |
| IDOLUSDT | 78 | GREEN | 16 | No |
| IDUSDT | 31 | GREEN | 11 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 34 | GREEN | 7 | No |
| INFYUSDT | 15 | RED | 7 | No |
| INITUSDT | 84 | RED | 26 | No |
| INJUSDT | 84 | RED | 20 | No |
| INUSDT | 27 | GREEN | 23 | No |
| INXUSDT | 5 | RED | 4 | No |
| IOSTUSDT | 10 | GREEN | 16 | No |
| IOTAUSDT | 10 | GREEN | 16 | No |
| IOTXUSDT | 48 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 66 | GREEN | 18 | No |
| JASMYUSDT | 60 | RED | 12 | No |
| JCTUSDT | 79 | RED | 18 | No |
| JOEUSDT | 43 | RED | 11 | No |
| JSTUSDT | 64 | GREEN | 4 | No |
| JTOUSDT | 85 | GREEN | 18 | No |
| JUPUSDT | 84 | GREEN | 14 | No |
| KAIAUSDT | 84 | RED | 7 | No |
| KAITOUSDT | 65 | GREEN | 5 | No |
| KASUSDT | 84 | RED | 8 | No |
| KATUSDT | 30 | GREEN | 14 | No |
| KAVAUSDT | 40 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 56 | RED | 10 | No |
| KITEUSDT | 84 | RED | 12 | No |
| KMNOUSDT | 46 | GREEN | 38 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 79 | GREEN | 17 | No |
| LAUSDT | 18 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 85 | GREEN | 7 | No |
| LINEAUSDT | 3 | RED | 7 | No |
| LINKUSDT | 84 | RED | 28 | No |
| LISTAUSDT | 55 | RED | 4 | No |
| LITUSDT | 84 | RED | 9 | No |
| LPTUSDT | 35 | GREEN | 11 | No |
| LSKUSDT | 82 | GREEN | 7 | No |
| LTCUSDT | 84 | RED | 20 | No |
| LUMIAUSDT | 47 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 21 | RED | 7 | No |
| LYNUSDT | 2 | GREEN | 31 | No |
| MAGICUSDT | 41 | GREEN | 14 | No |
| MAGMAUSDT | 78 | RED | 35 | No |
| MANAUSDT | 10 | GREEN | 11 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 78 | RED | 9 | No |
| MARSCOINUSDT | 84 | GREEN | 8 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 67 | GREEN | 4 | No |
| MEMEUSDT | 78 | RED | 16 | No |
| METISUSDT | 20 | GREEN | 8 | No |
| METUSDT | 64 | GREEN | 17 | No |
| MEUSDT | 37 | GREEN | 12 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 26 | RED | 30 | No |
| MIRAUSDT | 70 | GREEN | 27 | No |
| MMTUSDT | 85 | GREEN | 15 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 84 | GREEN | 12 | No |
| MOODENGUSDT | 8 | GREEN | 12 | No |
| MORPHOUSDT | 85 | GREEN | 7 | No |
| MOVEUSDT | 51 | RED | 13 | No |
| MUBARAKUSDT | 84 | RED | 24 | No |
| MUSDT | 31 | RED | 31 | No |
| MYXUSDT | 22 | GREEN | 23 | No |
| NAORISUSDT | 57 | GREEN | 5 | No |
| NEARUSDT | 84 | RED | 35 | No |
| NEMUSDT | 52 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 83 | GREEN | 15 | No |
| NILUSDT | 16 | GREEN | 5 | No |
| NMRUSDT | 45 | RED | 17 | No |
| NOTUSDT | 78 | RED | 22 | No |
| NTSKUSDT | 46 | GREEN | 3 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 12 | GREEN | 6 | No |
| ONDOUSDT | 84 | GREEN | 28 | No |
| ONEUSDT | 15 | GREEN | 32 | No |
| ONGUSDT | 10 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 84 | RED | 25 | No |
| OPNUSDT | 15 | RED | 22 | No |
| OPUSDT | 84 | RED | 27 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 72 | RED | 5 | No |
| OUSDT | 84 | RED | 23 | Yes |
| PARTIUSDT | 59 | RED | 12 | No |
| PBRUSDT | 20 | GREEN | 4 | No |
| PENDLEUSDT | 84 | GREEN | 19 | No |
| PENGUUSDT | 85 | RED | 20 | No |
| PEOPLEUSDT | 51 | GREEN | 7 | No |
| PEPEUSDT | 84 | RED | 31 | No |
| PHAUSDT | 51 | GREEN | 17 | No |
| PIEVERSEUSDT | 84 | RED | 31 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 84 | RED | 28 | No |
| PIXELUSDT | 30 | GREEN | 2 | No |
| PLUMEUSDT | 66 | GREEN | 21 | No |
| PNUTUSDT | 5 | RED | 28 | No |
| POLUSDT | 85 | RED | 8 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 84 | RED | 25 | Yes |
| POPCATUSDT | 11 | GREEN | 23 | No |
| POWERUSDT | 84 | RED | 26 | No |
| POWRUSDT | 27 | RED | 28 | No |
| PRLUSDT | 41 | RED | 13 | No |
| PROMUSDT | 85 | GREEN | 12 | No |
| PROSUSDT | 63 | RED | 10 | No |
| PROVEUSDT | 21 | RED | 24 | No |
| PUMPUSDT | 84 | RED | 30 | No |
| PYTHUSDT | 84 | GREEN | 7 | No |
| QNTUSDT | 84 | GREEN | 13 | No |
| QUSDT | 65 | GREEN | 15 | No |
| RAREUSDT | 20 | RED | 4 | No |
| RAVEUSDT | 75 | RED | 15 | No |
| RAYUSDT | 85 | RED | 16 | No |
| RECALLUSDT | 40 | GREEN | 21 | No |
| REDUSDT | 46 | RED | 22 | No |
| RENDERUSDT | 84 | RED | 24 | No |
| RESOLVUSDT | 55 | RED | 14 | No |
| REUSDT | 66 | GREEN | 23 | No |
| REZUSDT | 20 | GREEN | 15 | No |
| RIVERUSDT | 84 | GREEN | 30 | No |
| ROBOUSDT | 66 | GREEN | 15 | No |
| RUNEUSDT | 84 | RED | 17 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAFEUSDT | 6 | RED | 10 | No |
| SAHARAUSDT | 35 | RED | 26 | No |
| SANDUSDT | 80 | RED | 13 | No |
| SAPIENUSDT | 78 | RED | 3 | No |
| SEIUSDT | 85 | GREEN | 15 | No |
| SENTUSDT | 80 | RED | 23 | No |
| SHELLUSDT | 63 | GREEN | 22 | No |
| SHIBUSDT | 84 | GREEN | 15 | No |
| SIRENUSDT | 67 | RED | 10 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 84 | GREEN | 26 | No |
| SKYUSDT | 77 | RED | 21 | No |
| SLXUSDT | 5 | GREEN | 10 | No |
| SOLUSDT | 84 | RED | 33 | No |
| SOMIUSDT | 51 | GREEN | 10 | No |
| SONICUSDT | 13 | GREEN | 6 | No |
| SOONUSDT | 40 | GREEN | 5 | No |
| SPACEUSDT | 37 | GREEN | 6 | No |
| SPKUSDT | 56 | RED | 9 | No |
| SPXUSDT | 30 | GREEN | 5 | No |
| SQDUSDT | 13 | RED | 5 | No |
| SSVUSDT | 7 | GREEN | 8 | No |
| STABLEUSDT | 2 | GREEN | 17 | No |
| STONKUSDT | 78 | RED | 12 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 84 | GREEN | 33 | Yes |
| STXUSDT | 85 | GREEN | 11 | No |
| SUIUSDT | 84 | RED | 31 | No |
| SUPERUSDT | 31 | RED | 18 | No |
| SUSDT | 7 | GREEN | 21 | No |
| SUSHIUSDT | 10 | RED | 8 | No |
| SYNUSDT | 64 | RED | 14 | No |
| SYRUPUSDT | 35 | GREEN | 3 | No |
| TAGUSDT | 53 | GREEN | 5 | No |
| TAIKOUSDT | 39 | RED | 24 | No |
| TAOUSDT | 84 | RED | 33 | No |
| THETAUSDT | 16 | GREEN | 5 | No |
| THEUSDT | 15 | RED | 13 | No |
| TIAUSDT | 84 | GREEN | 7 | No |
| TLMUSDT | 20 | RED | 9 | No |
| TNSRUSDT | 41 | GREEN | 13 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 37 | GREEN | 1 | No |
| TRBUSDT | 72 | GREEN | 3 | No |
| TREEUSDT | 4 | GREEN | 20 | No |
| TRIAUSDT | 16 | GREEN | 31 | No |
| TRUMPUSDT | 84 | GREEN | 18 | No |
| TRUSTUSDT | 85 | RED | 26 | No |
| TRXUSDT | 84 | GREEN | 12 | No |
| TURBOUSDT | 6 | GREEN | 23 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 55 | RED | 6 | No |
| UBUSDT | 43 | RED | 19 | No |
| UMAUSDT | 13 | RED | 9 | No |
| UNITASUSDT | 79 | GREEN | 10 | No |
| UNIUSDT | 84 | RED | 30 | No |
| USDJPYUSDT | 37 | GREEN | 3 | No |
| USELESSUSDT | 84 | RED | 25 | No |
| USUALUSDT | 25 | RED | 7 | No |
| USUSDT | 10 | RED | 24 | No |
| VANAUSDT | 64 | RED | 8 | No |
| VELVETUSDT | 25 | RED | 33 | No |
| VETUSDT | 66 | GREEN | 8 | No |
| VIRTUALUSDT | 85 | RED | 13 | No |
| VTHOUSDT | 51 | GREEN | 11 | No |
| VVVUSDT | 84 | RED | 24 | No |
| WAXPUSDT | 10 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 54 | RED | 11 | No |
| WIFUSDT | 84 | RED | 12 | No |
| WLDUSDT | 84 | GREEN | 27 | No |
| WLFIUSDT | 84 | GREEN | 6 | No |
| WOOUSDT | 33 | RED | 18 | No |
| WUSDT | 83 | RED | 25 | No |
| XAIUSDT | 16 | RED | 22 | No |
| XANUSDT | 32 | GREEN | 8 | No |
| XLMUSDT | 84 | GREEN | 22 | No |
| XMRUSDT | 84 | RED | 19 | No |
| XPINUSDT | 10 | GREEN | 12 | No |
| XPLUSDT | 84 | GREEN | 18 | No |
| XRPUSDT | 84 | RED | 32 | No |
| XTZUSDT | 41 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 16 | GREEN | 11 | No |
| ZAMAUSDT | 59 | RED | 17 | No |
| ZBTUSDT | 32 | RED | 2 | No |
| ZECUSDT | 84 | GREEN | 34 | No |
| ZENUSDT | 60 | RED | 14 | No |
| ZESTUSDT | 36 | RED | 10 | No |
| ZETAUSDT | 84 | GREEN | 9 | No |
| ZILUSDT | 71 | RED | 10 | No |
| ZKCUSDT | 20 | RED | 4 | No |
| ZKPUSDT | 13 | RED | 8 | No |
| ZKUSDT | 85 | GREEN | 22 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 84 | RED | 25 | No |
| ZRXUSDT | 10 | GREEN | 27 | No |
| 牛来USDT | 75 | GREEN | 13 | No |
| 龙虾USDT | 79 | RED | 12 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4152 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 16 | 1600 |
| $100m+ 24h futures turnover | 5 | 500 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5635; negative outcomes: 16934; flat: 0
- Win rate among scored outcomes: 25.0%
- Gross positive outcomes: 18820.422182 USDT
- Gross negative outcomes: 55633.748749 USDT
- Total estimated net after trading fees: -36813.326567 USDT
- Profit factor (gross gains / gross losses): 0.338
- Average winning outcome: 3.339915 USDT
- Average losing outcome: -3.285328 USDT
- Mean estimated net result: -28.92 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2853 | 703 | 2150 | -27.83 |
| breakout | 3750 | 929 | 2821 | -30.35 |
| ema_volume | 15966 | 4003 | 11963 | -28.78 |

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
