# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-26T22:55:38.857734+00:00
- Session ended UTC: not recorded
- Collector cycles: 91
- Distinct symbols observed: 218
- Current Bitget turnover-watchlist contracts: 114
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2376
- Watch-only RSI conditions (no entry): 5680
- Two-snapshot order-book shadow outcomes: 21944
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 19

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 823
- Breakout-based trend starts found: 12688 (LONG: 6405; SHORT: 6283)
- Average direction-matching candle share in first hour: 23.4%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 823
- Complete trend events with early-window measurements: 12688

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12688 | 38.4% | 5725/12688 (45.1%) | -0.0262% |
| 10 | 12688 | 30.2% | 5787/12688 (45.6%) | -0.0155% |
| 15 | 12688 | 27.6% | 5814/12688 (45.8%) | -0.0141% |
| 20 | 12688 | 26.2% | 5762/12688 (45.4%) | -0.0200% |
| 30 | 12688 | 24.8% | 5730/12688 (45.2%) | -0.0071% |
| 60 | 12688 | 23.4% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 203
- LONG/SHORT ignition candidates (score at least 4/7): 27
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ICNTUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.2302% | 0.8757% | 1.3145% | 2.114x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZKUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3624% | 0.7775% | 0.6632% | 3.602x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1602% | 0.344% | 0.412% | 4.093x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AXISUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4361% | -0.2711% | 1.7116% | 5.642x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BARDUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2358% | 1.0702% | 1.3437% | 0.183x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DIAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6342% | 0.4219% | 0.0998% | 0.54x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1447% | 0.4451% | 0.3379% | 0.171x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.0739% | 0.4027% | 0.3611% | 1.534x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ORCAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.293% | 0.391% | 0.0269% | 2.788x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BEATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5919% | 2.1439% | 3.2767% | 1.876x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1815% | 0.6383% | 0.7473% | 1.603x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SAPIENUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1834% | -0.7521% | 1.2857% | 15.898x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1212% | 0.3645% | 0.3165% | 0.117x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MARSCOINUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3447% | 0.9911% | 0.8625% | 2.983x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ANIMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.343% | 0.7378% | 0.2517% | 0.041x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BANUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7522% | 0.7522% | 1.7735% | 25.679x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| EIGENUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1439% | 0.4329% | 0.4351% | 29.992x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2577% | -0.3432% | 0.6838% | 18.277x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2932% | -0.1524% | 0.0224% | 0.642x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| CATIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8341% | 0.8114% | 0.3836% | 1.706x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 4.4693% | 4.0816% | 2.0285% | 4.47x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.1927% | 0.9892% | 1.4467% | 14.588x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FOGOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0787% | 0.873% | 0.7995% | 12.425x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CFGUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4284% | 0.4946% | 2.2318% | 85.744x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PIXELUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5727% | 1.0744% | -0.0552% | 1.461x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| 龙虾USDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0209% | 2.3398% | 3.2571% | 0.599x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SYNUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3067% | 0.1914% | 1.2728% | 1.103x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2074% | 0.3322% | 0.1724% | 25.241x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SUPERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2004% | 0.2004% | 0.2523% | 2.922x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MIRAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2326% | 0.5837% | 0.3796% | 0.178x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3518% | 0.4107% | 0.304% | 1.443x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RENDERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2966% | 0.3363% | 0.2525% | 1.428x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3792% | 0.9405% | 1.9727% | 0.649x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3745% | -0.2446% | -0.4102% | 1.952x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| VIRTUALUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1246% | 0.6575% | 0.5093% | 3.643x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| UAIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3771% | 0.2396% | 0.2% | 4.754x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1462% | 0.4399% | 0.3799% | 0.499x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BILLUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2831% | 0.5964% | 0.8788% | 0.343x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4029% | 0.3131% | 0.5826% | 3.644x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AXSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.188% | 0.188% | 0.1891% | 4.497x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| AMDLUSDT | 63 | GREEN | 16 | No |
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
| ARUSDT | 76 | GREEN | 2 | No |
| ARXUSDT | 71 | GREEN | 8 | No |
| ASTERUSDT | 86 | GREEN | 9 | No |
| ATHUSDT | 10 | GREEN | 5 | No |
| ATOMUSDT | 86 | GREEN | 15 | No |
| ATUSDT | 69 | RED | 16 | No |
| AUCTIONUSDT | 22 | GREEN | 2 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 86 | GREEN | 24 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 63 | RED | 9 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 32 | GREEN | 2 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 49 | GREEN | 6 | No |
| BABYUSDT | 49 | RED | 4 | No |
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
| BIOUSDT | 49 | GREEN | 15 | No |
| BIRBUSDT | 82 | RED | 20 | No |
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
| BUSDT | 11 | GREEN | 6 | No |
| CAKEUSDT | 25 | RED | 4 | No |
| CAPUSDT | 75 | GREEN | 19 | Yes |
| CATIUSDT | 20 | RED | 33 | No |
| CCUSDT | 31 | RED | 7 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CFGUSDT | 84 | GREEN | 2 | No |
| CFXUSDT | 75 | GREEN | 6 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 85 | GREEN | 21 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 86 | GREEN | 7 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 37 | RED | 8 | No |
| COAIUSDT | 21 | RED | 11 | No |
| COMPUSDT | 80 | RED | 3 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 10 | RED | 5 | No |
| CPUSDT | 53 | RED | 1 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 53 | RED | 2 | No |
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
| DOGSUSDT | 25 | GREEN | 6 | No |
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
| ERAUSDT | 48 | GREEN | 3 | No |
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
| GRVTUSDT | 57 | RED | 11 | No |
| GUSDT | 46 | GREEN | 7 | No |
| GWEIUSDT | 81 | RED | 19 | No |
| HAEDALUSDT | 31 | GREEN | 14 | No |
| HBARUSDT | 86 | GREEN | 13 | No |
| HOLOUSDT | 2 | RED | 8 | No |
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
| IOSTUSDT | 20 | GREEN | 16 | No |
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
| KAIAUSDT | 74 | RED | 3 | No |
| KAITOUSDT | 65 | GREEN | 13 | No |
| KASUSDT | 86 | GREEN | 9 | No |
| KATUSDT | 26 | GREEN | 12 | No |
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
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 73 | GREEN | 2 | No |
| LTCUSDT | 86 | GREEN | 19 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 20 | GREEN | 13 | No |
| LYNUSDT | 14 | GREEN | 31 | No |
| MAGICUSDT | 45 | GREEN | 4 | No |
| MAGMAUSDT | 77 | RED | 9 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 76 | GREEN | 11 | No |
| MARSCOINUSDT | 86 | GREEN | 4 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 65 | RED | 9 | No |
| MEMEUSDT | 69 | RED | 12 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 7 | RED | 6 | No |
| METUSDT | 63 | GREEN | 15 | No |
| MEUSDT | 32 | GREEN | 29 | No |
| MEWUSDT | 10 | RED | 10 | No |
| MINAUSDT | 32 | RED | 6 | No |
| MIRAUSDT | 53 | GREEN | 23 | No |
| MMTUSDT | 86 | GREEN | 21 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 86 | GREEN | 13 | No |
| MOODENGUSDT | 25 | GREEN | 12 | No |
| MORPHOUSDT | 86 | GREEN | 8 | No |
| MOVEUSDT | 34 | RED | 30 | No |
| MOVRUSDT | 16 | RED | 20 | No |
| MUBARAKUSDT | 83 | RED | 6 | No |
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
| OPGUSDT | 85 | RED | 8 | No |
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
| PIPPINUSDT | 11 | RED | 14 | No |
| PIUSDT | 86 | RED | 16 | No |
| PIXELUSDT | 24 | RED | 20 | No |
| PLUMEUSDT | 59 | RED | 9 | No |
| PNUTUSDT | 16 | RED | 28 | No |
| POLUSDT | 83 | GREEN | 9 | No |
| POLYXUSDT | 20 | RED | 13 | No |
| PONSUSDT | 86 | GREEN | 28 | No |
| POPCATUSDT | 6 | RED | 28 | No |
| POWERUSDT | 90 | GREEN | 27 | No |
| POWRUSDT | 20 | GREEN | 10 | No |
| PRLUSDT | 22 | RED | 3 | No |
| PROMUSDT | 83 | RED | 6 | No |
| PROSUSDT | 73 | RED | 12 | No |
| PROVEUSDT | 17 | GREEN | 1 | No |
| PUMPUSDT | 86 | GREEN | 24 | No |
| PYTHUSDT | 86 | RED | 8 | No |
| QNTUSDT | 86 | GREEN | 10 | No |
| QUSDT | 59 | GREEN | 12 | No |
| RAREUSDT | 20 | RED | 4 | No |
| RAVEUSDT | 69 | RED | 12 | No |
| RAYUSDT | 86 | RED | 8 | No |
| RECALLUSDT | 27 | GREEN | 9 | No |
| REDUSDT | 35 | RED | 3 | No |
| RENDERUSDT | 86 | RED | 12 | No |
| RESOLVUSDT | 64 | GREEN | 3 | No |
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
| SKYAIUSDT | 87 | RED | 37 | No |
| SKYUSDT | 80 | GREEN | 8 | No |
| SLXUSDT | 12 | GREEN | 10 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 86 | GREEN | 30 | No |
| SOMIUSDT | 46 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 48 | GREEN | 5 | No |
| SOPHUSDT | 7 | RED | 8 | No |
| SPACEUSDT | 38 | RED | 4 | No |
| SPKUSDT | 55 | GREEN | 8 | No |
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
| TUTUSDT | 16 | RED | 5 | No |
| UAIUSDT | 67 | GREEN | 2 | No |
| UBUSDT | 56 | GREEN | 13 | No |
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
| VETUSDT | 57 | RED | 11 | No |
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
| 龙虾USDT | 82 | GREEN | 14 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4895 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 12 | 1200 |
| $100m+ 24h futures turnover | 2 | 209 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 4785; negative outcomes: 17159; flat: 0
- Win rate among scored outcomes: 21.8%
- Gross positive outcomes: 17448.007037 USDT
- Gross negative outcomes: 45970.315521 USDT
- Total estimated net after trading fees: -28522.308483 USDT
- Profit factor (gross gains / gross losses): 0.380
- Average winning outcome: 3.646396 USDT
- Average losing outcome: -2.679079 USDT
- Mean estimated net result: -22.91 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3792 | 744 | 3048 | -27.47 |
| breakout | 2661 | 592 | 2069 | -19.54 |
| ema_volume | 15491 | 3449 | 12042 | -22.37 |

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
