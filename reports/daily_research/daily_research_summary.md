# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-31T01:10:45.381351+00:00
- Session ended UTC: not recorded
- Collector cycles: 128
- Distinct symbols observed: 217
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2628
- Watch-only RSI conditions (no entry): 3969
- Two-snapshot order-book shadow outcomes: 23403
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 52
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 14

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 819
- Breakout-based trend starts found: 12675 (LONG: 6280; SHORT: 6395)
- Average direction-matching candle share in first hour: 26.8%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 819
- Complete trend events with early-window measurements: 12675

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12675 | 41.0% | 5808/12675 (45.8%) | 0.0414% |
| 10 | 12675 | 33.3% | 5915/12675 (46.7%) | 0.0428% |
| 15 | 12675 | 30.7% | 5911/12675 (46.6%) | 0.0445% |
| 20 | 12675 | 29.5% | 5918/12675 (46.7%) | 0.0368% |
| 30 | 12675 | 28.0% | 6018/12675 (47.5%) | 0.0505% |
| 60 | 12675 | 26.8% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 200
- LONG/SHORT ignition candidates (score at least 4/7): 39
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| SOLUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1241% | 0.4917% | 0.6418% | 0.639x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3241% | 0.5686% | 0.305% | 0.075x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WIFUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3378% | 0.678% | 0.291% | 0.229x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3008% | 0.6033% | -0.0274% | 20.618x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| TIAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4706% | 0.7075% | 0.0785% | 2.375x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.262% | 0.6134% | 0.694% | 0.395x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HAEDALUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2459% | 0.6169% | 2.0809% | 0.402x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NEARUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5121% | 0.3789% | -0.0226% | 2.604x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| STRKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.2493% | 3.1593% | 2.218% | 4.482x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6076% | 0.7746% | 0.7876% | 0.574x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| OPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3683% | 0.4608% | 0.8488% | 0.152x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AVAXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1412% | 0.4247% | 0.4151% | 0.206x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4505% | 0.5511% | 0.9466% | 1.751x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4232% | -0.6003% | 0.8325% | 0.141x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2762% | 0.554% | 0.3458% | 1.716x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1493% | 0.299% | 0.4131% | 0.545x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| QNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2974% | 1.0356% | 0.397% | 2.457x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RAYUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2734% | 0.6479% | -0.1137% | 1.825x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| METUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3885% | 0.8361% | 0.6219% | 1.393x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.411% | 0.5143% | 0.4153% | 0.37x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5034% | 0.7956% | 0.7166% | 36.862x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TAOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3869% | 0.3675% | 1.5659% | 0.207x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BANANAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2092% | -0.1831% | 0.8646% | 0.384x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| SUIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2656% | 0.5148% | 0.1132% | 1.018x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ADAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3096% | 1.0133% | 0.5148% | 0.799x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.522% | 2.2364% | 1.8158% | 1.938x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PROVEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4386% | -0.5259% | 0.7867% | 0.947x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| APTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2096% | 0.6316% | 0.704% | 0.286x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ONDOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2089% | 0.4187% | 0.0913% | 1.792x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1205% | 0.8493% | 0.7923% | 7.386x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| BIOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5698% | 0.8571% | 0.3142% | 13.145x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KGENUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.2871% | 1.362% | 3.0652% | 1.874x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BEATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1908% | 0.4016% | 0.2524% | 2.331x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUSTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.1176% | 2.2276% | 2.3853% | 2.976x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUMPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3671% | 0.354% | -0.0186% | 5.746x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ZENUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.9804% | 0.9804% | -0.7989% | 0.6x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| FRAXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4665% | 2.0394% | 6.556% | 2.42x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5845% | 0.5565% | -0.0865% | 0.434x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| SOMIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6715% | -0.6715% | 1.1332% | 0.441x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.225% | 0.225% | 0.071% | 3.016x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000000MOGUSDT | 24 | GREEN | 2 | No |
| 1000BONKUSDT | 85 | GREEN | 25 | No |
| 1000SATSUSDT | 40 | GREEN | 3 | No |
| 1000XECUSDT | 10 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 5 | GREEN | 4 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 85 | GREEN | 32 | Yes |
| ACHUSDT | 20 | GREEN | 14 | No |
| ACTUSDT | 25 | GREEN | 18 | No |
| ACUUSDT | 10 | GREEN | 31 | Yes |
| ADAUSDT | 84 | GREEN | 27 | No |
| AEONUSDT | 44 | GREEN | 8 | No |
| AEROUSDT | 85 | GREEN | 33 | No |
| AEVOUSDT | 30 | GREEN | 12 | No |
| AIOUSDT | 25 | RED | 20 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 85 | GREEN | 28 | No |
| AKTUSDT | 15 | RED | 17 | No |
| ALGOUSDT | 84 | GREEN | 30 | No |
| ALLOUSDT | 85 | RED | 21 | No |
| ALTUSDT | 12 | RED | 8 | No |
| AMDLUSDT | 43 | GREEN | 16 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 20 | RED | 10 | No |
| API3USDT | 13 | RED | 10 | No |
| APRUSDT | 73 | GREEN | 27 | No |
| APTUSDT | 85 | GREEN | 30 | No |
| ARBUSDT | 84 | GREEN | 31 | Yes |
| ARCUSDT | 11 | GREEN | 11 | No |
| ARIAUSDT | 40 | RED | 17 | No |
| ARKMUSDT | 10 | RED | 25 | No |
| ARKUSDT | 28 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 22 | GREEN | 2 | Yes |
| ARUSDT | 81 | GREEN | 22 | No |
| ARXUSDT | 70 | RED | 24 | No |
| ASTERUSDT | 85 | GREEN | 9 | No |
| ATHUSDT | 20 | RED | 12 | No |
| ATOMUSDT | 85 | GREEN | 29 | No |
| ATUSDT | 84 | GREEN | 11 | No |
| AUCTIONUSDT | 20 | GREEN | 2 | No |
| AUSDT | 3 | GREEN | 8 | No |
| AVAXUSDT | 85 | GREEN | 31 | No |
| AVNTUSDT | 20 | GREEN | 22 | No |
| AWEUSDT | 23 | GREEN | 11 | No |
| AXISUSDT | 74 | RED | 21 | No |
| AXLUSDT | 25 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| B2USDT | 40 | GREEN | 6 | No |
| BABYUSDT | 45 | GREEN | 8 | No |
| BANANAS31USDT | 8 | GREEN | 17 | No |
| BANANAUSDT | 20 | RED | 32 | No |
| BANKUSDT | 80 | RED | 23 | No |
| BANUSDT | 64 | GREEN | 31 | No |
| BARDUSDT | 85 | GREEN | 30 | No |
| BASEDUSDT | 82 | GREEN | 31 | No |
| BATUSDT | 70 | GREEN | 12 | No |
| BBUSDT | 11 | GREEN | 10 | No |
| BCHUSDT | 85 | GREEN | 31 | No |
| BEAMUSDT | 70 | GREEN | 6 | No |
| BEATUSDT | 78 | GREEN | 31 | No |
| BERAUSDT | 59 | GREEN | 17 | No |
| BGBUSDT | 85 | RED | 20 | No |
| BICOUSDT | 10 | GREEN | 6 | No |
| BIGTIMEUSDT | 58 | GREEN | 17 | No |
| BILLUSDT | 76 | GREEN | 20 | No |
| BIOUSDT | 68 | GREEN | 26 | No |
| BIRBUSDT | 85 | RED | 16 | No |
| BLESSUSDT | 85 | GREEN | 31 | No |
| BLURUSDT | 26 | GREEN | 31 | No |
| BNBUSDT | 85 | GREEN | 32 | No |
| BOMEUSDT | 45 | GREEN | 25 | No |
| BREVUSDT | 40 | GREEN | 12 | No |
| BRUSDT | 66 | GREEN | 4 | No |
| BSBUSDT | 65 | GREEN | 3 | No |
| BSVUSDT | 32 | GREEN | 3 | No |
| BTCUSDT | 84 | GREEN | 34 | No |
| BTWUSDT | 84 | RED | 33 | No |
| CAKEUSDT | 12 | RED | 4 | No |
| CAPUSDT | 85 | RED | 19 | Yes |
| CARVUSDT | 5 | RED | 9 | No |
| CATIUSDT | 40 | GREEN | 20 | No |
| CCUSDT | 50 | GREEN | 12 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CETUSUSDT | 15 | GREEN | 19 | No |
| CFGUSDT | 82 | RED | 15 | No |
| CFXUSDT | 74 | RED | 14 | No |
| CHILLGUYUSDT | 5 | RED | 10 | No |
| CHIPUSDT | 83 | GREEN | 16 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 85 | RED | 17 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 30 | RED | 8 | No |
| COAIUSDT | 20 | RED | 5 | No |
| COMPUSDT | 59 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 25 | GREEN | 19 | No |
| CPUSDT | 38 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 47 | RED | 10 | No |
| CRVUSDT | 85 | GREEN | 24 | No |
| CTRUSDT | 31 | GREEN | 3 | No |
| CTUSDT | 85 | GREEN | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 77 | GREEN | 9 | No |
| DASHUSDT | 85 | RED | 30 | No |
| DATAUSDT | 45 | GREEN | 6 | No |
| DEEPUSDT | 8 | RED | 6 | No |
| DEXEUSDT | 25 | GREEN | 7 | No |
| DGAIUSDT | 26 | GREEN | 7 | No |
| DIAUSDT | 45 | RED | 16 | No |
| DOGEUSDT | 84 | GREEN | 29 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 20 | RED | 8 | No |
| DOSUSDT | 52 | GREEN | 16 | No |
| DOTUSDT | 85 | GREEN | 16 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 60 | RED | 6 | No |
| EDGEUSDT | 81 | GREEN | 20 | No |
| EGLDUSDT | 75 | RED | 23 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 79 | RED | 16 | No |
| ELICEUSDT | 27 | RED | 4 | No |
| ELSAUSDT | 61 | RED | 15 | No |
| ENAUSDT | 84 | GREEN | 34 | No |
| ENJUSDT | 10 | GREEN | 31 | No |
| ENSOUSDT | 25 | GREEN | 9 | No |
| ENSUSDT | 55 | RED | 6 | No |
| ERAUSDT | 41 | GREEN | 9 | No |
| ESPUSDT | 29 | GREEN | 19 | No |
| ETCUSDT | 84 | GREEN | 32 | No |
| ETHFIUSDT | 85 | GREEN | 30 | No |
| ETHUSDT | 84 | GREEN | 32 | No |
| EULUSDT | 70 | GREEN | 33 | No |
| EVAAUSDT | 84 | GREEN | 28 | No |
| FARTCOINUSDT | 85 | GREEN | 29 | No |
| FCXUSDT | 5 | GREEN | 13 | No |
| FETUSDT | 85 | GREEN | 25 | No |
| FFUSDT | 85 | GREEN | 27 | No |
| FIGHTUSDT | 84 | RED | 38 | No |
| FILUSDT | 85 | GREEN | 28 | No |
| FLOCKUSDT | 12 | GREEN | 3 | No |
| FLOKIUSDT | 72 | GREEN | 17 | No |
| FLUIDUSDT | 30 | GREEN | 9 | No |
| FLUXUSDT | 18 | GREEN | 8 | No |
| FOGOUSDT | 57 | GREEN | 13 | No |
| FOLKSUSDT | 35 | GREEN | 15 | No |
| FORMUSDT | 48 | RED | 14 | No |
| FRAXUSDT | 80 | GREEN | 31 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 85 | GREEN | 19 | No |
| GENIUSUSDT | 55 | RED | 4 | No |
| GIGGLEUSDT | 44 | GREEN | 15 | No |
| GMTUSDT | 8 | RED | 5 | No |
| GPSUSDT | 51 | GREEN | 18 | No |
| GRAMUSDT | 85 | GREEN | 19 | No |
| GRASSUSDT | 85 | GREEN | 24 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 25 | RED | 14 | No |
| GRVTUSDT | 51 | GREEN | 12 | No |
| GUSDT | 30 | RED | 9 | No |
| GWEIUSDT | 80 | GREEN | 11 | No |
| HAEDALUSDT | 47 | GREEN | 15 | No |
| HBARUSDT | 85 | GREEN | 35 | No |
| HOLOUSDT | 20 | RED | 21 | No |
| HOMEUSDT | 55 | RED | 32 | No |
| HUMAUSDT | 30 | GREEN | 26 | No |
| HUSDT | 35 | RED | 9 | No |
| HYPERUSDT | 25 | GREEN | 23 | No |
| HYPEUSDT | 84 | GREEN | 31 | No |
| ICNTUSDT | 84 | GREEN | 32 | No |
| ICPUSDT | 85 | GREEN | 26 | No |
| IDOLUSDT | 80 | GREEN | 16 | No |
| IDUSDT | 25 | GREEN | 29 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 15 | RED | 7 | No |
| INITUSDT | 84 | RED | 35 | No |
| INJUSDT | 85 | GREEN | 33 | No |
| INUSDT | 28 | GREEN | 23 | No |
| INXUSDT | 5 | RED | 4 | No |
| IOSTUSDT | 10 | GREEN | 16 | No |
| IOTAUSDT | 10 | GREEN | 16 | No |
| IOTXUSDT | 50 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 65 | GREEN | 17 | No |
| JASMYUSDT | 61 | RED | 12 | No |
| JCTUSDT | 80 | RED | 18 | No |
| JOEUSDT | 44 | RED | 11 | No |
| JSTUSDT | 64 | RED | 15 | No |
| JTOUSDT | 85 | GREEN | 24 | No |
| JUPUSDT | 85 | GREEN | 32 | No |
| KAIAUSDT | 85 | GREEN | 12 | No |
| KAITOUSDT | 64 | GREEN | 18 | No |
| KASUSDT | 85 | GREEN | 28 | No |
| KATUSDT | 30 | GREEN | 14 | No |
| KAVAUSDT | 40 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 55 | GREEN | 31 | No |
| KITEUSDT | 85 | GREEN | 28 | No |
| KMNOUSDT | 45 | GREEN | 26 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 80 | GREEN | 30 | No |
| LAUSDT | 18 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 85 | GREEN | 26 | No |
| LINEAUSDT | 5 | RED | 7 | No |
| LINKUSDT | 85 | GREEN | 36 | No |
| LISTAUSDT | 56 | RED | 4 | No |
| LITUSDT | 85 | GREEN | 30 | No |
| LPTUSDT | 35 | GREEN | 11 | No |
| LQTYUSDT | 1 | GREEN | 2 | No |
| LSKUSDT | 81 | GREEN | 16 | No |
| LTCUSDT | 84 | GREEN | 33 | No |
| LUMIAUSDT | 47 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 20 | RED | 31 | No |
| LYNUSDT | 2 | GREEN | 31 | No |
| MAGICUSDT | 40 | RED | 29 | No |
| MAGMAUSDT | 78 | GREEN | 30 | No |
| MANAUSDT | 10 | GREEN | 11 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 80 | RED | 9 | No |
| MARSCOINUSDT | 85 | GREEN | 30 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 68 | GREEN | 4 | No |
| MEMEUSDT | 77 | RED | 22 | No |
| METISUSDT | 20 | GREEN | 8 | No |
| METUSDT | 63 | GREEN | 29 | No |
| MEUSDT | 37 | GREEN | 12 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 25 | GREEN | 28 | No |
| MIRAUSDT | 68 | GREEN | 15 | No |
| MMTUSDT | 85 | GREEN | 23 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 85 | GREEN | 22 | No |
| MOODENGUSDT | 8 | GREEN | 12 | No |
| MORPHOUSDT | 85 | GREEN | 20 | No |
| MOVEUSDT | 50 | GREEN | 22 | No |
| MOVRUSDT | 1 | RED | 20 | No |
| MUBARAKUSDT | 85 | RED | 24 | No |
| MUSDT | 26 | RED | 9 | No |
| MYXUSDT | 23 | GREEN | 23 | No |
| NAORISUSDT | 57 | GREEN | 7 | No |
| NEARUSDT | 84 | GREEN | 35 | No |
| NEMUSDT | 52 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 83 | GREEN | 31 | No |
| NILUSDT | 15 | RED | 28 | No |
| NMRUSDT | 46 | RED | 17 | No |
| NOTUSDT | 77 | GREEN | 27 | No |
| NTSKUSDT | 45 | RED | 11 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 13 | GREEN | 6 | No |
| ONDOUSDT | 85 | RED | 32 | No |
| ONEUSDT | 15 | GREEN | 32 | No |
| ONGUSDT | 10 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 79 | GREEN | 2 | No |
| OPNUSDT | 15 | RED | 22 | No |
| OPUSDT | 85 | GREEN | 30 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 72 | RED | 5 | No |
| OUSDT | 85 | GREEN | 23 | Yes |
| PARTIUSDT | 60 | RED | 12 | No |
| PBRUSDT | 20 | GREEN | 4 | No |
| PENDLEUSDT | 84 | GREEN | 28 | No |
| PENGUUSDT | 85 | GREEN | 34 | No |
| PEOPLEUSDT | 50 | GREEN | 23 | No |
| PEPEUSDT | 84 | RED | 33 | No |
| PHAUSDT | 51 | GREEN | 17 | No |
| PIEVERSEUSDT | 84 | RED | 34 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 85 | GREEN | 24 | No |
| PIXELUSDT | 30 | GREEN | 2 | No |
| PLUMEUSDT | 66 | GREEN | 21 | No |
| PNUTUSDT | 5 | RED | 28 | No |
| POLUSDT | 84 | RED | 26 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 84 | GREEN | 34 | Yes |
| POPCATUSDT | 10 | RED | 28 | No |
| POWERUSDT | 84 | RED | 28 | No |
| POWRUSDT | 28 | RED | 28 | No |
| PRLUSDT | 40 | RED | 7 | No |
| PROMUSDT | 85 | RED | 17 | No |
| PROSUSDT | 65 | RED | 10 | No |
| PROVEUSDT | 20 | GREEN | 38 | No |
| PUMPUSDT | 85 | RED | 33 | No |
| PYTHUSDT | 85 | GREEN | 22 | No |
| QNTUSDT | 85 | GREEN | 28 | No |
| QUSDT | 59 | RED | 9 | No |
| RAREUSDT | 20 | RED | 4 | No |
| RAVEUSDT | 75 | RED | 20 | No |
| RAYUSDT | 85 | GREEN | 29 | No |
| RECALLUSDT | 40 | GREEN | 21 | No |
| REDUSDT | 45 | GREEN | 29 | No |
| RENDERUSDT | 85 | GREEN | 33 | No |
| RESOLVUSDT | 55 | RED | 14 | No |
| REUSDT | 66 | GREEN | 23 | No |
| REZUSDT | 20 | GREEN | 15 | No |
| RIVERUSDT | 84 | RED | 32 | No |
| ROBOUSDT | 66 | GREEN | 13 | No |
| RUNEUSDT | 85 | RED | 17 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAFEUSDT | 5 | GREEN | 29 | No |
| SAHARAUSDT | 35 | RED | 26 | No |
| SANDUSDT | 80 | RED | 23 | No |
| SAPIENUSDT | 79 | RED | 3 | No |
| SEIUSDT | 85 | GREEN | 28 | No |
| SENTUSDT | 80 | RED | 19 | No |
| SHELLUSDT | 65 | GREEN | 22 | No |
| SHIBUSDT | 85 | GREEN | 28 | No |
| SIRENUSDT | 67 | RED | 10 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 84 | RED | 27 | No |
| SKYUSDT | 79 | RED | 21 | No |
| SLXUSDT | 5 | GREEN | 10 | No |
| SOLUSDT | 84 | GREEN | 34 | No |
| SOMIUSDT | 50 | GREEN | 32 | No |
| SONICUSDT | 14 | GREEN | 6 | No |
| SOONUSDT | 40 | GREEN | 5 | No |
| SPACEUSDT | 38 | GREEN | 6 | No |
| SPKUSDT | 57 | GREEN | 19 | No |
| SPXUSDT | 30 | GREEN | 5 | No |
| SQDUSDT | 15 | RED | 5 | No |
| SSVUSDT | 7 | GREEN | 8 | No |
| STABLEUSDT | 3 | GREEN | 17 | No |
| STONKUSDT | 78 | GREEN | 31 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 84 | RED | 34 | Yes |
| STXUSDT | 85 | GREEN | 28 | No |
| SUIUSDT | 84 | GREEN | 29 | No |
| SUPERUSDT | 30 | GREEN | 21 | No |
| SUSDT | 7 | GREEN | 21 | No |
| SUSHIUSDT | 11 | RED | 8 | No |
| SYNUSDT | 60 | RED | 15 | No |
| SYRUPUSDT | 35 | GREEN | 3 | No |
| TAGUSDT | 55 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 85 | GREEN | 31 | No |
| THETAUSDT | 10 | GREEN | 9 | No |
| THEUSDT | 15 | RED | 13 | No |
| TIAUSDT | 85 | GREEN | 21 | No |
| TLMUSDT | 20 | RED | 9 | No |
| TNSRUSDT | 36 | RED | 18 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 37 | GREEN | 1 | No |
| TRBUSDT | 71 | RED | 17 | No |
| TREEUSDT | 4 | GREEN | 20 | No |
| TRIAUSDT | 15 | RED | 31 | No |
| TRUMPUSDT | 85 | RED | 29 | No |
| TRUSTUSDT | 85 | RED | 29 | No |
| TRXUSDT | 85 | RED | 25 | No |
| TURBOUSDT | 5 | GREEN | 11 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 56 | RED | 6 | No |
| UBUSDT | 45 | RED | 19 | No |
| UMAUSDT | 15 | RED | 9 | No |
| UNITASUSDT | 80 | GREEN | 10 | No |
| UNIUSDT | 84 | GREEN | 34 | No |
| USDJPYUSDT | 36 | GREEN | 1 | No |
| USELESSUSDT | 85 | RED | 28 | No |
| USUALUSDT | 25 | RED | 7 | No |
| USUSDT | 10 | RED | 24 | No |
| VANAUSDT | 65 | RED | 8 | No |
| VELVETUSDT | 26 | RED | 33 | No |
| VETUSDT | 65 | GREEN | 15 | No |
| VIRTUALUSDT | 85 | GREEN | 20 | No |
| VTHOUSDT | 50 | RED | 23 | No |
| VVVUSDT | 85 | GREEN | 30 | No |
| WAXPUSDT | 10 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 54 | RED | 11 | No |
| WIFUSDT | 85 | RED | 26 | No |
| WLDUSDT | 84 | GREEN | 28 | No |
| WLFIUSDT | 85 | GREEN | 20 | No |
| WOOUSDT | 35 | RED | 18 | No |
| WUSDT | 82 | GREEN | 29 | No |
| XAIUSDT | 10 | RED | 24 | No |
| XANUSDT | 26 | GREEN | 5 | No |
| XLMUSDT | 85 | GREEN | 30 | No |
| XMRUSDT | 85 | RED | 27 | No |
| XPINUSDT | 10 | GREEN | 12 | No |
| XPLUSDT | 85 | GREEN | 23 | No |
| XRPUSDT | 84 | GREEN | 36 | No |
| XTZUSDT | 40 | RED | 20 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 15 | RED | 19 | No |
| ZAMAUSDT | 60 | GREEN | 25 | No |
| ZBTUSDT | 32 | RED | 2 | No |
| ZECUSDT | 84 | GREEN | 32 | No |
| ZENUSDT | 60 | GREEN | 26 | No |
| ZESTUSDT | 36 | RED | 10 | No |
| ZETAUSDT | 85 | GREEN | 16 | No |
| ZILUSDT | 70 | GREEN | 21 | No |
| ZKCUSDT | 21 | RED | 4 | No |
| ZKPUSDT | 12 | GREEN | 34 | No |
| ZKUSDT | 85 | GREEN | 26 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 85 | GREEN | 29 | No |
| ZRXUSDT | 10 | GREEN | 27 | No |
| 牛来USDT | 76 | GREEN | 13 | No |
| 龙虾USDT | 80 | RED | 15 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4793 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 16 | 1600 |
| $100m+ 24h futures turnover | 5 | 500 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5932; negative outcomes: 17471; flat: 0
- Win rate among scored outcomes: 25.3%
- Gross positive outcomes: 25499.031179 USDT
- Gross negative outcomes: 68679.130289 USDT
- Total estimated net after trading fees: -43180.099111 USDT
- Profit factor (gross gains / gross losses): 0.371
- Average winning outcome: 4.298555 USDT
- Average losing outcome: -3.931036 USDT
- Mean estimated net result: -32.75 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3513 | 955 | 2558 | -25.63 |
| breakout | 3177 | 623 | 2554 | -42.62 |
| ema_volume | 16713 | 4354 | 12359 | -32.38 |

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
