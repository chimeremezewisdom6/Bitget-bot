# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2027-01-01T01:45:37.272592+00:00
- Session ended UTC: not recorded
- Collector cycles: 4
- Distinct symbols observed: 218
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2523
- Watch-only RSI conditions (no entry): 5092
- Two-snapshot order-book shadow outcomes: 22385
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 52
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 812
- Breakout-based trend starts found: 12682 (LONG: 6215; SHORT: 6467)
- Average direction-matching candle share in first hour: 27.8%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 812
- Complete trend events with early-window measurements: 12682

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12682 | 41.7% | 5916/12682 (46.6%) | 0.0625% |
| 10 | 12682 | 34.3% | 5971/12682 (47.1%) | 0.0611% |
| 15 | 12682 | 31.7% | 5976/12682 (47.1%) | 0.0637% |
| 20 | 12682 | 30.5% | 6011/12682 (47.4%) | 0.0480% |
| 30 | 12682 | 29.0% | 6073/12682 (47.9%) | 0.0565% |
| 60 | 12682 | 27.8% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 203
- LONG/SHORT ignition candidates (score at least 4/7): 28
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| BANKUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.6605% | 1.7857% | 0.4126% | 1.237x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| OPGUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.3369% | 1.7772% | 1.1936% | 1.367x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -2.0785% | -1.7219% | 0.6633% | 1.87x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SAHARAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.74% | 2.3951% | 0.0943% | 7.871x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2055% | 0.3555% | 0.5084% | 1.819x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NAORISUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7605% | 0.2161% | -0.594% | 68.61x | 2/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| XANUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.0838% | -1.6667% | -0.4859% | 28.965x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| MAGMAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 2.2587% | 3.4025% | 3.3381% | 1.659x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2593% | -0.1578% | -0.1521% | 2.027x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| MINAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4775% | 1.0361% | 1.2082% | 0.491x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| POPCATUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.6646% | -0.1964% | 0.3264% | 18.926x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BANUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 10.7984% | 9.0955% | 11.0705% | 4.85x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| COWUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1527% | -0.9841% | -0.9954% | 11.109x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| MIRAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.5784% | -1.5043% | -3.9935% | 0.711x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| LDOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0468% | 0.1406% | 0.2055% | 11.583x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KMNOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.4643% | 2.6278% | 8.3031% | 1.503x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XMRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2503% | 0.3645% | 0.3686% | 9.622x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PRLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1623% | -0.8065% | -1.2722% | 0.655x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| QUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.6164% | 1.0295% | 1.831% | 17.626x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2846% | 0.4653% | -0.0925% | 0.319x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| XTZUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5632% | -0.665% | -0.3649% | 0.022x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| ZECUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4983% | -0.5566% | -0.6613% | 1.679x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| HOMEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3102% | -2.0126% | -1.9161% | 0.379x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| TRIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.1414% | 2.7043% | 3.152% | 1.577x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BANANAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.859% | 6.7895% | 9.2757% | 0.846x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4691% | 0.8023% | 0.4114% | 5.194x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ICNTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3843% | 0.7384% | 0.9434% | 0.565x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| MONUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1166% | 0.3505% | -0.4986% | 3.903x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| OPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.2263% | 0.3446% | 5.672x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1539% | -0.3278% | -0.1207% | 1.826x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| AIOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.111% | 0.3338% | 0.0874% | 46.208x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1039% | 0.3296% | 1.5219% | 7.77x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PEOPLEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0686% | -0.0229% | -0.0458% | 10.558x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| WLFIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.157% | 0.3149% | 12.211x | 0/0 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1173% | -0.9308% | -0.914% | 0.929x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ARUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0994% | -0.2975% | -0.1269% | 3.948x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| YBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4676% | 0.0% | 0.5079% | 3.261x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| TRBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3903% | 0.3576% | 0.3386% | 0.146x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LABUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1848% | 0.3238% | -0.4441% | 4.032x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| AVNTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4203% | 0.8204% | -0.8052% | 13.017x | 2/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |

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
| 1000000MOGUSDT | 20 | GREEN | 2 | No |
| 1000BONKUSDT | 84 | RED | 4 | No |
| 1000SATSUSDT | 36 | GREEN | 3 | No |
| 1000XECUSDT | 10 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 5 | GREEN | 4 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 84 | RED | 28 | Yes |
| ACHUSDT | 20 | GREEN | 14 | No |
| ACTUSDT | 20 | GREEN | 18 | No |
| ACUUSDT | 14 | GREEN | 21 | Yes |
| ADAUSDT | 84 | GREEN | 14 | No |
| AEONUSDT | 41 | GREEN | 8 | No |
| AEROUSDT | 85 | RED | 11 | No |
| AEVOUSDT | 30 | GREEN | 12 | No |
| AIOUSDT | 29 | RED | 13 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 84 | GREEN | 17 | No |
| AKTUSDT | 15 | RED | 17 | No |
| ALGOUSDT | 84 | GREEN | 26 | No |
| ALLOUSDT | 84 | RED | 14 | No |
| ALTUSDT | 11 | RED | 8 | No |
| AMDLUSDT | 39 | GREEN | 16 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 16 | RED | 10 | No |
| API3USDT | 12 | RED | 10 | No |
| APRUSDT | 76 | GREEN | 10 | No |
| APTUSDT | 84 | GREEN | 19 | No |
| ARBUSDT | 84 | RED | 30 | No |
| ARCUSDT | 10 | GREEN | 11 | No |
| ARIAUSDT | 36 | RED | 17 | No |
| ARKMUSDT | 14 | RED | 16 | No |
| ARKUSDT | 25 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 17 | GREEN | 2 | No |
| ARUSDT | 82 | GREEN | 7 | No |
| ARXUSDT | 74 | GREEN | 24 | No |
| ASTERUSDT | 85 | GREEN | 7 | No |
| ATHUSDT | 20 | RED | 12 | No |
| ATOMUSDT | 84 | GREEN | 22 | No |
| ATUSDT | 84 | RED | 7 | No |
| AUCTIONUSDT | 20 | GREEN | 2 | No |
| AUSDT | 1 | GREEN | 8 | No |
| AVAXUSDT | 84 | RED | 21 | No |
| AVNTUSDT | 24 | GREEN | 17 | No |
| AWEUSDT | 23 | GREEN | 11 | No |
| AXISUSDT | 74 | RED | 29 | No |
| AXLUSDT | 20 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| B2USDT | 49 | RED | 12 | No |
| BABYUSDT | 41 | GREEN | 8 | No |
| BANANAS31USDT | 9 | RED | 5 | No |
| BANANAUSDT | 24 | GREEN | 35 | No |
| BANKUSDT | 84 | RED | 26 | No |
| BANUSDT | 65 | RED | 35 | No |
| BARDUSDT | 84 | GREEN | 26 | No |
| BASEDUSDT | 85 | GREEN | 9 | No |
| BATUSDT | 66 | GREEN | 12 | No |
| BBUSDT | 10 | GREEN | 10 | No |
| BCHUSDT | 84 | GREEN | 20 | No |
| BEAMUSDT | 75 | GREEN | 8 | No |
| BEATUSDT | 80 | RED | 24 | No |
| BERAUSDT | 55 | GREEN | 17 | No |
| BGBUSDT | 84 | GREEN | 3 | No |
| BICOUSDT | 10 | GREEN | 6 | No |
| BIGTIMEUSDT | 62 | GREEN | 18 | No |
| BILLUSDT | 75 | GREEN | 20 | No |
| BIOUSDT | 71 | RED | 19 | No |
| BIRBUSDT | 84 | GREEN | 9 | No |
| BLESSUSDT | 84 | GREEN | 27 | No |
| BLURUSDT | 26 | GREEN | 31 | No |
| BNBUSDT | 84 | GREEN | 27 | No |
| BOMEUSDT | 45 | GREEN | 25 | No |
| BREVUSDT | 44 | GREEN | 4 | No |
| BRUSDT | 64 | GREEN | 4 | No |
| BSBUSDT | 61 | GREEN | 3 | No |
| BSVUSDT | 32 | GREEN | 3 | No |
| BTCUSDT | 84 | GREEN | 32 | No |
| BTWUSDT | 84 | GREEN | 31 | No |
| C98USDT | 9 | RED | 30 | No |
| CAKEUSDT | 12 | RED | 4 | No |
| CAPUSDT | 80 | RED | 19 | Yes |
| CARVUSDT | 5 | RED | 9 | No |
| CATIUSDT | 44 | RED | 6 | No |
| CCUSDT | 54 | RED | 24 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CETUSUSDT | 19 | GREEN | 13 | No |
| CFGUSDT | 84 | GREEN | 16 | No |
| CFXUSDT | 75 | RED | 20 | No |
| CHILLGUYUSDT | 5 | RED | 10 | No |
| CHIPUSDT | 84 | RED | 11 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 84 | RED | 12 | No |
| CLSUSDT | 30 | RED | 8 | No |
| COAIUSDT | 20 | RED | 5 | No |
| COMPUSDT | 56 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 29 | RED | 21 | No |
| CPUSDT | 35 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 50 | RED | 8 | No |
| CRVUSDT | 84 | GREEN | 12 | No |
| CTRUSDT | 30 | GREEN | 3 | No |
| CTUSDT | 81 | GREEN | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 76 | GREEN | 9 | No |
| DASHUSDT | 85 | GREEN | 15 | No |
| DATAUSDT | 40 | GREEN | 6 | No |
| DEEPUSDT | 6 | RED | 6 | No |
| DEXEUSDT | 25 | GREEN | 7 | No |
| DGAIUSDT | 25 | GREEN | 7 | No |
| DIAUSDT | 45 | RED | 16 | No |
| DOGEUSDT | 84 | RED | 26 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 16 | RED | 8 | No |
| DOSUSDT | 52 | GREEN | 16 | No |
| DOTUSDT | 84 | GREEN | 2 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 56 | RED | 6 | No |
| EDGEUSDT | 84 | RED | 9 | No |
| EGLDUSDT | 79 | GREEN | 11 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 82 | RED | 9 | No |
| ELICEUSDT | 25 | RED | 4 | No |
| ELSAUSDT | 60 | RED | 3 | No |
| ENAUSDT | 84 | RED | 32 | No |
| ENJUSDT | 14 | RED | 30 | No |
| ENSOUSDT | 25 | GREEN | 9 | No |
| ENSUSDT | 50 | RED | 6 | No |
| ERAUSDT | 39 | GREEN | 9 | No |
| ESPUSDT | 26 | GREEN | 19 | No |
| ETCUSDT | 84 | RED | 11 | No |
| ETHFIUSDT | 85 | GREEN | 11 | No |
| ETHUSDT | 84 | GREEN | 32 | No |
| EULUSDT | 66 | GREEN | 33 | No |
| EVAAUSDT | 84 | RED | 25 | No |
| FARTCOINUSDT | 84 | GREEN | 22 | No |
| FCXUSDT | 9 | RED | 3 | No |
| FETUSDT | 84 | GREEN | 14 | No |
| FFUSDT | 84 | RED | 31 | No |
| FIGHTUSDT | 84 | RED | 28 | No |
| FILUSDT | 84 | RED | 24 | No |
| FLOCKUSDT | 11 | GREEN | 3 | No |
| FLOKIUSDT | 69 | GREEN | 17 | No |
| FLUIDUSDT | 34 | GREEN | 27 | No |
| FLUXUSDT | 24 | RED | 5 | No |
| FOGOUSDT | 56 | GREEN | 13 | No |
| FOLKSUSDT | 35 | GREEN | 15 | No |
| FORMUSDT | 47 | RED | 14 | No |
| FRAXUSDT | 84 | GREEN | 28 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 85 | GREEN | 1 | No |
| GENIUSUSDT | 55 | RED | 4 | No |
| GIGGLEUSDT | 40 | GREEN | 15 | No |
| GMTUSDT | 5 | RED | 5 | No |
| GPSUSDT | 51 | GREEN | 18 | No |
| GRAMUSDT | 84 | RED | 10 | No |
| GRASSUSDT | 85 | RED | 21 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 25 | RED | 14 | No |
| GRVTUSDT | 59 | RED | 20 | No |
| GUSDT | 30 | RED | 9 | No |
| GWEIUSDT | 79 | RED | 6 | No |
| HAEDALUSDT | 45 | GREEN | 15 | No |
| HBARUSDT | 84 | RED | 23 | No |
| HOLOUSDT | 20 | RED | 21 | No |
| HOMEUSDT | 59 | RED | 32 | No |
| HUMAUSDT | 30 | GREEN | 26 | No |
| HUSDT | 35 | RED | 9 | No |
| HYPERUSDT | 25 | GREEN | 23 | No |
| HYPEUSDT | 84 | RED | 32 | No |
| ICNTUSDT | 84 | RED | 37 | No |
| ICPUSDT | 84 | GREEN | 11 | No |
| IDOLUSDT | 75 | GREEN | 16 | No |
| IDUSDT | 34 | RED | 14 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 34 | GREEN | 7 | No |
| INFYUSDT | 15 | RED | 7 | No |
| INITUSDT | 84 | GREEN | 29 | No |
| INJUSDT | 84 | RED | 18 | No |
| INUSDT | 25 | GREEN | 23 | No |
| INXUSDT | 3 | RED | 4 | No |
| IOSTUSDT | 10 | GREEN | 16 | No |
| IOTAUSDT | 10 | GREEN | 16 | No |
| IOTXUSDT | 45 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 69 | GREEN | 15 | No |
| JASMYUSDT | 60 | RED | 12 | No |
| JCTUSDT | 75 | RED | 18 | No |
| JOEUSDT | 40 | RED | 11 | No |
| JSTUSDT | 64 | RED | 6 | No |
| JTOUSDT | 85 | RED | 15 | No |
| JUPUSDT | 84 | GREEN | 14 | No |
| KAIAUSDT | 84 | GREEN | 6 | No |
| KAITOUSDT | 65 | RED | 4 | No |
| KASUSDT | 84 | RED | 8 | No |
| KATUSDT | 30 | GREEN | 14 | No |
| KAVAUSDT | 40 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 59 | GREEN | 9 | No |
| KITEUSDT | 84 | RED | 10 | No |
| KMNOUSDT | 49 | GREEN | 38 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 79 | GREEN | 21 | No |
| LAUSDT | 18 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 85 | GREEN | 9 | No |
| LINEAUSDT | 1 | RED | 7 | No |
| LINKUSDT | 84 | GREEN | 21 | No |
| LISTAUSDT | 55 | RED | 4 | No |
| LITUSDT | 85 | RED | 8 | No |
| LPTUSDT | 35 | GREEN | 11 | No |
| LSKUSDT | 84 | GREEN | 5 | No |
| LTCUSDT | 84 | RED | 21 | No |
| LUMIAUSDT | 46 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 24 | RED | 8 | No |
| LYNUSDT | 2 | GREEN | 31 | No |
| MAGICUSDT | 42 | GREEN | 17 | No |
| MAGMAUSDT | 80 | RED | 32 | No |
| MANAUSDT | 10 | GREEN | 11 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 75 | RED | 9 | No |
| MARSCOINUSDT | 84 | GREEN | 9 | No |
| MASKUSDT | 1 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 65 | GREEN | 4 | No |
| MEMEUSDT | 80 | GREEN | 11 | No |
| METISUSDT | 20 | GREEN | 8 | No |
| METUSDT | 64 | GREEN | 16 | No |
| MEUSDT | 36 | GREEN | 12 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 29 | RED | 28 | No |
| MIRAUSDT | 70 | GREEN | 28 | No |
| MMTUSDT | 85 | GREEN | 17 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 84 | GREEN | 10 | No |
| MOODENGUSDT | 8 | GREEN | 12 | No |
| MORPHOUSDT | 85 | GREEN | 8 | No |
| MOVEUSDT | 54 | GREEN | 12 | No |
| MUBARAKUSDT | 81 | RED | 24 | No |
| MUSDT | 34 | RED | 30 | No |
| MYXUSDT | 20 | GREEN | 23 | No |
| NAORISUSDT | 56 | GREEN | 5 | No |
| NEARUSDT | 84 | RED | 35 | No |
| NEMUSDT | 51 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 84 | GREEN | 15 | No |
| NILUSDT | 19 | GREEN | 4 | No |
| NMRUSDT | 43 | RED | 17 | No |
| NOTUSDT | 79 | RED | 23 | No |
| NTSKUSDT | 49 | RED | 4 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 12 | GREEN | 6 | No |
| ONDOUSDT | 84 | GREEN | 28 | No |
| ONEUSDT | 15 | GREEN | 32 | No |
| ONGUSDT | 10 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 83 | GREEN | 24 | No |
| OPNUSDT | 15 | RED | 22 | No |
| OPUSDT | 84 | GREEN | 27 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 71 | RED | 5 | No |
| OUSDT | 84 | RED | 21 | Yes |
| PARTIUSDT | 56 | RED | 12 | No |
| PBRUSDT | 20 | GREEN | 4 | No |
| PENDLEUSDT | 84 | RED | 20 | No |
| PENGUUSDT | 84 | RED | 21 | No |
| PEOPLEUSDT | 54 | RED | 8 | No |
| PEPEUSDT | 84 | RED | 29 | No |
| PHAUSDT | 51 | GREEN | 17 | No |
| PIEVERSEUSDT | 84 | RED | 33 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 84 | RED | 23 | No |
| PIXELUSDT | 30 | GREEN | 2 | No |
| PLUMEUSDT | 65 | GREEN | 21 | No |
| PNUTUSDT | 2 | RED | 28 | No |
| POLUSDT | 85 | RED | 9 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 84 | GREEN | 25 | Yes |
| POPCATUSDT | 14 | GREEN | 23 | No |
| POWERUSDT | 84 | RED | 25 | No |
| POWRUSDT | 25 | RED | 28 | No |
| PRLUSDT | 44 | RED | 17 | No |
| PROMUSDT | 85 | GREEN | 8 | No |
| PROSUSDT | 61 | RED | 10 | No |
| PROVEUSDT | 24 | RED | 19 | No |
| PUMPUSDT | 84 | GREEN | 26 | No |
| PYTHUSDT | 84 | GREEN | 4 | No |
| QNTUSDT | 84 | GREEN | 13 | No |
| QUSDT | 66 | GREEN | 14 | No |
| RAREUSDT | 20 | RED | 4 | No |
| RAVEUSDT | 75 | GREEN | 14 | No |
| RAYUSDT | 85 | RED | 14 | No |
| RECALLUSDT | 40 | GREEN | 21 | No |
| REDUSDT | 49 | RED | 25 | No |
| RENDERUSDT | 84 | RED | 25 | No |
| RESOLVUSDT | 55 | RED | 14 | No |
| REUSDT | 66 | GREEN | 23 | No |
| REZUSDT | 20 | GREEN | 15 | No |
| RIVERUSDT | 84 | RED | 30 | No |
| ROBOUSDT | 69 | GREEN | 7 | No |
| RUNEUSDT | 81 | RED | 17 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAFEUSDT | 9 | RED | 9 | No |
| SAHARAUSDT | 36 | GREEN | 28 | No |
| SANDUSDT | 80 | RED | 11 | No |
| SAPIENUSDT | 75 | RED | 3 | No |
| SEIUSDT | 84 | GREEN | 15 | No |
| SENTUSDT | 79 | RED | 25 | No |
| SHELLUSDT | 60 | GREEN | 22 | No |
| SHIBUSDT | 84 | GREEN | 15 | No |
| SIRENUSDT | 66 | RED | 10 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 84 | RED | 26 | No |
| SKYUSDT | 75 | RED | 21 | No |
| SLXUSDT | 5 | GREEN | 10 | No |
| SOLUSDT | 84 | RED | 33 | No |
| SOMIUSDT | 54 | RED | 13 | No |
| SONICUSDT | 13 | GREEN | 6 | No |
| SOONUSDT | 40 | GREEN | 5 | No |
| SPACEUSDT | 35 | GREEN | 6 | No |
| SPKUSDT | 57 | RED | 8 | No |
| SPXUSDT | 30 | GREEN | 5 | No |
| SQDUSDT | 11 | RED | 5 | No |
| SSVUSDT | 5 | GREEN | 8 | No |
| STONKUSDT | 79 | GREEN | 12 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 84 | GREEN | 34 | Yes |
| STXUSDT | 85 | RED | 13 | No |
| SUIUSDT | 84 | RED | 31 | No |
| SUPERUSDT | 34 | RED | 16 | No |
| SUSDT | 5 | GREEN | 21 | No |
| SUSHIUSDT | 10 | RED | 8 | No |
| SYNUSDT | 65 | RED | 14 | No |
| SYRUPUSDT | 35 | GREEN | 3 | No |
| TAGUSDT | 51 | GREEN | 5 | No |
| TAIKOUSDT | 39 | RED | 18 | No |
| TAOUSDT | 84 | RED | 33 | No |
| THETAUSDT | 19 | GREEN | 4 | No |
| THEUSDT | 15 | RED | 13 | No |
| TIAUSDT | 84 | RED | 6 | No |
| TLMUSDT | 20 | RED | 9 | No |
| TNSRUSDT | 42 | RED | 12 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 36 | GREEN | 1 | No |
| TRBUSDT | 71 | GREEN | 7 | No |
| TREEUSDT | 1 | GREEN | 20 | No |
| TRIAUSDT | 19 | GREEN | 31 | No |
| TRUMPUSDT | 84 | GREEN | 15 | No |
| TRUSTUSDT | 85 | RED | 28 | No |
| TRXUSDT | 84 | GREEN | 13 | No |
| TURBOUSDT | 9 | RED | 23 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 55 | RED | 6 | No |
| UBUSDT | 40 | RED | 19 | No |
| UMAUSDT | 12 | RED | 8 | No |
| UNITASUSDT | 76 | GREEN | 10 | No |
| UNIUSDT | 84 | RED | 27 | No |
| USDJPYUSDT | 40 | GREEN | 5 | No |
| USELESSUSDT | 84 | GREEN | 23 | No |
| USUALUSDT | 25 | RED | 7 | No |
| USUSDT | 10 | RED | 24 | No |
| VANAUSDT | 61 | RED | 8 | No |
| VELVETUSDT | 25 | RED | 33 | No |
| VETUSDT | 69 | GREEN | 7 | No |
| VIRTUALUSDT | 84 | GREEN | 14 | No |
| VTHOUSDT | 54 | GREEN | 13 | No |
| VVVUSDT | 84 | GREEN | 21 | No |
| WAXPUSDT | 10 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 52 | RED | 11 | No |
| WIFUSDT | 84 | RED | 16 | No |
| WLDUSDT | 84 | GREEN | 26 | No |
| WLFIUSDT | 84 | GREEN | 7 | No |
| WOOUSDT | 30 | RED | 18 | No |
| WUSDT | 84 | GREEN | 22 | No |
| XAIUSDT | 19 | RED | 25 | No |
| XANUSDT | 35 | RED | 9 | No |
| XLMUSDT | 84 | RED | 22 | No |
| XMRUSDT | 84 | RED | 16 | No |
| XPINUSDT | 10 | GREEN | 12 | No |
| XPLUSDT | 84 | GREEN | 15 | No |
| XRPUSDT | 84 | RED | 28 | No |
| XTZUSDT | 44 | RED | 25 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 19 | GREEN | 10 | No |
| ZAMAUSDT | 60 | RED | 22 | No |
| ZBTUSDT | 31 | RED | 2 | No |
| ZECUSDT | 84 | GREEN | 32 | No |
| ZENUSDT | 60 | RED | 15 | No |
| ZESTUSDT | 36 | RED | 10 | No |
| ZETAUSDT | 84 | GREEN | 12 | No |
| ZILUSDT | 74 | GREEN | 8 | No |
| ZKCUSDT | 20 | RED | 4 | No |
| ZKPUSDT | 15 | GREEN | 5 | No |
| ZKUSDT | 85 | GREEN | 19 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 84 | RED | 27 | No |
| ZRXUSDT | 10 | GREEN | 27 | No |
| 牛来USDT | 75 | GREEN | 13 | No |
| 龙虾USDT | 80 | RED | 17 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4173 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 16 | 1600 |
| $100m+ 24h futures turnover | 5 | 500 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5586; negative outcomes: 16799; flat: 0
- Win rate among scored outcomes: 25.0%
- Gross positive outcomes: 18481.369844 USDT
- Gross negative outcomes: 54061.897423 USDT
- Total estimated net after trading fees: -35580.527579 USDT
- Profit factor (gross gains / gross losses): 0.342
- Average winning outcome: 3.308516 USDT
- Average losing outcome: -3.218162 USDT
- Mean estimated net result: -28.14 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2757 | 695 | 2062 | -26.02 |
| breakout | 3753 | 920 | 2833 | -29.92 |
| ema_volume | 15875 | 3971 | 11904 | -28.09 |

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
