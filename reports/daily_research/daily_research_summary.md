# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-26T22:55:38.857734+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 218
- Current Bitget turnover-watchlist contracts: 114
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2352
- Watch-only RSI conditions (no entry): 5961
- Two-snapshot order-book shadow outcomes: 21687
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 21

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 821
- Breakout-based trend starts found: 12678 (LONG: 6423; SHORT: 6255)
- Average direction-matching candle share in first hour: 23.7%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 821
- Complete trend events with early-window measurements: 12678

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12678 | 38.6% | 5716/12678 (45.1%) | -0.0287% |
| 10 | 12678 | 30.5% | 5772/12678 (45.5%) | -0.0173% |
| 15 | 12678 | 27.8% | 5816/12678 (45.9%) | -0.0136% |
| 20 | 12678 | 26.4% | 5761/12678 (45.4%) | -0.0197% |
| 30 | 12678 | 25.1% | 5735/12678 (45.2%) | -0.0071% |
| 60 | 12678 | 23.7% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 23
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| WUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.2531% | 0.3483% | 0.3269% | 8.964x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XPLUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.539% | 0.706% | 0.5805% | 9.375x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CHIPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6458% | 0.297% | 0.2568% | 10.846x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| POLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1786% | 0.304% | 0.2702% | 45.538x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1294% | 0.4869% | 0.4356% | 21.816x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYAIUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.8282% | -1.3786% | -0.7018% | 1.038x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| PEPEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.18% | 0.2061% | 0.2144% | 1.619x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4726% | 0.5727% | 0.4955% | 2.042x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5816% | 0.5816% | -0.1685% | 239.487x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| UNITASUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2778% | 0.838% | 1.5602% | 21.203x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GRTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.9187% | -0.9187% | -0.6433% | 94.159x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| HOMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2704% | 0.6853% | 0.5904% | 2.877x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4792% | -2.26% | -5.3751% | 3.239x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| SUIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1933% | 0.3344% | 0.4532% | 0.467x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0742% | 0.3614% | 0.4151% | 3.532x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| INJUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2709% | 0.4264% | 0.3224% | 6.38x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| UNIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2656% | 0.5773% | 0.4782% | 2.943x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| POWERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2223% | 0.3446% | 0.2516% | 2.422x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| USELESSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1121% | 0.3209% | 0.2767% | 1.822x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| DIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.342% | 0.6863% | 0.9061% | 4.807x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0238% | 0.3825% | 0.3068% | 4.089x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| COWUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.354% | -0.1773% | -0.1321% | 24.472x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| BIRBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3837% | -0.3837% | 0.8134% | 22.85x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| WIFUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1784% | 0.2679% | 0.315% | 0.072x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0561% | 0.1686% | 0.5337% | 1.991x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1016% | 0.2545% | 0.5329% | 0.005x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ASTERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0251% | 0.2261% | 0.131% | 0.733x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LDOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.739% | 0.6925% | -0.3974% | 493.606x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| CYSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.4561% | -1.4119% | -1.1405% | 14.538x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| RUNEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2085% | 0.628% | 0.1039% | 1.116x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.2277% | 0.6894% | 0.6352% | 11.827x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ERAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.021% | 0.6116% | 0.0209% | 0.022x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SENTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1816% | 0.3285% | 0.3914% | 3.834x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GRASSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2841% | 0.7646% | 0.8124% | 0.682x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RVNUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5338% | 0.1773% | 0.1615% | 9.637x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SOLUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1286% | 0.2525% | 0.2306% | 0.916x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1245% | 0.2744% | 0.1194% | 0.176x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NEARUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4017% | 0.7389% | 0.2524% | 0.728x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| DOGEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1231% | 0.2877% | 0.266% | 0.238x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3439% | -0.0314% | 0.8808% | 0.833x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 0GUSDT | 24 | RED | 16 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 86 | GREEN | 7 | No |
| 1000SATSUSDT | 64 | GREEN | 3 | No |
| 1000XECUSDT | 21 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 14 | GREEN | 4 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 7 | RED | 6 | No |
| AAVEUSDT | 86 | GREEN | 29 | No |
| ACEUSDT | 16 | GREEN | 16 | No |
| ACTUSDT | 39 | GREEN | 20 | No |
| ACUUSDT | 1 | RED | 12 | No |
| ADAUSDT | 86 | GREEN | 20 | No |
| AEONUSDT | 49 | GREEN | 8 | No |
| AEROUSDT | 87 | GREEN | 14 | No |
| AEVOUSDT | 23 | GREEN | 3 | No |
| AGLDUSDT | 3 | RED | 9 | No |
| AIOUSDT | 10 | GREEN | 10 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 86 | GREEN | 18 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 86 | GREEN | 24 | No |
| ALLOUSDT | 87 | RED | 6 | No |
| ALTUSDT | 3 | RED | 8 | No |
| AMDLUSDT | 66 | GREEN | 16 | No |
| ANIMEUSDT | 4 | GREEN | 5 | No |
| APEUSDT | 39 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 73 | GREEN | 9 | No |
| APTUSDT | 86 | GREEN | 18 | No |
| ARBUSDT | 86 | GREEN | 23 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 49 | GREEN | 10 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 35 | GREEN | 2 | Yes |
| ARUSDT | 80 | GREEN | 2 | No |
| ARXUSDT | 71 | GREEN | 8 | No |
| ASTERUSDT | 86 | GREEN | 9 | No |
| ATHUSDT | 7 | GREEN | 8 | No |
| ATOMUSDT | 86 | GREEN | 15 | No |
| ATUSDT | 66 | RED | 17 | No |
| AUCTIONUSDT | 19 | GREEN | 1 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 86 | GREEN | 27 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 60 | GREEN | 7 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 31 | GREEN | 3 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 49 | GREEN | 6 | No |
| BABYUSDT | 47 | RED | 4 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 65 | GREEN | 2 | No |
| BANUSDT | 54 | GREEN | 1 | No |
| BARDUSDT | 66 | RED | 4 | No |
| BASEDUSDT | 63 | GREEN | 3 | No |
| BATUSDT | 53 | GREEN | 4 | No |
| BBUSDT | 25 | GREEN | 10 | No |
| BCHUSDT | 86 | GREEN | 32 | No |
| BEAMUSDT | 75 | GREEN | 1 | No |
| BEATUSDT | 77 | GREEN | 7 | No |
| BERAUSDT | 56 | GREEN | 4 | No |
| BGBUSDT | 86 | GREEN | 10 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 53 | GREEN | 3 | No |
| BILLUSDT | 72 | GREEN | 7 | No |
| BIOUSDT | 49 | GREEN | 15 | No |
| BIRBUSDT | 79 | RED | 16 | No |
| BLESSUSDT | 86 | GREEN | 30 | No |
| BLURUSDT | 23 | GREEN | 3 | No |
| BNBUSDT | 86 | GREEN | 29 | No |
| BOMEUSDT | 39 | GREEN | 6 | No |
| BREVUSDT | 28 | RED | 6 | No |
| BRUSDT | 74 | RED | 15 | No |
| BSBUSDT | 80 | GREEN | 1 | No |
| BSVUSDT | 47 | GREEN | 3 | No |
| BTCUSDT | 86 | GREEN | 34 | Yes |
| BTWUSDT | 86 | RED | 32 | Yes |
| BUSDT | 14 | GREEN | 6 | No |
| CAKEUSDT | 28 | RED | 4 | No |
| CAPUSDT | 72 | GREEN | 20 | Yes |
| CATIUSDT | 17 | RED | 33 | No |
| CCUSDT | 28 | RED | 9 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CFGUSDT | 82 | GREEN | 3 | No |
| CFXUSDT | 76 | GREEN | 5 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 85 | GREEN | 21 | No |
| CHZUSDT | 27 | GREEN | 5 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 86 | GREEN | 5 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 37 | RED | 8 | No |
| COAIUSDT | 24 | RED | 11 | No |
| COMPUSDT | 77 | GREEN | 2 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 8 | GREEN | 5 | No |
| CPUSDT | 57 | RED | 1 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 53 | RED | 2 | No |
| CRVUSDT | 86 | GREEN | 17 | No |
| CTRUSDT | 17 | GREEN | 8 | No |
| CTUSDT | 86 | GREEN | 4 | No |
| CUSDT | 3 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 63 | GREEN | 10 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 87 | GREEN | 5 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 20 | RED | 6 | No |
| DEXEUSDT | 34 | GREEN | 7 | No |
| DGAIUSDT | 28 | GREEN | 7 | No |
| DIAUSDT | 22 | GREEN | 14 | No |
| DOGEUSDT | 86 | RED | 25 | No |
| DOGSUSDT | 25 | GREEN | 6 | No |
| DOODUSDT | 21 | GREEN | 10 | No |
| DOSUSDT | 43 | RED | 7 | No |
| DOTUSDT | 86 | GREEN | 10 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 44 | RED | 22 | No |
| EDGEUSDT | 66 | RED | 10 | No |
| EGLDUSDT | 67 | GREEN | 9 | No |
| EIDOUSDT | 7 | GREEN | 4 | No |
| EIGENUSDT | 73 | GREEN | 5 | No |
| ELICEUSDT | 30 | GREEN | 3 | No |
| ELSAUSDT | 60 | GREEN | 8 | Yes |
| ENAUSDT | 86 | GREEN | 37 | No |
| ENSOUSDT | 20 | RED | 8 | No |
| ENSUSDT | 72 | GREEN | 3 | No |
| ERAUSDT | 48 | GREEN | 7 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 86 | GREEN | 8 | No |
| ETHFIUSDT | 87 | GREEN | 4 | No |
| ETHUSDT | 86 | GREEN | 31 | No |
| EULUSDT | 70 | RED | 5 | No |
| EURUSDUSDT | 17 | RED | 7 | No |
| EVAAUSDT | 86 | GREEN | 28 | No |
| FARTCOINUSDT | 86 | GREEN | 15 | No |
| FETUSDT | 86 | GREEN | 19 | No |
| FFUSDT | 86 | RED | 5 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 86 | RED | 25 | No |
| FILUSDT | 86 | RED | 17 | No |
| FLOCKUSDT | 12 | GREEN | 3 | No |
| FLOKIUSDT | 79 | RED | 8 | No |
| FLUIDUSDT | 20 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 34 | GREEN | 5 | No |
| FOLKSUSDT | 37 | GREEN | 3 | No |
| FORMUSDT | 39 | GREEN | 6 | No |
| FRAXUSDT | 57 | GREEN | 25 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 87 | GREEN | 1 | No |
| GASUSDT | 4 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 40 | GREEN | 6 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 50 | GREEN | 3 | No |
| GRAMUSDT | 86 | RED | 10 | No |
| GRASSUSDT | 87 | GREEN | 8 | No |
| GRIFFAINUSDT | 42 | RED | 15 | No |
| GRTUSDT | 28 | GREEN | 13 | No |
| GRVTUSDT | 57 | RED | 11 | No |
| GUSDT | 43 | GREEN | 8 | No |
| GWEIUSDT | 78 | RED | 20 | No |
| HAEDALUSDT | 32 | GREEN | 9 | No |
| HBARUSDT | 86 | GREEN | 14 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 52 | GREEN | 30 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HUMAUSDT | 25 | GREEN | 15 | No |
| HUSDT | 40 | GREEN | 11 | No |
| HYPEUSDT | 86 | RED | 30 | No |
| ICNTUSDT | 87 | RED | 30 | No |
| ICPUSDT | 86 | GREEN | 10 | No |
| IDOLUSDT | 86 | RED | 30 | No |
| IDUSDT | 7 | RED | 19 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 26 | RED | 7 | No |
| INITUSDT | 86 | RED | 36 | Yes |
| INJUSDT | 86 | GREEN | 23 | No |
| INUSDT | 35 | GREEN | 6 | No |
| INXUSDT | 11 | RED | 4 | No |
| IOSTUSDT | 20 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 57 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 59 | RED | 6 | No |
| JASMYUSDT | 68 | GREEN | 0 | No |
| JCTUSDT | 81 | GREEN | 5 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JOEUSDT | 42 | GREEN | 5 | No |
| JSTUSDT | 55 | GREEN | 11 | No |
| JTOUSDT | 86 | GREEN | 13 | No |
| JUPUSDT | 86 | GREEN | 10 | No |
| KAIAUSDT | 74 | RED | 2 | No |
| KAITOUSDT | 69 | GREEN | 13 | No |
| KASUSDT | 86 | GREEN | 8 | No |
| KATUSDT | 26 | GREEN | 12 | No |
| KAVAUSDT | 58 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 32 | GREEN | 2 | No |
| KITEUSDT | 75 | RED | 4 | No |
| KMNOUSDT | 20 | RED | 4 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 84 | GREEN | 8 | No |
| LAUSDT | 21 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 86 | GREEN | 7 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 86 | RED | 26 | No |
| LISTAUSDT | 59 | RED | 3 | No |
| LITUSDT | 86 | GREEN | 15 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 74 | GREEN | 3 | No |
| LTCUSDT | 86 | GREEN | 20 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 24 | GREEN | 13 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 42 | RED | 8 | No |
| MAGMAUSDT | 78 | RED | 8 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 76 | GREEN | 5 | No |
| MARSCOINUSDT | 86 | GREEN | 4 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 69 | RED | 9 | No |
| MEMEUSDT | 72 | RED | 12 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 63 | GREEN | 15 | No |
| MEUSDT | 33 | GREEN | 30 | No |
| MEWUSDT | 10 | RED | 10 | No |
| MINAUSDT | 32 | RED | 6 | No |
| MIRAUSDT | 48 | RED | 14 | No |
| MMTUSDT | 86 | GREEN | 23 | No |
| MOCAUSDT | 7 | GREEN | 5 | No |
| MONUSDT | 87 | GREEN | 12 | No |
| MOODENGUSDT | 25 | GREEN | 12 | No |
| MORPHOUSDT | 87 | GREEN | 6 | No |
| MOVEUSDT | 35 | GREEN | 32 | No |
| MOVRUSDT | 20 | RED | 20 | No |
| MUBARAKUSDT | 83 | GREEN | 5 | No |
| MUSDT | 49 | RED | 9 | No |
| MYXUSDT | 34 | GREEN | 5 | No |
| NAORISUSDT | 59 | GREEN | 7 | No |
| NEARUSDT | 86 | GREEN | 30 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 59 | RED | 3 | No |
| NEOUSDT | 25 | GREEN | 6 | No |
| NIGHTUSDT | 83 | GREEN | 8 | No |
| NILUSDT | 13 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 56 | GREEN | 15 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| OGNUSDT | 7 | GREEN | 4 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 86 | RED | 20 | No |
| ONEUSDT | 26 | GREEN | 32 | No |
| ONGUSDT | 11 | RED | 15 | No |
| OPGUSDT | 84 | GREEN | 7 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 86 | GREEN | 28 | No |
| ORCAUSDT | 12 | GREEN | 7 | No |
| ORDERUSDT | 19 | GREEN | 2 | No |
| ORDIUSDT | 74 | RED | 13 | No |
| OUSDT | 86 | GREEN | 26 | Yes |
| PARTIUSDT | 61 | GREEN | 0 | No |
| PBRUSDT | 22 | GREEN | 4 | No |
| PENDLEUSDT | 84 | RED | 13 | No |
| PENGUUSDT | 86 | GREEN | 20 | No |
| PEOPLEUSDT | 49 | GREEN | 5 | No |
| PEPEUSDT | 86 | RED | 30 | Yes |
| PHAUSDT | 32 | GREEN | 11 | No |
| PIEVERSEUSDT | 86 | RED | 29 | No |
| PIPPINUSDT | 15 | RED | 14 | No |
| PIUSDT | 86 | RED | 14 | No |
| PIXELUSDT | 21 | RED | 19 | No |
| PLUMEUSDT | 62 | RED | 9 | No |
| PNUTUSDT | 16 | RED | 28 | No |
| POLUSDT | 83 | GREEN | 8 | No |
| POLYXUSDT | 20 | RED | 13 | No |
| PONSUSDT | 86 | GREEN | 29 | No |
| POPCATUSDT | 9 | RED | 28 | No |
| POWERUSDT | 88 | GREEN | 26 | No |
| POWRUSDT | 17 | GREEN | 9 | No |
| PRLUSDT | 19 | GREEN | 3 | No |
| PROMUSDT | 84 | GREEN | 7 | No |
| PROSUSDT | 70 | GREEN | 6 | No |
| PROVEUSDT | 17 | GREEN | 1 | No |
| PUMPUSDT | 86 | GREEN | 28 | No |
| PYTHUSDT | 87 | GREEN | 8 | No |
| QNTUSDT | 86 | GREEN | 16 | No |
| QUSDT | 63 | GREEN | 12 | No |
| RAREUSDT | 23 | RED | 4 | No |
| RAVEUSDT | 73 | RED | 12 | No |
| RAYUSDT | 87 | RED | 7 | No |
| RECALLUSDT | 24 | GREEN | 10 | No |
| REDUSDT | 35 | RED | 3 | No |
| RENDERUSDT | 86 | GREEN | 11 | No |
| RESOLVUSDT | 61 | GREEN | 4 | No |
| REUSDT | 51 | RED | 1 | No |
| REZUSDT | 25 | GREEN | 15 | No |
| RIVERUSDT | 86 | RED | 33 | No |
| ROBOUSDT | 47 | GREEN | 5 | No |
| RUNEUSDT | 87 | GREEN | 12 | No |
| RVNUSDT | 32 | RED | 4 | No |
| SAHARAUSDT | 32 | GREEN | 9 | No |
| SANDUSDT | 86 | GREEN | 14 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 76 | GREEN | 9 | No |
| SEIUSDT | 86 | RED | 2 | No |
| SENTUSDT | 77 | RED | 10 | No |
| SHELLUSDT | 52 | RED | 7 | No |
| SHIBUSDT | 86 | GREEN | 14 | No |
| SIRENUSDT | 70 | RED | 3 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 88 | RED | 37 | No |
| SKYUSDT | 77 | GREEN | 7 | No |
| SLXUSDT | 12 | GREEN | 10 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 86 | GREEN | 30 | No |
| SOMIUSDT | 46 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 48 | GREEN | 5 | No |
| SOPHUSDT | 7 | RED | 8 | No |
| SPACEUSDT | 42 | RED | 4 | No |
| SPKUSDT | 57 | RED | 7 | No |
| SPXUSDT | 32 | GREEN | 7 | No |
| SQDUSDT | 21 | RED | 5 | No |
| SSVUSDT | 21 | GREEN | 8 | No |
| STABLEUSDT | 20 | GREEN | 17 | No |
| STONKUSDT | 77 | RED | 5 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 86 | RED | 30 | Yes |
| STXUSDT | 87 | GREEN | 7 | No |
| SUIUSDT | 86 | GREEN | 26 | No |
| SUPERUSDT | 12 | GREEN | 12 | No |
| SUSDT | 27 | GREEN | 21 | No |
| SUSHIUSDT | 29 | RED | 8 | No |
| SYNUSDT | 61 | GREEN | 13 | No |
| SYRUPUSDT | 36 | GREEN | 3 | No |
| TAGUSDT | 74 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 86 | RED | 30 | No |
| THETAUSDT | 28 | GREEN | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 86 | RED | 8 | No |
| TLMUSDT | 27 | RED | 9 | No |
| TNSRUSDT | 31 | GREEN | 10 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 34 | GREEN | 0 | No |
| TRBUSDT | 72 | RED | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 20 | RED | 7 | No |
| TRUMPUSDT | 86 | GREEN | 19 | No |
| TRUSTUSDT | 71 | RED | 12 | No |
| TRXUSDT | 86 | RED | 8 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 7 | RED | 9 | No |
| TUTUSDT | 19 | RED | 5 | No |
| UAIUSDT | 68 | GREEN | 2 | No |
| UBUSDT | 58 | GREEN | 13 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 82 | GREEN | 9 | No |
| UNIUSDT | 86 | GREEN | 31 | No |
| USDBRLUSDT | 19 | RED | 4 | No |
| USDJPYUSDT | 18 | RED | 3 | No |
| USELESSUSDT | 86 | GREEN | 23 | No |
| USUALUSDT | 25 | RED | 7 | No |
| USUSDT | 9 | GREEN | 7 | No |
| VANAUSDT | 76 | GREEN | 6 | No |
| VELVETUSDT | 37 | RED | 10 | No |
| VETUSDT | 56 | RED | 10 | No |
| VIRTUALUSDT | 86 | RED | 3 | No |
| VTHOUSDT | 30 | RED | 7 | No |
| VVVUSDT | 86 | RED | 15 | No |
| WAXPUSDT | 11 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 45 | GREEN | 9 | No |
| WIFUSDT | 86 | GREEN | 11 | No |
| WLDUSDT | 86 | RED | 21 | No |
| WLFIUSDT | 86 | GREEN | 3 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 70 | GREEN | 30 | No |
| XANUSDT | 47 | GREEN | 5 | No |
| XLMUSDT | 86 | RED | 24 | No |
| XMRUSDT | 86 | RED | 24 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 86 | GREEN | 14 | No |
| XRPUSDT | 86 | GREEN | 27 | Yes |
| XTZUSDT | 36 | RED | 18 | No |
| XVGUSDT | 25 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 62 | GREEN | 21 | No |
| ZBTUSDT | 31 | RED | 2 | No |
| ZECUSDT | 86 | GREEN | 34 | No |
| ZENUSDT | 73 | GREEN | 6 | No |
| ZESTUSDT | 43 | RED | 10 | No |
| ZETAUSDT | 88 | RED | 6 | No |
| ZILUSDT | 47 | RED | 15 | No |
| ZKCUSDT | 22 | GREEN | 3 | No |
| ZKPUSDT | 13 | RED | 2 | No |
| ZKUSDT | 86 | GREEN | 11 | No |
| ZORAUSDT | 11 | RED | 2 | No |
| ZROUSDT | 86 | GREEN | 12 | No |
| 牛来USDT | 83 | GREEN | 6 | No |
| 龙虾USDT | 83 | GREEN | 13 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4611 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 12 | 1200 |
| $100m+ 24h futures turnover | 2 | 298 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 4153; negative outcomes: 17534; flat: 0
- Win rate among scored outcomes: 19.1%
- Gross positive outcomes: 8156.892352 USDT
- Gross negative outcomes: 44950.561470 USDT
- Total estimated net after trading fees: -36793.669119 USDT
- Profit factor (gross gains / gross losses): 0.181
- Average winning outcome: 1.964096 USDT
- Average losing outcome: -2.563623 USDT
- Mean estimated net result: -30.35 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3972 | 798 | 3174 | -25.99 |
| breakout | 3000 | 427 | 2573 | -36.16 |
| ema_volume | 14715 | 2928 | 11787 | -30.35 |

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
