# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-11T20:13:06.016762+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 316
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2657
- Watch-only RSI conditions (no entry): 4199
- Two-snapshot order-book shadow outcomes: 23144
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 7898
- Checks meeting 40+ same-colour candles: 9

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 799
- Breakout-based trend starts found: 12683 (LONG: 6179; SHORT: 6504)
- Average direction-matching candle share in first hour: 28.1%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 799
- Complete trend events with early-window measurements: 12683

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12683 | 42.2% | 6163/12683 (48.6%) | 0.0046% |
| 10 | 12683 | 34.6% | 6184/12683 (48.8%) | 0.0033% |
| 15 | 12683 | 32.1% | 6175/12683 (48.7%) | -0.0021% |
| 20 | 12683 | 30.9% | 6088/12683 (48.0%) | -0.0212% |
| 30 | 12683 | 29.4% | 6124/12683 (48.3%) | -0.0068% |
| 60 | 12683 | 28.1% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 287
- LONG/SHORT ignition candidates (score at least 4/7): 24
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| OUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5932% | 1.2079% | 1.2722% | 0.743x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 2.4453% | 4.205% | 10.1278% | 1.407x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BEATUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8011% | 2.3472% | 40.3419% | 19.342x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SENTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2361% | 0.513% | 0.5267% | 0.524x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MOVRUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.7451% | -2.1333% | -0.1% | 0.778x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| AUCTIONUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4174% | 1.2155% | 2.4312% | 0.138x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KAVAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2699% | 0.4054% | 0.1227% | 109.765x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| IDOLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4054% | 0.4457% | 0.6015% | 2.078x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CFGUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1311% | 0.1969% | unavailable | 3.3x | 1/0 | OI_HISTORY_UNAVAILABLE |
| 龙虾USDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.9598% | 0.7152% | 0.4929% | 1.007x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NIGHTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2304% | 0.6168% | 0.8825% | 7.235x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| REZUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3982% | 0.6789% | -0.3834% | 0.594x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ENAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0704% | 0.3933% | 0.3451% | 0.953x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.0966% | 0.0417% | -0.0558% | 1.594x | 2/3 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| NMRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8034% | 0.5725% | -0.917% | 9.19x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| FIGHTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7767% | -2.1263% | -1.8643% | 1.654x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| EVAAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -3.5821% | -4.9757% | -5.1674% | 2.276x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| KATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3888% | 0.3888% | -1.5043% | 141.021x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| APEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5882% | 0.9843% | 0.7703% | 1.132x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BIOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3241% | 0.3241% | 1.9337% | 18.825x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2944% | -0.3433% | -0.6237% | 2.721x | 3/1 | NO_CLEAR_OI_CONFIRMATION |
| SHELLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7284% | 0.6062% | -0.357% | 0.478x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BERAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1522% | -0.304% | -0.1998% | 13.799x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| 1000000MOGUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.1312% | -1.3544% | 0.4768% | 3.771x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GRASSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3015% | 0.5211% | 0.2836% | 0.012x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.308% | 0.4769% | 0.0526% | 1.046x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MMTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6167% | 0.3515% | -0.3545% | 0.257x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| CFXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1436% | 0.1436% | 0.5706% | 0.168x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ASTERUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4107% | -0.3339% | -0.385% | 36.924x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| PIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3126% | -0.1474% | 0.2121% | 1.691x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VELVETUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0148% | -0.3253% | 0.5097% | 5.006x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LINEAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1155% | 0.2312% | 0.2979% | 0.793x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AXISUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0999% | -0.7796% | 6.4658% | 1.904x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2032% | 0.4481% | 0.2026% | 3.72x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| UNITASUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.307% | 2.7516% | 5.3375% | 0.008x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| EIGENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1462% | -0.7267% | -0.4057% | 1.998x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ZETAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5178% | 0.704% | 0.3551% | 0.326x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| POWERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.9581% | 1.1955% | 0.9243% | 2.726x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 1.4988% | 2.5231% | 2.6672% | 0.891x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0799% | 0.5158% | 0.2938% | 0.833x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |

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
| DOODUSDT | LONG | 2026-12-12 09:05 | 40 | 18 | 2 | 40 / 60 | 66.67% | 9.2671%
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
| 1000000MOGUSDT | 1 | RED | 12 | No |
| 1000BONKUSDT | 36 | GREEN | 5 | No |
| 1000SATSUSDT | 26 | RED | 6 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 36 | GREEN | 29 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 24 | GREEN | 28 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 36 | GREEN | 10 | No |
| AEONUSDT | 16 | RED | 16 | No |
| AEROUSDT | 36 | GREEN | 5 | No |
| AEVOUSDT | 10 | GREEN | 1 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 36 | GREEN | 28 | No |
| ALGOUSDT | 36 | GREEN | 31 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 36 | GREEN | 31 | No |
| ALTUSDT | 5 | RED | 4 | No |
| AMDLUSDT | 35 | GREEN | 7 | No |
| APEUSDT | 24 | GREEN | 16 | No |
| API3USDT | 3 | GREEN | 6 | No |
| APRUSDT | 36 | GREEN | 7 | No |
| APTUSDT | 36 | GREEN | 21 | No |
| ARBUSDT | 36 | RED | 24 | No |
| ARCUSDT | 15 | GREEN | 12 | No |
| ARIAUSDT | 36 | GREEN | 23 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 13 | RED | 18 | No |
| ARUSDT | 36 | GREEN | 1 | No |
| ARXUSDT | 33 | RED | 16 | No |
| ASTERUSDT | 36 | GREEN | 15 | No |
| ATOMUSDT | 36 | GREEN | 11 | No |
| ATUSDT | 14 | GREEN | 27 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 7 | GREEN | 10 | No |
| AVAXUSDT | 36 | RED | 23 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 20 | RED | 20 | No |
| AXLUSDT | 1 | RED | 2 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 25 | GREEN | 20 | No |
| BANANAS31USDT | 4 | GREEN | 3 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 11 | GREEN | 10 | No |
| BARDUSDT | 13 | RED | 24 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 9 | GREEN | 4 | No |
| BBUSDT | 12 | RED | 7 | No |
| BCHUSDT | 36 | GREEN | 25 | No |
| BEAMUSDT | 30 | GREEN | 8 | No |
| BEATUSDT | 36 | GREEN | 22 | No |
| BERAUSDT | 24 | RED | 9 | No |
| BGBUSDT | 36 | RED | 5 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 25 | GREEN | 18 | No |
| BILLUSDT | 20 | GREEN | 17 | No |
| BIOUSDT | 4 | GREEN | 7 | No |
| BIRBUSDT | 15 | RED | 11 | No |
| BLESSUSDT | 36 | RED | 30 | No |
| BLURUSDT | 14 | GREEN | 5 | No |
| BNBUSDT | 36 | RED | 25 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 25 | GREEN | 15 | No |
| BSBUSDT | 24 | GREEN | 13 | No |
| BSVUSDT | 15 | RED | 2 | No |
| BTCUSDT | 36 | RED | 30 | Yes |
| BTWUSDT | 36 | GREEN | 40 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 17 | RED | 34 | No |
| CCUSDT | 1 | GREEN | 4 | No |
| CFGUSDT | 35 | GREEN | 4 | No |
| CFXUSDT | 13 | RED | 7 | No |
| CHILLGUYUSDT | 2 | GREEN | 16 | No |
| CHIPUSDT | 36 | RED | 7 | No |
| CKBUSDT | 24 | RED | 24 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 14 | GREEN | 12 | No |
| COMPUSDT | 24 | RED | 6 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 34 | RED | 3 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 11 | RED | 3 | No |
| CRVUSDT | 36 | GREEN | 8 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 36 | GREEN | 13 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 31 | GREEN | 7 | No |
| DATAUSDT | 1 | RED | 2 | No |
| DEEPUSDT | 12 | RED | 3 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 36 | GREEN | 23 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 9 | GREEN | 33 | No |
| DOSUSDT | 25 | RED | 12 | No |
| DOTUSDT | 36 | RED | 5 | No |
| EDGEUSDT | 13 | GREEN | 14 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 27 | RED | 8 | No |
| ELICEUSDT | 17 | GREEN | 4 | No |
| ELSAUSDT | 35 | GREEN | 27 | Yes |
| ENAUSDT | 36 | GREEN | 32 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 32 | RED | 15 | No |
| ERAUSDT | 36 | RED | 13 | No |
| ESPUSDT | 19 | GREEN | 17 | No |
| ETCUSDT | 36 | RED | 13 | No |
| ETHFIUSDT | 36 | RED | 8 | No |
| ETHUSDT | 36 | RED | 32 | No |
| EULUSDT | 24 | GREEN | 8 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 36 | GREEN | 30 | No |
| FARTCOINUSDT | 36 | RED | 22 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 36 | RED | 7 | No |
| FFUSDT | 29 | RED | 12 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 24 | GREEN | 30 | No |
| FILUSDT | 36 | RED | 18 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 35 | GREEN | 4 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| GALAUSDT | 36 | RED | 10 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 2 | RED | 29 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 18 | GREEN | 8 | No |
| GRAMUSDT | 36 | GREEN | 10 | No |
| GRASSUSDT | 36 | RED | 18 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 36 | RED | 7 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 32 | RED | 6 | No |
| HAEDALUSDT | 11 | RED | 11 | No |
| HBARUSDT | 36 | GREEN | 10 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 32 | GREEN | 12 | No |
| HYPEUSDT | 36 | GREEN | 30 | No |
| ICNTUSDT | 36 | RED | 13 | No |
| ICPUSDT | 36 | GREEN | 9 | No |
| IDOLUSDT | 36 | RED | 26 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 36 | GREEN | 31 | No |
| INJUSDT | 36 | GREEN | 20 | No |
| INUSDT | 10 | RED | 3 | No |
| INXUSDT | 18 | RED | 3 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 5 | RED | 30 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 19 | GREEN | 9 | No |
| JCTUSDT | 36 | GREEN | 16 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 3 | GREEN | 30 | No |
| JSTUSDT | 9 | RED | 12 | No |
| JTOUSDT | 35 | RED | 12 | No |
| JUPUSDT | 36 | GREEN | 11 | No |
| KAIAUSDT | 12 | GREEN | 9 | No |
| KAITOUSDT | 36 | RED | 4 | No |
| KASUSDT | 36 | RED | 7 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 26 | GREEN | 35 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 36 | GREEN | 22 | No |
| LAUSDT | 11 | RED | 7 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 36 | GREEN | 5 | No |
| LINEAUSDT | 17 | GREEN | 4 | No |
| LINKUSDT | 36 | RED | 29 | No |
| LISTAUSDT | 22 | GREEN | 10 | No |
| LITUSDT | 36 | RED | 16 | No |
| LPTUSDT | 15 | RED | 7 | No |
| LQTYUSDT | 1 | GREEN | 4 | No |
| LSKUSDT | 29 | RED | 7 | No |
| LTCUSDT | 36 | GREEN | 30 | No |
| LUMIAUSDT | 1 | RED | 8 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 16 | RED | 9 | No |
| MAGICUSDT | 26 | GREEN | 28 | No |
| MAGMAUSDT | 32 | GREEN | 9 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 20 | RED | 20 | No |
| MARSCOINUSDT | 36 | RED | 18 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 28 | RED | 13 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 22 | GREEN | 15 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 27 | GREEN | 10 | No |
| MEUSDT | 25 | GREEN | 21 | No |
| MINAUSDT | 11 | RED | 10 | No |
| MMTUSDT | 36 | RED | 17 | No |
| MONUSDT | 36 | RED | 6 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 32 | GREEN | 8 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 21 | RED | 29 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 32 | RED | 9 | No |
| MUSDT | 23 | RED | 8 | No |
| MYXUSDT | 31 | GREEN | 24 | No |
| NAORISUSDT | 34 | GREEN | 15 | No |
| NEARUSDT | 36 | GREEN | 31 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 26 | RED | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 34 | GREEN | 13 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 8 | RED | 26 | No |
| NOTUSDT | 1 | RED | 13 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 36 | GREEN | 11 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 33 | GREEN | 10 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 36 | GREEN | 5 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 30 | GREEN | 2 | No |
| OUSDT | 27 | GREEN | 19 | No |
| PARTIUSDT | 11 | GREEN | 1 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 35 | RED | 10 | No |
| PENGUUSDT | 36 | RED | 15 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 36 | GREEN | 31 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 36 | GREEN | 32 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 36 | GREEN | 26 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 29 | GREEN | 2 | No |
| PNUTUSDT | 16 | RED | 6 | No |
| POLUSDT | 35 | GREEN | 6 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 36 | RED | 31 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 34 | RED | 31 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 33 | RED | 7 | No |
| PROSUSDT | 22 | RED | 29 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 36 | GREEN | 20 | No |
| PYTHUSDT | 36 | GREEN | 15 | No |
| QNTUSDT | 36 | GREEN | 12 | No |
| QUSDT | 33 | RED | 6 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 32 | RED | 23 | No |
| RAYUSDT | 36 | GREEN | 8 | No |
| RECALLUSDT | 1 | GREEN | 11 | No |
| RENDERUSDT | 36 | GREEN | 11 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 12 | GREEN | 6 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 36 | GREEN | 29 | No |
| ROBOUSDT | 2 | RED | 9 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 29 | RED | 5 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 36 | GREEN | 10 | No |
| SANTOSUSDT | 1 | RED | 3 | No |
| SAPIENUSDT | 23 | RED | 11 | No |
| SEIUSDT | 36 | RED | 10 | No |
| SENTUSDT | 23 | GREEN | 21 | No |
| SHELLUSDT | 7 | GREEN | 29 | No |
| SHIBUSDT | 36 | GREEN | 15 | No |
| SIRENUSDT | 21 | GREEN | 7 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 36 | GREEN | 33 | No |
| SKYUSDT | 32 | GREEN | 13 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 36 | GREEN | 35 | No |
| SOMIUSDT | 6 | GREEN | 8 | No |
| SONICUSDT | 1 | RED | 5 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 28 | RED | 9 | No |
| SPKUSDT | 29 | RED | 22 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 13 | RED | 24 | No |
| SSVUSDT | 17 | RED | 12 | No |
| STABLEUSDT | 17 | RED | 5 | No |
| STONKUSDT | 26 | RED | 20 | No |
| STRKUSDT | 36 | RED | 33 | No |
| STXUSDT | 36 | GREEN | 7 | No |
| SUIUSDT | 36 | GREEN | 25 | No |
| SUSDT | 21 | GREEN | 3 | No |
| SUSHIUSDT | 17 | RED | 2 | No |
| SYNUSDT | 20 | GREEN | 23 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 18 | RED | 25 | No |
| TAOUSDT | 36 | GREEN | 27 | No |
| THETAUSDT | 17 | RED | 3 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 36 | GREEN | 13 | No |
| TLMUSDT | 7 | RED | 6 | No |
| TRBUSDT | 28 | RED | 8 | No |
| TREEUSDT | 2 | RED | 11 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 36 | GREEN | 23 | No |
| TRUSTUSDT | 7 | GREEN | 35 | No |
| TRXUSDT | 36 | GREEN | 7 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 36 | RED | 13 | No |
| UBUSDT | 26 | RED | 33 | No |
| UMAUSDT | 4 | RED | 31 | No |
| UNITASUSDT | 30 | GREEN | 11 | No |
| UNIUSDT | 36 | GREEN | 21 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 13 | RED | 4 | No |
| USELESSUSDT | 36 | RED | 16 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 24 | GREEN | 12 | No |
| VELVETUSDT | 32 | RED | 21 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 36 | GREEN | 11 | No |
| VVVUSDT | 36 | GREEN | 20 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 4 | GREEN | 3 | No |
| WIFUSDT | 36 | GREEN | 11 | No |
| WLDUSDT | 36 | GREEN | 12 | No |
| WLFIUSDT | 36 | RED | 10 | No |
| WOOUSDT | 14 | GREEN | 21 | No |
| WUSDT | 12 | GREEN | 11 | No |
| XANUSDT | 22 | RED | 12 | No |
| XLMUSDT | 36 | GREEN | 23 | No |
| XMRUSDT | 36 | GREEN | 30 | No |
| XPINUSDT | 10 | RED | 2 | No |
| XPLUSDT | 36 | GREEN | 22 | No |
| XRPUSDT | 36 | GREEN | 31 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 15 | RED | 12 | No |
| ZBTUSDT | 4 | RED | 2 | No |
| ZECUSDT | 36 | RED | 30 | No |
| ZENUSDT | 30 | GREEN | 9 | No |
| ZESTUSDT | 12 | GREEN | 12 | No |
| ZETAUSDT | 24 | GREEN | 33 | No |
| ZKCUSDT | 2 | GREEN | 27 | No |
| ZKPUSDT | 6 | GREEN | 8 | No |
| ZKUSDT | 29 | RED | 7 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 36 | RED | 15 | No |
| 牛来USDT | 36 | RED | 6 | No |
| 龙虾USDT | 36 | GREEN | 32 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4689 |
| $1m–$10m 24h futures turnover | 50 | 4999 |
| $10m–$100m 24h futures turnover | 15 | 1216 |
| $100m+ 24h futures turnover | 3 | 583 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7653; negative outcomes: 15491; flat: 0
- Win rate among scored outcomes: 33.1%
- Gross positive outcomes: 48516.249801 USDT
- Gross negative outcomes: 92591.671328 USDT
- Total estimated net after trading fees: -44075.421527 USDT
- Profit factor (gross gains / gross losses): 0.524
- Average winning outcome: 6.339507 USDT
- Average losing outcome: -5.977127 USDT
- Mean estimated net result: -33.53 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2685 | 893 | 1792 | -32.72 |
| breakout | 3321 | 1028 | 2293 | -32.89 |
| ema_volume | 17138 | 5732 | 11406 | -33.78 |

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
