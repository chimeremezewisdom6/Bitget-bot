# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-26T22:55:38.857734+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 218
- Current Bitget turnover-watchlist contracts: 114
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2361
- Watch-only RSI conditions (no entry): 6069
- Two-snapshot order-book shadow outcomes: 21570
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 19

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
- LONG/SHORT ignition candidates (score at least 4/7): 42
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| WUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.2367% | 0.4904% | 0.4% | 1.739x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUMPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3218% | 0.4296% | 0.2294% | 2.538x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| OPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3774% | 0.4406% | 0.5211% | 1.387x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| POLUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.303% | 0.6079% | 0.5677% | 1.809x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4569% | 0.6612% | 0.7545% | 2.741x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KASUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5339% | 0.4514% | 0.3504% | 4.554x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GRASSUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4429% | 0.7283% | 0.6078% | 15.886x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BTWUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -1.7911% | -2.3551% | -1.8819% | 11.108x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| DYMUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4577% | 0.9195% | 3.0654% | 4.525x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ORCAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.282% | 0.282% | 0.0938% | 7.854x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KGENUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5512% | 0.5512% | 0.4956% | 2.914x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2031% | 0.2892% | 0.5127% | 3.169x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2242% | 0.2885% | 0.2934% | 1.74x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3283% | 0.4773% | 0.3677% | 15.393x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CHIPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1481% | 0.3958% | 2.4728% | 5.817x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2143% | 0.3338% | 0.3718% | 6.795x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| XPLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3711% | 0.8703% | 1.1509% | 0.58x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SUPERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.197% | 0.3949% | 0.1281% | 3.695x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VETUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.487% | 0.487% | -1.1648% | 338.37x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| QNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3454% | 0.2525% | 0.3782% | 2.627x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MAGMAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4631% | 0.4631% | 0.4665% | 2.539x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PYTHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3734% | 0.5737% | 0.4493% | 2.235x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5007% | 0.6308% | 0.6125% | 3.707x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3181% | 0.2311% | 0.4262% | 58.673x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LSKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2591% | 0.2591% | 0.6933% | 48.606x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CCUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6685% | 0.4335% | 0.3646% | 4.392x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BANKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5439% | 0.5439% | 0.541% | 2.135x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BIGTIMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3483% | 0.2984% | 0.332% | 19.562x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5468% | 0.5468% | 0.7322% | 5610.433x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CHZUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1531% | 0.1531% | 0.3073% | 0.228x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ATHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.367% | 0.367% | 0.3035% | 3.443x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BASEDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2553% | 0.392% | 0.3672% | 45.396x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GWEIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3686% | 0.3686% | 0.2697% | 3.243x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| IDUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4611% | -0.3079% | -0.4252% | 3.517x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ONDOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3259% | 0.5225% | 0.9404% | 4.361x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1567% | 0.2234% | 0.2068% | 0.608x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6299% | 1.0011% | 0.4091% | 0.636x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LINKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2052% | 0.2438% | 0.2397% | 1.409x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1861% | 0.5603% | 0.6227% | 1.74x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BIRBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8329% | 0.446% | 1.4213% | 0.653x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 0GUSDT | 25 | GREEN | 16 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 86 | GREEN | 7 | No |
| 1000SATSUSDT | 63 | GREEN | 3 | No |
| 1000XECUSDT | 21 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 13 | GREEN | 4 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 8 | GREEN | 6 | No |
| AAVEUSDT | 86 | GREEN | 29 | No |
| ACEUSDT | 16 | GREEN | 16 | No |
| ACTUSDT | 38 | GREEN | 20 | No |
| ACUUSDT | 1 | RED | 12 | No |
| ADAUSDT | 86 | GREEN | 20 | No |
| AEONUSDT | 48 | GREEN | 8 | No |
| AEROUSDT | 87 | GREEN | 13 | No |
| AEVOUSDT | 24 | GREEN | 2 | No |
| AGLDUSDT | 3 | RED | 9 | No |
| AIOUSDT | 10 | GREEN | 10 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 86 | RED | 17 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 86 | GREEN | 24 | No |
| ALLOUSDT | 87 | RED | 5 | No |
| ALTUSDT | 3 | RED | 8 | No |
| AMDLUSDT | 65 | GREEN | 16 | No |
| ANIMEUSDT | 4 | GREEN | 5 | No |
| APEUSDT | 38 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 73 | GREEN | 9 | No |
| APTUSDT | 86 | GREEN | 18 | No |
| ARBUSDT | 86 | RED | 24 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 48 | GREEN | 10 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 35 | GREEN | 2 | Yes |
| ARUSDT | 79 | GREEN | 2 | No |
| ARXUSDT | 71 | GREEN | 8 | No |
| ASTERUSDT | 86 | GREEN | 11 | No |
| ATHUSDT | 8 | GREEN | 7 | No |
| ATOMUSDT | 86 | GREEN | 14 | No |
| ATUSDT | 67 | RED | 17 | No |
| AUCTIONUSDT | 20 | GREEN | 1 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 86 | GREEN | 27 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 61 | GREEN | 6 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 31 | GREEN | 3 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 49 | GREEN | 6 | No |
| BABYUSDT | 48 | RED | 3 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 65 | GREEN | 5 | No |
| BANUSDT | 55 | GREEN | 1 | No |
| BARDUSDT | 67 | RED | 4 | No |
| BASEDUSDT | 63 | GREEN | 5 | No |
| BATUSDT | 54 | GREEN | 4 | No |
| BBUSDT | 25 | GREEN | 10 | No |
| BCHUSDT | 86 | GREEN | 31 | No |
| BEAMUSDT | 75 | GREEN | 1 | No |
| BEATUSDT | 76 | GREEN | 7 | No |
| BERAUSDT | 56 | RED | 3 | No |
| BGBUSDT | 86 | GREEN | 9 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 53 | GREEN | 2 | No |
| BILLUSDT | 72 | GREEN | 6 | No |
| BIOUSDT | 49 | GREEN | 15 | No |
| BIRBUSDT | 80 | RED | 16 | No |
| BLESSUSDT | 86 | GREEN | 31 | No |
| BLURUSDT | 23 | GREEN | 3 | No |
| BNBUSDT | 86 | GREEN | 29 | No |
| BOMEUSDT | 38 | GREEN | 6 | No |
| BREVUSDT | 28 | RED | 6 | No |
| BRUSDT | 73 | RED | 15 | No |
| BSBUSDT | 79 | GREEN | 1 | No |
| BSVUSDT | 47 | GREEN | 3 | No |
| BTCUSDT | 86 | GREEN | 34 | No |
| BTWUSDT | 86 | RED | 35 | Yes |
| BUSDT | 13 | GREEN | 6 | No |
| CAKEUSDT | 27 | RED | 4 | No |
| CAPUSDT | 73 | GREEN | 21 | Yes |
| CATIUSDT | 18 | RED | 33 | No |
| CCUSDT | 29 | RED | 9 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CFGUSDT | 82 | GREEN | 3 | No |
| CFXUSDT | 76 | GREEN | 7 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 85 | GREEN | 23 | No |
| CHZUSDT | 28 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 86 | GREEN | 6 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 37 | RED | 8 | No |
| COAIUSDT | 23 | RED | 11 | No |
| COMPUSDT | 78 | GREEN | 3 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 8 | GREEN | 6 | No |
| CPUSDT | 56 | RED | 1 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 53 | RED | 2 | No |
| CRVUSDT | 86 | GREEN | 16 | No |
| CTRUSDT | 17 | GREEN | 8 | No |
| CTUSDT | 86 | RED | 4 | No |
| CUSDT | 2 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 63 | GREEN | 9 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 87 | GREEN | 6 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 20 | RED | 6 | No |
| DEXEUSDT | 33 | GREEN | 7 | No |
| DGAIUSDT | 28 | GREEN | 7 | No |
| DIAUSDT | 23 | GREEN | 14 | No |
| DOGEUSDT | 86 | RED | 25 | No |
| DOGSUSDT | 25 | GREEN | 6 | No |
| DOODUSDT | 21 | GREEN | 10 | No |
| DOSUSDT | 42 | RED | 7 | No |
| DOTUSDT | 86 | GREEN | 10 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 45 | RED | 23 | No |
| EDGEUSDT | 67 | RED | 9 | No |
| EGLDUSDT | 68 | RED | 8 | No |
| EIDOUSDT | 8 | GREEN | 4 | No |
| EIGENUSDT | 73 | GREEN | 5 | No |
| ELICEUSDT | 30 | GREEN | 3 | No |
| ELSAUSDT | 59 | GREEN | 8 | Yes |
| ENAUSDT | 86 | GREEN | 35 | No |
| ENSOUSDT | 20 | RED | 8 | No |
| ENSUSDT | 71 | GREEN | 3 | No |
| ERAUSDT | 48 | GREEN | 7 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 86 | GREEN | 8 | No |
| ETHFIUSDT | 87 | GREEN | 6 | No |
| ETHUSDT | 86 | GREEN | 30 | No |
| EULUSDT | 69 | RED | 5 | No |
| EURUSDUSDT | 17 | RED | 7 | No |
| EVAAUSDT | 86 | GREEN | 27 | No |
| FARTCOINUSDT | 86 | GREEN | 16 | No |
| FETUSDT | 86 | GREEN | 20 | No |
| FFUSDT | 86 | GREEN | 3 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 86 | GREEN | 25 | No |
| FILUSDT | 86 | RED | 17 | No |
| FLOCKUSDT | 12 | GREEN | 3 | No |
| FLOKIUSDT | 78 | RED | 8 | No |
| FLUIDUSDT | 20 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 35 | GREEN | 6 | No |
| FOLKSUSDT | 36 | GREEN | 3 | No |
| FORMUSDT | 39 | GREEN | 6 | No |
| FRAXUSDT | 58 | GREEN | 27 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 87 | GREEN | 1 | No |
| GASUSDT | 3 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 40 | GREEN | 6 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 50 | GREEN | 3 | No |
| GRAMUSDT | 86 | RED | 9 | No |
| GRASSUSDT | 87 | GREEN | 10 | No |
| GRIFFAINUSDT | 42 | RED | 15 | No |
| GRTUSDT | 29 | GREEN | 11 | No |
| GRVTUSDT | 57 | RED | 11 | No |
| GUSDT | 44 | GREEN | 7 | No |
| GWEIUSDT | 79 | RED | 19 | No |
| HAEDALUSDT | 31 | GREEN | 9 | No |
| HBARUSDT | 86 | GREEN | 14 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 52 | GREEN | 30 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HUMAUSDT | 24 | GREEN | 15 | No |
| HUSDT | 39 | GREEN | 11 | No |
| HYPEUSDT | 86 | RED | 32 | No |
| ICNTUSDT | 87 | RED | 30 | No |
| ICPUSDT | 86 | GREEN | 11 | No |
| IDOLUSDT | 86 | GREEN | 27 | No |
| IDUSDT | 8 | RED | 19 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 26 | RED | 7 | No |
| INITUSDT | 86 | RED | 33 | Yes |
| INJUSDT | 86 | GREEN | 24 | No |
| INUSDT | 35 | GREEN | 6 | No |
| INXUSDT | 11 | RED | 4 | No |
| IOSTUSDT | 20 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 57 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 59 | RED | 7 | No |
| JASMYUSDT | 68 | GREEN | 0 | No |
| JCTUSDT | 81 | GREEN | 7 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JOEUSDT | 43 | GREEN | 4 | No |
| JSTUSDT | 55 | GREEN | 11 | No |
| JTOUSDT | 86 | GREEN | 13 | No |
| JUPUSDT | 86 | GREEN | 11 | No |
| KAIAUSDT | 74 | RED | 2 | No |
| KAITOUSDT | 68 | GREEN | 13 | No |
| KASUSDT | 86 | GREEN | 9 | No |
| KATUSDT | 26 | GREEN | 12 | No |
| KAVAUSDT | 58 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 33 | GREEN | 2 | No |
| KITEUSDT | 74 | RED | 4 | No |
| KMNOUSDT | 20 | RED | 4 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 83 | GREEN | 8 | No |
| LAUSDT | 21 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 87 | GREEN | 5 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 86 | RED | 26 | No |
| LISTAUSDT | 60 | RED | 3 | No |
| LITUSDT | 86 | RED | 14 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 74 | GREEN | 3 | No |
| LTCUSDT | 86 | GREEN | 21 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 23 | GREEN | 13 | No |
| LYNUSDT | 17 | GREEN | 31 | No |
| MAGICUSDT | 43 | RED | 7 | No |
| MAGMAUSDT | 78 | RED | 7 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 75 | GREEN | 5 | No |
| MARSCOINUSDT | 86 | GREEN | 4 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 68 | RED | 9 | No |
| MEMEUSDT | 71 | RED | 12 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 63 | GREEN | 15 | No |
| MEUSDT | 33 | RED | 29 | No |
| MEWUSDT | 10 | RED | 10 | No |
| MINAUSDT | 32 | RED | 6 | No |
| MIRAUSDT | 48 | RED | 14 | No |
| MMTUSDT | 86 | GREEN | 22 | No |
| MOCAUSDT | 8 | GREEN | 4 | No |
| MONUSDT | 87 | GREEN | 10 | No |
| MOODENGUSDT | 25 | GREEN | 12 | No |
| MORPHOUSDT | 87 | GREEN | 6 | No |
| MOVEUSDT | 35 | GREEN | 31 | No |
| MOVRUSDT | 19 | RED | 20 | No |
| MUBARAKUSDT | 83 | GREEN | 5 | No |
| MUSDT | 49 | RED | 9 | No |
| MYXUSDT | 33 | GREEN | 5 | No |
| NAORISUSDT | 58 | GREEN | 7 | No |
| NEARUSDT | 86 | GREEN | 29 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 58 | RED | 3 | No |
| NEOUSDT | 25 | GREEN | 6 | No |
| NIGHTUSDT | 83 | GREEN | 9 | No |
| NILUSDT | 13 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 57 | GREEN | 15 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| OGNUSDT | 8 | GREEN | 4 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 86 | RED | 20 | No |
| ONEUSDT | 25 | GREEN | 32 | No |
| ONGUSDT | 10 | RED | 15 | No |
| OPGUSDT | 85 | RED | 8 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 86 | GREEN | 27 | No |
| ORCAUSDT | 13 | GREEN | 6 | No |
| ORDERUSDT | 20 | GREEN | 2 | No |
| ORDIUSDT | 73 | RED | 13 | No |
| OUSDT | 86 | GREEN | 26 | Yes |
| PARTIUSDT | 60 | GREEN | 0 | No |
| PBRUSDT | 22 | GREEN | 4 | No |
| PENDLEUSDT | 84 | RED | 13 | No |
| PENGUUSDT | 86 | GREEN | 22 | No |
| PEOPLEUSDT | 48 | GREEN | 5 | No |
| PEPEUSDT | 86 | RED | 32 | Yes |
| PHAUSDT | 33 | GREEN | 8 | No |
| PIEVERSEUSDT | 86 | RED | 31 | No |
| PIPPINUSDT | 14 | RED | 14 | No |
| PIUSDT | 86 | RED | 15 | No |
| PIXELUSDT | 22 | RED | 20 | No |
| PLUMEUSDT | 61 | RED | 9 | No |
| PNUTUSDT | 16 | RED | 28 | No |
| POLUSDT | 83 | GREEN | 9 | No |
| POLYXUSDT | 20 | RED | 13 | No |
| PONSUSDT | 86 | GREEN | 28 | No |
| POPCATUSDT | 8 | RED | 28 | No |
| POWERUSDT | 89 | GREEN | 27 | No |
| POWRUSDT | 18 | GREEN | 10 | No |
| PRLUSDT | 20 | GREEN | 3 | No |
| PROMUSDT | 84 | GREEN | 7 | No |
| PROSUSDT | 70 | GREEN | 6 | No |
| PROVEUSDT | 17 | GREEN | 1 | No |
| PUMPUSDT | 86 | GREEN | 27 | No |
| PYTHUSDT | 86 | GREEN | 9 | No |
| QNTUSDT | 86 | GREEN | 13 | No |
| QUSDT | 62 | GREEN | 12 | No |
| RAREUSDT | 23 | RED | 4 | No |
| RAVEUSDT | 72 | RED | 12 | No |
| RAYUSDT | 87 | RED | 8 | No |
| RECALLUSDT | 25 | GREEN | 9 | No |
| REDUSDT | 35 | RED | 3 | No |
| RENDERUSDT | 86 | GREEN | 10 | No |
| RESOLVUSDT | 62 | GREEN | 3 | No |
| REUSDT | 51 | RED | 1 | No |
| REZUSDT | 25 | GREEN | 15 | No |
| RIVERUSDT | 86 | RED | 31 | No |
| ROBOUSDT | 48 | RED | 6 | No |
| RUNEUSDT | 87 | GREEN | 11 | No |
| RVNUSDT | 33 | GREEN | 4 | No |
| SAHARAUSDT | 32 | RED | 10 | No |
| SANDUSDT | 86 | GREEN | 14 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 77 | GREEN | 9 | No |
| SEIUSDT | 86 | GREEN | 3 | No |
| SENTUSDT | 78 | RED | 10 | No |
| SHELLUSDT | 53 | RED | 7 | No |
| SHIBUSDT | 86 | RED | 15 | No |
| SIRENUSDT | 70 | RED | 3 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 88 | RED | 38 | No |
| SKYUSDT | 78 | GREEN | 10 | No |
| SLXUSDT | 12 | GREEN | 10 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 86 | RED | 30 | No |
| SOMIUSDT | 46 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 48 | GREEN | 5 | No |
| SOPHUSDT | 7 | RED | 8 | No |
| SPACEUSDT | 41 | RED | 4 | No |
| SPKUSDT | 57 | GREEN | 8 | No |
| SPXUSDT | 33 | GREEN | 4 | No |
| SQDUSDT | 21 | RED | 5 | No |
| SSVUSDT | 20 | GREEN | 8 | No |
| STABLEUSDT | 19 | GREEN | 17 | No |
| STONKUSDT | 76 | RED | 5 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 86 | RED | 31 | Yes |
| STXUSDT | 86 | GREEN | 7 | No |
| SUIUSDT | 86 | GREEN | 26 | No |
| SUPERUSDT | 13 | GREEN | 13 | No |
| SUSDT | 26 | GREEN | 21 | No |
| SUSHIUSDT | 28 | RED | 8 | No |
| SYNUSDT | 61 | GREEN | 9 | No |
| SYRUPUSDT | 36 | GREEN | 3 | No |
| TAGUSDT | 73 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 86 | GREEN | 30 | No |
| THETAUSDT | 28 | GREEN | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 86 | GREEN | 8 | No |
| TLMUSDT | 27 | RED | 9 | No |
| TNSRUSDT | 32 | GREEN | 10 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 35 | GREEN | 1 | No |
| TRBUSDT | 71 | RED | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 20 | RED | 7 | No |
| TRUMPUSDT | 86 | GREEN | 21 | No |
| TRUSTUSDT | 72 | RED | 13 | No |
| TRXUSDT | 86 | RED | 8 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 8 | RED | 10 | No |
| TUTUSDT | 18 | RED | 5 | No |
| UAIUSDT | 68 | GREEN | 2 | No |
| UBUSDT | 58 | GREEN | 13 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 83 | GREEN | 8 | No |
| UNIUSDT | 86 | GREEN | 28 | No |
| USDBRLUSDT | 18 | RED | 4 | No |
| USDJPYUSDT | 18 | RED | 3 | No |
| USELESSUSDT | 86 | GREEN | 22 | No |
| USUALUSDT | 25 | RED | 7 | No |
| USUSDT | 9 | GREEN | 7 | No |
| VANAUSDT | 76 | GREEN | 8 | No |
| VELVETUSDT | 36 | RED | 10 | No |
| VETUSDT | 57 | RED | 10 | No |
| VIRTUALUSDT | 86 | GREEN | 5 | No |
| VTHOUSDT | 30 | RED | 7 | No |
| VVVUSDT | 86 | RED | 15 | No |
| WAXPUSDT | 11 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 46 | GREEN | 6 | No |
| WIFUSDT | 86 | GREEN | 11 | No |
| WLDUSDT | 86 | RED | 21 | No |
| WLFIUSDT | 86 | RED | 3 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 70 | GREEN | 31 | No |
| XANUSDT | 46 | GREEN | 5 | No |
| XLMUSDT | 86 | RED | 25 | No |
| XMRUSDT | 86 | RED | 25 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 86 | GREEN | 16 | No |
| XRPUSDT | 86 | GREEN | 26 | No |
| XTZUSDT | 36 | RED | 18 | No |
| XVGUSDT | 25 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 62 | GREEN | 21 | No |
| ZBTUSDT | 32 | RED | 2 | No |
| ZECUSDT | 86 | GREEN | 35 | No |
| ZENUSDT | 72 | GREEN | 6 | No |
| ZESTUSDT | 43 | RED | 10 | No |
| ZETAUSDT | 89 | RED | 5 | No |
| ZILUSDT | 48 | GREEN | 14 | No |
| ZKCUSDT | 23 | GREEN | 5 | No |
| ZKPUSDT | 13 | RED | 2 | No |
| ZKUSDT | 86 | GREEN | 11 | No |
| ZORAUSDT | 11 | RED | 2 | No |
| ZROUSDT | 86 | GREEN | 14 | No |
| 牛来USDT | 83 | RED | 6 | No |
| 龙虾USDT | 83 | RED | 13 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4614 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 12 | 1200 |
| $100m+ 24h futures turnover | 2 | 297 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 4143; negative outcomes: 17427; flat: 0
- Win rate among scored outcomes: 19.2%
- Gross positive outcomes: 8044.398583 USDT
- Gross negative outcomes: 44703.340443 USDT
- Total estimated net after trading fees: -36658.941860 USDT
- Profit factor (gross gains / gross losses): 0.180
- Average winning outcome: 1.941684 USDT
- Average losing outcome: -2.565177 USDT
- Mean estimated net result: -30.41 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3933 | 795 | 3138 | -26.02 |
| breakout | 3003 | 429 | 2574 | -36.09 |
| ema_volume | 14634 | 2919 | 11715 | -30.42 |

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
