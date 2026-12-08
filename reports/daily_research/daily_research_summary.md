# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-08T00:50:39.768581+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 227
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2622
- Watch-only RSI conditions (no entry): 4004
- Two-snapshot order-book shadow outcomes: 23374
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 6298
- Checks meeting 40+ same-colour candles: 7

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 794
- Breakout-based trend starts found: 12672 (LONG: 6190; SHORT: 6482)
- Average direction-matching candle share in first hour: 31.6%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 794
- Complete trend events with early-window measurements: 12672

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12672 | 45.2% | 6051/12672 (47.8%) | -0.0001% |
| 10 | 12672 | 37.8% | 6109/12672 (48.2%) | 0.0088% |
| 15 | 12672 | 35.3% | 6108/12672 (48.2%) | 0.0056% |
| 20 | 12672 | 34.2% | 6057/12672 (47.8%) | -0.0130% |
| 30 | 12672 | 32.9% | 6094/12672 (48.1%) | -0.0118% |
| 60 | 12672 | 31.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 207
- LONG/SHORT ignition candidates (score at least 4/7): 30
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| PENGUUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -0.4427% | -0.9979% | -1.4328% | 11.505x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| BIGTIMEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.3117% | -1.7254% | -1.6063% | 0.847x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| SPACEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.6909% | -0.9124% | -0.7467% | 71.793x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| INITUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.6843% | -0.5016% | -0.556% | 2.819x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| PEPEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.4904% | -0.5347% | -0.2776% | 3.283x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| BTWUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.847% | 0.743% | 0.8299% | 2.801x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000XECUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2561% | -0.8697% | -1.1406% | 26.249x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| LITUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5356% | -1.3284% | -1.2356% | 0.381x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| IDOLUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.7727% | -0.5138% | -0.5024% | 11.319x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| ENSUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3213% | -0.7818% | -0.8097% | 1.487x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| MYXUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3286% | -0.7634% | -0.6199% | 4.101x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| HAEDALUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5861% | -0.9489% | -1.412% | 5.705x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| BEAMUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.9384% | -1.0545% | -0.9683% | 1049.856x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| HYPEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4811% | -0.8995% | -0.9985% | 0.761x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ADAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3113% | -0.6206% | -0.4121% | 2.626x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| ARBUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2748% | -0.548% | -0.2692% | 1.132x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| JCTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.8383% | -1.4286% | -1.2023% | 0.343x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| QNTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.221% | -0.9116% | -0.8711% | 4.457x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| GRAMUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4067% | -0.7222% | -0.9526% | 3.07x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| ETHFIUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2755% | -0.6041% | -0.5768% | 1.724x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| CAKEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1829% | -0.7124% | -0.6953% | 1.159x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| RESOLVUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4115% | -1.0225% | -1.0087% | 0.368x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| VELVETUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4525% | -0.3842% | -0.8931% | 11.516x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| CPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 3.1526% | 6.1479% | 18.1201% | 2.658x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FLOKIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2086% | -0.4854% | -0.5675% | 0.706x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ZETAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.2905% | -3.774% | -1.827% | 3.784x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| AVAXUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1437% | -0.412% | -0.4292% | 3.134x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| XPLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5678% | -0.643% | -0.5205% | 1.794x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| LABUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3867% | -0.8181% | -0.6455% | 0.156x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| PONSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4522% | -1.0607% | 0.6802% | 0.804x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1607% | -0.3609% | -0.2325% | 6.041x | 2/1 | NO_CLEAR_OI_CONFIRMATION |
| JUPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1005% | -0.1506% | -0.0724% | 7.544x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| QUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5231% | -0.5393% | -0.4337% | 5.229x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| APEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2597% | -0.2597% | -0.3601% | 1.846x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| NIGHTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1363% | -0.7451% | -0.0543% | 1.462x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| NEMUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3611% | -0.4225% | -0.388% | 81.257x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| XPINUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6396% | -0.3903% | 0.1842% | 2.233x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| 1MCHEEMSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3783% | -0.552% | -4.2459% | 0.061x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| PENDLEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0325% | -0.5066% | -0.5947% | 1.941x | 2/1 | NO_CLEAR_OI_CONFIRMATION |
| CHIPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1468% | -0.439% | -1.2135% | 0.041x | 1/3 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| HBARUSDT | LONG | 2026-12-05 20:54 | 41 | 19 | 0 | 41 / 60 | 68.33% | 4.5269%
| PROMUSDT | LONG | 2026-12-05 07:08 | 41 | 17 | 2 | 41 / 60 | 68.33% | 6.2345%
| IDOLUSDT | LONG | 2026-12-05 09:24 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.5528%
| POWERUSDT | SHORT | 2026-12-07 10:22 | 19 | 40 | 1 | 40 / 60 | 66.67% | 4.8176%
| HYPEUSDT | SHORT | 2026-12-07 12:44 | 20 | 40 | 0 | 40 / 60 | 66.67% | 2.7784%
| OUSDT | LONG | 2026-12-05 00:11 | 39 | 21 | 0 | 39 / 60 | 65.0% | 23.3917%
| XPLUSDT | SHORT | 2026-12-05 00:18 | 20 | 39 | 1 | 39 / 60 | 65.0% | 8.14%
| BIGTIMEUSDT | SHORT | 2026-12-05 09:57 | 20 | 39 | 1 | 39 / 60 | 65.0% | 3.5193%
| GRAMUSDT | LONG | 2026-12-05 16:47 | 39 | 21 | 0 | 39 / 60 | 65.0% | 4.4487%
| AKEUSDT | LONG | 2026-12-05 13:24 | 39 | 20 | 1 | 39 / 60 | 65.0% | 5.5655%
| PEPEUSDT | LONG | 2026-12-06 10:34 | 39 | 21 | 0 | 39 / 60 | 65.0% | 0.9236%
| EVAAUSDT | LONG | 2026-12-06 06:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 9.2697%
| BTWUSDT | SHORT | 2026-12-06 09:51 | 21 | 39 | 0 | 39 / 60 | 65.0% | 7.3559%
| XLMUSDT | SHORT | 2026-12-06 00:56 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.3362%
| ACTUSDT | LONG | 2026-12-06 02:30 | 39 | 18 | 3 | 39 / 60 | 65.0% | 6.5669%
| ELSAUSDT | LONG | 2026-12-07 15:54 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.7511%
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
| PEPEUSDT | LONG | 2026-12-06 11:48 | 38 | 21 | 1 | 38 / 60 | 63.33% | 5.072%
| XLMUSDT | LONG | 2026-12-06 19:48 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.1377%
| MEMEUSDT | SHORT | 2026-12-06 08:19 | 19 | 38 | 3 | 38 / 60 | 63.33% | 4.4893%
| BLESSUSDT | LONG | 2026-12-06 07:27 | 38 | 18 | 4 | 38 / 60 | 63.33% | 6.3657%
| HYPEUSDT | SHORT | 2026-12-07 09:36 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.425%
| ALGOUSDT | SHORT | 2026-12-07 11:55 | 20 | 38 | 2 | 38 / 60 | 63.33% | 3.8599%
| ENAUSDT | SHORT | 2026-12-07 22:49 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.4169%
| XLMUSDT | SHORT | 2026-12-07 23:33 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.5341%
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
| ARBUSDT | LONG | 2026-12-06 10:30 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.0972%
| PIEVERSEUSDT | LONG | 2026-12-06 15:15 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.4821%
| METUSDT | LONG | 2026-12-06 10:25 | 37 | 18 | 5 | 37 / 60 | 61.67% | 10.1501%
| PONSUSDT | SHORT | 2026-12-06 15:00 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.054%
| XANUSDT | LONG | 2026-12-06 17:45 | 37 | 21 | 2 | 37 / 60 | 61.67% | 0.1019%
| ZECUSDT | SHORT | 2026-12-07 13:03 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.1323%
| STRKUSDT | SHORT | 2026-12-07 08:29 | 23 | 37 | 0 | 37 / 60 | 61.67% | 7.2518%
| ZETAUSDT | LONG | 2026-12-07 10:37 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.0051%
| NEARUSDT | SHORT | 2026-12-07 12:03 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.5767%
| NEARUSDT | LONG | 2026-12-07 19:27 | 37 | 23 | 0 | 37 / 60 | 61.67% | 0.7865%
| PIEVERSEUSDT | LONG | 2026-12-07 10:03 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.2481%
| PIEVERSEUSDT | LONG | 2026-12-07 11:04 | 37 | 23 | 0 | 37 / 60 | 61.67% | 8.5258%
| BTWUSDT | SHORT | 2026-12-07 07:33 | 23 | 37 | 0 | 37 / 60 | 61.67% | 5.5794%
| BTWUSDT | SHORT | 2026-12-07 18:40 | 22 | 37 | 1 | 37 / 60 | 61.67% | 4.2379%
| CKBUSDT | LONG | 2026-12-07 09:25 | 37 | 19 | 4 | 37 / 60 | 61.67% | 10.0297%
| BLESSUSDT | LONG | 2026-12-07 08:37 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.5313%
| SKYAIUSDT | LONG | 2026-12-07 07:38 | 37 | 22 | 1 | 37 / 60 | 61.67% | 18.7581%
| SAPIENUSDT | SHORT | 2026-12-07 09:50 | 23 | 37 | 0 | 37 / 60 | 61.67% | 7.9497%
| MEMEUSDT | SHORT | 2026-12-07 12:27 | 18 | 37 | 5 | 37 / 60 | 61.67% | 2.2507%
| ZETAUSDT | SHORT | 2026-12-05 09:53 | 22 | 36 | 2 | 36 / 60 | 60.0% | 4.4826%
| SOLUSDT | LONG | 2026-12-05 17:22 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.454%
| EVAAUSDT | LONG | 2026-12-05 17:48 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.535%
| PEPEUSDT | SHORT | 2026-12-05 01:43 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.3866%
| STRKUSDT | LONG | 2026-12-05 03:34 | 36 | 24 | 0 | 36 / 60 | 60.0% | 6.2018%
| ALGOUSDT | LONG | 2026-12-05 11:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.117%
| BNBUSDT | SHORT | 2026-12-05 15:12 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.8891%
| LINKUSDT | SHORT | 2026-12-05 11:50 | 22 | 36 | 2 | 36 / 60 | 60.0% | 3.3738%
| TAOUSDT | SHORT | 2026-12-05 11:50 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.6608%
| INJUSDT | SHORT | 2026-12-05 12:21 | 23 | 36 | 1 | 36 / 60 | 60.0% | 3.9538%
| FARTCOINUSDT | SHORT | 2026-12-05 10:27 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.6135%
| COMPUSDT | SHORT | 2026-12-05 14:45 | 23 | 36 | 1 | 36 / 60 | 60.0% | 4.9236%
| XMRUSDT | SHORT | 2026-12-05 05:56 | 20 | 36 | 4 | 36 / 60 | 60.0% | 3.6425%
| AAVEUSDT | SHORT | 2026-12-05 00:54 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.4377%
| AAVEUSDT | SHORT | 2026-12-05 11:50 | 21 | 36 | 3 | 36 / 60 | 60.0% | 2.7101%
| XPLUSDT | LONG | 2026-12-05 04:27 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.4983%
| ASTERUSDT | SHORT | 2026-12-05 12:13 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.183%
| BLESSUSDT | LONG | 2026-12-05 15:42 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.9628%
| AKEUSDT | LONG | 2026-12-05 17:23 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.8057%
| USELESSUSDT | LONG | 2026-12-05 13:36 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.8547%
| VIRTUALUSDT | SHORT | 2026-12-05 15:34 | 20 | 36 | 4 | 36 / 60 | 60.0% | 1.5807%
| CYSUSDT | SHORT | 2026-12-05 00:42 | 23 | 36 | 1 | 36 / 60 | 60.0% | -1.4516%
| ZETAUSDT | SHORT | 2026-12-05 09:53 | 22 | 36 | 2 | 36 / 60 | 60.0% | 4.4826%
| MEGAUSDT | LONG | 2026-12-05 21:11 | 36 | 18 | 6 | 36 / 60 | 60.0% | 4.865%
| ZECUSDT | SHORT | 2026-12-06 09:23 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.47%
| STRKUSDT | LONG | 2026-12-06 09:25 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.5025%
| POWERUSDT | LONG | 2026-12-06 14:25 | 36 | 24 | 0 | 36 / 60 | 60.0% | 15.7848%
| HYPEUSDT | LONG | 2026-12-06 09:12 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.3552%
| BTWUSDT | SHORT | 2026-12-06 19:33 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.9383%
| XLMUSDT | LONG | 2026-12-06 11:41 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.0933%
| AKEUSDT | LONG | 2026-12-06 02:22 | 36 | 23 | 1 | 36 / 60 | 60.0% | -0.3998%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 28 | RED | 10 | No |
| 1000SATSUSDT | 18 | RED | 20 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 6 | GREEN | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 28 | RED | 28 | No |
| ACEUSDT | 23 | RED | 14 | No |
| ACTUSDT | 16 | GREEN | 14 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 28 | RED | 22 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 28 | GREEN | 23 | No |
| AEVOUSDT | 10 | GREEN | 1 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 28 | GREEN | 29 | No |
| ALGOUSDT | 28 | RED | 34 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 28 | GREEN | 24 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 28 | GREEN | 23 | No |
| APEUSDT | 16 | RED | 14 | No |
| APRUSDT | 28 | RED | 11 | No |
| APTUSDT | 28 | GREEN | 24 | No |
| ARBUSDT | 28 | RED | 31 | No |
| ARCUSDT | 11 | RED | 30 | No |
| ARIAUSDT | 28 | GREEN | 26 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 8 | RED | 5 | No |
| ARUSDT | 28 | GREEN | 11 | No |
| ARXUSDT | 28 | GREEN | 26 | No |
| ASTERUSDT | 28 | RED | 20 | No |
| ATOMUSDT | 28 | GREEN | 15 | No |
| ATUSDT | 12 | RED | 21 | No |
| AUSDT | 6 | RED | 7 | No |
| AVAXUSDT | 28 | RED | 31 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 11 | GREEN | 26 | No |
| B2USDT | 6 | RED | 19 | No |
| BABYUSDT | 21 | GREEN | 4 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 5 | GREEN | 1 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 5 | RED | 13 | No |
| BBUSDT | 5 | GREEN | 34 | No |
| BCHUSDT | 28 | RED | 35 | No |
| BEAMUSDT | 25 | GREEN | 4 | No |
| BEATUSDT | 28 | RED | 28 | No |
| BERAUSDT | 21 | RED | 9 | No |
| BGBUSDT | 28 | RED | 19 | No |
| BICOUSDT | 6 | GREEN | 8 | No |
| BIGTIMEUSDT | 21 | RED | 25 | No |
| BILLUSDT | 16 | RED | 13 | No |
| BIRBUSDT | 15 | RED | 11 | No |
| BLESSUSDT | 28 | GREEN | 30 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 28 | RED | 32 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 21 | RED | 14 | No |
| BSBUSDT | 16 | RED | 31 | No |
| BSVUSDT | 10 | RED | 13 | No |
| BTCUSDT | 28 | RED | 35 | Yes |
| BTWUSDT | 28 | RED | 33 | No |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 10 | RED | 16 | No |
| CFGUSDT | 28 | GREEN | 7 | No |
| CFXUSDT | 10 | GREEN | 7 | No |
| CHIPUSDT | 28 | GREEN | 13 | No |
| CKBUSDT | 16 | RED | 32 | No |
| CLSUSDT | 18 | GREEN | 4 | No |
| COAIUSDT | 10 | GREEN | 18 | No |
| COMPUSDT | 16 | RED | 14 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 27 | GREEN | 27 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 11 | RED | 3 | No |
| CRVUSDT | 28 | GREEN | 19 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 28 | GREEN | 19 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHUSDT | 23 | RED | 12 | No |
| DEEPUSDT | 10 | RED | 1 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 28 | RED | 34 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 6 | RED | 21 | No |
| DOSUSDT | 22 | GREEN | 26 | No |
| DOTUSDT | 28 | GREEN | 10 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 25 | RED | 8 | No |
| ELICEUSDT | 10 | RED | 14 | No |
| ELSAUSDT | 28 | RED | 25 | Yes |
| ENAUSDT | 28 | RED | 32 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 26 | RED | 22 | No |
| ERAUSDT | 28 | GREEN | 30 | No |
| ESPUSDT | 11 | RED | 30 | No |
| ETCUSDT | 28 | GREEN | 21 | No |
| ETHFIUSDT | 28 | RED | 20 | No |
| ETHUSDT | 28 | RED | 33 | No |
| EULUSDT | 16 | RED | 21 | No |
| EURUSDUSDT | 17 | RED | 3 | No |
| EVAAUSDT | 28 | GREEN | 32 | No |
| FARTCOINUSDT | 28 | GREEN | 25 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 28 | RED | 19 | No |
| FFUSDT | 21 | GREEN | 34 | No |
| FIGHTUSDT | 16 | RED | 32 | No |
| FILUSDT | 28 | RED | 25 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 28 | RED | 16 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 20 | RED | 11 | No |
| GALAUSDT | 28 | RED | 18 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 15 | GREEN | 7 | No |
| GRAMUSDT | 28 | RED | 24 | No |
| GRASSUSDT | 28 | GREEN | 21 | No |
| GRTUSDT | 15 | RED | 10 | No |
| GRVTUSDT | 28 | RED | 25 | No |
| GUSDT | 16 | RED | 31 | No |
| GWEIUSDT | 28 | GREEN | 6 | No |
| HAEDALUSDT | 11 | RED | 11 | No |
| HBARUSDT | 28 | RED | 31 | No |
| HOMEUSDT | 16 | RED | 19 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 22 | RED | 11 | No |
| HUSDT | 26 | GREEN | 24 | No |
| HYPEUSDT | 28 | RED | 30 | No |
| ICNTUSDT | 28 | RED | 16 | No |
| ICPUSDT | 28 | GREEN | 15 | No |
| IDOLUSDT | 28 | RED | 20 | No |
| INFYUSDT | 9 | GREEN | 6 | No |
| INITUSDT | 28 | GREEN | 28 | No |
| INJUSDT | 28 | GREEN | 33 | No |
| INUSDT | 6 | RED | 6 | No |
| INXUSDT | 17 | GREEN | 9 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 11 | RED | 14 | No |
| IRYSUSDT | 28 | GREEN | 15 | No |
| JASMYUSDT | 16 | GREEN | 7 | No |
| JCTUSDT | 28 | RED | 21 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JSTUSDT | 9 | RED | 12 | No |
| JTOUSDT | 27 | GREEN | 18 | No |
| JUPUSDT | 28 | RED | 19 | No |
| KAIAUSDT | 11 | RED | 10 | No |
| KAITOUSDT | 28 | GREEN | 31 | No |
| KASUSDT | 28 | GREEN | 15 | No |
| KAVAUSDT | 25 | GREEN | 7 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 22 | GREEN | 20 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 28 | RED | 22 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 28 | RED | 17 | No |
| LINEAUSDT | 11 | RED | 8 | No |
| LINKUSDT | 28 | RED | 27 | No |
| LISTAUSDT | 22 | GREEN | 10 | No |
| LITUSDT | 28 | RED | 17 | No |
| LPTUSDT | 10 | GREEN | 0 | No |
| LSKUSDT | 27 | GREEN | 7 | No |
| LTCUSDT | 28 | GREEN | 26 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 11 | GREEN | 13 | No |
| MAGICUSDT | 26 | GREEN | 28 | No |
| MAGMAUSDT | 26 | GREEN | 14 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 16 | RED | 20 | No |
| MARSCOINUSDT | 28 | RED | 17 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 24 | GREEN | 8 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 16 | RED | 31 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METUSDT | 23 | RED | 14 | No |
| MEUSDT | 25 | GREEN | 21 | No |
| MINAUSDT | 11 | RED | 10 | No |
| MMTUSDT | 28 | RED | 14 | No |
| MONUSDT | 28 | GREEN | 19 | No |
| MOODENGUSDT | 20 | RED | 6 | No |
| MORPHOUSDT | 24 | RED | 17 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 13 | GREEN | 4 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 28 | RED | 12 | No |
| MUSDT | 18 | RED | 23 | No |
| MYXUSDT | 27 | RED | 17 | No |
| NAORISUSDT | 28 | GREEN | 19 | No |
| NEARUSDT | 28 | GREEN | 30 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 19 | RED | 8 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 28 | RED | 28 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 28 | RED | 30 | No |
| ONEUSDT | 19 | RED | 25 | No |
| ONGUSDT | 21 | RED | 9 | No |
| OPGUSDT | 26 | RED | 12 | No |
| OPUSDT | 28 | GREEN | 17 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 27 | GREEN | 8 | No |
| OUSDT | 19 | GREEN | 16 | No |
| PARTIUSDT | 10 | RED | 11 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 28 | GREEN | 26 | No |
| PENGUUSDT | 28 | RED | 19 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 28 | RED | 36 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 28 | GREEN | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 28 | RED | 21 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 28 | RED | 10 | No |
| PNUTUSDT | 12 | RED | 10 | No |
| POLUSDT | 28 | RED | 14 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 28 | GREEN | 32 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 26 | RED | 34 | No |
| PROMUSDT | 28 | RED | 11 | No |
| PROSUSDT | 18 | GREEN | 13 | No |
| PROVEUSDT | 5 | GREEN | 10 | No |
| PUMPUSDT | 28 | RED | 21 | No |
| PYTHUSDT | 28 | RED | 21 | No |
| QNTUSDT | 28 | GREEN | 28 | No |
| QUSDT | 25 | GREEN | 16 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 26 | RED | 20 | No |
| RAYUSDT | 28 | RED | 18 | No |
| RENDERUSDT | 28 | GREEN | 25 | No |
| RESOLVUSDT | 16 | RED | 16 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 28 | GREEN | 19 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 21 | RED | 14 | No |
| SAHARAUSDT | 27 | GREEN | 10 | No |
| SANDUSDT | 28 | GREEN | 21 | No |
| SAPIENUSDT | 15 | GREEN | 22 | No |
| SEIUSDT | 28 | RED | 15 | No |
| SENTUSDT | 16 | GREEN | 17 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 28 | RED | 26 | No |
| SIRENUSDT | 20 | RED | 10 | No |
| SKYAIUSDT | 28 | RED | 29 | No |
| SKYUSDT | 27 | GREEN | 7 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 28 | RED | 34 | No |
| SOONUSDT | 16 | RED | 19 | No |
| SOPHUSDT | 8 | GREEN | 15 | No |
| SPACEUSDT | 25 | RED | 14 | No |
| SPKUSDT | 25 | RED | 12 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 17 | RED | 12 | No |
| STABLEUSDT | 16 | RED | 16 | No |
| STONKUSDT | 19 | GREEN | 17 | No |
| STRKUSDT | 28 | RED | 36 | No |
| STXUSDT | 28 | RED | 19 | No |
| SUIUSDT | 28 | RED | 30 | No |
| SUSDT | 15 | GREEN | 9 | No |
| SUSHIUSDT | 15 | GREEN | 8 | No |
| SYNUSDT | 17 | RED | 17 | No |
| TAGUSDT | 15 | GREEN | 2 | No |
| TAOUSDT | 28 | RED | 31 | No |
| THETAUSDT | 16 | GREEN | 10 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 28 | GREEN | 19 | No |
| TLMUSDT | 5 | RED | 5 | No |
| TRBUSDT | 21 | RED | 5 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 28 | RED | 29 | No |
| TRXUSDT | 28 | GREEN | 20 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 28 | RED | 21 | No |
| UBUSDT | 20 | GREEN | 18 | No |
| UNITASUSDT | 23 | GREEN | 6 | No |
| UNIUSDT | 28 | RED | 28 | No |
| USDBRLUSDT | 28 | GREEN | 14 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 28 | GREEN | 27 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 16 | RED | 23 | No |
| VELVETUSDT | 28 | RED | 18 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 28 | GREEN | 16 | No |
| VVVUSDT | 28 | RED | 23 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 28 | RED | 18 | No |
| WLDUSDT | 28 | RED | 29 | No |
| WLFIUSDT | 28 | GREEN | 20 | No |
| WOOUSDT | 10 | RED | 21 | No |
| WUSDT | 10 | RED | 19 | No |
| XANUSDT | 16 | RED | 22 | No |
| XLMUSDT | 28 | RED | 36 | No |
| XMRUSDT | 28 | GREEN | 28 | No |
| XPINUSDT | 6 | RED | 23 | No |
| XPLUSDT | 28 | GREEN | 26 | No |
| XRPUSDT | 28 | RED | 30 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 10 | RED | 6 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 28 | GREEN | 30 | No |
| ZENUSDT | 23 | RED | 9 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZETAUSDT | 16 | RED | 36 | No |
| ZKPUSDT | 6 | GREEN | 8 | No |
| ZKUSDT | 21 | GREEN | 17 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 28 | RED | 32 | No |
| 牛来USDT | 28 | GREEN | 9 | No |
| 龙虾USDT | 28 | RED | 14 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4684 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 14 | 1202 |
| $100m+ 24h futures turnover | 5 | 599 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7499; negative outcomes: 15875; flat: 0
- Win rate among scored outcomes: 32.1%
- Gross positive outcomes: 33639.910751 USDT
- Gross negative outcomes: 75196.625573 USDT
- Total estimated net after trading fees: -41556.714822 USDT
- Profit factor (gross gains / gross losses): 0.447
- Average winning outcome: 4.485920 USDT
- Average losing outcome: -4.736795 USDT
- Mean estimated net result: -31.15 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2880 | 949 | 1931 | -31.29 |
| breakout | 3255 | 947 | 2308 | -33.73 |
| ema_volume | 17239 | 5603 | 11636 | -30.63 |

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
