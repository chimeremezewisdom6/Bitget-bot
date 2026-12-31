# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-31T01:10:45.381351+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 214
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2499
- Watch-only RSI conditions (no entry): 4376
- Two-snapshot order-book shadow outcomes: 23125
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 52
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 16

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 818
- Breakout-based trend starts found: 12674 (LONG: 6275; SHORT: 6399)
- Average direction-matching candle share in first hour: 26.9%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 818
- Complete trend events with early-window measurements: 12674

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12674 | 41.1% | 5792/12674 (45.7%) | 0.0360% |
| 10 | 12674 | 33.4% | 5897/12674 (46.5%) | 0.0373% |
| 15 | 12674 | 30.8% | 5894/12674 (46.5%) | 0.0402% |
| 20 | 12674 | 29.6% | 5905/12674 (46.6%) | 0.0330% |
| 30 | 12674 | 28.1% | 6001/12674 (47.3%) | 0.0478% |
| 60 | 12674 | 26.9% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 16
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ZRXUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7407% | 0.8902% | 0.632% | 3.765x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -2.5136% | -1.9857% | -1.4445% | 6.555x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| HBARUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8859% | 1.4779% | 1.6019% | 1.183x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BANKUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3822% | -0.1914% | 0.6695% | 1.784x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.299% | 3.6032% | 3.7751% | 1.83x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| DOSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4621% | -0.411% | 0.3954% | 7.396x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| RAVEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1075% | 0.7753% | 0.9548% | 1.953x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NEARUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.9196% | 1.3031% | 0.1504% | 1.328x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYAIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6704% | -0.1684% | 1.3022% | 0.686x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.9031% | -1.3818% | -1.4314% | 0.783x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| BANUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.0411% | -2.3866% | -0.9024% | 0.494x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| ACUUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7373% | 3.7795% | 0.9641% | 0.866x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MAGICUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2844% | -1.3829% | -2.1113% | 1.515x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| PONSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4886% | 2.3381% | 2.9046% | 2.613x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ARKMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7728% | 2.0344% | 2.1596% | 0.421x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| USELESSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3667% | -0.3927% | 0.7796% | 2.373x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2738% | 1.058% | 0.6274% | 0.546x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MANAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0737% | 1.394% | 2.8809% | 15.835x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RENDERUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0097% | 0.1659% | 0.4964% | 0.656x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| KASUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1791% | 0.7658% | 1.5003% | 0.001x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VETUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0496% | 0.423% | 0.6848% | 2.839x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| DIAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1359% | 0.7539% | 1.1977% | 24.73x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| PROVEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.8023% | 8.5395% | 38.4657% | 0.886x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ACTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3032% | 0.4025% | 0.8294% | 0.11x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| PIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1939% | 0.0177% | -0.1718% | 1.607x | 1/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| EGLDUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0389% | 0.2337% | 0.2505% | 4.049x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1017% | 0.5246% | 0.5724% | 20.664x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PLUMEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.0369% | -0.1163% | 0.3282% | 1.544x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| GENIUSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.8703% | 0.671% | 0.5131% | 0.689x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ELSAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0108% | 0.9274% | 1.0029% | 2.261x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| REUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.3961% | 0.6974% | 1.4361% | 0.059x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4646% | 0.3513% | 1.1111% | 2.337x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| METUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.8542% | 1.2579% | 1.4987% | 1.179x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| IRYSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.8494% | 0.2584% | 1.785x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ESPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6332% | 0.4757% | 1.0008% | 0.219x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SENTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1054% | 0.1409% | 0.2677% | 7.933x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| EDGEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1668% | 0.5442% | 1.2537% | 0.175x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARIAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1227% | -0.3673% | -0.4478% | 1.156x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| MAGMAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.664% | 0.9045% | 0.9702% | 0.429x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ENJUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 3.6597% | 3.1693% | 9.0092% | 0.715x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| POWERUSDT | SHORT | 2026-12-29 04:48 | 16 | 44 | 0 | 44 / 60 | 73.33% | -7.2171%
| FRAXUSDT | SHORT | 2026-12-29 05:24 | 17 | 43 | 0 | 43 / 60 | 71.67% | 34.7799%
| BANANAUSDT | LONG | 2026-12-30 04:25 | 43 | 17 | 0 | 43 / 60 | 71.67% | 58.2727%
| BLESSUSDT | LONG | 2026-12-28 14:20 | 42 | 15 | 3 | 42 / 60 | 70.0% | 7.9581%
| YBUSDT | SHORT | 2026-12-30 08:48 | 18 | 41 | 1 | 41 / 60 | 68.33% | 6.528%
| MAGMAUSDT | LONG | 2026-12-28 15:24 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.4665%
| FRAXUSDT | LONG | 2026-12-28 15:45 | 40 | 20 | 0 | 40 / 60 | 66.67% | 19.6589%
| CATIUSDT | LONG | 2026-12-28 11:22 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.2337%
| BTCUSDT | SHORT | 2026-12-29 10:11 | 20 | 40 | 0 | 40 / 60 | 66.67% | 0.6455%
| MAGMAUSDT | LONG | 2026-12-29 10:22 | 40 | 20 | 0 | 40 / 60 | 66.67% | 19.7205%
| SKYAIUSDT | LONG | 2026-12-28 02:07 | 39 | 20 | 1 | 39 / 60 | 65.0% | -1.1707%
| AKEUSDT | LONG | 2026-12-28 11:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 10.2276%
| ARXUSDT | SHORT | 2026-12-28 13:55 | 18 | 39 | 3 | 39 / 60 | 65.0% | 4.4225%
| RIVERUSDT | LONG | 2026-12-29 20:35 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.8594%
| PIEVERSEUSDT | SHORT | 2026-12-29 21:37 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.4235%
| REDUSDT | LONG | 2026-12-30 08:49 | 39 | 21 | 0 | 39 / 60 | 65.0% | 30.9829%
| FIGHTUSDT | SHORT | 2026-12-30 11:04 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0399%
| ROBOUSDT | LONG | 2026-12-30 04:21 | 39 | 19 | 2 | 39 / 60 | 65.0% | 8.2684%
| FRAXUSDT | LONG | 2026-12-28 22:10 | 38 | 22 | 0 | 38 / 60 | 63.33% | 5.8211%
| OUSDT | LONG | 2026-12-28 22:32 | 38 | 15 | 7 | 38 / 60 | 63.33% | 2.7632%
| FIGHTUSDT | SHORT | 2026-12-28 23:04 | 20 | 38 | 2 | 38 / 60 | 63.33% | 3.5895%
| ELSAUSDT | LONG | 2026-12-28 05:45 | 38 | 20 | 2 | 38 / 60 | 63.33% | 13.4632%
| PENDLEUSDT | LONG | 2026-12-28 21:05 | 38 | 20 | 2 | 38 / 60 | 63.33% | 2.2093%
| IDOLUSDT | SHORT | 2026-12-28 06:59 | 22 | 38 | 0 | 38 / 60 | 63.33% | 4.3548%
| FIGHTUSDT | SHORT | 2026-12-29 05:06 | 21 | 38 | 1 | 38 / 60 | 63.33% | -0.4726%
| FRAXUSDT | SHORT | 2026-12-29 23:30 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.6223%
| TRUSTUSDT | LONG | 2026-12-29 03:21 | 38 | 22 | 0 | 38 / 60 | 63.33% | 13.8835%
| PIEVERSEUSDT | SHORT | 2026-12-29 22:39 | 21 | 38 | 1 | 38 / 60 | 63.33% | 0.1868%
| MAGMAUSDT | LONG | 2026-12-30 15:10 | 38 | 22 | 0 | 38 / 60 | 63.33% | 34.4052%
| BANANAUSDT | SHORT | 2026-12-30 08:40 | 22 | 38 | 0 | 38 / 60 | 63.33% | 7.4126%
| RIVERUSDT | SHORT | 2026-12-30 15:50 | 21 | 38 | 1 | 38 / 60 | 63.33% | 3.8053%
| AVNTUSDT | LONG | 2026-12-30 02:20 | 38 | 20 | 2 | 38 / 60 | 63.33% | 8.7298%
| STONKUSDT | LONG | 2026-12-30 06:22 | 38 | 21 | 1 | 38 / 60 | 63.33% | 6.9363%
| FRAXUSDT | LONG | 2026-12-28 14:44 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.4534%
| BTWUSDT | SHORT | 2026-12-28 15:00 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.8945%
| BANUSDT | LONG | 2026-12-28 07:38 | 37 | 22 | 1 | 37 / 60 | 61.67% | 6.9116%
| INITUSDT | SHORT | 2026-12-28 16:03 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.8349%
| AAVEUSDT | LONG | 2026-12-28 22:42 | 37 | 16 | 7 | 37 / 60 | 61.67% | 3.324%
| BLESSUSDT | SHORT | 2026-12-28 18:57 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.2023%
| ARXUSDT | SHORT | 2026-12-28 14:55 | 20 | 37 | 3 | 37 / 60 | 61.67% | 2.7803%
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
| BTCUSDT | SHORT | 2026-12-28 01:25 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.7035%
| SOLUSDT | SHORT | 2026-12-28 01:48 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.2905%
| SOLUSDT | LONG | 2026-12-28 22:42 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.9228%
| HOMEUSDT | LONG | 2026-12-28 08:32 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.9693%
| BANKUSDT | LONG | 2026-12-28 09:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 7.3045%
| BANKUSDT | SHORT | 2026-12-28 16:47 | 22 | 36 | 2 | 36 / 60 | 60.0% | -3.04%
| ENAUSDT | SHORT | 2026-12-28 01:51 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.7754%
| ENAUSDT | SHORT | 2026-12-28 06:30 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.9677%
| BANUSDT | LONG | 2026-12-28 08:42 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.4615%
| STRKUSDT | SHORT | 2026-12-28 13:25 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.5066%
| USELESSUSDT | SHORT | 2026-12-28 07:10 | 22 | 36 | 2 | 36 / 60 | 60.0% | 0.9912%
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

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 30 | RED | 11 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 85 | GREEN | 30 | No |
| 1000SATSUSDT | 43 | GREEN | 3 | No |
| 1000XECUSDT | 10 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 5 | GREEN | 4 | No |
| 1MCHEEMSUSDT | 2 | RED | 13 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 85 | GREEN | 33 | Yes |
| ACHUSDT | 17 | GREEN | 12 | No |
| ACTUSDT | 25 | GREEN | 21 | No |
| ACUUSDT | 7 | GREEN | 34 | Yes |
| ADAUSDT | 85 | GREEN | 29 | No |
| AEONUSDT | 45 | GREEN | 8 | No |
| AEROUSDT | 85 | GREEN | 34 | No |
| AEVOUSDT | 31 | GREEN | 12 | No |
| AIOUSDT | 22 | GREEN | 24 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 85 | GREEN | 29 | No |
| AKTUSDT | 15 | RED | 17 | No |
| ALGOUSDT | 85 | RED | 30 | No |
| ALLOUSDT | 85 | GREEN | 21 | No |
| ALTUSDT | 12 | RED | 8 | No |
| AMDLUSDT | 45 | GREEN | 16 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 23 | RED | 10 | No |
| API3USDT | 13 | RED | 10 | No |
| APRUSDT | 71 | GREEN | 28 | No |
| APTUSDT | 85 | GREEN | 33 | No |
| ARBUSDT | 85 | GREEN | 34 | Yes |
| ARCUSDT | 11 | GREEN | 11 | No |
| ARIAUSDT | 40 | RED | 19 | No |
| ARKMUSDT | 7 | GREEN | 31 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 25 | GREEN | 2 | Yes |
| ARUSDT | 81 | GREEN | 25 | No |
| ARXUSDT | 67 | GREEN | 22 | No |
| ASTERUSDT | 84 | GREEN | 11 | No |
| ATHUSDT | 17 | GREEN | 10 | No |
| ATOMUSDT | 85 | GREEN | 29 | No |
| ATUSDT | 85 | GREEN | 11 | No |
| AUCTIONUSDT | 20 | GREEN | 2 | No |
| AUSDT | 3 | GREEN | 8 | No |
| AVAXUSDT | 85 | GREEN | 34 | No |
| AVNTUSDT | 17 | GREEN | 21 | No |
| AWEUSDT | 23 | GREEN | 11 | No |
| AXISUSDT | 74 | GREEN | 19 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| AZTECUSDT | 1 | GREEN | 6 | No |
| B2USDT | 40 | GREEN | 6 | No |
| BABYUSDT | 48 | GREEN | 8 | No |
| BANANAS31USDT | 7 | GREEN | 2 | No |
| BANANAUSDT | 17 | GREEN | 31 | No |
| BANKUSDT | 77 | RED | 27 | No |
| BANUSDT | 64 | GREEN | 31 | No |
| BARDUSDT | 85 | GREEN | 32 | No |
| BASEDUSDT | 79 | GREEN | 31 | No |
| BATUSDT | 70 | GREEN | 18 | No |
| BBUSDT | 14 | GREEN | 10 | No |
| BCHUSDT | 85 | GREEN | 31 | No |
| BEAMUSDT | 72 | GREEN | 6 | No |
| BEATUSDT | 78 | GREEN | 33 | No |
| BERAUSDT | 59 | GREEN | 20 | No |
| BGBUSDT | 85 | GREEN | 21 | No |
| BICOUSDT | 10 | GREEN | 6 | No |
| BIGTIMEUSDT | 55 | GREEN | 25 | No |
| BILLUSDT | 73 | GREEN | 29 | No |
| BIOUSDT | 68 | GREEN | 27 | No |
| BIRBUSDT | 84 | GREEN | 19 | No |
| BLESSUSDT | 85 | RED | 31 | No |
| BLURUSDT | 22 | GREEN | 3 | No |
| BNBUSDT | 85 | GREEN | 36 | No |
| BOMEUSDT | 42 | GREEN | 30 | No |
| BREVUSDT | 38 | GREEN | 13 | No |
| BRUSDT | 67 | GREEN | 4 | No |
| BSBUSDT | 68 | GREEN | 3 | No |
| BSVUSDT | 33 | GREEN | 3 | No |
| BTCUSDT | 85 | GREEN | 36 | No |
| BTWUSDT | 85 | RED | 35 | Yes |
| CAKEUSDT | 12 | RED | 4 | No |
| CAPUSDT | 85 | RED | 21 | Yes |
| CARVUSDT | 5 | RED | 9 | No |
| CATIUSDT | 37 | GREEN | 22 | No |
| CCUSDT | 47 | GREEN | 13 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CETUSUSDT | 12 | GREEN | 24 | No |
| CFGUSDT | 81 | GREEN | 19 | No |
| CFXUSDT | 77 | RED | 14 | No |
| CHILLGUYUSDT | 6 | RED | 10 | No |
| CHIPUSDT | 83 | GREEN | 21 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 85 | GREEN | 20 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 30 | RED | 8 | No |
| COAIUSDT | 22 | RED | 5 | No |
| COMPUSDT | 62 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 22 | GREEN | 21 | No |
| CPUSDT | 41 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 47 | RED | 10 | No |
| CRVUSDT | 85 | GREEN | 26 | No |
| CTRUSDT | 32 | GREEN | 3 | No |
| CTUSDT | 85 | GREEN | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 74 | GREEN | 16 | No |
| DASHUSDT | 85 | RED | 31 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 8 | RED | 6 | No |
| DEXEUSDT | 25 | GREEN | 7 | No |
| DGAIUSDT | 28 | GREEN | 7 | No |
| DIAUSDT | 42 | GREEN | 13 | No |
| DOGEUSDT | 85 | GREEN | 32 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 23 | RED | 8 | No |
| DOSUSDT | 49 | GREEN | 16 | No |
| DOTUSDT | 85 | GREEN | 21 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 62 | RED | 6 | No |
| EDGEUSDT | 80 | GREEN | 20 | No |
| EGLDUSDT | 72 | GREEN | 24 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 76 | GREEN | 19 | No |
| ELICEUSDT | 28 | RED | 4 | No |
| ELSAUSDT | 61 | RED | 15 | No |
| ENAUSDT | 85 | GREEN | 33 | No |
| ENJUSDT | 7 | GREEN | 33 | No |
| ENSOUSDT | 25 | GREEN | 9 | No |
| ENSUSDT | 56 | RED | 6 | No |
| ERAUSDT | 43 | GREEN | 9 | No |
| ESPUSDT | 29 | GREEN | 18 | No |
| ETCUSDT | 85 | GREEN | 32 | No |
| ETHFIUSDT | 85 | GREEN | 32 | No |
| ETHUSDT | 85 | GREEN | 33 | No |
| EULUSDT | 70 | GREEN | 34 | No |
| EVAAUSDT | 85 | GREEN | 31 | No |
| FARTCOINUSDT | 85 | GREEN | 33 | No |
| FETUSDT | 85 | GREEN | 29 | No |
| FFUSDT | 85 | GREEN | 25 | No |
| FIGHTUSDT | 85 | RED | 34 | No |
| FILUSDT | 85 | RED | 27 | No |
| FLOCKUSDT | 12 | GREEN | 3 | No |
| FLOKIUSDT | 74 | GREEN | 17 | No |
| FLUIDUSDT | 25 | RED | 10 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 54 | GREEN | 15 | No |
| FOLKSUSDT | 36 | GREEN | 15 | No |
| FORMUSDT | 49 | RED | 14 | No |
| FRAXUSDT | 77 | GREEN | 32 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 86 | GREEN | 23 | No |
| GENIUSUSDT | 52 | GREEN | 5 | No |
| GIGGLEUSDT | 45 | GREEN | 17 | No |
| GMTUSDT | 8 | RED | 5 | No |
| GPSUSDT | 52 | GREEN | 18 | No |
| GRAMUSDT | 85 | GREEN | 18 | No |
| GRASSUSDT | 85 | GREEN | 23 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 25 | RED | 14 | No |
| GRVTUSDT | 55 | GREEN | 12 | No |
| GUSDT | 30 | RED | 9 | No |
| GWEIUSDT | 79 | GREEN | 14 | No |
| HAEDALUSDT | 44 | GREEN | 15 | No |
| HBARUSDT | 85 | GREEN | 36 | No |
| HOLOUSDT | 20 | RED | 21 | No |
| HOMEUSDT | 52 | RED | 32 | No |
| HUMAUSDT | 31 | GREEN | 26 | No |
| HUSDT | 36 | RED | 9 | No |
| HYPERUSDT | 22 | GREEN | 22 | No |
| HYPEUSDT | 85 | GREEN | 36 | No |
| ICNTUSDT | 85 | RED | 31 | No |
| ICPUSDT | 85 | GREEN | 27 | No |
| IDOLUSDT | 83 | GREEN | 16 | No |
| IDUSDT | 25 | GREEN | 29 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 15 | RED | 7 | No |
| INITUSDT | 85 | RED | 32 | Yes |
| INJUSDT | 85 | GREEN | 35 | No |
| INUSDT | 32 | GREEN | 23 | No |
| INXUSDT | 5 | RED | 4 | No |
| IOSTUSDT | 10 | GREEN | 16 | No |
| IOTAUSDT | 10 | GREEN | 16 | No |
| IOTXUSDT | 53 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 62 | GREEN | 21 | No |
| JASMYUSDT | 63 | RED | 12 | No |
| JCTUSDT | 78 | GREEN | 10 | No |
| JOEUSDT | 48 | RED | 11 | No |
| JSTUSDT | 63 | RED | 13 | No |
| JTOUSDT | 85 | GREEN | 28 | No |
| JUPUSDT | 85 | GREEN | 30 | No |
| KAIAUSDT | 84 | GREEN | 16 | No |
| KAITOUSDT | 65 | GREEN | 18 | No |
| KASUSDT | 85 | GREEN | 29 | No |
| KATUSDT | 31 | GREEN | 14 | No |
| KAVAUSDT | 40 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 52 | GREEN | 30 | No |
| KITEUSDT | 85 | GREEN | 32 | No |
| KMNOUSDT | 42 | GREEN | 24 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 80 | GREEN | 30 | No |
| LAUSDT | 19 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 86 | GREEN | 30 | No |
| LINEAUSDT | 7 | RED | 7 | No |
| LINKUSDT | 85 | GREEN | 36 | No |
| LISTAUSDT | 57 | RED | 4 | No |
| LITUSDT | 85 | GREEN | 29 | No |
| LPTUSDT | 36 | GREEN | 11 | No |
| LQTYUSDT | 3 | GREEN | 2 | No |
| LSKUSDT | 80 | GREEN | 20 | No |
| LTCUSDT | 85 | GREEN | 35 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 15 | GREEN | 13 | No |
| LYNUSDT | 2 | GREEN | 31 | No |
| MAGICUSDT | 37 | GREEN | 31 | No |
| MAGMAUSDT | 78 | RED | 32 | No |
| MANAUSDT | 7 | GREEN | 14 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 83 | RED | 9 | No |
| MARSCOINUSDT | 85 | GREEN | 34 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 69 | GREEN | 4 | No |
| MEMEUSDT | 74 | GREEN | 23 | No |
| METISUSDT | 17 | GREEN | 8 | No |
| METUSDT | 60 | GREEN | 32 | No |
| MEUSDT | 37 | GREEN | 12 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 21 | RED | 6 | No |
| MIRAUSDT | 68 | GREEN | 15 | No |
| MMTUSDT | 85 | GREEN | 24 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 85 | GREEN | 25 | No |
| MOODENGUSDT | 8 | GREEN | 12 | No |
| MORPHOUSDT | 85 | GREEN | 23 | No |
| MOVEUSDT | 49 | GREEN | 23 | No |
| MOVRUSDT | 4 | RED | 20 | No |
| MUBARAKUSDT | 84 | GREEN | 23 | No |
| MUSDT | 28 | RED | 9 | No |
| MYXUSDT | 23 | RED | 22 | No |
| NAORISUSDT | 55 | GREEN | 9 | No |
| NEARUSDT | 85 | GREEN | 32 | No |
| NEMUSDT | 53 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 84 | GREEN | 31 | No |
| NILUSDT | 10 | GREEN | 18 | No |
| NMRUSDT | 44 | GREEN | 11 | No |
| NOTUSDT | 76 | GREEN | 29 | No |
| NTSKUSDT | 43 | GREEN | 8 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 85 | RED | 28 | No |
| ONEUSDT | 15 | GREEN | 32 | No |
| ONGUSDT | 10 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 80 | GREEN | 2 | No |
| OPNUSDT | 17 | RED | 22 | No |
| OPUSDT | 85 | GREEN | 32 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 75 | RED | 5 | No |
| OUSDT | 85 | GREEN | 26 | Yes |
| PARTIUSDT | 63 | RED | 12 | No |
| PBRUSDT | 20 | GREEN | 4 | No |
| PENDLEUSDT | 83 | GREEN | 30 | No |
| PENGUUSDT | 85 | GREEN | 37 | No |
| PEOPLEUSDT | 47 | GREEN | 27 | No |
| PEPEUSDT | 85 | RED | 33 | No |
| PHAUSDT | 48 | GREEN | 19 | No |
| PIEVERSEUSDT | 85 | GREEN | 30 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 85 | GREEN | 27 | No |
| PIXELUSDT | 30 | GREEN | 2 | No |
| PLUMEUSDT | 63 | GREEN | 27 | No |
| PNUTUSDT | 5 | RED | 28 | No |
| POLUSDT | 83 | GREEN | 24 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 85 | GREEN | 41 | Yes |
| POPCATUSDT | 7 | GREEN | 28 | No |
| POWERUSDT | 85 | RED | 29 | No |
| POWRUSDT | 30 | RED | 28 | No |
| PRLUSDT | 38 | GREEN | 6 | No |
| PROMUSDT | 83 | GREEN | 10 | No |
| PROSUSDT | 68 | RED | 10 | No |
| PROVEUSDT | 17 | GREEN | 37 | No |
| PUMPUSDT | 85 | GREEN | 33 | No |
| PYTHUSDT | 85 | GREEN | 28 | No |
| QNTUSDT | 85 | GREEN | 31 | No |
| QUSDT | 62 | RED | 9 | No |
| RAREUSDT | 20 | RED | 4 | No |
| RAVEUSDT | 76 | RED | 19 | No |
| RAYUSDT | 86 | GREEN | 28 | No |
| RECALLUSDT | 42 | GREEN | 21 | No |
| REDUSDT | 42 | RED | 31 | No |
| RENDERUSDT | 86 | GREEN | 34 | No |
| RESOLVUSDT | 55 | RED | 14 | No |
| REUSDT | 63 | GREEN | 26 | No |
| REZUSDT | 20 | GREEN | 15 | No |
| RIVERUSDT | 85 | GREEN | 31 | No |
| ROBOUSDT | 67 | GREEN | 15 | No |
| RUNEUSDT | 85 | GREEN | 31 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAHARAUSDT | 35 | RED | 26 | No |
| SANDUSDT | 80 | RED | 24 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 81 | RED | 3 | No |
| SEIUSDT | 85 | GREEN | 34 | No |
| SENTUSDT | 80 | RED | 23 | No |
| SHELLUSDT | 65 | GREEN | 19 | No |
| SHIBUSDT | 85 | GREEN | 31 | No |
| SIRENUSDT | 67 | RED | 10 | No |
| SKLUSDT | 1 | GREEN | 5 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 85 | RED | 28 | No |
| SKYUSDT | 80 | GREEN | 21 | No |
| SLXUSDT | 6 | GREEN | 10 | No |
| SOLUSDT | 85 | GREEN | 37 | No |
| SOMIUSDT | 47 | GREEN | 27 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 41 | GREEN | 5 | No |
| SPACEUSDT | 39 | GREEN | 6 | No |
| SPKUSDT | 57 | GREEN | 22 | No |
| SPXUSDT | 30 | GREEN | 5 | No |
| SQDUSDT | 18 | RED | 5 | No |
| SSVUSDT | 7 | GREEN | 8 | No |
| STABLEUSDT | 5 | GREEN | 17 | No |
| STONKUSDT | 78 | GREEN | 31 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 85 | GREEN | 30 | Yes |
| STXUSDT | 86 | GREEN | 30 | No |
| SUIUSDT | 85 | GREEN | 32 | No |
| SUPERUSDT | 27 | GREEN | 27 | No |
| SUSDT | 9 | GREEN | 21 | No |
| SUSHIUSDT | 13 | RED | 8 | No |
| SYNUSDT | 63 | RED | 15 | No |
| SYRUPUSDT | 35 | GREEN | 3 | No |
| TAGUSDT | 58 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 85 | GREEN | 32 | No |
| THETAUSDT | 12 | GREEN | 9 | No |
| THEUSDT | 15 | RED | 13 | No |
| TIAUSDT | 85 | GREEN | 24 | No |
| TLMUSDT | 20 | RED | 9 | No |
| TNSRUSDT | 39 | RED | 18 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 37 | GREEN | 1 | No |
| TRBUSDT | 69 | GREEN | 18 | No |
| TREEUSDT | 4 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 7 | No |
| TRUMPUSDT | 85 | RED | 30 | No |
| TRUSTUSDT | 85 | RED | 32 | No |
| TRXUSDT | 85 | GREEN | 27 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 60 | RED | 6 | No |
| UBUSDT | 48 | RED | 19 | No |
| UMAUSDT | 18 | RED | 9 | No |
| UNITASUSDT | 83 | GREEN | 10 | No |
| UNIUSDT | 85 | GREEN | 36 | No |
| USDJPYUSDT | 33 | GREEN | 2 | No |
| USELESSUSDT | 85 | GREEN | 31 | No |
| USUALUSDT | 25 | RED | 7 | No |
| USUSDT | 12 | RED | 24 | No |
| VANAUSDT | 69 | RED | 8 | No |
| VELVETUSDT | 28 | RED | 33 | No |
| VETUSDT | 62 | GREEN | 21 | No |
| VIRTUALUSDT | 85 | GREEN | 24 | No |
| VTHOUSDT | 47 | GREEN | 18 | No |
| VVVUSDT | 85 | GREEN | 32 | No |
| WAXPUSDT | 10 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 55 | RED | 11 | No |
| WIFUSDT | 85 | GREEN | 28 | No |
| WLDUSDT | 85 | GREEN | 30 | No |
| WLFIUSDT | 85 | GREEN | 22 | No |
| WOOUSDT | 38 | RED | 18 | No |
| WUSDT | 79 | GREEN | 33 | No |
| XAIUSDT | 10 | RED | 24 | No |
| XANUSDT | 26 | GREEN | 5 | No |
| XLMUSDT | 85 | GREEN | 33 | No |
| XMRUSDT | 85 | RED | 28 | No |
| XPINUSDT | 13 | GREEN | 12 | No |
| XPLUSDT | 85 | GREEN | 28 | No |
| XRPUSDT | 85 | GREEN | 38 | No |
| XTZUSDT | 35 | RED | 18 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 12 | RED | 20 | No |
| ZAMAUSDT | 61 | GREEN | 27 | No |
| ZBTUSDT | 34 | RED | 2 | No |
| ZECUSDT | 85 | GREEN | 32 | No |
| ZENUSDT | 60 | GREEN | 28 | No |
| ZESTUSDT | 37 | RED | 10 | No |
| ZETAUSDT | 83 | GREEN | 14 | No |
| ZILUSDT | 67 | GREEN | 23 | No |
| ZKCUSDT | 24 | RED | 4 | No |
| ZKPUSDT | 7 | RED | 2 | No |
| ZKUSDT | 85 | GREEN | 27 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 85 | GREEN | 32 | No |
| ZRXUSDT | 10 | GREEN | 27 | No |
| 牛来USDT | 79 | GREEN | 13 | No |
| 龙虾USDT | 80 | GREEN | 11 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4550 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 16 | 1502 |
| $100m+ 24h futures turnover | 5 | 402 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6889; negative outcomes: 16236; flat: 0
- Win rate among scored outcomes: 29.8%
- Gross positive outcomes: 24019.342734 USDT
- Gross negative outcomes: 60226.220395 USDT
- Total estimated net after trading fees: -36206.877661 USDT
- Profit factor (gross gains / gross losses): 0.399
- Average winning outcome: 3.486623 USDT
- Average losing outcome: -3.709425 USDT
- Mean estimated net result: -27.54 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2884 | 723 | 2161 | -35.78 |
| breakout | 2970 | 1009 | 1961 | -19.78 |
| ema_volume | 17271 | 5157 | 12114 | -27.50 |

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
