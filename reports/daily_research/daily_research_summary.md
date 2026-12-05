# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-04T22:30:52.537423+00:00
- Session ended UTC: not recorded
- Collector cycles: 239
- Distinct symbols observed: 212
- Current Bitget turnover-watchlist contracts: 126
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2655
- Watch-only RSI conditions (no entry): 3690
- Two-snapshot order-book shadow outcomes: 23655
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 3670
- Checks meeting 40+ same-colour candles: 2

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 899
- Breakout-based trend starts found: 14118 (LONG: 5894; SHORT: 8224)
- Average direction-matching candle share in first hour: 32.4%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 807
- Complete trend events with early-window measurements: 12676

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12676 | 45.0% | 6527/12676 (51.5%) | 0.0900% |
| 10 | 12676 | 37.4% | 6590/12676 (52.0%) | 0.1115% |
| 15 | 12676 | 34.8% | 6680/12676 (52.7%) | 0.1177% |
| 20 | 12676 | 33.8% | 6565/12676 (51.8%) | 0.0954% |
| 30 | 12676 | 32.6% | 6475/12676 (51.1%) | 0.0635% |
| 60 | 12676 | 31.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 48
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| SIRENUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.9777% | 1.1976% | 1.0555% | 1.945x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CYSUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.7872% | 0.8189% | 0.8438% | 1.536x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VELVETUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6527% | 0.8671% | 0.8624% | 3.755x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MUBARAKUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9318% | 0.9318% | 0.8855% | 5.966x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.3989% | 1.1336% | 3.2328% | 171.005x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| STRKUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 2.2909% | 2.0225% | 2.815% | 0.99x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9417% | 0.4779% | 0.7836% | 2.529x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 2.2212% | 1.1106% | 1.0608% | 1.557x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZKUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.7771% | 1.9417% | 1.8131% | 4.26x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7087% | 0.6748% | 0.5979% | 0.667x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LSKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5888% | 0.6876% | 1.1335% | 0.294x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6439% | 0.5145% | -0.5241% | 6.627x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| HOMEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7595% | 0.6639% | 0.7324% | 1.646x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| IRYSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4803% | 1.1605% | 0.6699% | 1.31x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| THETAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5505% | 0.828% | 1.1543% | 1.661x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SPACEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8708% | 1.8536% | 1.4294% | 0.804x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ELSAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4416% | 0.6702% | 0.6563% | 10.137x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.0482% | 1.7307% | 1.8967% | 2.65x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MOODENGUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3391% | 0.5523% | 5.4003% | 0.348x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| NEIROCTOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.1503% | 1.2587% | 4.9482% | 0.449x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2351% | 0.4611% | unavailable | 470.459x | 2/2 | OI_HISTORY_UNAVAILABLE |
| BGBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1099% | 0.1099% | 0.1091% | 6.195x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CRVUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.0117% | 0.7764% | 0.0934% | 0.157x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MYXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.0918% | 0.7252% | 0.6679% | 1.271x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RUNEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2679% | 0.3168% | 0.2248% | 2.103x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| NIGHTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0932% | 0.1866% | 0.2916% | 1.621x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RAYUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6464% | 0.355% | 0.175% | 0.908x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4739% | 0.7392% | -0.3155% | 0.179x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BSBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7401% | 0.7401% | -0.3725% | 0.982x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| IOSTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7655% | 0.7876% | 2.2262% | 1.11x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HUMAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5952% | 0.396% | 0.5877% | 26.352x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7241% | 0.6103% | 0.7291% | 0.174x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6387% | 0.7997% | 0.7325% | 0.185x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MAGMAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3848% | 0.3895% | 0.3543% | 9.713x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PIXELUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4047% | 0.2244% | 0.4481% | 0.744x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DOGEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3341% | 0.1779% | 0.3097% | 1.532x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2662% | 0.2662% | 0.3195% | 0.414x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8171% | 0.1353% | 1.4607% | 0.776x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| APTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2495% | 0.4687% | 0.1246% | 2.192x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2435% | 0.2435% | -0.1049% | 1.386x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |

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
| ZETAUSDT | LONG | 2026-12-05 07:10 | 37 | 21 | 2 | 37 / 60 | 61.67% | 4.4764%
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

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 17 | RED | 30 | No |
| 1000SATSUSDT | 7 | RED | 21 | No |
| 1MBABYDOGEUSDT | 5 | RED | 25 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 17 | GREEN | 30 | No |
| ACEUSDT | 12 | RED | 33 | No |
| ACTUSDT | 5 | GREEN | 30 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 17 | RED | 32 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 17 | RED | 29 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 17 | RED | 31 | No |
| ALGOUSDT | 17 | GREEN | 33 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 17 | GREEN | 24 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 17 | RED | 23 | No |
| APEUSDT | 5 | GREEN | 23 | No |
| APRUSDT | 17 | RED | 30 | No |
| APTUSDT | 17 | GREEN | 30 | No |
| ARBUSDT | 17 | RED | 31 | No |
| ARIAUSDT | 17 | RED | 35 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 17 | GREEN | 28 | No |
| ARXUSDT | 17 | RED | 27 | No |
| ASTERUSDT | 17 | RED | 31 | No |
| ATOMUSDT | 17 | GREEN | 28 | No |
| ATUSDT | 12 | RED | 21 | No |
| AVAXUSDT | 17 | RED | 32 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 5 | RED | 22 | No |
| BABYUSDT | 15 | RED | 19 | No |
| BANKUSDT | 17 | RED | 28 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 17 | GREEN | 31 | No |
| BEAMUSDT | 14 | RED | 11 | No |
| BEATUSDT | 17 | RED | 33 | No |
| BERAUSDT | 10 | RED | 30 | No |
| BGBUSDT | 17 | RED | 33 | No |
| BIGTIMEUSDT | 10 | RED | 33 | No |
| BILLUSDT | 5 | GREEN | 29 | No |
| BIRBUSDT | 5 | RED | 20 | No |
| BLESSUSDT | 17 | GREEN | 32 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 17 | GREEN | 31 | No |
| BOMEUSDT | 17 | RED | 31 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 11 | RED | 32 | No |
| BSBUSDT | 5 | RED | 28 | No |
| BTCUSDT | 17 | RED | 38 | Yes |
| BTWUSDT | 17 | RED | 35 | No |
| BUSDT | 11 | GREEN | 24 | No |
| CAKEUSDT | 9 | GREEN | 30 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 17 | GREEN | 22 | No |
| CFXUSDT | 5 | RED | 24 | No |
| CHIPUSDT | 17 | RED | 24 | No |
| CKBUSDT | 5 | GREEN | 29 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 5 | RED | 28 | No |
| COMPUSDT | 5 | GREEN | 36 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 16 | RED | 31 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 5 | RED | 16 | No |
| CRVUSDT | 17 | RED | 31 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 17 | GREEN | 32 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 17 | RED | 28 | No |
| DASHUSDT | 12 | GREEN | 27 | No |
| DEXEUSDT | 17 | RED | 28 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 17 | RED | 32 | No |
| DOGSUSDT | 5 | RED | 30 | No |
| DOODUSDT | 5 | RED | 8 | No |
| DOSUSDT | 17 | RED | 32 | No |
| DOTUSDT | 17 | RED | 29 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 11 | GREEN | 26 | No |
| EIGENUSDT | 14 | GREEN | 24 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 17 | RED | 29 | No |
| ENAUSDT | 17 | RED | 32 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 15 | GREEN | 26 | No |
| ERAUSDT | 17 | RED | 29 | No |
| ETCUSDT | 17 | RED | 34 | No |
| ETHFIUSDT | 17 | GREEN | 30 | No |
| ETHUSDT | 17 | RED | 31 | No |
| EULUSDT | 5 | RED | 24 | No |
| EURUSDUSDT | 1 | GREEN | 4 | No |
| EVAAUSDT | 17 | GREEN | 32 | No |
| FARTCOINUSDT | 17 | RED | 33 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 17 | RED | 30 | No |
| FFUSDT | 9 | RED | 18 | No |
| FIGHTUSDT | 5 | GREEN | 30 | No |
| FILUSDT | 17 | GREEN | 30 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 17 | RED | 31 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 10 | RED | 25 | No |
| GALAUSDT | 17 | RED | 30 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GPSUSDT | 9 | GREEN | 5 | No |
| GRAMUSDT | 17 | RED | 32 | No |
| GRASSUSDT | 17 | RED | 27 | No |
| GRTUSDT | 10 | RED | 12 | No |
| GRVTUSDT | 17 | GREEN | 26 | No |
| GUSDT | 5 | RED | 10 | No |
| GWEIUSDT | 17 | RED | 22 | No |
| HAEDALUSDT | 5 | RED | 25 | No |
| HBARUSDT | 17 | RED | 32 | No |
| HOMEUSDT | 5 | RED | 28 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 17 | RED | 28 | No |
| HUSDT | 15 | RED | 26 | No |
| HYPEUSDT | 17 | RED | 34 | No |
| ICNTUSDT | 17 | RED | 28 | No |
| ICPUSDT | 17 | RED | 31 | No |
| IDOLUSDT | 17 | RED | 31 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 17 | RED | 31 | No |
| INJUSDT | 17 | RED | 32 | No |
| INXUSDT | 12 | GREEN | 15 | No |
| IOSTUSDT | 15 | RED | 27 | No |
| IRYSUSDT | 17 | GREEN | 27 | No |
| JASMYUSDT | 5 | RED | 29 | No |
| JCTUSDT | 17 | RED | 35 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JTOUSDT | 16 | GREEN | 28 | No |
| JUPUSDT | 17 | GREEN | 30 | No |
| KAIAUSDT | 6 | RED | 29 | No |
| KAITOUSDT | 17 | RED | 29 | No |
| KASUSDT | 17 | GREEN | 29 | No |
| KAVAUSDT | 14 | RED | 24 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 17 | GREEN | 29 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 17 | RED | 34 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 17 | RED | 29 | No |
| LINKUSDT | 17 | GREEN | 30 | No |
| LISTAUSDT | 12 | GREEN | 35 | No |
| LITUSDT | 17 | GREEN | 29 | No |
| LSKUSDT | 17 | GREEN | 28 | No |
| LTCUSDT | 17 | RED | 31 | No |
| LUNCUSDT | 17 | RED | 25 | No |
| LYNUSDT | 5 | GREEN | 30 | No |
| MAGICUSDT | 16 | GREEN | 22 | No |
| MAGMAUSDT | 15 | RED | 32 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 11 | RED | 33 | No |
| MARSCOINUSDT | 17 | RED | 32 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 17 | RED | 26 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 5 | RED | 32 | No |
| MERLUSDT | 5 | GREEN | 29 | No |
| METUSDT | 12 | RED | 27 | No |
| MEUSDT | 15 | RED | 30 | No |
| MMTUSDT | 17 | RED | 31 | No |
| MONUSDT | 17 | RED | 27 | No |
| MOODENGUSDT | 9 | GREEN | 27 | No |
| MORPHOUSDT | 13 | RED | 28 | No |
| MOVEUSDT | 9 | RED | 28 | No |
| MOVRUSDT | 8 | RED | 29 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 17 | RED | 31 | No |
| MUSDT | 7 | RED | 15 | No |
| MYXUSDT | 16 | RED | 31 | No |
| NAORISUSDT | 17 | RED | 28 | No |
| NEARUSDT | 17 | RED | 31 | No |
| NEIROCTOUSDT | 5 | GREEN | 21 | No |
| NEMUSDT | 13 | GREEN | 4 | No |
| NEOUSDT | 5 | GREEN | 29 | No |
| NIGHTUSDT | 17 | RED | 30 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 17 | RED | 31 | No |
| ONEUSDT | 13 | RED | 30 | No |
| ONGUSDT | 16 | RED | 28 | No |
| OPGUSDT | 15 | RED | 21 | No |
| OPUSDT | 17 | RED | 29 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 17 | RED | 31 | No |
| OUSDT | 8 | RED | 27 | No |
| PARTIUSDT | 5 | RED | 33 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 17 | RED | 31 | No |
| PENGUUSDT | 17 | RED | 28 | No |
| PEOPLEUSDT | 16 | RED | 30 | No |
| PEPEUSDT | 17 | GREEN | 30 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 17 | RED | 33 | No |
| PIPPINUSDT | 17 | RED | 24 | No |
| PIUSDT | 17 | RED | 30 | No |
| PIXELUSDT | 5 | RED | 25 | No |
| PLUMEUSDT | 17 | GREEN | 24 | No |
| PNUTUSDT | 9 | RED | 21 | No |
| POLUSDT | 17 | RED | 30 | No |
| PONSUSDT | 17 | RED | 35 | No |
| POPCATUSDT | 7 | GREEN | 30 | No |
| POWERUSDT | 15 | GREEN | 16 | No |
| PROMUSDT | 17 | RED | 25 | No |
| PROSUSDT | 13 | GREEN | 26 | No |
| PUMPUSDT | 17 | RED | 31 | No |
| PYTHUSDT | 17 | GREEN | 29 | No |
| QNTUSDT | 17 | GREEN | 30 | No |
| QUSDT | 14 | RED | 30 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 15 | RED | 30 | No |
| RAYUSDT | 17 | RED | 30 | No |
| RENDERUSDT | 17 | RED | 31 | No |
| RESOLVUSDT | 5 | GREEN | 28 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 17 | RED | 31 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 10 | RED | 29 | No |
| SAHARAUSDT | 17 | RED | 29 | No |
| SANDUSDT | 17 | RED | 29 | No |
| SAPIENUSDT | 9 | RED | 12 | No |
| SEIUSDT | 17 | RED | 33 | No |
| SENTUSDT | 5 | GREEN | 13 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 17 | RED | 31 | No |
| SIRENUSDT | 9 | GREEN | 29 | No |
| SKYAIUSDT | 17 | RED | 30 | No |
| SKYUSDT | 17 | RED | 21 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SOLUSDT | 17 | GREEN | 32 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 2 | GREEN | 9 | No |
| SPACEUSDT | 14 | RED | 33 | No |
| SPKUSDT | 14 | RED | 31 | No |
| SPXUSDT | 10 | RED | 19 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 7 | RED | 32 | No |
| STABLEUSDT | 5 | RED | 31 | No |
| STONKUSDT | 8 | GREEN | 33 | No |
| STRKUSDT | 17 | GREEN | 32 | No |
| STXUSDT | 17 | GREEN | 25 | No |
| SUIUSDT | 17 | RED | 31 | No |
| SUSDT | 5 | RED | 27 | No |
| SUSHIUSDT | 5 | RED | 25 | No |
| SYNUSDT | 7 | RED | 27 | No |
| TAGUSDT | 5 | RED | 27 | No |
| TAOUSDT | 17 | RED | 32 | No |
| THETAUSDT | 5 | GREEN | 12 | No |
| TIAUSDT | 17 | RED | 31 | No |
| TRBUSDT | 11 | RED | 28 | No |
| TRUMPUSDT | 17 | RED | 32 | No |
| TRXUSDT | 17 | GREEN | 28 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 16 | RED | 27 | No |
| UAIUSDT | 17 | GREEN | 29 | No |
| UBUSDT | 10 | RED | 26 | No |
| UNITASUSDT | 12 | RED | 18 | No |
| UNIUSDT | 17 | RED | 31 | No |
| USDBRLUSDT | 17 | GREEN | 12 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 17 | GREEN | 31 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 5 | GREEN | 30 | No |
| VELVETUSDT | 17 | RED | 29 | No |
| VETUSDT | 5 | GREEN | 22 | No |
| VIRTUALUSDT | 17 | RED | 32 | No |
| VVVUSDT | 17 | GREEN | 29 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 17 | RED | 31 | No |
| WLDUSDT | 17 | GREEN | 29 | No |
| WLFIUSDT | 17 | RED | 32 | No |
| WUSDT | 5 | RED | 28 | No |
| XANUSDT | 5 | RED | 36 | No |
| XLMUSDT | 17 | RED | 31 | No |
| XMRUSDT | 17 | RED | 35 | No |
| XPLUSDT | 17 | RED | 36 | No |
| XRPUSDT | 17 | RED | 36 | Yes |
| XVGUSDT | 5 | GREEN | 14 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 17 | RED | 34 | No |
| ZENUSDT | 13 | RED | 25 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZETAUSDT | 5 | RED | 28 | No |
| ZKUSDT | 10 | RED | 28 | No |
| ZROUSDT | 17 | RED | 32 | No |
| 牛来USDT | 17 | RED | 27 | No |
| 龙虾USDT | 17 | RED | 38 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4078 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 20 | 2000 |
| $100m+ 24h futures turnover | 6 | 600 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 10264; negative outcomes: 13391; flat: 0
- Win rate among scored outcomes: 43.4%
- Gross positive outcomes: 61909.526339 USDT
- Gross negative outcomes: 66768.177009 USDT
- Total estimated net after trading fees: -4858.650671 USDT
- Profit factor (gross gains / gross losses): 0.927
- Average winning outcome: 6.031715 USDT
- Average losing outcome: -4.986049 USDT
- Mean estimated net result: -1.63 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2184 | 783 | 1401 | -21.77 |
| breakout | 2991 | 1489 | 1502 | 20.86 |
| ema_volume | 18480 | 7992 | 10488 | -2.89 |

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
