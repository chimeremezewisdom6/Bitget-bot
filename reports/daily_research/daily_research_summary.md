# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-05T23:05:35.041891+00:00
- Session ended UTC: not recorded
- Collector cycles: 209
- Distinct symbols observed: 227
- Current Bitget turnover-watchlist contracts: 135
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2656
- Watch-only RSI conditions (no entry): 3245
- Two-snapshot order-book shadow outcomes: 24099
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 4849
- Checks meeting 40+ same-colour candles: 2

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 801
- Breakout-based trend starts found: 12662 (LONG: 5411; SHORT: 7251)
- Average direction-matching candle share in first hour: 32.6%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 801
- Complete trend events with early-window measurements: 12662

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12662 | 46.1% | 6303/12662 (49.8%) | 0.0665% |
| 10 | 12662 | 38.6% | 6400/12662 (50.5%) | 0.0834% |
| 15 | 12662 | 36.1% | 6503/12662 (51.4%) | 0.0900% |
| 20 | 12662 | 35.0% | 6439/12662 (50.9%) | 0.0672% |
| 30 | 12662 | 33.7% | 6450/12662 (50.9%) | 0.0605% |
| 60 | 12662 | 32.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 204
- LONG/SHORT ignition candidates (score at least 4/7): 33
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| AEROUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3641% | 0.7308% | 0.6403% | 1.833x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.3811% | 1.2825% | 1.8122% | 4.848x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| JCTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.8843% | 3.1335% | 2.6% | 1.737x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SYNUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.2334% | 1.5466% | 3.6111% | 2.257x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SIRENUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2789% | 1.6494% | 1.1449% | 0.392x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| OPGUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.1429% | 1.0604% | 0.929% | 2.174x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XLMUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2987% | -0.4885% | -0.4338% | 2.665x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| FILUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.0909% | 1.8564% | 2.9937% | 12.279x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4924% | -1.3311% | -0.9496% | 2.042x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| TIAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7327% | 1.753% | 1.3123% | 4.443x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000BONKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5805% | 0.9534% | 0.7673% | 3.367x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LDOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3927% | 0.7389% | 0.4271% | 2.21x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3008% | 1.2758% | 1.8749% | 2.508x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VIRTUALUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3305% | 0.5521% | 1.0731% | 5.273x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0451% | 0.244% | 0.2806% | 1.586x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6699% | 1.4465% | 0.8698% | 1.002x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CFGUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1183% | 1.0024% | 0.8937% | 7.827x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYAIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.6447% | 2.3179% | 2.5365% | 2.778x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MAGMAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.225% | 0.8121% | 0.6665% | 5.366x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MONUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3906% | 0.6527% | 0.9799% | 5.506x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BOMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2903% | 2.7771% | 2.2556% | 3.091x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5333% | 0.4369% | 0.5433% | 0.147x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LISTAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1758% | 0.5799% | 0.3198% | 1.649x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4444% | 0.4708% | 0.7133% | 2.567x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| DOGEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8138% | 0.9782% | 0.838% | 2.976x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| APTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4238% | 1.8538% | 0.5956% | 1.624x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AVAXUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | 0.2268% | 0.5424% | 0.4749% | 1.988x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2062% | 0.5914% | 0.6306% | 4.151x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| GRAMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4227% | 0.8238% | 0.7945% | 1.916x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4097% | -0.1668% | -0.1697% | 1.077x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| POLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2713% | 0.7537% | 0.4541% | 4.309x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.4507% | 1.3383% | 0.3515% | 5.078x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RAYUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6686% | 1.3299% | 1.2219% | 1.685x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5168% | 0.4348% | 0.7623% | 1.776x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MERLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3737% | -0.9658% | -0.5245% | 0.557x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ATOMUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2435% | 0.8526% | 0.9384% | 0.375x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RUNEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.243% | -0.4629% | -0.1312% | 0.556x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| 龙虾USDT | LONG | 3 / 7 | EARLY_PRESSURE | -1.166% | 3.1748% | 2.9484% | 0.515x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| BEATUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1023% | 0.3846% | 0.5707% | 0.473x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5618% | 1.0484% | 1.265% | 0.664x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| PIEVERSEUSDT | LONG | 2026-12-04 18:11 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.1847%
| SHIBUSDT | SHORT | 2026-12-04 14:35 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.7528%
| ARIAUSDT | LONG | 2026-12-04 01:00 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.3009%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 22 | RED | 10 | No |
| 1000SATSUSDT | 12 | RED | 14 | No |
| 1000XECUSDT | 5 | GREEN | 34 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 22 | RED | 24 | No |
| ACEUSDT | 12 | RED | 33 | No |
| ACTUSDT | 10 | RED | 24 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 22 | RED | 24 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 22 | RED | 15 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 22 | RED | 28 | No |
| ALGOUSDT | 22 | RED | 31 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 22 | RED | 21 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 22 | RED | 20 | No |
| APEUSDT | 10 | RED | 13 | No |
| APRUSDT | 22 | RED | 18 | No |
| APTUSDT | 22 | GREEN | 29 | No |
| ARBUSDT | 22 | RED | 33 | No |
| ARCUSDT | 5 | GREEN | 12 | No |
| ARIAUSDT | 22 | GREEN | 30 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 22 | RED | 20 | No |
| ARXUSDT | 22 | RED | 24 | No |
| ASTERUSDT | 22 | RED | 18 | No |
| ATOMUSDT | 22 | RED | 14 | No |
| ATUSDT | 12 | RED | 21 | No |
| AVAXUSDT | 22 | RED | 34 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 5 | GREEN | 17 | No |
| BABYUSDT | 15 | RED | 19 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 5 | GREEN | 1 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 22 | GREEN | 28 | No |
| BEAMUSDT | 19 | GREEN | 25 | No |
| BEATUSDT | 22 | GREEN | 17 | No |
| BERAUSDT | 15 | RED | 7 | No |
| BGBUSDT | 22 | RED | 15 | No |
| BIGTIMEUSDT | 15 | RED | 21 | No |
| BILLUSDT | 10 | RED | 17 | No |
| BIRBUSDT | 10 | GREEN | 7 | No |
| BLESSUSDT | 22 | RED | 28 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 22 | RED | 33 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 16 | RED | 21 | No |
| BSBUSDT | 10 | RED | 13 | No |
| BSVUSDT | 5 | RED | 25 | No |
| BTCUSDT | 22 | RED | 37 | Yes |
| BTWUSDT | 22 | GREEN | 36 | No |
| BUSDT | 16 | RED | 7 | No |
| CAKEUSDT | 14 | RED | 12 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 22 | RED | 3 | No |
| CFXUSDT | 10 | GREEN | 7 | No |
| CHIPUSDT | 22 | RED | 10 | No |
| CKBUSDT | 10 | GREEN | 33 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 5 | RED | 28 | No |
| COMPUSDT | 10 | RED | 26 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 21 | RED | 7 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 5 | RED | 16 | No |
| CRVUSDT | 22 | GREEN | 15 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 22 | RED | 19 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHUSDT | 17 | RED | 22 | No |
| DEEPUSDT | 1 | GREEN | 10 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 22 | RED | 32 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 5 | RED | 8 | No |
| DOSUSDT | 22 | GREEN | 26 | No |
| DOTUSDT | 22 | RED | 13 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 16 | RED | 19 | No |
| EIGENUSDT | 19 | RED | 13 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 22 | RED | 8 | No |
| ENAUSDT | 22 | RED | 31 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 20 | RED | 15 | No |
| ERAUSDT | 20 | GREEN | 21 | No |
| ESPUSDT | 5 | GREEN | 11 | No |
| ETCUSDT | 22 | RED | 20 | No |
| ETHFIUSDT | 22 | RED | 17 | No |
| ETHUSDT | 22 | RED | 33 | No |
| EULUSDT | 10 | RED | 25 | No |
| EURUSDUSDT | 11 | RED | 11 | No |
| EVAAUSDT | 22 | RED | 33 | No |
| FARTCOINUSDT | 22 | GREEN | 28 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 22 | RED | 14 | No |
| FFUSDT | 15 | RED | 15 | No |
| FIGHTUSDT | 10 | GREEN | 31 | No |
| FILUSDT | 22 | RED | 33 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 22 | GREEN | 17 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 15 | RED | 19 | No |
| GALAUSDT | 22 | RED | 23 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GMXUSDT | 5 | GREEN | 14 | No |
| GPSUSDT | 9 | GREEN | 5 | No |
| GRAMUSDT | 22 | RED | 24 | No |
| GRASSUSDT | 22 | RED | 12 | No |
| GRTUSDT | 15 | RED | 10 | No |
| GRVTUSDT | 22 | RED | 11 | No |
| GUSDT | 10 | RED | 11 | No |
| GWEIUSDT | 22 | GREEN | 7 | No |
| HAEDALUSDT | 5 | RED | 25 | No |
| HBARUSDT | 22 | GREEN | 29 | No |
| HOMEUSDT | 10 | RED | 18 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 22 | RED | 11 | No |
| HUSDT | 20 | GREEN | 9 | No |
| HYPEUSDT | 22 | RED | 31 | No |
| ICNTUSDT | 22 | GREEN | 18 | No |
| ICPUSDT | 22 | GREEN | 19 | No |
| IDOLUSDT | 22 | RED | 34 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 22 | GREEN | 27 | No |
| INJUSDT | 22 | GREEN | 29 | No |
| INXUSDT | 12 | GREEN | 15 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 6 | GREEN | 22 | No |
| IRYSUSDT | 22 | GREEN | 28 | No |
| JASMYUSDT | 10 | RED | 1 | No |
| JCTUSDT | 22 | RED | 30 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JSTUSDT | 4 | RED | 10 | No |
| JTOUSDT | 21 | RED | 17 | No |
| JUPUSDT | 22 | GREEN | 20 | No |
| KAIAUSDT | 11 | RED | 10 | No |
| KAITOUSDT | 22 | GREEN | 9 | No |
| KASUSDT | 22 | GREEN | 15 | No |
| KAVAUSDT | 19 | GREEN | 22 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 22 | GREEN | 20 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 22 | GREEN | 21 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 22 | GREEN | 9 | No |
| LINEAUSDT | 5 | GREEN | 12 | No |
| LINKUSDT | 22 | RED | 30 | No |
| LISTAUSDT | 17 | GREEN | 8 | No |
| LITUSDT | 22 | RED | 19 | No |
| LSKUSDT | 22 | RED | 14 | No |
| LTCUSDT | 22 | RED | 35 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 5 | GREEN | 30 | No |
| MAGICUSDT | 21 | GREEN | 22 | No |
| MAGMAUSDT | 20 | RED | 16 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 16 | RED | 20 | No |
| MARSCOINUSDT | 22 | RED | 16 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 22 | RED | 15 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 10 | GREEN | 33 | No |
| MERLUSDT | 10 | RED | 9 | No |
| METUSDT | 17 | GREEN | 8 | No |
| MEUSDT | 20 | RED | 4 | No |
| MMTUSDT | 22 | RED | 22 | No |
| MONUSDT | 22 | RED | 11 | No |
| MOODENGUSDT | 14 | RED | 11 | No |
| MORPHOUSDT | 18 | RED | 6 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 13 | GREEN | 4 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 22 | RED | 10 | No |
| MUSDT | 12 | GREEN | 11 | No |
| MYXUSDT | 21 | RED | 14 | No |
| NAORISUSDT | 22 | GREEN | 17 | No |
| NEARUSDT | 22 | RED | 34 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 13 | GREEN | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 22 | RED | 24 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 22 | RED | 27 | No |
| ONEUSDT | 13 | RED | 30 | No |
| ONGUSDT | 21 | RED | 9 | No |
| OPGUSDT | 20 | GREEN | 27 | No |
| OPUSDT | 22 | RED | 25 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 22 | GREEN | 10 | No |
| OUSDT | 13 | RED | 30 | No |
| PARTIUSDT | 10 | RED | 11 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 22 | RED | 20 | No |
| PENGUUSDT | 22 | RED | 23 | No |
| PEOPLEUSDT | 21 | RED | 18 | No |
| PEPEUSDT | 22 | RED | 32 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 22 | RED | 33 | No |
| PIPPINUSDT | 17 | RED | 24 | No |
| PIUSDT | 22 | RED | 15 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 22 | GREEN | 4 | No |
| PNUTUSDT | 12 | RED | 10 | No |
| POLUSDT | 22 | RED | 18 | No |
| POLYXUSDT | 5 | GREEN | 26 | No |
| PONSUSDT | 22 | RED | 30 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 20 | RED | 27 | No |
| PROMUSDT | 22 | GREEN | 13 | No |
| PROSUSDT | 18 | GREEN | 13 | No |
| PUMPUSDT | 22 | RED | 34 | No |
| PYTHUSDT | 22 | RED | 21 | No |
| QNTUSDT | 22 | RED | 25 | No |
| QUSDT | 19 | RED | 21 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 20 | RED | 18 | No |
| RAYUSDT | 22 | RED | 14 | No |
| RENDERUSDT | 22 | RED | 29 | No |
| RESOLVUSDT | 10 | RED | 25 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 22 | GREEN | 25 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 15 | RED | 21 | No |
| SAHARAUSDT | 22 | GREEN | 16 | No |
| SANDUSDT | 22 | RED | 27 | No |
| SAPIENUSDT | 9 | RED | 12 | No |
| SEIUSDT | 22 | GREEN | 21 | No |
| SENTUSDT | 5 | GREEN | 13 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 22 | RED | 32 | No |
| SIRENUSDT | 14 | RED | 17 | No |
| SKYAIUSDT | 22 | RED | 12 | No |
| SKYUSDT | 22 | RED | 13 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SOLUSDT | 22 | RED | 32 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 2 | GREEN | 9 | No |
| SPACEUSDT | 19 | GREEN | 25 | No |
| SPKUSDT | 19 | GREEN | 12 | No |
| SPXUSDT | 15 | RED | 16 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 12 | GREEN | 15 | No |
| STABLEUSDT | 10 | RED | 17 | No |
| STONKUSDT | 13 | RED | 13 | No |
| STRKUSDT | 22 | GREEN | 33 | No |
| STXUSDT | 22 | GREEN | 8 | No |
| SUIUSDT | 22 | RED | 29 | No |
| SUSDT | 10 | RED | 24 | No |
| SUSHIUSDT | 10 | RED | 7 | No |
| SYNUSDT | 12 | RED | 14 | No |
| TAGUSDT | 10 | GREEN | 24 | No |
| TAOUSDT | 22 | RED | 34 | No |
| THETAUSDT | 10 | RED | 4 | No |
| TIAUSDT | 22 | RED | 22 | No |
| TLMUSDT | 5 | RED | 5 | No |
| TRBUSDT | 16 | RED | 16 | No |
| TRUMPUSDT | 22 | RED | 32 | No |
| TRXUSDT | 22 | GREEN | 14 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 22 | GREEN | 28 | No |
| UBUSDT | 14 | RED | 8 | No |
| UNITASUSDT | 17 | GREEN | 13 | No |
| UNIUSDT | 22 | RED | 34 | No |
| USDBRLUSDT | 22 | RED | 3 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 22 | RED | 16 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 10 | RED | 29 | No |
| VELVETUSDT | 22 | RED | 21 | No |
| VETUSDT | 10 | RED | 24 | No |
| VIRTUALUSDT | 22 | RED | 20 | No |
| VVVUSDT | 22 | RED | 27 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 22 | GREEN | 28 | No |
| WLDUSDT | 22 | RED | 28 | No |
| WLFIUSDT | 22 | RED | 26 | No |
| WOOUSDT | 5 | GREEN | 34 | No |
| WUSDT | 10 | RED | 19 | No |
| XANUSDT | 10 | GREEN | 22 | No |
| XLMUSDT | 22 | GREEN | 34 | No |
| XMRUSDT | 22 | RED | 32 | No |
| XPLUSDT | 22 | RED | 28 | No |
| XRPUSDT | 22 | RED | 30 | Yes |
| XVGUSDT | 10 | RED | 30 | No |
| ZAMAUSDT | 5 | GREEN | 16 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 22 | RED | 38 | No |
| ZENUSDT | 18 | RED | 20 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZETAUSDT | 10 | GREEN | 26 | No |
| ZKUSDT | 15 | RED | 25 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 22 | RED | 26 | No |
| 牛来USDT | 22 | RED | 5 | No |
| 龙虾USDT | 22 | RED | 20 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4082 |
| $1m–$10m 24h futures turnover | 50 | 4980 |
| $10m–$100m 24h futures turnover | 29 | 2900 |
| $100m+ 24h futures turnover | 6 | 600 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 8400; negative outcomes: 15699; flat: 0
- Win rate among scored outcomes: 34.9%
- Gross positive outcomes: 41263.127454 USDT
- Gross negative outcomes: 70188.689389 USDT
- Total estimated net after trading fees: -28925.561935 USDT
- Profit factor (gross gains / gross losses): 0.588
- Average winning outcome: 4.912277 USDT
- Average losing outcome: -4.470902 USDT
- Mean estimated net result: -20.27 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 1881 | 420 | 1461 | -53.97 |
| breakout | 3765 | 1634 | 2131 | 6.84 |
| ema_volume | 18453 | 6346 | 12107 | -22.36 |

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
