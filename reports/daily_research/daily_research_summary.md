# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-11T20:13:06.016762+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 306
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2654
- Watch-only RSI conditions (no entry): 4186
- Two-snapshot order-book shadow outcomes: 23160
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 7698
- Checks meeting 40+ same-colour candles: 8

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 797
- Breakout-based trend starts found: 12677 (LONG: 6183; SHORT: 6494)
- Average direction-matching candle share in first hour: 28.6%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 797
- Complete trend events with early-window measurements: 12677

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12677 | 42.4% | 6167/12677 (48.6%) | 0.0031% |
| 10 | 12677 | 35.0% | 6185/12677 (48.8%) | 0.0018% |
| 15 | 12677 | 32.5% | 6169/12677 (48.7%) | -0.0049% |
| 20 | 12677 | 31.3% | 6089/12677 (48.0%) | -0.0239% |
| 30 | 12677 | 29.9% | 6129/12677 (48.3%) | -0.0106% |
| 60 | 12677 | 28.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 284
- LONG/SHORT ignition candidates (score at least 4/7): 12
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| LINEAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9439% | 0.9439% | 0.7791% | 2.084x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.9716% | -1.5005% | -0.6977% | 4.092x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| AWEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9243% | 1.1664% | 0.7444% | 0.481x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KAVAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2699% | 0.4054% | 0.1227% | 109.765x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2054% | -0.546% | -0.8257% | 18.126x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| AUCTIONUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4174% | 1.2155% | 2.4312% | 0.138x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| IOTXUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3508% | -0.8435% | -0.4779% | 2.479x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| ZENUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1899% | -0.4735% | -0.8885% | 0.107x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| REZUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3982% | 0.6789% | -0.3834% | 0.594x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| STRKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5527% | 0.4748% | -0.1484% | 0.299x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| GIGGLEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.987% | -0.7808% | -1.4668% | 0.362x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SOONUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0427% | 0.2137% | 0.1764% | 4.767x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.2094% | 1.3253% | 1.1142% | 0.385x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.308% | 0.4769% | 0.0526% | 1.046x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1233% | -0.4302% | -0.4874% | 1.789x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ATOMUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1299% | -0.3985% | -0.5262% | 0.14x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| CFXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1436% | 0.1436% | 0.5706% | 0.168x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VELVETUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0148% | -0.3253% | 0.5097% | 5.006x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| UBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1612% | -0.1612% | -0.1427% | 9.196x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| BERAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3106% | 0.155% | 0.3215% | 0.016x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| EIGENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1462% | -0.7267% | -0.4057% | 1.998x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| PLUMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1124% | 0.225% | 0.0% | 2.423x | 1/0 | NO_CLEAR_OI_CONFIRMATION |
| CAPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.061% | 0.061% | 2.8914% | 0.416x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0072% | -0.2856% | 0.4324% | 1.644x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.2744% | -0.8104% | 3.948% | 0.598x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| MARSCOINUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3928% | -0.1465% | 4.3266% | 2.07x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| WLFIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4518% | 0.4518% | 0.1117% | 2.668x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XMRUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0679% | 0.4623% | 0.6665% | 0.323x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ESPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2288% | 0.6507% | 0.6199% | 0.006x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GRASSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2279% | 0.8955% | 0.4156% | 0.208x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| INXUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3567% | -0.3567% | -0.1885% | 33.162x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| BIOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3314% | -0.4139% | 0.2969% | 0.132x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FIDAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1241% | -0.1684% | 0.5078% | 0.353x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| API3USDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2611% | -0.3262% | -0.7188% | 6.897x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| KITEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1636% | -0.4566% | -0.8887% | 1.12x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| ONGUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3701% | -0.8913% | -0.9368% | 3.127x | 2/1 | NO_CLEAR_OI_CONFIRMATION |
| WOOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0777% | -0.695% | 1.1659% | 32.433x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SQDUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6838% | -3.2473% | -4.3089% | 2.996x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| SYNUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.353% | -1.3399% | 0.3221% | 0.254x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ZKCUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3372% | -1.4762% | -2.6942% | 0.074x | 3/2 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| INITUSDT | LONG | 2026-12-09 13:12 | 45 | 14 | 1 | 45 / 60 | 75.0% | 8.0119%
| ENAUSDT | LONG | 2026-12-08 17:14 | 44 | 14 | 2 | 44 / 60 | 73.33% | 10.3888%
| ACTUSDT | LONG | 2026-12-11 05:03 | 43 | 16 | 1 | 43 / 60 | 71.67% | 6.1173%
| EVAAUSDT | LONG | 2026-12-11 04:31 | 42 | 18 | 0 | 42 / 60 | 70.0% | 37.6629%
| PEPEUSDT | LONG | 2026-12-11 16:54 | 42 | 17 | 1 | 42 / 60 | 70.0% | 3.2304%
| PEPEUSDT | SHORT | 2026-12-10 00:47 | 18 | 41 | 1 | 41 / 60 | 68.33% | 1.2082%
| SKYAIUSDT | SHORT | 2026-12-10 06:09 | 19 | 41 | 0 | 41 / 60 | 68.33% | 22.3795%
| NMRUSDT | LONG | 2026-12-09 14:08 | 41 | 15 | 4 | 41 / 60 | 68.33% | 1.3812%
| INITUSDT | LONG | 2026-12-08 11:33 | 40 | 20 | 0 | 40 / 60 | 66.67% | 8.0029%
| BTCUSDT | SHORT | 2026-12-10 08:11 | 20 | 40 | 0 | 40 / 60 | 66.67% | 1.5282%
| PONSUSDT | LONG | 2026-12-09 22:52 | 40 | 20 | 0 | 40 / 60 | 66.67% | 7.6997%
| XLMUSDT | SHORT | 2026-12-11 13:29 | 19 | 40 | 1 | 40 / 60 | 66.67% | 1.5224%
| BARDUSDT | LONG | 2026-12-11 08:42 | 40 | 14 | 6 | 40 / 60 | 66.67% | 28.6458%
| ZETAUSDT | LONG | 2026-12-09 00:55 | 39 | 21 | 0 | 39 / 60 | 65.0% | 19.3424%
| ETHUSDT | SHORT | 2026-12-10 08:11 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.5119%
| ZECUSDT | SHORT | 2026-12-09 16:35 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.4346%
| HYPEUSDT | LONG | 2026-12-09 12:18 | 39 | 21 | 0 | 39 / 60 | 65.0% | 2.3413%
| ACTUSDT | SHORT | 2026-12-11 08:18 | 19 | 39 | 2 | 39 / 60 | 65.0% | 6.5979%
| NMRUSDT | LONG | 2026-12-08 05:55 | 38 | 19 | 3 | 38 / 60 | 63.33% | 13.5729%
| PEPEUSDT | SHORT | 2026-12-09 02:32 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.2072%
| ALLOUSDT | LONG | 2026-12-09 14:34 | 38 | 22 | 0 | 38 / 60 | 63.33% | 6.7958%
| ALLOUSDT | SHORT | 2026-12-09 23:33 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.5728%
| BNBUSDT | LONG | 2026-12-09 12:04 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.5127%
| BNBUSDT | SHORT | 2026-12-10 08:10 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.4232%
| SKYAIUSDT | LONG | 2026-12-09 12:49 | 38 | 21 | 1 | 38 / 60 | 63.33% | 0.0264%
| FFUSDT | SHORT | 2026-12-09 11:45 | 22 | 38 | 0 | 38 / 60 | 63.33% | 8.581%
| INJUSDT | LONG | 2026-12-09 16:05 | 38 | 21 | 1 | 38 / 60 | 63.33% | 0.7076%
| BCHUSDT | SHORT | 2026-12-10 08:10 | 20 | 38 | 2 | 38 / 60 | 63.33% | 1.224%
| RIVERUSDT | LONG | 2026-12-11 13:36 | 38 | 20 | 2 | 38 / 60 | 63.33% | 13.8249%
| PROSUSDT | LONG | 2026-12-11 10:50 | 38 | 22 | 0 | 38 / 60 | 63.33% | -2.2158%
| MARSCOINUSDT | LONG | 2026-12-11 10:45 | 38 | 19 | 3 | 38 / 60 | 63.33% | 13.9024%
| ALLOUSDT | LONG | 2026-12-11 10:02 | 38 | 18 | 4 | 38 / 60 | 63.33% | 2.6582%
| ELSAUSDT | LONG | 2026-12-11 08:36 | 38 | 19 | 3 | 38 / 60 | 63.33% | 4.3356%
| MEMEUSDT | SHORT | 2026-12-07 12:27 | 18 | 37 | 5 | 37 / 60 | 61.67% | 2.2507%
| TRUSTUSDT | LONG | 2026-12-08 12:04 | 37 | 23 | 0 | 37 / 60 | 61.67% | 17.1638%
| TRUSTUSDT | LONG | 2026-12-08 12:04 | 37 | 23 | 0 | 37 / 60 | 61.67% | 17.1638%
| POWERUSDT | SHORT | 2026-12-08 08:09 | 23 | 37 | 0 | 37 / 60 | 61.67% | -4.9974%
| INITUSDT | LONG | 2026-12-08 10:31 | 37 | 20 | 3 | 37 / 60 | 61.67% | 10.7529%
| FIGHTUSDT | LONG | 2026-12-08 10:39 | 37 | 21 | 2 | 37 / 60 | 61.67% | 3.1815%
| TAOUSDT | SHORT | 2026-12-08 19:06 | 19 | 37 | 4 | 37 / 60 | 61.67% | 0.5674%
| FFUSDT | LONG | 2026-12-09 00:39 | 37 | 20 | 3 | 37 / 60 | 61.67% | 4.216%
| PIEVERSEUSDT | SHORT | 2026-12-08 20:00 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.3426%
| MOVRUSDT | SHORT | 2026-12-08 13:08 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.9723%
| CKBUSDT | SHORT | 2026-12-09 03:05 | 21 | 37 | 2 | 37 / 60 | 61.67% | 3.0928%
| SOLUSDT | SHORT | 2026-12-10 00:24 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.2939%
| ZETAUSDT | LONG | 2026-12-09 14:11 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.1123%
| ALLOUSDT | LONG | 2026-12-10 04:18 | 37 | 23 | 0 | 37 / 60 | 61.67% | 0.559%
| BTWUSDT | LONG | 2026-12-09 18:33 | 37 | 23 | 0 | 37 / 60 | 61.67% | 0.9329%
| KATUSDT | LONG | 2026-12-09 20:57 | 37 | 17 | 6 | 37 / 60 | 61.67% | 4.2297%
| UMAUSDT | LONG | 2026-12-10 09:24 | 37 | 23 | 0 | 37 / 60 | 61.67% | 33.6131%
| BCHUSDT | LONG | 2026-12-09 12:36 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.3198%
| CAPUSDT | LONG | 2026-12-09 12:24 | 37 | 20 | 3 | 37 / 60 | 61.67% | 5.2347%
| ICNTUSDT | SHORT | 2026-12-09 13:08 | 19 | 37 | 4 | 37 / 60 | 61.67% | 2.6392%
| XMRUSDT | LONG | 2026-12-09 21:25 | 37 | 15 | 8 | 37 / 60 | 61.67% | 0.9546%
| SHELLUSDT | SHORT | 2026-12-11 09:20 | 22 | 37 | 1 | 37 / 60 | 61.67% | 6.4896%
| SHELLUSDT | LONG | 2026-12-11 15:22 | 37 | 22 | 1 | 37 / 60 | 61.67% | 13.198%
| TAGUSDT | LONG | 2026-12-11 04:11 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.2262%
| OPNUSDT | LONG | 2026-12-11 08:07 | 37 | 15 | 8 | 37 / 60 | 61.67% | 8.2413%
| TRUSTUSDT | SHORT | 2026-12-08 19:33 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.7263%
| BANUSDT | SHORT | 2026-12-08 16:22 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.1117%
| BTCUSDT | SHORT | 2026-12-08 14:33 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.8964%
| TRUSTUSDT | SHORT | 2026-12-08 19:33 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.7263%
| POWERUSDT | LONG | 2026-12-08 23:17 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.1026%
| INITUSDT | LONG | 2026-12-08 12:50 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.1661%
| BTWUSDT | SHORT | 2026-12-08 08:06 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.3361%
| AAVEUSDT | LONG | 2026-12-08 12:03 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.4204%
| EVAAUSDT | LONG | 2026-12-08 12:28 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.2056%
| BANUSDT | SHORT | 2026-12-08 16:22 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.1117%
| BCHUSDT | SHORT | 2026-12-08 12:39 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.5312%
| BBUSDT | SHORT | 2026-12-08 08:24 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.0014%
| VVVUSDT | SHORT | 2026-12-08 09:52 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.7043%
| ZESTUSDT | SHORT | 2026-12-09 05:39 | 22 | 36 | 2 | 36 / 60 | 60.0% | 6.4794%
| SOLUSDT | SHORT | 2026-12-10 01:27 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.3028%
| ZECUSDT | LONG | 2026-12-09 21:27 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.7515%
| HYPEUSDT | LONG | 2026-12-09 22:10 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.5642%
| ALLOUSDT | LONG | 2026-12-09 16:03 | 36 | 24 | 0 | 36 / 60 | 60.0% | 7.1895%
| FIGHTUSDT | LONG | 2026-12-09 15:34 | 36 | 23 | 1 | 36 / 60 | 60.0% | 6.8292%
| FIGHTUSDT | SHORT | 2026-12-09 21:07 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.4096%
| BTWUSDT | LONG | 2026-12-10 05:28 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.9509%
| PONSUSDT | SHORT | 2026-12-10 09:24 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.2026%
| ALGOUSDT | LONG | 2026-12-09 20:07 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.0265%
| CAPUSDT | LONG | 2026-12-09 15:44 | 36 | 23 | 1 | 36 / 60 | 60.0% | 3.6766%
| BLESSUSDT | SHORT | 2026-12-09 16:02 | 22 | 36 | 2 | 36 / 60 | 60.0% | 4.511%
| XMRUSDT | LONG | 2026-12-09 14:13 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.9738%
| ZESTUSDT | LONG | 2026-12-09 13:59 | 36 | 21 | 3 | 36 / 60 | 60.0% | 4.2461%
| ETHUSDT | SHORT | 2026-12-11 05:21 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.6744%
| SOLUSDT | LONG | 2026-12-11 00:38 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.5693%
| ATUSDT | LONG | 2026-12-11 07:30 | 36 | 21 | 3 | 36 / 60 | 60.0% | 30.4433%
| WOOUSDT | SHORT | 2026-12-11 06:33 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.963%
| XLMUSDT | LONG | 2026-12-11 03:41 | 36 | 20 | 4 | 36 / 60 | 60.0% | 3.4586%
| CAPUSDT | LONG | 2026-12-11 13:27 | 36 | 19 | 5 | 36 / 60 | 60.0% | 3.5809%
| LINKUSDT | LONG | 2026-12-11 16:57 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.3805%
| TAOUSDT | LONG | 2026-12-11 16:56 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.7644%
| TAGUSDT | LONG | 2026-12-11 05:20 | 36 | 23 | 1 | 36 / 60 | 60.0% | 10.8569%
| SYNUSDT | LONG | 2026-12-11 12:08 | 36 | 21 | 3 | 36 / 60 | 60.0% | 9.7386%
| FFUSDT | LONG | 2026-12-11 13:04 | 36 | 24 | 0 | 36 / 60 | 60.0% | 6.0022%
| BLESSUSDT | LONG | 2026-12-11 06:03 | 36 | 22 | 2 | 36 / 60 | 60.0% | 2.0882%
| AXISUSDT | LONG | 2026-12-11 01:21 | 36 | 23 | 1 | 36 / 60 | 60.0% | 6.0073%
| ERAUSDT | LONG | 2026-12-11 14:52 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.5718%
| MAGMAUSDT | LONG | 2026-12-11 12:35 | 36 | 15 | 9 | 36 / 60 | 60.0% | 2.9212%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000BONKUSDT | 35 | RED | 8 | No |
| 1000SATSUSDT | 25 | RED | 7 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 12 | GREEN | 11 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 35 | RED | 28 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 23 | RED | 16 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 35 | RED | 16 | No |
| AEONUSDT | 16 | RED | 16 | No |
| AEROUSDT | 35 | RED | 19 | No |
| AEVOUSDT | 10 | GREEN | 1 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 35 | GREEN | 33 | No |
| ALGOUSDT | 35 | GREEN | 33 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 35 | GREEN | 23 | No |
| ALTUSDT | 5 | RED | 4 | No |
| AMDLUSDT | 35 | GREEN | 7 | No |
| APEUSDT | 23 | GREEN | 14 | No |
| API3USDT | 3 | GREEN | 6 | No |
| APRUSDT | 35 | GREEN | 16 | No |
| APTUSDT | 35 | RED | 28 | No |
| ARBUSDT | 35 | RED | 29 | No |
| ARCUSDT | 15 | GREEN | 12 | No |
| ARIAUSDT | 35 | RED | 16 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 12 | RED | 9 | No |
| ARUSDT | 35 | GREEN | 7 | No |
| ARXUSDT | 33 | RED | 16 | No |
| ASTERUSDT | 35 | RED | 13 | No |
| ATOMUSDT | 35 | RED | 16 | No |
| ATUSDT | 13 | GREEN | 28 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 7 | GREEN | 10 | No |
| AVAXUSDT | 35 | RED | 25 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 19 | GREEN | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 17 | RED | 7 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 24 | RED | 10 | No |
| BANANAS31USDT | 3 | RED | 5 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 11 | GREEN | 10 | No |
| BARDUSDT | 12 | RED | 27 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 8 | GREEN | 3 | No |
| BBUSDT | 12 | RED | 7 | No |
| BCHUSDT | 35 | RED | 33 | No |
| BEAMUSDT | 30 | GREEN | 8 | No |
| BEATUSDT | 35 | RED | 24 | No |
| BERAUSDT | 23 | RED | 9 | No |
| BGBUSDT | 35 | GREEN | 12 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 25 | GREEN | 18 | No |
| BILLUSDT | 20 | GREEN | 17 | No |
| BIOUSDT | 3 | GREEN | 9 | No |
| BIRBUSDT | 15 | RED | 11 | No |
| BLESSUSDT | 35 | GREEN | 30 | No |
| BLURUSDT | 13 | RED | 7 | No |
| BNBUSDT | 35 | RED | 33 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 17 | GREEN | 6 | No |
| BRUSDT | 25 | GREEN | 15 | No |
| BSBUSDT | 23 | RED | 22 | No |
| BSVUSDT | 14 | RED | 2 | No |
| BTCUSDT | 35 | RED | 33 | Yes |
| BTWUSDT | 35 | GREEN | 30 | No |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 16 | RED | 31 | No |
| CCUSDT | 1 | GREEN | 4 | No |
| CFGUSDT | 34 | RED | 17 | No |
| CFXUSDT | 13 | RED | 7 | No |
| CHILLGUYUSDT | 1 | RED | 4 | No |
| CHIPUSDT | 35 | RED | 10 | No |
| CKBUSDT | 23 | RED | 26 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 13 | RED | 9 | No |
| COMPUSDT | 23 | GREEN | 25 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 34 | RED | 3 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 11 | RED | 3 | No |
| CRVUSDT | 35 | RED | 16 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 35 | GREEN | 10 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 30 | RED | 13 | No |
| DEEPUSDT | 12 | RED | 3 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 35 | RED | 34 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 8 | GREEN | 8 | No |
| DOSUSDT | 25 | RED | 12 | No |
| DOTUSDT | 35 | RED | 11 | No |
| EDGEUSDT | 13 | GREEN | 14 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 27 | RED | 8 | No |
| ELICEUSDT | 17 | GREEN | 4 | No |
| ELSAUSDT | 34 | RED | 15 | Yes |
| ENAUSDT | 35 | RED | 32 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 32 | RED | 15 | No |
| ERAUSDT | 35 | RED | 27 | No |
| ESPUSDT | 18 | GREEN | 13 | No |
| ETCUSDT | 35 | RED | 18 | No |
| ETHFIUSDT | 35 | RED | 19 | No |
| ETHUSDT | 35 | RED | 33 | No |
| EULUSDT | 23 | GREEN | 5 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 35 | GREEN | 29 | No |
| FARTCOINUSDT | 35 | RED | 28 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 35 | RED | 11 | No |
| FFUSDT | 28 | RED | 19 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 23 | RED | 30 | No |
| FILUSDT | 35 | RED | 22 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 34 | RED | 14 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| GALAUSDT | 35 | RED | 15 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 1 | GREEN | 30 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 17 | RED | 8 | No |
| GRAMUSDT | 35 | RED | 20 | No |
| GRASSUSDT | 35 | GREEN | 21 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 35 | RED | 10 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 31 | RED | 5 | No |
| HAEDALUSDT | 11 | RED | 11 | No |
| HBARUSDT | 35 | RED | 23 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 22 | RED | 11 | No |
| HUSDT | 32 | GREEN | 12 | No |
| HYPEUSDT | 35 | GREEN | 33 | No |
| ICNTUSDT | 35 | GREEN | 21 | No |
| ICPUSDT | 35 | RED | 14 | No |
| IDOLUSDT | 35 | GREEN | 24 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 35 | GREEN | 35 | No |
| INJUSDT | 35 | RED | 26 | No |
| INUSDT | 9 | GREEN | 2 | No |
| INXUSDT | 18 | RED | 3 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 4 | RED | 29 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 19 | GREEN | 9 | No |
| JCTUSDT | 35 | RED | 9 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 2 | RED | 13 | No |
| JSTUSDT | 9 | RED | 12 | No |
| JTOUSDT | 34 | RED | 20 | No |
| JUPUSDT | 35 | RED | 20 | No |
| KAIAUSDT | 12 | GREEN | 9 | No |
| KAITOUSDT | 35 | RED | 10 | No |
| KASUSDT | 35 | RED | 11 | No |
| KATUSDT | 5 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 25 | RED | 28 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 35 | RED | 27 | No |
| LAUSDT | 11 | RED | 7 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 35 | RED | 3 | No |
| LINEAUSDT | 16 | GREEN | 11 | No |
| LINKUSDT | 35 | RED | 30 | No |
| LISTAUSDT | 22 | GREEN | 10 | No |
| LITUSDT | 35 | GREEN | 24 | No |
| LPTUSDT | 15 | RED | 7 | No |
| LQTYUSDT | 1 | GREEN | 4 | No |
| LSKUSDT | 28 | RED | 6 | No |
| LTCUSDT | 35 | RED | 38 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 16 | RED | 9 | No |
| MAGICUSDT | 26 | GREEN | 28 | No |
| MAGMAUSDT | 31 | RED | 16 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 19 | GREEN | 12 | No |
| MARSCOINUSDT | 35 | GREEN | 18 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 28 | RED | 13 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 22 | GREEN | 15 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 27 | GREEN | 10 | No |
| MEUSDT | 25 | GREEN | 21 | No |
| MINAUSDT | 11 | RED | 10 | No |
| MMTUSDT | 35 | GREEN | 20 | No |
| MONUSDT | 35 | RED | 16 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 31 | GREEN | 10 | No |
| MOVEUSDT | 12 | GREEN | 4 | No |
| MOVRUSDT | 20 | GREEN | 14 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 32 | RED | 9 | No |
| MUSDT | 23 | RED | 8 | No |
| MYXUSDT | 30 | RED | 23 | No |
| NAORISUSDT | 34 | GREEN | 15 | No |
| NEARUSDT | 35 | RED | 37 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 26 | RED | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 33 | RED | 11 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 7 | RED | 14 | No |
| NTSKUSDT | 2 | RED | 9 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 35 | RED | 26 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 33 | GREEN | 10 | No |
| OPNUSDT | 1 | RED | 16 | No |
| OPUSDT | 35 | RED | 16 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 29 | GREEN | 5 | No |
| OUSDT | 26 | GREEN | 9 | No |
| PARTIUSDT | 10 | RED | 11 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 35 | RED | 10 | No |
| PENGUUSDT | 35 | RED | 16 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 35 | RED | 31 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 35 | RED | 27 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 35 | RED | 17 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 29 | GREEN | 2 | No |
| PNUTUSDT | 16 | RED | 6 | No |
| POLUSDT | 35 | GREEN | 6 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 35 | GREEN | 31 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 33 | RED | 31 | No |
| PRLUSDT | 1 | RED | 3 | No |
| PROMUSDT | 32 | GREEN | 10 | No |
| PROSUSDT | 21 | GREEN | 25 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 35 | RED | 20 | No |
| PYTHUSDT | 35 | RED | 13 | No |
| QNTUSDT | 35 | RED | 26 | No |
| QUSDT | 32 | GREEN | 6 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 31 | RED | 19 | No |
| RAYUSDT | 35 | RED | 17 | No |
| RENDERUSDT | 35 | RED | 21 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 12 | GREEN | 6 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 35 | RED | 29 | No |
| ROBOUSDT | 1 | RED | 8 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 28 | GREEN | 9 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 35 | RED | 25 | No |
| SAPIENUSDT | 22 | GREEN | 14 | No |
| SEIUSDT | 35 | RED | 9 | No |
| SENTUSDT | 22 | RED | 24 | No |
| SHELLUSDT | 6 | RED | 29 | No |
| SHIBUSDT | 35 | RED | 14 | No |
| SIRENUSDT | 21 | GREEN | 7 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 35 | GREEN | 28 | No |
| SKYUSDT | 31 | GREEN | 13 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 35 | RED | 33 | No |
| SOMIUSDT | 6 | GREEN | 8 | No |
| SOONUSDT | 17 | GREEN | 9 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 28 | RED | 9 | No |
| SPKUSDT | 28 | GREEN | 10 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 12 | RED | 27 | No |
| SSVUSDT | 17 | RED | 12 | No |
| STABLEUSDT | 17 | RED | 5 | No |
| STONKUSDT | 26 | RED | 20 | No |
| STRKUSDT | 35 | RED | 33 | No |
| STXUSDT | 35 | RED | 5 | No |
| SUIUSDT | 35 | RED | 33 | No |
| SUSDT | 20 | RED | 4 | No |
| SUSHIUSDT | 17 | RED | 2 | No |
| SYNUSDT | 19 | RED | 31 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 17 | GREEN | 16 | No |
| TAOUSDT | 35 | RED | 31 | No |
| THETAUSDT | 16 | GREEN | 10 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 35 | RED | 13 | No |
| TLMUSDT | 7 | RED | 6 | No |
| TRBUSDT | 28 | RED | 8 | No |
| TREEUSDT | 2 | RED | 11 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 35 | RED | 35 | No |
| TRUSTUSDT | 6 | GREEN | 24 | No |
| TRXUSDT | 35 | RED | 11 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 35 | GREEN | 9 | No |
| UBUSDT | 25 | GREEN | 6 | No |
| UMAUSDT | 3 | GREEN | 19 | No |
| UNITASUSDT | 29 | RED | 14 | No |
| UNIUSDT | 35 | RED | 25 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 13 | RED | 4 | No |
| USELESSUSDT | 35 | RED | 18 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 5 | RED | 18 | No |
| VANAUSDT | 23 | RED | 6 | No |
| VELVETUSDT | 32 | RED | 21 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 35 | RED | 7 | No |
| VVVUSDT | 35 | RED | 24 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 4 | GREEN | 3 | No |
| WIFUSDT | 35 | GREEN | 16 | No |
| WLDUSDT | 35 | RED | 28 | No |
| WLFIUSDT | 35 | RED | 15 | No |
| WOOUSDT | 13 | RED | 23 | No |
| WUSDT | 12 | GREEN | 11 | No |
| XANUSDT | 22 | RED | 12 | No |
| XLMUSDT | 35 | RED | 31 | No |
| XMRUSDT | 35 | RED | 31 | No |
| XPINUSDT | 9 | GREEN | 6 | No |
| XPLUSDT | 35 | RED | 21 | No |
| XRPUSDT | 35 | RED | 30 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 14 | GREEN | 11 | No |
| ZBTUSDT | 3 | RED | 4 | No |
| ZECUSDT | 35 | RED | 30 | No |
| ZENUSDT | 29 | GREEN | 5 | No |
| ZESTUSDT | 11 | RED | 16 | No |
| ZETAUSDT | 23 | RED | 32 | No |
| ZKCUSDT | 1 | GREEN | 27 | No |
| ZKPUSDT | 6 | GREEN | 8 | No |
| ZKUSDT | 28 | RED | 10 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 35 | RED | 20 | No |
| 牛来USDT | 35 | RED | 8 | No |
| 龙虾USDT | 35 | RED | 28 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4689 |
| $1m–$10m 24h futures turnover | 50 | 4999 |
| $10m–$100m 24h futures turnover | 15 | 1213 |
| $100m+ 24h futures turnover | 3 | 586 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7631; negative outcomes: 15529; flat: 0
- Win rate among scored outcomes: 32.9%
- Gross positive outcomes: 46384.292478 USDT
- Gross negative outcomes: 92556.710904 USDT
- Total estimated net after trading fees: -46172.418426 USDT
- Profit factor (gross gains / gross losses): 0.501
- Average winning outcome: 6.078403 USDT
- Average losing outcome: -5.960249 USDT
- Mean estimated net result: -35.20 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2661 | 875 | 1786 | -40.88 |
| breakout | 3324 | 1031 | 2293 | -31.74 |
| ema_volume | 17175 | 5725 | 11450 | -34.99 |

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
