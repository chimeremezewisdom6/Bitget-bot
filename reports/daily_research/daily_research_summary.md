# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-05T23:05:35.041891+00:00
- Session ended UTC: not recorded
- Collector cycles: 4
- Distinct symbols observed: 219
- Current Bitget turnover-watchlist contracts: 135
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2594
- Watch-only RSI conditions (no entry): 3716
- Two-snapshot order-book shadow outcomes: 23690
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 4477
- Checks meeting 40+ same-colour candles: 2

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 803
- Breakout-based trend starts found: 12674 (LONG: 5374; SHORT: 7300)
- Average direction-matching candle share in first hour: 33.2%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 803
- Complete trend events with early-window measurements: 12674

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12674 | 46.5% | 6346/12674 (50.1%) | 0.0743% |
| 10 | 12674 | 39.1% | 6444/12674 (50.8%) | 0.0922% |
| 15 | 12674 | 36.5% | 6535/12674 (51.6%) | 0.0988% |
| 20 | 12674 | 35.5% | 6469/12674 (51.0%) | 0.0735% |
| 30 | 12674 | 34.2% | 6463/12674 (51.0%) | 0.0629% |
| 60 | 12674 | 33.2% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 208
- LONG/SHORT ignition candidates (score at least 4/7): 21
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| FOLKSUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -1.0234% | -1.0813% | -0.6814% | 4.777x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| BTWUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 2.7452% | 4.1475% | 3.967% | 3.087x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GRVTUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.138% | -0.2545% | 2.1441% | 2.334x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DOSUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.828% | -0.7437% | -0.6614% | 2.034x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| NIGHTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1881% | 1.0436% | 1.0934% | 3.579x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GWEIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2225% | 0.4459% | 0.2879% | 16.113x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RESOLVUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3175% | -0.6329% | -0.5508% | 4.662x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| EVAAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.7203% | -9.5414% | -8.7268% | 1.678x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| FILUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2795% | -0.178% | -0.3216% | 2.201x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| STABLEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4893% | 0.674% | 0.9005% | 2.007x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SIRENUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3324% | 0.2214% | 0.3759% | 19.245x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RUNEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5448% | -0.3474% | 0.0869% | 2.167x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4514% | 0.9773% | 1.9613% | 2.458x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| KAIAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4639% | -1.0482% | unavailable | 0.541x | 0/1 | OI_HISTORY_UNAVAILABLE |
| POPCATUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5228% | -0.6645% | -0.596% | 2.242x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| MEMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.697% | 2.9953% | 3.0185% | 1.853x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ACTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.318% | 1.068% | 0.6565% | 0.621x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.0542% | -1.0976% | -0.6128% | 7.214x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| TIAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3008% | -0.5572% | -0.3941% | 2.099x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| EULUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6605% | -0.3974% | -0.4018% | 3.668x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ZKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.339% | -1.0101% | -0.9006% | 11.829x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| VANAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1905% | 0.9069% | 1.9764% | 0.243x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.366% | 0.3956% | 2.225x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ARIAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.0334% | -1.0379% | -0.942% | 1.807x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| PARTIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4118% | -0.4801% | -0.3095% | 1.928x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| LSKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6965% | -0.5976% | -0.7774% | 12.64x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| ARXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0402% | 0.41% | 1.3072% | 2.752x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LABUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.7164% | 1.2789% | 0.7343% | 1.969x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1075% | 0.0% | 0.5548% | 1.732x | 2/1 | NO_CLEAR_OI_CONFIRMATION |
| NAORISUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1704% | -1.596% | -2.3388% | 2.86x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| SKYAIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3157% | 0.3633% | 0.3912% | 1.562x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.78% | -0.157% | -0.7055% | 1.772x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| ALLOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2431% | -0.5179% | -0.5676% | 4.563x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| MAGMAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.057% | 0.3861% | 0.3801% | 7.727x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7326% | -0.2046% | 1.0702% | 0.443x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.4525% | 0.8734% | 0.7715% | 2.119x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EIGENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7474% | -0.3003% | -0.7212% | 8.721x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| SAHARAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9395% | -1.3162% | -1.6057% | 32.498x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| BTCUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4588% | -0.2032% | -0.7636% | 0.703x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| HYPEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3537% | -0.4924% | -0.3589% | 1.713x | 1/4 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| EVAAUSDT | SHORT | 2026-12-04 17:09 | 18 | 41 | 1 | 41 / 60 | 68.33% | 42.2713%
| BEATUSDT | SHORT | 2026-12-04 14:27 | 18 | 41 | 1 | 41 / 60 | 68.33% | 4.7247%
| HBARUSDT | LONG | 2026-12-05 20:54 | 41 | 19 | 0 | 41 / 60 | 68.33% | 4.5269%
| PROMUSDT | LONG | 2026-12-05 07:08 | 41 | 17 | 2 | 41 / 60 | 68.33% | 6.2345%
| SOLUSDT | LONG | 2026-11-24 22:04 | 40 | 20 | 0 | 40 / 60 | 66.67% | 0.3963%
| PROSUSDT | LONG | 2026-11-25 06:48 | 40 | 20 | 0 | 40 / 60 | 66.67% | 11.0494%
| ETHUSDT | SHORT | 2026-12-03 23:58 | 19 | 40 | 1 | 40 / 60 | 66.67% | 0.2422%
| PARTIUSDT | SHORT | 2026-12-04 18:10 | 19 | 40 | 1 | 40 / 60 | 66.67% | 19.6536%
| IDOLUSDT | LONG | 2026-12-05 09:24 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.5528%
| EVAAUSDT | SHORT | 2026-11-25 01:53 | 20 | 39 | 1 | 39 / 60 | 65.0% | 3.5352%
| PONSUSDT | LONG | 2026-11-25 16:54 | 39 | 21 | 0 | 39 / 60 | 65.0% | 5.3471%
| EVAAUSDT | SHORT | 2026-12-04 19:39 | 21 | 39 | 0 | 39 / 60 | 65.0% | 30.4195%
| OUSDT | LONG | 2026-12-05 00:11 | 39 | 21 | 0 | 39 / 60 | 65.0% | 23.3917%
| XPLUSDT | SHORT | 2026-12-05 00:18 | 20 | 39 | 1 | 39 / 60 | 65.0% | 8.14%
| BIGTIMEUSDT | SHORT | 2026-12-05 09:57 | 20 | 39 | 1 | 39 / 60 | 65.0% | 3.5193%
| GRAMUSDT | LONG | 2026-12-05 16:47 | 39 | 21 | 0 | 39 / 60 | 65.0% | 4.4487%
| AKEUSDT | LONG | 2026-12-05 13:24 | 39 | 20 | 1 | 39 / 60 | 65.0% | 5.5655%
| LABUSDT | LONG | 2026-11-23 13:56 | 38 | 22 | 0 | 38 / 60 | 63.33% | 4.0981%
| UAIUSDT | LONG | 2026-11-23 13:57 | 38 | 22 | 0 | 38 / 60 | 63.33% | 3.1938%
| INITUSDT | SHORT | 2026-11-25 18:23 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.2657%
| CYSUSDT | LONG | 2026-11-25 01:58 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.6903%
| BTCUSDT | SHORT | 2026-12-04 14:15 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.9979%
| SOLUSDT | SHORT | 2026-12-04 14:36 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.3994%
| HYPEUSDT | SHORT | 2026-12-04 14:38 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.2274%
| HYPEUSDT | SHORT | 2026-12-05 00:32 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.2978%
| STRKUSDT | LONG | 2026-12-05 13:26 | 38 | 22 | 0 | 38 / 60 | 63.33% | 11.0299%
| ALGOUSDT | LONG | 2026-12-05 13:55 | 38 | 22 | 0 | 38 / 60 | 63.33% | 11.932%
| BTWUSDT | SHORT | 2026-12-05 05:22 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.662%
| BTWUSDT | SHORT | 2026-12-05 19:19 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.5666%
| COMPUSDT | LONG | 2026-12-05 03:26 | 38 | 20 | 2 | 38 / 60 | 63.33% | 9.5902%
| XMRUSDT | SHORT | 2026-12-05 12:19 | 22 | 38 | 0 | 38 / 60 | 63.33% | 5.0202%
| PONSUSDT | SHORT | 2026-12-05 11:49 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.6534%
| ZROUSDT | SHORT | 2026-12-05 15:12 | 19 | 38 | 3 | 38 / 60 | 63.33% | 2.3519%
| POWERUSDT | LONG | 2026-12-05 16:37 | 38 | 19 | 3 | 38 / 60 | 63.33% | 12.6981%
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
| ZETAUSDT | LONG | 2026-12-05 07:10 | 37 | 21 | 2 | 37 / 60 | 61.67% | 4.4764%
| ETHUSDT | SHORT | 2026-12-05 11:49 | 23 | 37 | 0 | 37 / 60 | 61.67% | 4.1426%
| SOLUSDT | SHORT | 2026-12-05 12:10 | 23 | 37 | 0 | 37 / 60 | 61.67% | 4.8649%
| EVAAUSDT | LONG | 2026-12-05 00:15 | 37 | 23 | 0 | 37 / 60 | 61.67% | 38.1645%
| PEPEUSDT | LONG | 2026-12-05 13:45 | 37 | 22 | 1 | 37 / 60 | 61.67% | 2.4651%
| STRKUSDT | LONG | 2026-12-05 21:46 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.486%
| ALGOUSDT | LONG | 2026-12-05 15:17 | 37 | 23 | 0 | 37 / 60 | 61.67% | 4.9944%
| BNBUSDT | SHORT | 2026-12-05 11:50 | 23 | 37 | 0 | 37 / 60 | 61.67% | 2.8161%
| CKBUSDT | LONG | 2026-12-05 13:30 | 37 | 23 | 0 | 37 / 60 | 61.67% | 10.8775%
| UNIUSDT | SHORT | 2026-12-05 11:49 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.0562%
| UNIUSDT | LONG | 2026-12-05 16:40 | 37 | 21 | 2 | 37 / 60 | 61.67% | 4.6409%
| GRAMUSDT | SHORT | 2026-12-05 11:49 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.5047%
| PONSUSDT | LONG | 2026-12-05 16:39 | 37 | 21 | 2 | 37 / 60 | 61.67% | 8.8066%
| VANAUSDT | LONG | 2026-12-05 00:17 | 37 | 22 | 1 | 37 / 60 | 61.67% | 3.9147%
| ARXUSDT | LONG | 2026-12-05 18:57 | 37 | 22 | 1 | 37 / 60 | 61.67% | 17.3642%
| ZETAUSDT | LONG | 2026-12-05 07:10 | 37 | 21 | 2 | 37 / 60 | 61.67% | 4.4764%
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
| XPLUSDT | LONG | 2026-11-25 16:55 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.4929%
| MONUSDT | LONG | 2026-11-25 02:34 | 36 | 18 | 6 | 36 / 60 | 60.0% | 3.8257%
| PENGUUSDT | SHORT | 2026-11-25 14:34 | 22 | 36 | 2 | 36 / 60 | 60.0% | -0.7404%
| MANTAUSDT | LONG | 2026-11-25 07:53 | 36 | 13 | 11 | 36 / 60 | 60.0% | 9.0723%
| USUSDT | LONG | 2026-11-25 16:50 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.7262%
| SOLUSDT | SHORT | 2026-12-04 04:58 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.2394%
| ZECUSDT | SHORT | 2026-12-04 13:59 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.3224%
| XRPUSDT | SHORT | 2026-12-04 14:35 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.0075%
| PEPEUSDT | SHORT | 2026-12-04 07:53 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.1688%
| STABLEUSDT | SHORT | 2026-12-04 14:47 | 21 | 36 | 3 | 36 / 60 | 60.0% | 6.7052%
| INJUSDT | SHORT | 2026-12-04 07:37 | 20 | 36 | 4 | 36 / 60 | 60.0% | 0.7348%
| INJUSDT | SHORT | 2026-12-04 21:25 | 20 | 36 | 4 | 36 / 60 | 60.0% | 3.0858%
| XLMUSDT | SHORT | 2026-12-04 03:57 | 21 | 36 | 3 | 36 / 60 | 60.0% | 0.762%
| FILUSDT | SHORT | 2026-12-04 14:35 | 20 | 36 | 4 | 36 / 60 | 60.0% | 2.763%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 21 | RED | 9 | No |
| 1000SATSUSDT | 11 | RED | 14 | No |
| 1MBABYDOGEUSDT | 9 | RED | 10 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 21 | RED | 23 | No |
| ACEUSDT | 12 | RED | 33 | No |
| ACTUSDT | 9 | GREEN | 24 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 21 | RED | 23 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 21 | RED | 13 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 21 | RED | 29 | No |
| ALGOUSDT | 21 | RED | 32 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 21 | RED | 19 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 21 | RED | 19 | No |
| APEUSDT | 9 | RED | 11 | No |
| APRUSDT | 21 | RED | 17 | No |
| APTUSDT | 21 | GREEN | 32 | No |
| ARBUSDT | 21 | RED | 34 | No |
| ARIAUSDT | 21 | GREEN | 29 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 21 | RED | 18 | No |
| ARXUSDT | 21 | GREEN | 25 | No |
| ASTERUSDT | 21 | GREEN | 18 | No |
| ATOMUSDT | 21 | RED | 14 | No |
| ATUSDT | 12 | RED | 21 | No |
| AVAXUSDT | 21 | RED | 33 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 9 | RED | 12 | No |
| BABYUSDT | 15 | RED | 19 | No |
| BANKUSDT | 21 | RED | 13 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 21 | GREEN | 29 | No |
| BEAMUSDT | 14 | RED | 11 | No |
| BEATUSDT | 21 | GREEN | 16 | No |
| BERAUSDT | 14 | RED | 7 | No |
| BGBUSDT | 21 | RED | 15 | No |
| BIGTIMEUSDT | 14 | RED | 17 | No |
| BILLUSDT | 9 | RED | 18 | No |
| BIRBUSDT | 9 | GREEN | 9 | No |
| BLESSUSDT | 21 | RED | 28 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 21 | RED | 31 | No |
| BOMEUSDT | 21 | RED | 13 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 11 | RED | 32 | No |
| BSBUSDT | 9 | RED | 12 | No |
| BTCUSDT | 21 | RED | 34 | Yes |
| BTWUSDT | 21 | GREEN | 36 | No |
| BUSDT | 15 | RED | 6 | No |
| CAKEUSDT | 10 | RED | 12 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 21 | RED | 4 | No |
| CFXUSDT | 5 | RED | 24 | No |
| CHIPUSDT | 17 | RED | 24 | No |
| CKBUSDT | 9 | GREEN | 33 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 5 | RED | 28 | No |
| COMPUSDT | 9 | RED | 24 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 20 | RED | 7 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 5 | RED | 16 | No |
| CRVUSDT | 21 | GREEN | 16 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 21 | GREEN | 19 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 21 | RED | 15 | No |
| DASHUSDT | 16 | RED | 21 | No |
| DEXEUSDT | 21 | GREEN | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 21 | RED | 31 | No |
| DOGSUSDT | 9 | GREEN | 8 | No |
| DOODUSDT | 5 | RED | 8 | No |
| DOSUSDT | 18 | RED | 16 | No |
| DOTUSDT | 21 | RED | 12 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 15 | RED | 19 | No |
| EIGENUSDT | 18 | RED | 12 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 21 | RED | 10 | No |
| ENAUSDT | 21 | RED | 30 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 19 | RED | 13 | No |
| ERAUSDT | 17 | RED | 29 | No |
| ETCUSDT | 21 | RED | 19 | No |
| ETHFIUSDT | 21 | RED | 19 | No |
| ETHUSDT | 21 | RED | 32 | No |
| EULUSDT | 9 | RED | 23 | No |
| EURUSDUSDT | 10 | RED | 12 | No |
| EVAAUSDT | 21 | RED | 33 | No |
| FARTCOINUSDT | 21 | GREEN | 28 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 21 | GREEN | 14 | No |
| FFUSDT | 14 | RED | 16 | No |
| FIGHTUSDT | 9 | GREEN | 31 | No |
| FILUSDT | 21 | RED | 33 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 21 | GREEN | 18 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 13 | RED | 14 | No |
| GALAUSDT | 21 | GREEN | 22 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GPSUSDT | 9 | GREEN | 5 | No |
| GRAMUSDT | 21 | RED | 23 | No |
| GRASSUSDT | 21 | RED | 11 | No |
| GRTUSDT | 10 | RED | 12 | No |
| GRVTUSDT | 21 | RED | 11 | No |
| GUSDT | 9 | RED | 10 | No |
| GWEIUSDT | 21 | GREEN | 6 | No |
| HAEDALUSDT | 5 | RED | 25 | No |
| HBARUSDT | 21 | GREEN | 31 | No |
| HOMEUSDT | 9 | RED | 17 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 21 | GREEN | 10 | No |
| HUSDT | 19 | GREEN | 9 | No |
| HYPEUSDT | 21 | RED | 32 | No |
| ICNTUSDT | 21 | GREEN | 18 | No |
| ICPUSDT | 21 | GREEN | 20 | No |
| IDOLUSDT | 21 | RED | 34 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 21 | GREEN | 28 | No |
| INJUSDT | 21 | GREEN | 29 | No |
| INXUSDT | 12 | GREEN | 15 | No |
| IOSTUSDT | 19 | GREEN | 16 | No |
| IOTAUSDT | 2 | RED | 17 | No |
| IRYSUSDT | 21 | GREEN | 30 | No |
| JASMYUSDT | 9 | RED | 1 | No |
| JCTUSDT | 21 | RED | 27 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JSTUSDT | 3 | GREEN | 11 | No |
| JTOUSDT | 20 | RED | 17 | No |
| JUPUSDT | 21 | GREEN | 19 | No |
| KAIAUSDT | 10 | RED | 9 | No |
| KAITOUSDT | 21 | GREEN | 9 | No |
| KASUSDT | 21 | GREEN | 16 | No |
| KAVAUSDT | 17 | GREEN | 19 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 21 | GREEN | 23 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 21 | GREEN | 19 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 21 | GREEN | 8 | No |
| LINKUSDT | 21 | GREEN | 28 | No |
| LISTAUSDT | 12 | GREEN | 35 | No |
| LITUSDT | 21 | RED | 18 | No |
| LSKUSDT | 21 | RED | 12 | No |
| LTCUSDT | 21 | RED | 33 | No |
| LUNCUSDT | 21 | RED | 4 | No |
| LYNUSDT | 5 | GREEN | 30 | No |
| MAGICUSDT | 16 | GREEN | 22 | No |
| MAGMAUSDT | 19 | RED | 12 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 15 | RED | 19 | No |
| MARSCOINUSDT | 21 | RED | 15 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 21 | RED | 14 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 9 | GREEN | 33 | No |
| MERLUSDT | 9 | RED | 9 | No |
| METUSDT | 16 | GREEN | 9 | No |
| MEUSDT | 19 | RED | 4 | No |
| MMTUSDT | 21 | RED | 21 | No |
| MONUSDT | 21 | RED | 10 | No |
| MOODENGUSDT | 13 | RED | 11 | No |
| MORPHOUSDT | 17 | RED | 6 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 12 | GREEN | 6 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 21 | RED | 11 | No |
| MUSDT | 11 | GREEN | 11 | No |
| MYXUSDT | 20 | RED | 14 | No |
| NAORISUSDT | 21 | RED | 18 | No |
| NEARUSDT | 21 | RED | 33 | No |
| NEIROCTOUSDT | 9 | RED | 14 | No |
| NEMUSDT | 13 | GREEN | 4 | No |
| NEOUSDT | 5 | GREEN | 29 | No |
| NIGHTUSDT | 21 | RED | 22 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 21 | RED | 25 | No |
| ONEUSDT | 13 | RED | 30 | No |
| ONGUSDT | 20 | RED | 8 | No |
| OPGUSDT | 15 | RED | 21 | No |
| OPUSDT | 21 | RED | 24 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 21 | GREEN | 11 | No |
| OUSDT | 12 | GREEN | 30 | No |
| PARTIUSDT | 9 | RED | 10 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 21 | RED | 19 | No |
| PENGUUSDT | 21 | RED | 23 | No |
| PEOPLEUSDT | 20 | GREEN | 19 | No |
| PEPEUSDT | 21 | RED | 31 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 21 | RED | 35 | No |
| PIPPINUSDT | 17 | RED | 24 | No |
| PIUSDT | 21 | RED | 17 | No |
| PIXELUSDT | 9 | RED | 7 | No |
| PLUMEUSDT | 21 | GREEN | 4 | No |
| PNUTUSDT | 10 | RED | 9 | No |
| POLUSDT | 21 | RED | 17 | No |
| PONSUSDT | 21 | RED | 31 | No |
| POPCATUSDT | 11 | RED | 25 | No |
| POWERUSDT | 19 | GREEN | 27 | No |
| PROMUSDT | 21 | GREEN | 11 | No |
| PROSUSDT | 17 | RED | 14 | No |
| PUMPUSDT | 21 | RED | 32 | No |
| PYTHUSDT | 21 | RED | 20 | No |
| QNTUSDT | 21 | GREEN | 24 | No |
| QUSDT | 18 | RED | 22 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 19 | RED | 18 | No |
| RAYUSDT | 21 | RED | 14 | No |
| RENDERUSDT | 21 | RED | 27 | No |
| RESOLVUSDT | 9 | RED | 26 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 21 | GREEN | 25 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 14 | RED | 18 | No |
| SAHARAUSDT | 17 | RED | 29 | No |
| SANDUSDT | 21 | RED | 26 | No |
| SAPIENUSDT | 9 | RED | 12 | No |
| SEIUSDT | 21 | GREEN | 22 | No |
| SENTUSDT | 5 | GREEN | 13 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 21 | RED | 33 | No |
| SIRENUSDT | 13 | RED | 15 | No |
| SKYAIUSDT | 21 | RED | 13 | No |
| SKYUSDT | 21 | RED | 15 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SOLUSDT | 21 | RED | 30 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 2 | GREEN | 9 | No |
| SPACEUSDT | 18 | GREEN | 26 | No |
| SPKUSDT | 14 | RED | 31 | No |
| SPXUSDT | 12 | GREEN | 17 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 7 | RED | 32 | No |
| STABLEUSDT | 9 | GREEN | 17 | No |
| STONKUSDT | 12 | GREEN | 13 | No |
| STRKUSDT | 21 | GREEN | 33 | No |
| STXUSDT | 21 | GREEN | 8 | No |
| SUIUSDT | 21 | RED | 29 | No |
| SUSDT | 9 | GREEN | 22 | No |
| SUSHIUSDT | 9 | RED | 7 | No |
| SYNUSDT | 11 | RED | 15 | No |
| TAGUSDT | 5 | RED | 27 | No |
| TAOUSDT | 21 | RED | 32 | No |
| THETAUSDT | 9 | RED | 3 | No |
| TIAUSDT | 21 | RED | 21 | No |
| TRBUSDT | 15 | GREEN | 14 | No |
| TRUMPUSDT | 21 | RED | 31 | No |
| TRXUSDT | 21 | GREEN | 15 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 20 | RED | 8 | No |
| UAIUSDT | 21 | GREEN | 29 | No |
| UBUSDT | 14 | RED | 8 | No |
| UNITASUSDT | 12 | RED | 18 | No |
| UNIUSDT | 21 | RED | 32 | No |
| USDBRLUSDT | 21 | RED | 3 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 21 | RED | 17 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 9 | RED | 29 | No |
| VELVETUSDT | 17 | RED | 29 | No |
| VETUSDT | 5 | GREEN | 22 | No |
| VIRTUALUSDT | 21 | RED | 21 | No |
| VVVUSDT | 21 | RED | 26 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 21 | GREEN | 30 | No |
| WLDUSDT | 21 | RED | 29 | No |
| WLFIUSDT | 21 | RED | 26 | No |
| WUSDT | 9 | RED | 18 | No |
| XANUSDT | 5 | RED | 36 | No |
| XLMUSDT | 21 | GREEN | 37 | No |
| XMRUSDT | 21 | RED | 31 | No |
| XPLUSDT | 21 | RED | 28 | No |
| XRPUSDT | 21 | RED | 29 | Yes |
| XVGUSDT | 5 | GREEN | 14 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 21 | RED | 34 | No |
| ZENUSDT | 17 | RED | 19 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZETAUSDT | 9 | GREEN | 27 | No |
| ZKUSDT | 14 | RED | 27 | No |
| ZORAUSDT | 3 | RED | 3 | No |
| ZROUSDT | 21 | RED | 24 | No |
| 牛来USDT | 21 | RED | 5 | No |
| 龙虾USDT | 21 | RED | 20 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4077 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 29 | 2036 |
| $100m+ 24h futures turnover | 6 | 600 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 9754; negative outcomes: 13936; flat: 0
- Win rate among scored outcomes: 41.2%
- Gross positive outcomes: 54354.677100 USDT
- Gross negative outcomes: 66498.194788 USDT
- Total estimated net after trading fees: -12143.517688 USDT
- Profit factor (gross gains / gross losses): 0.817
- Average winning outcome: 5.572553 USDT
- Average losing outcome: -4.771684 USDT
- Mean estimated net result: -7.37 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2217 | 833 | 1384 | -19.76 |
| breakout | 3051 | 1333 | 1718 | 4.13 |
| ema_volume | 18422 | 7588 | 10834 | -7.78 |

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
