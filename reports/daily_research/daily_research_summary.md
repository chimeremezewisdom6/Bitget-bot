# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-04T22:30:52.537423+00:00
- Session ended UTC: not recorded
- Collector cycles: 4
- Distinct symbols observed: 291
- Current Bitget turnover-watchlist contracts: 126
- Market observation rows: 6400
- Candidate signals eligible for entry evaluation: 1568
- Watch-only RSI conditions (no entry): 1898
- Two-snapshot order-book shadow outcomes: 11622
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 3321
- Checks meeting 40+ same-colour candles: 2

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 877
- Breakout-based trend starts found: 13778 (LONG: 5790; SHORT: 7988)
- Average direction-matching candle share in first hour: 32.5%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 876
- Complete trend events with early-window measurements: 13702

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 13702 | 45.6% | 7068/13702 (51.6%) | 0.0828% |
| 10 | 13702 | 38.2% | 7138/13702 (52.1%) | 0.1044% |
| 15 | 13702 | 35.7% | 7215/13702 (52.7%) | 0.1109% |
| 20 | 13702 | 34.7% | 7081/13702 (51.7%) | 0.0902% |
| 30 | 13702 | 33.6% | 7012/13702 (51.2%) | 0.0693% |
| 60 | 13702 | 32.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 283
- LONG/SHORT ignition candidates (score at least 4/7): 17
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| CFGUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.929% | -9.4608% | -18.1093% | 18.074x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| BEAMUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -2.6349% | -3.3022% | -0.6908% | 8.612x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| EGLDUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.0086% | -5.8219% | 3.2396% | 0.267x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| FFUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -1.7441% | -2.4747% | -0.0633% | 1.808x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| COWUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.6883% | -7.4777% | -1.6333% | 4.956x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| AXSUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.2104% | -4.6371% | 2.2338% | 0.984x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| TUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4104% | 0.5135% | 0.5026% | 1.028x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ALGOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 2.9074% | 2.2529% | -3.0701% | 0.795x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| CYBERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2845% | 0.4274% | 0.4023% | 2.627x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NIGHTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.2395% | 1.8481% | 1.5597% | 2.01x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CHIPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.6145% | 2.2335% | -2.1924% | 0.176x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| INITUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 2.5042% | 2.2954% | 0.2595% | 0.656x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| USUALUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4409% | 0.7073% | 0.799% | 6.413x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GWEIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5176% | 0.5176% | 0.3106% | 5.329x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARXUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2283% | 0.0866% | 0.2847% | 8.07x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SLXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.695% | 0.9875% | 2.5074% | 0.793x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| STONKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 2.7592% | 5.7871% | 4.0236% | 0.654x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2935% | 4.5383% | 1.392% | 3.043x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2185% | 4.7191% | 1.243% | 0.818x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 4.3887% | 9.1803% | 2.4228% | 0.575x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4428% | 4.2725% | 1.1086% | 2.23x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SHIBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5542% | 0.6937% | 10.9919% | 0.775x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| LSKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 1.2683% | 0.5814% | -0.2563% | 1.592x | 2/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| HUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 4.7619% | 1.7341% | -8.1217% | 11.853x | 2/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| DGAIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3858% | 0.5696% | 0.5125% | 0.527x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| IRYSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 1.6815% | 2.8% | -0.9416% | 0.236x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BTWUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.3387% | -0.5964% | 2.4022% | 0.548x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| KASUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.8975% | 1.957% | -1.9023% | 0.197x | 2/3 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MONUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 2.3352% | 4.6348% | 1.8466% | 1.44x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 2.282% | 1.0106% | -4.2344% | 0.394x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ELICEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2205% | 1.4065% | 1.4379% | 0.252x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LUNCUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 1.3421% | 0.6523% | 0.9633% | 0.14x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| RPLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1721% | 0.5199% | 0.4145% | 1.544x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| QUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1511% | 4.6651% | 1.6413% | 0.424x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 1.9619% | 2.191% | -0.4985% | 1.104x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ENSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.7892% | 1.2075% | -1.2787% | 0.072x | 2/3 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| JTOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.9634% | 0.3191% | -4.3751% | 0.273x | 2/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BARDUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.0% | 0.3093% | 3.003x | 0/0 | NO_CLEAR_OI_CONFIRMATION |
| IOSTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3909% | -0.4924% | 0.1512% | 2.224x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FLOKIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 1.2232% | 1.8462% | -1.2919% | 2.02x | 2/3 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| EVAAUSDT | SHORT | 2026-11-24 03:44 | 19 | 41 | 0 | 41 / 60 | 68.33% | -1.3488%
| EVAAUSDT | SHORT | 2026-12-04 17:09 | 18 | 41 | 1 | 41 / 60 | 68.33% | 42.2713%
| BEATUSDT | SHORT | 2026-12-04 14:27 | 18 | 41 | 1 | 41 / 60 | 68.33% | 4.7247%
| SKYUSDT | SHORT | 2026-11-23 07:49 | 17 | 40 | 3 | 40 / 60 | 66.67% | 6.3317%
| SOLUSDT | LONG | 2026-11-24 22:04 | 40 | 20 | 0 | 40 / 60 | 66.67% | 0.3963%
| PROSUSDT | LONG | 2026-11-25 06:48 | 40 | 20 | 0 | 40 / 60 | 66.67% | 11.0494%
| ETHUSDT | SHORT | 2026-12-03 23:58 | 19 | 40 | 1 | 40 / 60 | 66.67% | 0.2422%
| PARTIUSDT | SHORT | 2026-12-04 18:10 | 19 | 40 | 1 | 40 / 60 | 66.67% | 19.6536%
| PROMUSDT | LONG | 2026-11-23 14:10 | 39 | 21 | 0 | 39 / 60 | 65.0% | 12.4267%
| PROMUSDT | LONG | 2026-11-23 14:10 | 39 | 21 | 0 | 39 / 60 | 65.0% | 12.4267%
| EVAAUSDT | SHORT | 2026-11-25 01:53 | 20 | 39 | 1 | 39 / 60 | 65.0% | 3.5352%
| PONSUSDT | LONG | 2026-11-25 16:54 | 39 | 21 | 0 | 39 / 60 | 65.0% | 5.3471%
| EVAAUSDT | SHORT | 2026-12-04 19:39 | 21 | 39 | 0 | 39 / 60 | 65.0% | 30.4195%
| CYSUSDT | LONG | 2026-11-23 16:29 | 38 | 22 | 0 | 38 / 60 | 63.33% | 10.4336%
| CYSUSDT | LONG | 2026-11-23 16:29 | 38 | 22 | 0 | 38 / 60 | 63.33% | 10.4336%
| XMRUSDT | LONG | 2026-11-24 03:37 | 38 | 18 | 4 | 38 / 60 | 63.33% | 1.7838%
| LABUSDT | LONG | 2026-11-23 13:56 | 38 | 22 | 0 | 38 / 60 | 63.33% | 4.0981%
| UAIUSDT | LONG | 2026-11-23 13:57 | 38 | 22 | 0 | 38 / 60 | 63.33% | 3.1938%
| INITUSDT | SHORT | 2026-11-25 18:23 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.2657%
| CYSUSDT | LONG | 2026-11-25 01:58 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.6903%
| BTCUSDT | SHORT | 2026-12-04 14:15 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.9979%
| SOLUSDT | SHORT | 2026-12-04 14:36 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.3994%
| HYPEUSDT | SHORT | 2026-12-04 14:38 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.2274%
| HYPEUSDT | LONG | 2026-11-23 08:05 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.6854%
| ENAUSDT | SHORT | 2026-11-23 01:45 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.0189%
| TAOUSDT | SHORT | 2026-11-23 01:07 | 19 | 37 | 4 | 37 / 60 | 61.67% | 0.3284%
| TAOUSDT | SHORT | 2026-11-23 12:21 | 20 | 37 | 3 | 37 / 60 | 61.67% | 0.7265%
| BCHUSDT | LONG | 2026-11-23 14:25 | 37 | 23 | 0 | 37 / 60 | 61.67% | -0.2928%
| PONSUSDT | LONG | 2026-11-23 04:47 | 37 | 23 | 0 | 37 / 60 | 61.67% | 0.1246%
| BTWUSDT | SHORT | 2026-11-23 08:48 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.2253%
| MUBARAKUSDT | LONG | 2026-11-23 07:48 | 37 | 18 | 5 | 37 / 60 | 61.67% | 6.7039%
| TRXUSDT | LONG | 2026-11-23 13:50 | 37 | 21 | 2 | 37 / 60 | 61.67% | 1.037%
| LISTAUSDT | LONG | 2026-11-23 14:02 | 37 | 15 | 8 | 37 / 60 | 61.67% | 10.7115%
| HYPEUSDT | SHORT | 2026-11-24 09:54 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.499%
| EVAAUSDT | SHORT | 2026-11-24 02:34 | 23 | 37 | 0 | 37 / 60 | 61.67% | 13.2311%
| EVAAUSDT | LONG | 2026-11-24 04:48 | 37 | 23 | 0 | 37 / 60 | 61.67% | -1.2676%
| LISTAUSDT | LONG | 2026-11-23 14:02 | 37 | 15 | 8 | 37 / 60 | 61.67% | 10.7115%
| FARTCOINUSDT | LONG | 2026-11-23 13:55 | 37 | 23 | 0 | 37 / 60 | 61.67% | 6.6959%
| HYPEUSDT | LONG | 2026-11-25 16:25 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.3505%
| EVAAUSDT | LONG | 2026-11-25 09:38 | 37 | 23 | 0 | 37 / 60 | 61.67% | 8.8695%
| BLESSUSDT | SHORT | 2026-11-25 16:12 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.6164%
| PIEVERSEUSDT | SHORT | 2026-11-25 07:39 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.4411%
| OPGUSDT | LONG | 2026-11-25 15:33 | 37 | 20 | 3 | 37 / 60 | 61.67% | 2.6731%
| TAOUSDT | LONG | 2026-11-25 16:56 | 37 | 22 | 1 | 37 / 60 | 61.67% | 3.3353%
| BCHUSDT | LONG | 2026-11-25 16:57 | 37 | 22 | 1 | 37 / 60 | 61.67% | 2.486%
| FILUSDT | LONG | 2026-11-25 16:25 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.6985%
| ZECUSDT | LONG | 2026-12-04 18:22 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.345%
| EVAAUSDT | LONG | 2026-12-03 23:49 | 37 | 23 | 0 | 37 / 60 | 61.67% | -1.8758%
| STRKUSDT | LONG | 2026-12-04 10:19 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.8037%
| ALGOUSDT | LONG | 2026-12-04 00:23 | 37 | 23 | 0 | 37 / 60 | 61.67% | 3.449%
| BIGTIMEUSDT | LONG | 2026-12-04 03:38 | 37 | 20 | 3 | 37 / 60 | 61.67% | 12.7545%
| FIGHTUSDT | SHORT | 2026-12-04 00:00 | 23 | 37 | 0 | 37 / 60 | 61.67% | 4.0039%
| BLESSUSDT | LONG | 2026-12-04 14:13 | 37 | 23 | 0 | 37 / 60 | 61.67% | 3.3837%
| XMRUSDT | SHORT | 2026-12-04 14:15 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.4089%
| FARTCOINUSDT | SHORT | 2026-12-04 17:35 | 21 | 37 | 2 | 37 / 60 | 61.67% | 3.1994%
| VANAUSDT | SHORT | 2026-12-04 06:57 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.5047%
| BTCUSDT | SHORT | 2026-11-23 17:41 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.2298%
| SOLUSDT | SHORT | 2026-11-23 01:47 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.461%
| HYPEUSDT | LONG | 2026-11-23 13:26 | 36 | 24 | 0 | 36 / 60 | 60.0% | 7.9029%
| EVAAUSDT | SHORT | 2026-11-23 15:25 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.4704%
| PROMUSDT | LONG | 2026-11-23 09:56 | 36 | 24 | 0 | 36 / 60 | 60.0% | 20.2309%
| ARIAUSDT | SHORT | 2026-11-23 14:41 | 24 | 36 | 0 | 36 / 60 | 60.0% | 4.8708%
| QNTUSDT | LONG | 2026-11-23 08:08 | 36 | 22 | 2 | 36 / 60 | 60.0% | 2.0614%
| FILUSDT | LONG | 2026-11-23 05:14 | 36 | 20 | 4 | 36 / 60 | 60.0% | 1.3266%
| RENDERUSDT | SHORT | 2026-11-23 15:09 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4643%
| LSKUSDT | LONG | 2026-11-23 13:59 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.6173%
| HBARUSDT | SHORT | 2026-11-23 18:29 | 18 | 36 | 6 | 36 / 60 | 60.0% | 1.3016%
| FLOCKUSDT | SHORT | 2026-11-23 17:41 | 22 | 36 | 2 | 36 / 60 | 60.0% | 9.635%
| BTCUSDT | SHORT | 2026-11-23 17:41 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.2298%
| ETHUSDT | SHORT | 2026-11-24 01:50 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.0024%
| ETHUSDT | LONG | 2026-11-24 04:08 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.3842%
| HYPEUSDT | LONG | 2026-11-23 13:55 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.7575%
| PEPEUSDT | LONG | 2026-11-24 00:19 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.288%
| PEPEUSDT | SHORT | 2026-11-24 02:22 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.3615%
| EVAAUSDT | SHORT | 2026-11-23 15:25 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.4704%
| RENDERUSDT | SHORT | 2026-11-23 15:09 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4643%
| FARTCOINUSDT | SHORT | 2026-11-24 07:35 | 19 | 36 | 5 | 36 / 60 | 60.0% | 1.2365%
| PROSUSDT | LONG | 2026-11-24 11:02 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.4634%
| HBARUSDT | SHORT | 2026-11-23 18:29 | 18 | 36 | 6 | 36 / 60 | 60.0% | 1.3016%
| FLOCKUSDT | SHORT | 2026-11-23 17:41 | 22 | 36 | 2 | 36 / 60 | 60.0% | 9.635%
| LSKUSDT | LONG | 2026-11-23 13:59 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.6173%
| DGAIUSDT | LONG | 2026-11-24 11:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.3522%
| USELESSUSDT | LONG | 2026-11-24 00:15 | 36 | 21 | 3 | 36 / 60 | 60.0% | 1.7788%
| TRXUSDT | LONG | 2026-11-23 13:55 | 36 | 22 | 2 | 36 / 60 | 60.0% | 0.9622%
| INITUSDT | SHORT | 2026-11-23 19:57 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.2959%
| MAGMAUSDT | SHORT | 2026-11-24 01:06 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.2651%
| MYXUSDT | LONG | 2026-11-23 13:55 | 36 | 23 | 1 | 36 / 60 | 60.0% | 6.5704%
| MANTAUSDT | LONG | 2026-11-25 07:53 | 36 | 13 | 11 | 36 / 60 | 60.0% | 9.0723%
| ETHUSDT | SHORT | 2026-11-24 23:11 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4291%
| ZECUSDT | LONG | 2026-11-25 03:20 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.2881%
| HYPEUSDT | SHORT | 2026-11-25 00:00 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.238%
| HYPEUSDT | SHORT | 2026-11-25 13:45 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.6024%
| PEPEUSDT | SHORT | 2026-11-25 12:37 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.2481%
| LISTAUSDT | LONG | 2026-11-25 06:54 | 36 | 24 | 0 | 36 / 60 | 60.0% | 8.6771%
| PIEVERSEUSDT | SHORT | 2026-11-25 00:42 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.3168%
| BNBUSDT | LONG | 2026-11-25 16:21 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.7472%
| SKYAIUSDT | LONG | 2026-11-25 03:49 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.4003%
| SKYAIUSDT | LONG | 2026-11-25 05:04 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.2892%
| BTWUSDT | LONG | 2026-11-25 05:46 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.0053%
| BTWUSDT | LONG | 2026-11-25 06:49 | 36 | 24 | 0 | 36 / 60 | 60.0% | 5.9231%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 16 | RED | 28 | No |
| 1000SATSUSDT | 6 | RED | 20 | No |
| 1MBABYDOGEUSDT | 4 | RED | 23 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 16 | RED | 33 | No |
| ACEUSDT | 12 | RED | 33 | No |
| ACTUSDT | 4 | RED | 30 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 16 | RED | 30 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 16 | RED | 28 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 16 | RED | 33 | No |
| ALGOUSDT | 16 | GREEN | 33 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 16 | GREEN | 22 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 16 | RED | 20 | No |
| APEUSDT | 4 | GREEN | 24 | No |
| APRUSDT | 16 | RED | 29 | No |
| APTUSDT | 16 | RED | 31 | No |
| ARBUSDT | 16 | RED | 30 | No |
| ARIAUSDT | 16 | RED | 32 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 16 | RED | 29 | No |
| ARXUSDT | 12 | RED | 15 | No |
| ASTERUSDT | 16 | RED | 31 | No |
| ATOMUSDT | 16 | GREEN | 28 | No |
| ATUSDT | 12 | RED | 21 | No |
| AVAXUSDT | 16 | RED | 30 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 3 | RED | 23 | No |
| BABYUSDT | 13 | RED | 24 | No |
| BANKUSDT | 16 | RED | 28 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 4 | RED | 25 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 16 | RED | 31 | No |
| BEAMUSDT | 14 | RED | 11 | No |
| BEATUSDT | 16 | RED | 31 | No |
| BERAUSDT | 9 | RED | 27 | No |
| BGBUSDT | 16 | RED | 34 | No |
| BIGTIMEUSDT | 9 | RED | 30 | No |
| BILLUSDT | 4 | RED | 29 | No |
| BLESSUSDT | 16 | RED | 35 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 16 | GREEN | 30 | No |
| BOMEUSDT | 16 | RED | 29 | No |
| BREVUSDT | 15 | RED | 24 | No |
| BRUSDT | 10 | RED | 32 | No |
| BSBUSDT | 4 | RED | 27 | No |
| BTCUSDT | 16 | RED | 37 | Yes |
| BTWUSDT | 16 | RED | 34 | No |
| BUSDT | 10 | RED | 21 | No |
| CAKEUSDT | 7 | RED | 30 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 13 | RED | 15 | No |
| CFXUSDT | 4 | RED | 22 | No |
| CHIPUSDT | 16 | RED | 21 | No |
| CKBUSDT | 4 | GREEN | 30 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 4 | RED | 28 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 15 | RED | 28 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CRVUSDT | 16 | RED | 32 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 16 | RED | 32 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 16 | RED | 29 | No |
| DASHUSDT | 11 | RED | 27 | No |
| DEXEUSDT | 16 | GREEN | 23 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 16 | RED | 33 | No |
| DOODUSDT | 5 | RED | 8 | No |
| DOSUSDT | 16 | RED | 30 | No |
| DOTUSDT | 16 | RED | 26 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 7 | RED | 34 | No |
| EIGENUSDT | 13 | RED | 22 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 16 | RED | 30 | No |
| ENAUSDT | 16 | RED | 31 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 14 | GREEN | 23 | No |
| ERAUSDT | 16 | RED | 26 | No |
| ETCUSDT | 16 | RED | 35 | No |
| ETHFIUSDT | 16 | GREEN | 28 | No |
| ETHUSDT | 16 | RED | 32 | No |
| EULUSDT | 4 | RED | 21 | No |
| EURUSDUSDT | 1 | GREEN | 4 | No |
| EVAAUSDT | 16 | GREEN | 31 | No |
| FARTCOINUSDT | 16 | RED | 32 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 16 | RED | 30 | No |
| FFUSDT | 9 | RED | 18 | No |
| FIGHTUSDT | 4 | GREEN | 33 | No |
| FILUSDT | 16 | RED | 32 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 16 | RED | 30 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 9 | RED | 24 | No |
| GALAUSDT | 16 | GREEN | 31 | No |
| GASUSDT | 4 | GREEN | 18 | No |
| GPSUSDT | 9 | GREEN | 5 | No |
| GRAMUSDT | 16 | RED | 30 | No |
| GRASSUSDT | 16 | RED | 25 | No |
| GRTUSDT | 5 | RED | 7 | No |
| GRVTUSDT | 12 | GREEN | 6 | No |
| GWEIUSDT | 12 | RED | 5 | No |
| HAEDALUSDT | 4 | RED | 25 | No |
| HBARUSDT | 16 | RED | 32 | No |
| HOMEUSDT | 4 | RED | 28 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 16 | RED | 28 | No |
| HUSDT | 14 | RED | 24 | No |
| HYPEUSDT | 16 | RED | 32 | No |
| ICNTUSDT | 16 | RED | 24 | No |
| ICPUSDT | 16 | RED | 29 | No |
| IDOLUSDT | 16 | RED | 36 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 16 | RED | 31 | No |
| INJUSDT | 16 | RED | 31 | No |
| INXUSDT | 12 | GREEN | 15 | No |
| IOSTUSDT | 10 | RED | 16 | No |
| IRYSUSDT | 16 | RED | 28 | No |
| JASMYUSDT | 4 | RED | 28 | No |
| JCTUSDT | 16 | RED | 31 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JTOUSDT | 15 | GREEN | 27 | No |
| JUPUSDT | 16 | GREEN | 27 | No |
| KAIAUSDT | 5 | RED | 26 | No |
| KAITOUSDT | 16 | RED | 25 | No |
| KASUSDT | 16 | RED | 28 | No |
| KAVAUSDT | 9 | RED | 12 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 14 | RED | 12 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 16 | RED | 33 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 16 | RED | 28 | No |
| LINKUSDT | 16 | RED | 32 | No |
| LISTAUSDT | 12 | GREEN | 35 | No |
| LITUSDT | 16 | RED | 25 | No |
| LSKUSDT | 16 | GREEN | 21 | No |
| LTCUSDT | 16 | RED | 32 | No |
| LUNCUSDT | 16 | RED | 20 | No |
| LYNUSDT | 3 | RED | 24 | No |
| MAGICUSDT | 11 | GREEN | 14 | No |
| MAGMAUSDT | 14 | RED | 29 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 10 | RED | 32 | No |
| MARSCOINUSDT | 16 | RED | 32 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 16 | RED | 25 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 4 | GREEN | 30 | No |
| METUSDT | 7 | RED | 4 | No |
| MEUSDT | 14 | RED | 28 | No |
| MMTUSDT | 16 | RED | 30 | No |
| MONUSDT | 16 | RED | 26 | No |
| MOODENGUSDT | 4 | RED | 25 | No |
| MORPHOUSDT | 12 | RED | 27 | No |
| MOVEUSDT | 8 | RED | 27 | No |
| MOVRUSDT | 7 | RED | 24 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 16 | RED | 29 | No |
| MUSDT | 2 | RED | 12 | No |
| MYXUSDT | 15 | RED | 30 | No |
| NAORISUSDT | 16 | RED | 27 | No |
| NEARUSDT | 16 | RED | 31 | No |
| NEMUSDT | 12 | GREEN | 5 | No |
| NIGHTUSDT | 16 | RED | 30 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 16 | GREEN | 30 | No |
| ONEUSDT | 12 | RED | 28 | No |
| ONGUSDT | 15 | RED | 25 | No |
| OPGUSDT | 12 | RED | 26 | No |
| OPUSDT | 16 | GREEN | 27 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 16 | RED | 30 | No |
| OUSDT | 7 | RED | 26 | No |
| PARTIUSDT | 4 | RED | 34 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 16 | RED | 31 | No |
| PENGUUSDT | 16 | RED | 29 | No |
| PEOPLEUSDT | 15 | RED | 30 | No |
| PEPEUSDT | 16 | GREEN | 32 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 16 | GREEN | 30 | No |
| PIPPINUSDT | 15 | RED | 30 | No |
| PIUSDT | 16 | GREEN | 28 | No |
| PIXELUSDT | 1 | GREEN | 22 | No |
| PLUMEUSDT | 16 | RED | 22 | No |
| PNUTUSDT | 5 | RED | 22 | No |
| POLUSDT | 16 | RED | 27 | No |
| PONSUSDT | 16 | RED | 35 | No |
| POPCATUSDT | 6 | RED | 33 | No |
| POWERUSDT | 11 | RED | 29 | No |
| PROMUSDT | 16 | RED | 23 | No |
| PROSUSDT | 11 | RED | 27 | No |
| PUMPUSDT | 16 | RED | 32 | No |
| PYTHUSDT | 16 | RED | 25 | No |
| QNTUSDT | 16 | RED | 32 | No |
| QUSDT | 13 | RED | 29 | No |
| RAREUSDT | 16 | RED | 23 | No |
| RAVEUSDT | 14 | RED | 31 | No |
| RAYUSDT | 16 | RED | 31 | No |
| RENDERUSDT | 16 | RED | 34 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 16 | RED | 30 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 9 | RED | 25 | No |
| SAHARAUSDT | 16 | RED | 26 | No |
| SANDUSDT | 16 | RED | 29 | No |
| SAPIENUSDT | 9 | RED | 12 | No |
| SEIUSDT | 16 | RED | 32 | No |
| SENTUSDT | 5 | GREEN | 13 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 16 | RED | 32 | No |
| SIRENUSDT | 8 | RED | 29 | No |
| SKYAIUSDT | 15 | RED | 33 | No |
| SKYUSDT | 13 | RED | 24 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SOLUSDT | 16 | GREEN | 31 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 2 | GREEN | 9 | No |
| SPACEUSDT | 13 | RED | 30 | No |
| SPKUSDT | 13 | RED | 28 | No |
| SPXUSDT | 5 | GREEN | 7 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 6 | RED | 32 | No |
| STABLEUSDT | 4 | RED | 31 | No |
| STONKUSDT | 7 | GREEN | 33 | No |
| STRKUSDT | 16 | GREEN | 30 | No |
| STXUSDT | 16 | RED | 24 | No |
| SUIUSDT | 16 | RED | 30 | No |
| SUSDT | 4 | RED | 23 | No |
| SUSHIUSDT | 4 | RED | 21 | No |
| SYNUSDT | 6 | RED | 25 | No |
| TAGUSDT | 4 | RED | 25 | No |
| TAOUSDT | 16 | RED | 33 | No |
| TIAUSDT | 16 | RED | 30 | No |
| TRBUSDT | 10 | RED | 28 | No |
| TRUMPUSDT | 16 | GREEN | 30 | No |
| TRXUSDT | 16 | RED | 27 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 15 | RED | 26 | No |
| UAIUSDT | 16 | RED | 32 | No |
| UBUSDT | 6 | RED | 29 | No |
| UNITASUSDT | 12 | RED | 18 | No |
| UNIUSDT | 16 | RED | 32 | No |
| USDBRLUSDT | 16 | GREEN | 13 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 16 | GREEN | 29 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 4 | GREEN | 30 | No |
| VELVETUSDT | 16 | RED | 27 | No |
| VETUSDT | 3 | GREEN | 28 | No |
| VIRTUALUSDT | 16 | RED | 28 | No |
| VVVUSDT | 16 | RED | 29 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 16 | RED | 29 | No |
| WLDUSDT | 16 | RED | 31 | No |
| WLFIUSDT | 16 | RED | 32 | No |
| WUSDT | 4 | RED | 27 | No |
| XANUSDT | 4 | RED | 38 | No |
| XLMUSDT | 16 | RED | 33 | No |
| XMRUSDT | 16 | RED | 35 | No |
| XPLUSDT | 16 | RED | 33 | No |
| XRPUSDT | 16 | RED | 37 | Yes |
| XVGUSDT | 5 | GREEN | 14 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 16 | RED | 33 | No |
| ZENUSDT | 12 | RED | 23 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZKUSDT | 9 | RED | 25 | No |
| ZROUSDT | 16 | RED | 34 | No |
| 牛来USDT | 16 | RED | 30 | No |
| 龙虾USDT | 15 | RED | 30 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 638 |
| $1m–$10m 24h futures turnover | 50 | 657 |
| $10m–$100m 24h futures turnover | 20 | 312 |
| $100m+ 24h futures turnover | 6 | 104 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5364; negative outcomes: 6258; flat: 0
- Win rate among scored outcomes: 46.2%
- Gross positive outcomes: 86759.031738 USDT
- Gross negative outcomes: 66369.830317 USDT
- Total estimated net after trading fees: 20389.201420 USDT
- Profit factor (gross gains / gross losses): 1.307
- Average winning outcome: 16.174316 USDT
- Average losing outcome: -10.605598 USDT
- Mean estimated net result: 35.82 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2988 | 1717 | 1271 | 121.04 |
| breakout | 726 | 145 | 581 | -98.18 |
| ema_volume | 7908 | 3502 | 4406 | 15.92 |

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
