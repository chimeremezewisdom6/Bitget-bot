# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-04T22:30:52.537423+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 290
- Current Bitget turnover-watchlist contracts: 126
- Market observation rows: 5800
- Candidate signals eligible for entry evaluation: 972
- Watch-only RSI conditions (no entry): 1632
- Two-snapshot order-book shadow outcomes: 7455
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 2721
- Checks meeting 40+ same-colour candles: 0

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 866
- Breakout-based trend starts found: 13604 (LONG: 5748; SHORT: 7856)
- Average direction-matching candle share in first hour: 32.6%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 865
- Complete trend events with early-window measurements: 13528

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 13528 | 45.6% | 6984/13528 (51.6%) | 0.0839% |
| 10 | 13528 | 38.3% | 7051/13528 (52.1%) | 0.1047% |
| 15 | 13528 | 35.8% | 7129/13528 (52.7%) | 0.1111% |
| 20 | 13528 | 34.8% | 6991/13528 (51.7%) | 0.0893% |
| 30 | 13528 | 33.7% | 6928/13528 (51.2%) | 0.0697% |
| 60 | 13528 | 32.7% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 282
- LONG/SHORT ignition candidates (score at least 4/7): 28
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ALGOUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.4896% | 1.1852% | 0.9393% | 2.586x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CFGUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.8075% | 1.9048% | 4.4226% | 1.386x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ASTERUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4098% | 0.5386% | 0.2719% | 1.613x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CYSUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.9657% | -1.5991% | -2.6985% | 1.531x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| AAVEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1297% | -0.6687% | -0.7355% | 0.499x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| QNTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4691% | -1.1202% | -2.0021% | 4.096x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| 牛来USDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4284% | -1.6088% | 2.5024% | 0.064x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| IDOLUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2783% | -0.7531% | -0.6168% | 3.27x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| CTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.347% | -1.3585% | -5.3714% | 4.024x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| SPACEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5036% | -0.6704% | -1.0403% | 3.742x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| TUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4104% | 0.5135% | 0.5026% | 1.028x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CKBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 3.2091% | 2.1516% | 4.5895% | 2.96x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XANUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3059% | -1.7053% | -3.587% | 0.591x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| LINKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1628% | -0.7839% | -0.8573% | 4.135x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| CYBERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2845% | 0.4274% | 0.4023% | 2.627x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NIGHTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.021% | -0.356% | -0.5314% | 0.662x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| ETCUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1245% | -0.4961% | -0.8209% | 1.134x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ETHFIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6447% | 0.3084% | -0.2194% | 1.874x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| INITUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1962% | -0.1695% | -0.0146% | 3.131x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| QUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4281% | -1.4382% | -1.1926% | 0.256x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| USUALUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4409% | 0.7073% | 0.799% | 6.413x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GWEIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5176% | 0.5176% | 0.3106% | 5.329x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| UAIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7243% | -1.1874% | -0.8991% | 0.678x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ARXUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2283% | 0.0866% | 0.2847% | 8.07x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| DASHUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5496% | -0.7101% | -0.9556% | 0.424x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ONGUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2919% | -1.421% | -1.5224% | 1.106x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| TUTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -2.0212% | -2.1154% | -2.0653% | 0.83x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| SLXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.695% | 0.9875% | 2.5074% | 0.793x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.4215% | -0.2615% | -0.2702% | 0.424x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| ELSAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.7881% | -0.1982% | -1.9475% | 4.851x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| AKEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.2495% | -3.4387% | 0.9664% | 0.781x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2123% | -1.0159% | -1.3626% | 0.502x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| HBARUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7359% | -1.4399% | -1.4898% | 1.578x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| DGAIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3858% | 0.5696% | 0.5125% | 0.527x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GRAMUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 1.0571% | 0.6032% | 0.1114% | 0.714x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ELICEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2205% | 1.4065% | 1.4379% | 0.252x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BGBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1238% | -0.356% | -0.3898% | 0.713x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| RPLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1721% | 0.5199% | 0.4145% | 1.544x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HUMAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.4953% | -1.6791% | -2.3313% | 2.799x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| 1000BONKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1592% | -0.6336% | 0.3508% | 0.066x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000BONKUSDT | 13 | RED | 25 | No |
| 1000SATSUSDT | 3 | RED | 16 | No |
| 1MBABYDOGEUSDT | 1 | GREEN | 19 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 13 | RED | 35 | No |
| ACEUSDT | 12 | RED | 33 | No |
| ACTUSDT | 1 | GREEN | 30 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 13 | RED | 29 | No |
| AEONUSDT | 12 | GREEN | 17 | No |
| AEROUSDT | 13 | RED | 19 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 13 | RED | 31 | No |
| ALGOUSDT | 13 | GREEN | 31 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 13 | GREEN | 27 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 13 | RED | 12 | No |
| APEUSDT | 1 | RED | 21 | No |
| APRUSDT | 13 | RED | 24 | No |
| APTUSDT | 13 | RED | 34 | No |
| ARBUSDT | 13 | RED | 33 | No |
| ARIAUSDT | 13 | RED | 29 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 13 | RED | 23 | No |
| ARXUSDT | 12 | RED | 15 | No |
| ASTERUSDT | 13 | RED | 27 | No |
| ATOMUSDT | 13 | RED | 23 | No |
| ATUSDT | 12 | RED | 21 | No |
| AVAXUSDT | 13 | RED | 30 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 1 | RED | 14 | No |
| BABYUSDT | 12 | GREEN | 21 | No |
| BANKUSDT | 13 | RED | 25 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 1 | RED | 19 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 13 | RED | 34 | No |
| BEAMUSDT | 13 | RED | 9 | No |
| BEATUSDT | 13 | RED | 30 | No |
| BERAUSDT | 6 | RED | 12 | No |
| BGBUSDT | 13 | RED | 26 | No |
| BIGTIMEUSDT | 6 | GREEN | 29 | No |
| BILLUSDT | 1 | RED | 35 | No |
| BLESSUSDT | 13 | GREEN | 30 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 13 | RED | 31 | No |
| BOMEUSDT | 13 | RED | 24 | No |
| BREVUSDT | 12 | RED | 17 | No |
| BRUSDT | 7 | RED | 32 | No |
| BSBUSDT | 1 | RED | 28 | No |
| BTCUSDT | 13 | RED | 31 | No |
| BTWUSDT | 13 | RED | 31 | No |
| BUSDT | 7 | RED | 17 | No |
| CAKEUSDT | 4 | GREEN | 9 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 12 | GREEN | 28 | No |
| CFXUSDT | 1 | RED | 9 | No |
| CHIPUSDT | 13 | RED | 23 | No |
| CKBUSDT | 1 | GREEN | 26 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 1 | RED | 18 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 1 | GREEN | 10 | No |
| CPUSDT | 12 | RED | 25 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CRVUSDT | 13 | RED | 27 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 13 | RED | 26 | No |
| CUSDT | 1 | RED | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 13 | RED | 26 | No |
| DASHUSDT | 8 | RED | 25 | No |
| DEXEUSDT | 13 | RED | 18 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 13 | RED | 34 | No |
| DOODUSDT | 5 | RED | 8 | No |
| DOSUSDT | 13 | RED | 28 | No |
| DOTUSDT | 13 | RED | 20 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 6 | RED | 9 | No |
| EIGENUSDT | 10 | RED | 16 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 13 | RED | 32 | No |
| ENAUSDT | 13 | RED | 30 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 11 | RED | 20 | No |
| ERAUSDT | 13 | RED | 21 | No |
| ETCUSDT | 13 | RED | 34 | No |
| ETHFIUSDT | 13 | RED | 19 | No |
| ETHUSDT | 13 | GREEN | 30 | No |
| EULUSDT | 1 | RED | 11 | No |
| EURUSDUSDT | 1 | GREEN | 4 | No |
| EVAAUSDT | 13 | RED | 33 | No |
| FARTCOINUSDT | 13 | RED | 32 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 13 | RED | 29 | No |
| FFUSDT | 7 | GREEN | 11 | No |
| FIGHTUSDT | 1 | GREEN | 32 | No |
| FILUSDT | 13 | RED | 35 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 13 | RED | 26 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 6 | GREEN | 16 | No |
| GALAUSDT | 13 | RED | 27 | No |
| GASUSDT | 1 | GREEN | 5 | No |
| GPSUSDT | 9 | GREEN | 5 | No |
| GRAMUSDT | 13 | GREEN | 29 | No |
| GRASSUSDT | 13 | GREEN | 24 | No |
| GRTUSDT | 5 | RED | 7 | No |
| GRVTUSDT | 12 | GREEN | 6 | No |
| GWEIUSDT | 12 | RED | 5 | No |
| HAEDALUSDT | 1 | RED | 15 | No |
| HBARUSDT | 13 | RED | 32 | No |
| HOMEUSDT | 1 | RED | 26 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 13 | GREEN | 14 | No |
| HUSDT | 11 | GREEN | 21 | No |
| HYPEUSDT | 13 | RED | 37 | No |
| ICNTUSDT | 13 | RED | 22 | No |
| ICPUSDT | 13 | GREEN | 28 | No |
| IDOLUSDT | 13 | RED | 32 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 13 | RED | 29 | No |
| INJUSDT | 13 | RED | 33 | No |
| INXUSDT | 12 | GREEN | 15 | No |
| IOSTUSDT | 10 | RED | 16 | No |
| IRYSUSDT | 13 | RED | 30 | No |
| JASMYUSDT | 1 | GREEN | 14 | No |
| JCTUSDT | 13 | RED | 30 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JTOUSDT | 12 | RED | 25 | No |
| JUPUSDT | 13 | RED | 24 | No |
| KAIAUSDT | 2 | GREEN | 12 | No |
| KAITOUSDT | 13 | RED | 19 | No |
| KASUSDT | 13 | RED | 24 | No |
| KAVAUSDT | 9 | RED | 12 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 13 | GREEN | 10 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 13 | RED | 28 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 13 | RED | 22 | No |
| LINKUSDT | 13 | RED | 32 | No |
| LISTAUSDT | 12 | GREEN | 35 | No |
| LITUSDT | 13 | GREEN | 21 | No |
| LSKUSDT | 13 | RED | 17 | No |
| LTCUSDT | 13 | RED | 32 | No |
| LUNCUSDT | 13 | GREEN | 10 | No |
| MAGICUSDT | 11 | GREEN | 14 | No |
| MAGMAUSDT | 11 | GREEN | 22 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 7 | RED | 21 | No |
| MARSCOINUSDT | 13 | RED | 31 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 13 | RED | 19 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 1 | RED | 31 | No |
| METUSDT | 7 | RED | 4 | No |
| MEUSDT | 11 | RED | 21 | No |
| MMTUSDT | 13 | RED | 27 | No |
| MONUSDT | 13 | RED | 16 | No |
| MOODENGUSDT | 4 | RED | 25 | No |
| MORPHOUSDT | 9 | RED | 29 | No |
| MOVEUSDT | 5 | RED | 18 | No |
| MOVRUSDT | 4 | RED | 16 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 13 | GREEN | 14 | No |
| MUSDT | 2 | RED | 12 | No |
| MYXUSDT | 12 | RED | 25 | No |
| NAORISUSDT | 13 | GREEN | 17 | No |
| NEARUSDT | 13 | GREEN | 31 | No |
| NEMUSDT | 9 | RED | 11 | No |
| NIGHTUSDT | 13 | RED | 26 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 13 | RED | 30 | No |
| ONEUSDT | 9 | GREEN | 18 | No |
| ONGUSDT | 12 | RED | 21 | No |
| OPGUSDT | 10 | RED | 19 | No |
| OPUSDT | 13 | GREEN | 23 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 13 | RED | 29 | No |
| OUSDT | 4 | RED | 19 | No |
| PARTIUSDT | 1 | RED | 22 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 13 | RED | 29 | No |
| PENGUUSDT | 13 | RED | 27 | No |
| PEOPLEUSDT | 12 | RED | 32 | No |
| PEPEUSDT | 13 | RED | 37 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 13 | RED | 33 | No |
| PIPPINUSDT | 12 | RED | 32 | No |
| PIUSDT | 13 | RED | 25 | No |
| PIXELUSDT | 1 | GREEN | 22 | No |
| PLUMEUSDT | 13 | GREEN | 10 | No |
| PNUTUSDT | 5 | RED | 22 | No |
| POLUSDT | 13 | RED | 21 | No |
| PONSUSDT | 13 | RED | 31 | No |
| POPCATUSDT | 3 | RED | 34 | No |
| POWERUSDT | 10 | GREEN | 12 | No |
| PROMUSDT | 13 | RED | 13 | No |
| PROSUSDT | 9 | GREEN | 11 | No |
| PUMPUSDT | 13 | RED | 33 | No |
| PYTHUSDT | 13 | GREEN | 24 | No |
| QNTUSDT | 13 | RED | 32 | No |
| QUSDT | 10 | RED | 28 | No |
| RAREUSDT | 13 | RED | 11 | No |
| RAVEUSDT | 11 | RED | 27 | No |
| RAYUSDT | 13 | RED | 25 | No |
| RENDERUSDT | 13 | RED | 33 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 13 | RED | 26 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 6 | RED | 20 | No |
| SAHARAUSDT | 13 | RED | 18 | No |
| SANDUSDT | 13 | RED | 28 | No |
| SAPIENUSDT | 9 | RED | 12 | No |
| SEIUSDT | 13 | RED | 31 | No |
| SENTUSDT | 5 | GREEN | 13 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 13 | RED | 29 | No |
| SIRENUSDT | 5 | RED | 24 | No |
| SKYAIUSDT | 12 | RED | 26 | No |
| SKYUSDT | 13 | RED | 24 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SOLUSDT | 13 | RED | 37 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 2 | GREEN | 9 | No |
| SPACEUSDT | 10 | RED | 21 | No |
| SPKUSDT | 10 | RED | 21 | No |
| SPXUSDT | 5 | GREEN | 7 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 3 | RED | 26 | No |
| STABLEUSDT | 1 | RED | 23 | No |
| STONKUSDT | 4 | GREEN | 27 | No |
| STRKUSDT | 13 | RED | 36 | No |
| STXUSDT | 13 | GREEN | 18 | No |
| SUIUSDT | 13 | RED | 31 | No |
| SUSDT | 1 | RED | 13 | No |
| SUSHIUSDT | 1 | GREEN | 5 | No |
| SYNUSDT | 3 | RED | 19 | No |
| TAGUSDT | 1 | GREEN | 19 | No |
| TAOUSDT | 13 | RED | 35 | No |
| TIAUSDT | 13 | RED | 30 | No |
| TRBUSDT | 7 | RED | 33 | No |
| TRUMPUSDT | 13 | RED | 29 | No |
| TRXUSDT | 13 | RED | 20 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 12 | RED | 17 | No |
| UAIUSDT | 13 | RED | 16 | No |
| UBUSDT | 5 | RED | 13 | No |
| UNITASUSDT | 12 | RED | 18 | No |
| UNIUSDT | 13 | RED | 35 | No |
| USDBRLUSDT | 13 | RED | 9 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 13 | RED | 29 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 1 | RED | 28 | No |
| VELVETUSDT | 13 | RED | 26 | No |
| VETUSDT | 1 | GREEN | 24 | No |
| VIRTUALUSDT | 13 | GREEN | 27 | No |
| VVVUSDT | 13 | RED | 30 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 13 | RED | 31 | No |
| WLDUSDT | 13 | RED | 31 | No |
| WLFIUSDT | 13 | GREEN | 24 | No |
| WUSDT | 1 | RED | 24 | No |
| XANUSDT | 1 | RED | 22 | No |
| XLMUSDT | 13 | RED | 32 | No |
| XMRUSDT | 13 | RED | 35 | No |
| XPLUSDT | 13 | RED | 27 | No |
| XRPUSDT | 13 | GREEN | 29 | No |
| XVGUSDT | 5 | GREEN | 14 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 13 | GREEN | 30 | No |
| ZENUSDT | 9 | RED | 16 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZKUSDT | 6 | RED | 14 | No |
| ZROUSDT | 13 | RED | 33 | No |
| 牛来USDT | 13 | RED | 20 | No |
| 龙虾USDT | 12 | GREEN | 7 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 488 |
| $1m–$10m 24h futures turnover | 50 | 507 |
| $10m–$100m 24h futures turnover | 20 | 252 |
| $100m+ 24h futures turnover | 6 | 86 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 2843; negative outcomes: 4612; flat: 0
- Win rate among scored outcomes: 38.1%
- Gross positive outcomes: 21928.935167 USDT
- Gross negative outcomes: 38437.848415 USDT
- Total estimated net after trading fees: -16508.913248 USDT
- Profit factor (gross gains / gross losses): 0.571
- Average winning outcome: 7.713308 USDT
- Average losing outcome: -8.334312 USDT
- Mean estimated net result: -39.85 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 1206 | 567 | 639 | -12.70 |
| breakout | 681 | 130 | 551 | -61.53 |
| ema_volume | 5568 | 2146 | 3422 | -43.08 |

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
