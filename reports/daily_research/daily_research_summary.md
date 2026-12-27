# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-26T22:55:38.857734+00:00
- Session ended UTC: not recorded
- Collector cycles: 131
- Distinct symbols observed: 226
- Current Bitget turnover-watchlist contracts: 114
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2433
- Watch-only RSI conditions (no entry): 5874
- Two-snapshot order-book shadow outcomes: 21693
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 19

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 823
- Breakout-based trend starts found: 12678 (LONG: 6410; SHORT: 6268)
- Average direction-matching candle share in first hour: 23.2%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 823
- Complete trend events with early-window measurements: 12678

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12678 | 38.3% | 5702/12678 (45.0%) | -0.0290% |
| 10 | 12678 | 30.1% | 5766/12678 (45.5%) | -0.0180% |
| 15 | 12678 | 27.4% | 5793/12678 (45.7%) | -0.0169% |
| 20 | 12678 | 26.0% | 5745/12678 (45.3%) | -0.0233% |
| 30 | 12678 | 24.7% | 5722/12678 (45.1%) | -0.0090% |
| 60 | 12678 | 23.2% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 203
- LONG/SHORT ignition candidates (score at least 4/7): 16
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| PROMUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.4564% | -0.4636% | -0.2107% | 0.47x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ZROUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4052% | 0.2914% | 0.26% | 0.183x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CFXUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2351% | -0.2351% | -0.4375% | 4.394x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| OGNUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5441% | 0.3016% | -0.3078% | 6.853x | 1/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MAGMAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 5.5579% | 4.1398% | 1.3222% | 19.109x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| TAOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3818% | 0.5353% | 0.6765% | 0.816x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| STRKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4782% | 0.7736% | 1.1516% | 1.865x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| XMRUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1973% | 0.7029% | 0.7308% | 0.993x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4915% | -0.6638% | -0.6027% | 8.056x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| JOEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4667% | -0.7563% | -0.9889% | 1.817x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| WUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1093% | -0.1717% | 0.3753% | 0.931x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8414% | 2.4853% | 4.9313% | 42.756x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| DIAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4181% | -0.4181% | -0.3553% | 0.381x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| AAVEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.021% | -0.4593% | -0.5477% | 1.617x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| BEATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.2752% | 2.1153% | -1.1796% | 0.471x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| FRAXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2374% | 0.8847% | 1.3945% | 0.374x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| NOTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1378% | -0.5148% | -0.4495% | 2.856x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| SUPERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2% | 1.0081% | -0.0169% | 24.261x | 1/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| IRYSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.2933% | 0.3634% | 2.799x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WLFIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1524% | -0.4559% | -0.5815% | 3.876x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| CKBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0783% | -0.5456% | 0.9289% | 11.573x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ALLOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -1.4299% | -0.3558% | 1.1291% | 5.996x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0379% | 0.4189% | 0.4995% | 1.758x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ROBOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2315% | -0.4236% | 0.0715% | 2.512x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EDGEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2997% | -0.7669% | -0.7804% | 1.799x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| LSKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1723% | -0.3439% | unavailable | 148.684x | 1/2 | OI_HISTORY_UNAVAILABLE |
| UAIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.9206% | 0.9894% | 0.9762% | 5.984x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUSTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1971% | -0.2586% | 0.0863% | 15.813x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.337% | -0.2474% | 0.2614% | 1.365x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HOLOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4389% | -0.2638% | 1.4788% | 0.024x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LPTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4274% | -0.4274% | unavailable | Nonex | 0/1 | OI_HISTORY_UNAVAILABLE |
| MUBARAKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3874% | -0.1553% | -0.3049% | 25.354x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| SKYAIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.572% | -0.8425% | -0.2126% | 1.794x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| MOVEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6262% | -0.1863% | -0.614% | 0.576x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SUIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0521% | -0.2599% | -0.1247% | 0.497x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| ENAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0845% | -0.3212% | -0.6339% | 2.177x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| GWEIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6146% | 1.1743% | 0.6462% | 0.11x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.0567% | -1.6528% | -1.9454% | 5.787x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| UNIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0213% | -0.466% | 0.2829% | 0.525x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| RECALLUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1804% | 0.6647% | 0.8287% | 0.045x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| SKYAIUSDT | LONG | 2026-12-25 02:00 | 42 | 18 | 0 | 42 / 60 | 70.0% | 20.0709%
| INITUSDT | LONG | 2026-12-26 16:42 | 41 | 19 | 0 | 41 / 60 | 68.33% | 8.9418%
| CAPUSDT | LONG | 2026-12-24 18:09 | 40 | 18 | 2 | 40 / 60 | 66.67% | 2.4931%
| USELESSUSDT | LONG | 2026-12-25 17:59 | 40 | 17 | 3 | 40 / 60 | 66.67% | 6.2795%
| BTWUSDT | SHORT | 2026-12-24 02:27 | 21 | 39 | 0 | 39 / 60 | 65.0% | 7.1604%
| ARBUSDT | LONG | 2026-12-24 07:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 4.1864%
| SENTUSDT | LONG | 2026-12-24 07:17 | 39 | 14 | 7 | 39 / 60 | 65.0% | 2.6843%
| PEPEUSDT | LONG | 2026-12-25 09:39 | 39 | 19 | 2 | 39 / 60 | 65.0% | 2.5907%
| EVAAUSDT | LONG | 2026-12-26 11:31 | 39 | 19 | 2 | 39 / 60 | 65.0% | 1.5837%
| SKYAIUSDT | SHORT | 2026-12-24 19:27 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.1424%
| SKYAIUSDT | SHORT | 2026-12-24 20:50 | 21 | 38 | 1 | 38 / 60 | 63.33% | 0.2237%
| QUSDT | LONG | 2026-12-24 04:25 | 38 | 21 | 1 | 38 / 60 | 63.33% | 0.8881%
| FIGHTUSDT | SHORT | 2026-12-24 17:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 4.2019%
| SUPERUSDT | LONG | 2026-12-25 05:34 | 38 | 19 | 3 | 38 / 60 | 63.33% | 18.4267%
| BIRBUSDT | LONG | 2026-12-25 14:41 | 38 | 22 | 0 | 38 / 60 | 63.33% | -1.1274%
| FIGHTUSDT | SHORT | 2026-12-25 06:32 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.8125%
| XMRUSDT | LONG | 2026-12-25 21:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 3.0373%
| TAOUSDT | LONG | 2026-12-26 18:23 | 38 | 22 | 0 | 38 / 60 | 63.33% | 5.287%
| MEUSDT | LONG | 2026-12-26 01:08 | 38 | 19 | 3 | 38 / 60 | 63.33% | 4.2949%
| FRAXUSDT | LONG | 2026-12-26 15:25 | 38 | 19 | 3 | 38 / 60 | 63.33% | 1.3834%
| MMTUSDT | LONG | 2026-12-24 01:00 | 37 | 17 | 6 | 37 / 60 | 61.67% | 4.2272%
| ICNTUSDT | SHORT | 2026-12-24 09:44 | 22 | 37 | 1 | 37 / 60 | 61.67% | 6.8037%
| OPGUSDT | LONG | 2026-12-24 13:18 | 37 | 20 | 3 | 37 / 60 | 61.67% | 9.621%
| SKYAIUSDT | SHORT | 2026-12-25 15:21 | 23 | 37 | 0 | 37 / 60 | 61.67% | 10.2634%
| HYPEUSDT | SHORT | 2026-12-25 06:50 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.5975%
| GWEIUSDT | LONG | 2026-12-25 15:32 | 37 | 16 | 7 | 37 / 60 | 61.67% | 7.5338%
| PONSUSDT | LONG | 2026-12-25 05:45 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.388%
| BTCUSDT | SHORT | 2026-12-26 21:19 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.1584%
| IDOLUSDT | LONG | 2026-12-26 19:16 | 37 | 21 | 2 | 37 / 60 | 61.67% | 5.9579%
| PIEVERSEUSDT | LONG | 2026-12-26 15:17 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.9693%
| FIGHTUSDT | SHORT | 2026-12-26 10:25 | 22 | 37 | 1 | 37 / 60 | 61.67% | 0.8454%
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
| SOLUSDT | SHORT | 2026-12-26 00:04 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.1193%
| TAOUSDT | SHORT | 2026-12-26 03:56 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.7617%
| IDOLUSDT | LONG | 2026-12-26 06:52 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.6828%
| ETHUSDT | LONG | 2026-12-24 15:08 | 35 | 25 | 0 | 35 / 60 | 58.33% | -0.9378%
| ZECUSDT | LONG | 2026-12-24 13:22 | 35 | 25 | 0 | 35 / 60 | 58.33% | -0.2858%
| SOLUSDT | LONG | 2026-12-24 05:15 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.6479%
| DIAUSDT | LONG | 2026-12-24 00:55 | 35 | 24 | 1 | 35 / 60 | 58.33% | 5.7128%
| HOMEUSDT | LONG | 2026-12-24 03:31 | 35 | 25 | 0 | 35 / 60 | 58.33% | -0.7407%
| BTWUSDT | LONG | 2026-12-24 00:56 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.942%
| STRKUSDT | LONG | 2026-12-24 14:43 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.7911%
| STRKUSDT | LONG | 2026-12-24 16:19 | 35 | 25 | 0 | 35 / 60 | 58.33% | 3.1894%
| INITUSDT | SHORT | 2026-12-24 02:57 | 25 | 35 | 0 | 35 / 60 | 58.33% | -2.1957%
| OUSDT | SHORT | 2026-12-24 02:21 | 21 | 35 | 4 | 35 / 60 | 58.33% | 5.1627%
| OUSDT | LONG | 2026-12-24 16:06 | 35 | 23 | 2 | 35 / 60 | 58.33% | 1.85%
| PEPEUSDT | LONG | 2026-12-24 05:25 | 35 | 25 | 0 | 35 / 60 | 58.33% | -0.0714%
| WLDUSDT | LONG | 2026-12-24 08:53 | 35 | 18 | 7 | 35 / 60 | 58.33% | 0.4178%
| RIVERUSDT | LONG | 2026-12-24 14:53 | 35 | 23 | 2 | 35 / 60 | 58.33% | 5.9447%
| BNBUSDT | LONG | 2026-12-24 08:02 | 35 | 23 | 2 | 35 / 60 | 58.33% | 0.5912%
| FRAXUSDT | LONG | 2026-12-24 03:11 | 35 | 24 | 1 | 35 / 60 | 58.33% | 1.3261%
| XLMUSDT | LONG | 2026-12-24 14:10 | 35 | 23 | 2 | 35 / 60 | 58.33% | 2.5634%
| PIEVERSEUSDT | SHORT | 2026-12-24 19:29 | 24 | 35 | 1 | 35 / 60 | 58.33% | 0.5403%
| PIEVERSEUSDT | SHORT | 2026-12-24 20:32 | 24 | 35 | 1 | 35 / 60 | 58.33% | 1.1042%
| PONSUSDT | LONG | 2026-12-24 08:52 | 35 | 24 | 1 | 35 / 60 | 58.33% | 3.2653%
| ALLOUSDT | SHORT | 2026-12-24 12:09 | 19 | 35 | 6 | 35 / 60 | 58.33% | 4.2049%
| ALLOUSDT | LONG | 2026-12-24 17:13 | 35 | 24 | 1 | 35 / 60 | 58.33% | 4.7076%
| ZROUSDT | SHORT | 2026-12-24 17:47 | 24 | 35 | 1 | 35 / 60 | 58.33% | 4.2363%
| SKYAIUSDT | LONG | 2026-12-25 10:03 | 35 | 25 | 0 | 35 / 60 | 58.33% | 6.2063%
| BTWUSDT | LONG | 2026-12-25 15:14 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.744%
| ENAUSDT | LONG | 2026-12-25 21:01 | 35 | 23 | 2 | 35 / 60 | 58.33% | 1.1552%
| EVAAUSDT | LONG | 2026-12-25 06:52 | 35 | 24 | 1 | 35 / 60 | 58.33% | 4.8222%
| EVAAUSDT | LONG | 2026-12-25 12:54 | 35 | 25 | 0 | 35 / 60 | 58.33% | -1.6115%
| SUIUSDT | LONG | 2026-12-25 07:51 | 35 | 21 | 4 | 35 / 60 | 58.33% | 0.3378%
| INITUSDT | LONG | 2026-12-25 09:30 | 35 | 24 | 1 | 35 / 60 | 58.33% | 2.698%
| ARBUSDT | LONG | 2026-12-25 21:22 | 35 | 24 | 1 | 35 / 60 | 58.33% | 1.5509%
| PIEVERSEUSDT | LONG | 2026-12-25 08:37 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.8068%
| ETHUSDT | LONG | 2026-12-26 07:11 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.5896%
| ZECUSDT | SHORT | 2026-12-26 02:39 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.6423%
| SOLUSDT | SHORT | 2026-12-26 02:39 | 23 | 35 | 2 | 35 / 60 | 58.33% | 0.9818%
| SOLUSDT | SHORT | 2026-12-26 19:06 | 23 | 35 | 2 | 35 / 60 | 58.33% | -0.2025%
| MOVEUSDT | SHORT | 2026-12-26 20:34 | 21 | 35 | 4 | 35 / 60 | 58.33% | 0.8703%
| HYPEUSDT | SHORT | 2026-12-26 03:55 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.3176%
| HYPEUSDT | LONG | 2026-12-26 13:31 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.0129%
| HOMEUSDT | SHORT | 2026-12-26 00:08 | 24 | 35 | 1 | 35 / 60 | 58.33% | 2.2377%
| TAOUSDT | LONG | 2026-12-26 00:32 | 35 | 25 | 0 | 35 / 60 | 58.33% | 2.4662%
| TAOUSDT | LONG | 2026-12-26 13:03 | 35 | 24 | 1 | 35 / 60 | 58.33% | 1.2841%
| CATIUSDT | SHORT | 2026-12-26 13:41 | 24 | 35 | 1 | 35 / 60 | 58.33% | 2.6824%
| IDOLUSDT | SHORT | 2026-12-26 15:35 | 24 | 35 | 1 | 35 / 60 | 58.33% | 12.9106%
| RIVERUSDT | SHORT | 2026-12-26 18:31 | 24 | 35 | 1 | 35 / 60 | 58.33% | 1.2872%
| CHIPUSDT | LONG | 2026-12-26 12:37 | 35 | 24 | 1 | 35 / 60 | 58.33% | 1.5655%
| IDOLUSDT | SHORT | 2026-12-23 08:06 | 19 | 34 | 7 | 34 / 60 | 56.67% | 4.0404%
| ZECUSDT | LONG | 2026-12-24 04:14 | 34 | 26 | 0 | 34 / 60 | 56.67% | 1.3921%
| ZECUSDT | LONG | 2026-12-24 14:45 | 34 | 25 | 1 | 34 / 60 | 56.67% | 0.5085%
| ZECUSDT | SHORT | 2026-12-24 19:30 | 26 | 34 | 0 | 34 / 60 | 56.67% | 0.4183%
| SKYAIUSDT | SHORT | 2026-12-24 10:10 | 26 | 34 | 0 | 34 / 60 | 56.67% | 4.5348%
| HYPEUSDT | SHORT | 2026-12-24 17:45 | 25 | 34 | 1 | 34 / 60 | 56.67% | 1.2993%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 27 | RED | 17 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 86 | GREEN | 5 | No |
| 1000SATSUSDT | 61 | GREEN | 3 | No |
| 1000XECUSDT | 21 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 10 | GREEN | 4 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 86 | GREEN | 28 | No |
| ACEUSDT | 16 | GREEN | 16 | No |
| ACHUSDT | 5 | GREEN | 9 | No |
| ACTUSDT | 36 | GREEN | 20 | No |
| ACUUSDT | 1 | RED | 12 | No |
| ADAUSDT | 86 | GREEN | 19 | No |
| AEONUSDT | 46 | GREEN | 8 | No |
| AEROUSDT | 86 | RED | 8 | No |
| AEVOUSDT | 26 | RED | 4 | No |
| AGLDUSDT | 3 | RED | 9 | No |
| AIOUSDT | 10 | GREEN | 10 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 86 | RED | 17 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 86 | GREEN | 26 | No |
| ALLOUSDT | 86 | GREEN | 6 | No |
| ALTUSDT | 3 | RED | 8 | No |
| AMDLUSDT | 62 | GREEN | 16 | No |
| ANIMEUSDT | 9 | GREEN | 13 | No |
| APEUSDT | 36 | RED | 14 | No |
| API3USDT | 14 | GREEN | 25 | No |
| APRUSDT | 72 | GREEN | 9 | No |
| APTUSDT | 86 | GREEN | 14 | No |
| ARBUSDT | 86 | GREEN | 23 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 46 | GREEN | 10 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 35 | GREEN | 2 | Yes |
| ARUSDT | 79 | GREEN | 12 | No |
| ARXUSDT | 71 | GREEN | 8 | No |
| ASTERUSDT | 86 | GREEN | 9 | No |
| ATHUSDT | 10 | GREEN | 5 | No |
| ATOMUSDT | 86 | GREEN | 15 | No |
| ATUSDT | 69 | RED | 16 | No |
| AUCTIONUSDT | 22 | GREEN | 2 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 86 | GREEN | 24 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 24 | GREEN | 11 | No |
| AXISUSDT | 63 | RED | 9 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 32 | GREEN | 2 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 49 | GREEN | 6 | No |
| BABYUSDT | 47 | RED | 4 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 65 | GREEN | 5 | No |
| BANUSDT | 57 | GREEN | 2 | No |
| BARDUSDT | 69 | RED | 6 | No |
| BASEDUSDT | 62 | GREEN | 8 | No |
| BATUSDT | 56 | GREEN | 4 | No |
| BBUSDT | 25 | GREEN | 10 | No |
| BCHUSDT | 86 | GREEN | 32 | No |
| BEAMUSDT | 77 | RED | 2 | No |
| BEATUSDT | 79 | GREEN | 29 | No |
| BERAUSDT | 55 | RED | 3 | No |
| BGBUSDT | 86 | GREEN | 10 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 53 | RED | 3 | No |
| BILLUSDT | 71 | GREEN | 5 | No |
| BIOUSDT | 54 | GREEN | 19 | No |
| BIRBUSDT | 78 | RED | 20 | No |
| BLESSUSDT | 86 | GREEN | 31 | No |
| BLURUSDT | 23 | GREEN | 3 | No |
| BNBUSDT | 86 | GREEN | 31 | No |
| BOMEUSDT | 35 | GREEN | 6 | No |
| BREVUSDT | 27 | RED | 5 | No |
| BRUSDT | 70 | RED | 15 | No |
| BSBUSDT | 81 | GREEN | 11 | No |
| BSVUSDT | 47 | GREEN | 3 | No |
| BTCUSDT | 86 | GREEN | 34 | No |
| BTWUSDT | 86 | RED | 35 | Yes |
| BUSDT | 10 | GREEN | 6 | No |
| CAKEUSDT | 23 | RED | 4 | No |
| CAPUSDT | 75 | GREEN | 19 | Yes |
| CATIUSDT | 20 | RED | 33 | No |
| CCUSDT | 31 | RED | 7 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CFGUSDT | 84 | GREEN | 2 | No |
| CFXUSDT | 75 | GREEN | 6 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 84 | GREEN | 21 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 86 | GREEN | 7 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 37 | RED | 8 | No |
| COAIUSDT | 20 | RED | 11 | No |
| COMPUSDT | 78 | RED | 3 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 10 | RED | 5 | No |
| CPUSDT | 58 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 49 | RED | 2 | No |
| CRVUSDT | 86 | GREEN | 15 | No |
| CTRUSDT | 17 | GREEN | 8 | No |
| CTUSDT | 86 | RED | 10 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 62 | GREEN | 10 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 86 | GREEN | 5 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 20 | RED | 6 | No |
| DEXEUSDT | 30 | GREEN | 7 | No |
| DGAIUSDT | 28 | GREEN | 7 | No |
| DIAUSDT | 25 | GREEN | 15 | No |
| DOGEUSDT | 86 | GREEN | 25 | No |
| DOGSUSDT | 23 | GREEN | 6 | No |
| DOODUSDT | 21 | GREEN | 10 | No |
| DOSUSDT | 44 | GREEN | 33 | No |
| DOTUSDT | 86 | GREEN | 9 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 47 | RED | 27 | No |
| EDGEUSDT | 69 | RED | 6 | No |
| EGLDUSDT | 69 | RED | 7 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 72 | RED | 5 | No |
| ELICEUSDT | 30 | GREEN | 3 | No |
| ELSAUSDT | 56 | GREEN | 8 | Yes |
| ENAUSDT | 86 | GREEN | 35 | No |
| ENSOUSDT | 20 | RED | 8 | No |
| ENSUSDT | 68 | GREEN | 3 | No |
| ERAUSDT | 47 | GREEN | 3 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 86 | RED | 8 | No |
| ETHFIUSDT | 86 | GREEN | 5 | No |
| ETHUSDT | 86 | GREEN | 31 | No |
| EULUSDT | 71 | RED | 10 | No |
| EURUSDUSDT | 17 | RED | 7 | No |
| EVAAUSDT | 86 | GREEN | 26 | No |
| FARTCOINUSDT | 86 | GREEN | 16 | No |
| FETUSDT | 86 | GREEN | 19 | No |
| FFUSDT | 87 | GREEN | 4 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 86 | GREEN | 22 | No |
| FILUSDT | 86 | RED | 15 | No |
| FLOCKUSDT | 12 | GREEN | 3 | No |
| FLOKIUSDT | 77 | RED | 15 | No |
| FLUIDUSDT | 20 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 37 | RED | 8 | No |
| FOLKSUSDT | 33 | GREEN | 3 | No |
| FORMUSDT | 44 | RED | 8 | No |
| FRAXUSDT | 60 | GREEN | 24 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 86 | GREEN | 2 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 40 | GREEN | 6 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 50 | GREEN | 3 | No |
| GRAMUSDT | 86 | RED | 8 | No |
| GRASSUSDT | 86 | GREEN | 11 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 31 | RED | 9 | No |
| GRVTUSDT | 62 | GREEN | 6 | No |
| GUSDT | 46 | GREEN | 7 | No |
| GWEIUSDT | 81 | RED | 19 | No |
| HAEDALUSDT | 33 | GREEN | 12 | No |
| HBARUSDT | 86 | GREEN | 13 | No |
| HOLOUSDT | 7 | GREEN | 14 | No |
| HOMEUSDT | 51 | GREEN | 31 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HUMAUSDT | 21 | GREEN | 15 | No |
| HUSDT | 37 | GREEN | 11 | No |
| HYPERUSDT | 5 | RED | 30 | No |
| HYPEUSDT | 86 | RED | 31 | No |
| ICNTUSDT | 86 | RED | 29 | No |
| ICPUSDT | 86 | RED | 9 | No |
| IDOLUSDT | 86 | GREEN | 29 | No |
| IDUSDT | 10 | RED | 19 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 26 | RED | 7 | No |
| INITUSDT | 86 | RED | 32 | Yes |
| INJUSDT | 86 | GREEN | 23 | No |
| INUSDT | 40 | GREEN | 23 | No |
| INXUSDT | 11 | RED | 4 | No |
| IOSTUSDT | 17 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 57 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 58 | RED | 7 | No |
| JASMYUSDT | 67 | GREEN | 0 | No |
| JCTUSDT | 81 | GREEN | 9 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JOEUSDT | 45 | RED | 5 | No |
| JSTUSDT | 55 | GREEN | 11 | No |
| JTOUSDT | 86 | RED | 13 | No |
| JUPUSDT | 86 | GREEN | 10 | No |
| KAIAUSDT | 73 | RED | 3 | No |
| KAITOUSDT | 65 | GREEN | 13 | No |
| KASUSDT | 86 | GREEN | 9 | No |
| KATUSDT | 29 | GREEN | 13 | No |
| KAVAUSDT | 58 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 35 | GREEN | 3 | No |
| KITEUSDT | 79 | RED | 6 | No |
| KMNOUSDT | 20 | RED | 4 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 81 | GREEN | 8 | No |
| LAUSDT | 21 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 86 | RED | 4 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 86 | GREEN | 26 | No |
| LISTAUSDT | 62 | RED | 3 | No |
| LITUSDT | 86 | RED | 11 | No |
| LPTUSDT | 41 | GREEN | 3 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 73 | GREEN | 2 | No |
| LTCUSDT | 86 | GREEN | 19 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 20 | GREEN | 13 | No |
| LYNUSDT | 13 | GREEN | 31 | No |
| MAGICUSDT | 45 | GREEN | 4 | No |
| MAGMAUSDT | 77 | RED | 9 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 76 | GREEN | 11 | No |
| MARSCOINUSDT | 86 | GREEN | 4 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 65 | RED | 9 | No |
| MEMEUSDT | 74 | GREEN | 24 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 7 | RED | 6 | No |
| METUSDT | 64 | RED | 15 | No |
| MEUSDT | 32 | GREEN | 29 | No |
| MEWUSDT | 10 | RED | 10 | No |
| MINAUSDT | 32 | RED | 6 | No |
| MIRAUSDT | 53 | GREEN | 23 | No |
| MMTUSDT | 86 | GREEN | 21 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 86 | GREEN | 13 | No |
| MOODENGUSDT | 24 | GREEN | 12 | No |
| MORPHOUSDT | 86 | GREEN | 8 | No |
| MOVEUSDT | 34 | RED | 30 | No |
| MOVRUSDT | 16 | RED | 20 | No |
| MUBARAKUSDT | 82 | RED | 6 | No |
| MUSDT | 49 | RED | 9 | No |
| MYXUSDT | 30 | GREEN | 5 | No |
| NAORISUSDT | 55 | GREEN | 7 | No |
| NEARUSDT | 86 | GREEN | 31 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 55 | RED | 3 | No |
| NEOUSDT | 25 | GREEN | 6 | No |
| NIGHTUSDT | 82 | RED | 9 | No |
| NILUSDT | 13 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 59 | GREEN | 16 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 86 | RED | 20 | No |
| ONEUSDT | 22 | GREEN | 32 | No |
| ONGUSDT | 7 | RED | 15 | No |
| OPGUSDT | 82 | RED | 8 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 86 | GREEN | 25 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 22 | RED | 1 | No |
| ORDIUSDT | 71 | RED | 13 | No |
| OUSDT | 86 | GREEN | 27 | Yes |
| PARTIUSDT | 58 | GREEN | 0 | No |
| PBRUSDT | 22 | GREEN | 4 | No |
| PENDLEUSDT | 83 | GREEN | 14 | No |
| PENGUUSDT | 86 | GREEN | 19 | No |
| PEOPLEUSDT | 45 | GREEN | 5 | No |
| PEPEUSDT | 86 | RED | 31 | Yes |
| PHAUSDT | 35 | GREEN | 5 | No |
| PIEVERSEUSDT | 86 | RED | 33 | No |
| PIPPINUSDT | 10 | RED | 14 | No |
| PIUSDT | 86 | RED | 16 | No |
| PIXELUSDT | 24 | RED | 20 | No |
| PLUMEUSDT | 58 | RED | 9 | No |
| PNUTUSDT | 13 | RED | 28 | No |
| POLUSDT | 83 | GREEN | 9 | No |
| POLYXUSDT | 20 | RED | 13 | No |
| PONSUSDT | 86 | GREEN | 28 | No |
| POPCATUSDT | 6 | RED | 28 | No |
| POWERUSDT | 87 | GREEN | 27 | No |
| POWRUSDT | 20 | GREEN | 10 | No |
| PRLUSDT | 22 | RED | 3 | No |
| PROMUSDT | 83 | RED | 6 | No |
| PROSUSDT | 72 | RED | 12 | No |
| PROVEUSDT | 17 | GREEN | 1 | No |
| PUMPUSDT | 86 | GREEN | 24 | No |
| PYTHUSDT | 86 | RED | 8 | No |
| QNTUSDT | 86 | GREEN | 10 | No |
| QUSDT | 59 | GREEN | 12 | No |
| RAREUSDT | 20 | RED | 4 | No |
| RAVEUSDT | 74 | GREEN | 27 | No |
| RAYUSDT | 86 | RED | 8 | No |
| RECALLUSDT | 27 | GREEN | 9 | No |
| REDUSDT | 35 | RED | 3 | No |
| RENDERUSDT | 86 | RED | 12 | No |
| RESOLVUSDT | 62 | GREEN | 3 | No |
| REUSDT | 51 | RED | 1 | No |
| REZUSDT | 25 | GREEN | 15 | No |
| RIVERUSDT | 86 | RED | 32 | No |
| ROBOUSDT | 50 | RED | 8 | No |
| RUNEUSDT | 86 | GREEN | 9 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAHARAUSDT | 31 | GREEN | 9 | No |
| SANDUSDT | 86 | RED | 12 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 79 | GREEN | 11 | No |
| SEIUSDT | 86 | GREEN | 3 | No |
| SENTUSDT | 80 | RED | 10 | No |
| SHELLUSDT | 55 | RED | 7 | No |
| SHIBUSDT | 86 | RED | 15 | No |
| SIRENUSDT | 69 | GREEN | 4 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 86 | RED | 37 | No |
| SKYUSDT | 79 | GREEN | 8 | No |
| SLXUSDT | 12 | GREEN | 10 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 86 | GREEN | 30 | No |
| SOMIUSDT | 46 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 48 | GREEN | 5 | No |
| SOPHUSDT | 7 | RED | 8 | No |
| SPACEUSDT | 38 | RED | 4 | No |
| SPKUSDT | 54 | GREEN | 8 | No |
| SPXUSDT | 35 | GREEN | 3 | No |
| SQDUSDT | 21 | RED | 5 | No |
| SSVUSDT | 17 | GREEN | 8 | No |
| STABLEUSDT | 17 | GREEN | 17 | No |
| STONKUSDT | 73 | RED | 5 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 86 | RED | 29 | Yes |
| STXUSDT | 86 | RED | 8 | No |
| SUIUSDT | 86 | GREEN | 27 | No |
| SUPERUSDT | 15 | GREEN | 14 | No |
| SUSDT | 23 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 8 | No |
| SYNUSDT | 60 | GREEN | 11 | No |
| SYRUPUSDT | 36 | GREEN | 3 | No |
| TAGUSDT | 70 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 86 | GREEN | 30 | No |
| THETAUSDT | 28 | GREEN | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 86 | RED | 10 | No |
| TLMUSDT | 27 | RED | 9 | No |
| TNSRUSDT | 34 | GREEN | 8 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 37 | GREEN | 1 | No |
| TRBUSDT | 68 | RED | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 20 | RED | 7 | No |
| TRUMPUSDT | 86 | GREEN | 21 | No |
| TRUSTUSDT | 74 | RED | 13 | No |
| TRXUSDT | 86 | RED | 6 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 10 | GREEN | 10 | No |
| TUTUSDT | 15 | RED | 5 | No |
| UAIUSDT | 67 | GREEN | 2 | No |
| UBUSDT | 53 | GREEN | 13 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 85 | GREEN | 8 | No |
| UNIUSDT | 86 | GREEN | 28 | No |
| USDBRLUSDT | 15 | RED | 4 | No |
| USDJPYUSDT | 18 | RED | 3 | No |
| USELESSUSDT | 86 | RED | 21 | No |
| USUALUSDT | 25 | RED | 7 | No |
| USUSDT | 9 | GREEN | 7 | No |
| VANAUSDT | 76 | GREEN | 5 | No |
| VELVETUSDT | 33 | RED | 10 | No |
| VETUSDT | 55 | RED | 11 | No |
| VIRTUALUSDT | 86 | RED | 6 | No |
| VTHOUSDT | 30 | RED | 7 | No |
| VVVUSDT | 86 | RED | 16 | No |
| WAXPUSDT | 11 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 48 | GREEN | 5 | No |
| WIFUSDT | 86 | GREEN | 10 | No |
| WLDUSDT | 86 | RED | 21 | No |
| WLFIUSDT | 86 | RED | 4 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 69 | GREEN | 30 | No |
| XANUSDT | 43 | GREEN | 5 | No |
| XLMUSDT | 86 | RED | 25 | No |
| XMRUSDT | 86 | RED | 24 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 86 | GREEN | 16 | No |
| XRPUSDT | 86 | GREEN | 27 | No |
| XTZUSDT | 36 | RED | 18 | No |
| XVGUSDT | 25 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 62 | GREEN | 21 | No |
| ZBTUSDT | 34 | RED | 2 | No |
| ZECUSDT | 86 | GREEN | 36 | No |
| ZENUSDT | 69 | GREEN | 6 | No |
| ZESTUSDT | 43 | RED | 10 | No |
| ZETAUSDT | 91 | RED | 5 | No |
| ZILUSDT | 50 | GREEN | 13 | No |
| ZKCUSDT | 25 | RED | 4 | No |
| ZKPUSDT | 13 | RED | 2 | No |
| ZKUSDT | 86 | RED | 11 | No |
| ZORAUSDT | 16 | RED | 14 | No |
| ZROUSDT | 86 | GREEN | 13 | No |
| 牛来USDT | 82 | RED | 6 | No |
| 龙虾USDT | 81 | GREEN | 14 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4900 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 12 | 1200 |
| $100m+ 24h futures turnover | 2 | 200 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 4153; negative outcomes: 17540; flat: 0
- Win rate among scored outcomes: 19.1%
- Gross positive outcomes: 11840.706809 USDT
- Gross negative outcomes: 48408.802301 USDT
- Total estimated net after trading fees: -36568.095492 USDT
- Profit factor (gross gains / gross losses): 0.245
- Average winning outcome: 2.851121 USDT
- Average losing outcome: -2.759909 USDT
- Mean estimated net result: -30.09 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2556 | 294 | 2262 | -42.45 |
| breakout | 3603 | 813 | 2790 | -23.71 |
| ema_volume | 15534 | 3046 | 12488 | -29.53 |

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
