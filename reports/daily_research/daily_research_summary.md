# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-13T02:14:55.353131+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 323
- Current Bitget turnover-watchlist contracts: 117
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2678
- Watch-only RSI conditions (no entry): 4289
- Two-snapshot order-book shadow outcomes: 23033
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 8098
- Checks meeting 40+ same-colour candles: 9

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 804
- Breakout-based trend starts found: 12678 (LONG: 6252; SHORT: 6426)
- Average direction-matching candle share in first hour: 27.6%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 804
- Complete trend events with early-window measurements: 12678

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12678 | 41.9% | 6164/12678 (48.6%) | -0.0087% |
| 10 | 12678 | 34.2% | 6195/12678 (48.9%) | -0.0086% |
| 15 | 12678 | 31.6% | 6166/12678 (48.6%) | -0.0092% |
| 20 | 12678 | 30.3% | 6119/12678 (48.3%) | -0.0202% |
| 30 | 12678 | 28.9% | 6122/12678 (48.3%) | -0.0043% |
| 60 | 12678 | 27.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 294
- LONG/SHORT ignition candidates (score at least 4/7): 25
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ENAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1841% | 0.4203% | 0.6371% | 2.626x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ICPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3333% | 0.1997% | -0.1696% | 14.452x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ETHFIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1708% | 0.5716% | 0.835% | 0.274x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AUCTIONUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4174% | 1.2155% | 2.4312% | 0.138x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KAVAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2699% | 0.4054% | 0.1227% | 109.765x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FIGHTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4413% | 0.8929% | -0.1631% | 1.063x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ZROUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5106% | 0.4653% | 0.9028% | 0.438x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3295% | 0.4824% | 0.5722% | 0.101x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ICNTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.6491% | -1.027% | -1.226% | 2.994x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| XMRUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2948% | -0.212% | 0.4694% | 0.064x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2035% | 0.3738% | 0.3655% | 0.018x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VIRTUALUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4566% | 0.5331% | 0.4609% | 1.117x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CFGUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1311% | 0.1969% | unavailable | 3.3x | 1/0 | OI_HISTORY_UNAVAILABLE |
| STONKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.0396% | 1.6941% | -0.821% | 0.295x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| REZUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3982% | 0.6789% | -0.3834% | 0.594x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| DOGEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0834% | 0.1669% | 0.3286% | 0.494x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| STRKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4865% | 0.657% | 0.8872% | 0.244x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ADAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1616% | 0.1616% | 0.1559% | 0.279x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SUIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1204% | 0.2755% | 0.2843% | 1.011x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3888% | 0.3888% | -1.5043% | 141.021x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ZAMAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1873% | 0.5639% | unavailable | 50.902x | 2/2 | OI_HISTORY_UNAVAILABLE |
| ATUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2044% | -0.2723% | -0.7508% | 0.297x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| GIGGLEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.3242% | -0.642% | -0.1126% | 0.974x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| XPINUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2013% | -0.1869% | 0.2699% | 0.147x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| DYMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.9212% | 1.1282% | 1.3166% | 1.188x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BGBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2282% | 0.2755% | -0.0412% | 0.897x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| OPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1631% | 0.3268% | 0.7073% | 0.085x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2933% | 0.2093% | -0.1297% | 0.184x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MEMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.308% | 0.4769% | 0.0526% | 1.046x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CRVUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1582% | 0.3965% | 0.3174% | 0.024x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LINEAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1155% | 0.2312% | 0.2979% | 0.793x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4297% | -1.2431% | -0.3898% | 0.414x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| OUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2358% | -0.8536% | -1.5954% | 0.194x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| GALAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2664% | 0.3556% | unavailable | 26.445x | 2/0 | OI_HISTORY_UNAVAILABLE |
| EDGEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.346% | -0.346% | 0.2615% | 0.168x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| INXUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3567% | -0.3567% | -0.1885% | 33.162x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ETHUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0184% | 0.0334% | 0.3951% | 1.515x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1079% | 0.2855% | 0.0039% | 1.19x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3019% | 0.4501% | 0.4537% | 1.154x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| POWERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2056% | 2.6802% | 3.5194% | 2.84x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| INITUSDT | LONG | 2026-12-09 13:12 | 45 | 14 | 1 | 45 / 60 | 75.0% | 8.0119%
| ACTUSDT | LONG | 2026-12-11 05:03 | 43 | 16 | 1 | 43 / 60 | 71.67% | 6.1173%
| EVAAUSDT | LONG | 2026-12-11 04:31 | 42 | 18 | 0 | 42 / 60 | 70.0% | 37.6629%
| PEPEUSDT | LONG | 2026-12-11 16:54 | 42 | 17 | 1 | 42 / 60 | 70.0% | 3.2304%
| PEPEUSDT | SHORT | 2026-12-10 00:47 | 18 | 41 | 1 | 41 / 60 | 68.33% | 1.2082%
| SKYAIUSDT | SHORT | 2026-12-10 06:09 | 19 | 41 | 0 | 41 / 60 | 68.33% | 22.3795%
| NMRUSDT | LONG | 2026-12-09 14:08 | 41 | 15 | 4 | 41 / 60 | 68.33% | 1.3812%
| BTCUSDT | SHORT | 2026-12-10 08:11 | 20 | 40 | 0 | 40 / 60 | 66.67% | 1.5282%
| PONSUSDT | LONG | 2026-12-09 22:52 | 40 | 20 | 0 | 40 / 60 | 66.67% | 7.6997%
| XLMUSDT | SHORT | 2026-12-11 13:29 | 19 | 40 | 1 | 40 / 60 | 66.67% | 1.5224%
| BARDUSDT | LONG | 2026-12-11 08:42 | 40 | 14 | 6 | 40 / 60 | 66.67% | 28.6458%
| DOODUSDT | LONG | 2026-12-12 09:05 | 40 | 18 | 2 | 40 / 60 | 66.67% | 9.2671%
| BTWUSDT | LONG | 2026-12-12 09:30 | 40 | 20 | 0 | 40 / 60 | 66.67% | 10.7805%
| POWERUSDT | LONG | 2026-12-12 10:58 | 40 | 20 | 0 | 40 / 60 | 66.67% | 8.1785%
| DOODUSDT | LONG | 2026-12-12 09:05 | 40 | 18 | 2 | 40 / 60 | 66.67% | 9.2671%
| ARIAUSDT | SHORT | 2026-12-12 17:28 | 17 | 40 | 3 | 40 / 60 | 66.67% | 3.5372%
| ETHUSDT | SHORT | 2026-12-10 08:11 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.5119%
| ZECUSDT | SHORT | 2026-12-09 16:35 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.4346%
| HYPEUSDT | LONG | 2026-12-09 12:18 | 39 | 21 | 0 | 39 / 60 | 65.0% | 2.3413%
| ACTUSDT | SHORT | 2026-12-11 08:18 | 19 | 39 | 2 | 39 / 60 | 65.0% | 6.5979%
| TNSRUSDT | LONG | 2026-12-13 00:04 | 39 | 18 | 3 | 39 / 60 | 65.0% | 21.2102%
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
| PIEVERSEUSDT | SHORT | 2026-12-12 11:04 | 21 | 38 | 1 | 38 / 60 | 63.33% | 2.5983%
| SKYAIUSDT | LONG | 2026-12-12 09:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 4.7373%
| KITEUSDT | SHORT | 2026-12-12 03:16 | 21 | 38 | 1 | 38 / 60 | 63.33% | 10.2006%
| INITUSDT | LONG | 2026-12-12 17:56 | 38 | 20 | 2 | 38 / 60 | 63.33% | 3.7847%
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
| UBUSDT | SHORT | 2026-12-12 05:39 | 22 | 37 | 1 | 37 / 60 | 61.67% | 10.881%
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
| BTCUSDT | LONG | 2026-12-12 19:31 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.0695%
| BTCUSDT | LONG | 2026-12-12 21:29 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.3972%
| ZECUSDT | LONG | 2026-12-13 00:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.4412%
| HYPEUSDT | LONG | 2026-12-12 04:26 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.8407%
| KITEUSDT | LONG | 2026-12-12 11:37 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.415%
| KITEUSDT | LONG | 2026-12-12 17:02 | 36 | 21 | 3 | 36 / 60 | 60.0% | 0.1814%
| 龙虾USDT | SHORT | 2026-12-12 10:39 | 20 | 36 | 4 | 36 / 60 | 60.0% | 3.7072%
| BLESSUSDT | LONG | 2026-12-12 19:05 | 36 | 19 | 5 | 36 / 60 | 60.0% | 3.1016%
| FARTCOINUSDT | LONG | 2026-12-12 16:09 | 36 | 17 | 7 | 36 / 60 | 60.0% | 1.1632%
| TRUSTUSDT | LONG | 2026-12-12 09:11 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.2718%
| QNTUSDT | LONG | 2026-12-08 08:45 | 35 | 17 | 8 | 35 / 60 | 58.33% | 1.989%
| IDOLUSDT | LONG | 2026-12-08 14:11 | 35 | 21 | 4 | 35 / 60 | 58.33% | -0.5989%
| INXUSDT | LONG | 2026-12-08 12:07 | 35 | 23 | 2 | 35 / 60 | 58.33% | 4.6894%
| BTCUSDT | LONG | 2026-12-09 12:26 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.782%
| ETHUSDT | SHORT | 2026-12-10 00:20 | 24 | 35 | 1 | 35 / 60 | 58.33% | 0.8018%
| SOLUSDT | LONG | 2026-12-09 12:36 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.4773%
| XRPUSDT | SHORT | 2026-12-10 08:06 | 22 | 35 | 3 | 35 / 60 | 58.33% | 1.6163%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 2 | GREEN | 28 | No |
| 1000BONKUSDT | 37 | GREEN | 14 | No |
| 1000SATSUSDT | 27 | GREEN | 7 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 37 | RED | 30 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 25 | GREEN | 9 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 37 | GREEN | 11 | No |
| AEONUSDT | 16 | RED | 16 | No |
| AEROUSDT | 37 | RED | 13 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 37 | GREEN | 27 | No |
| ALGOUSDT | 37 | GREEN | 28 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 37 | GREEN | 18 | No |
| ALTUSDT | 5 | RED | 4 | No |
| AMDLUSDT | 35 | GREEN | 7 | No |
| APEUSDT | 25 | GREEN | 3 | No |
| API3USDT | 3 | GREEN | 6 | No |
| APRUSDT | 36 | GREEN | 7 | No |
| APTUSDT | 37 | GREEN | 19 | No |
| ARBUSDT | 37 | RED | 23 | No |
| ARCUSDT | 15 | GREEN | 12 | No |
| ARIAUSDT | 37 | GREEN | 21 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 14 | GREEN | 4 | No |
| ARUSDT | 36 | GREEN | 1 | No |
| ARXUSDT | 33 | RED | 16 | No |
| ASTERUSDT | 37 | GREEN | 12 | No |
| ATOMUSDT | 37 | RED | 7 | No |
| ATUSDT | 15 | RED | 28 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 7 | GREEN | 10 | No |
| AVAXUSDT | 37 | GREEN | 17 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 21 | RED | 17 | No |
| AXLUSDT | 1 | RED | 2 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 26 | RED | 14 | No |
| BANANAS31USDT | 5 | RED | 11 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 12 | GREEN | 10 | No |
| BARDUSDT | 14 | GREEN | 26 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 10 | GREEN | 6 | No |
| BBUSDT | 13 | RED | 4 | No |
| BCHUSDT | 37 | GREEN | 20 | No |
| BEAMUSDT | 30 | GREEN | 8 | No |
| BEATUSDT | 37 | RED | 22 | No |
| BERAUSDT | 25 | RED | 7 | No |
| BGBUSDT | 37 | RED | 22 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 25 | GREEN | 18 | No |
| BILLUSDT | 20 | GREEN | 17 | No |
| BIOUSDT | 5 | RED | 10 | No |
| BIRBUSDT | 16 | RED | 20 | No |
| BLESSUSDT | 37 | RED | 32 | No |
| BLURUSDT | 14 | GREEN | 5 | No |
| BNBUSDT | 37 | GREEN | 26 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 25 | GREEN | 15 | No |
| BSBUSDT | 25 | RED | 24 | No |
| BSVUSDT | 15 | RED | 2 | No |
| BTCUSDT | 37 | GREEN | 31 | Yes |
| BTWUSDT | 37 | GREEN | 31 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 18 | RED | 25 | No |
| CCUSDT | 1 | GREEN | 4 | No |
| CFGUSDT | 35 | GREEN | 4 | No |
| CFXUSDT | 14 | GREEN | 29 | No |
| CHILLGUYUSDT | 2 | GREEN | 16 | No |
| CHIPUSDT | 37 | RED | 9 | No |
| CKBUSDT | 25 | RED | 25 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 25 | RED | 6 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 35 | RED | 8 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 11 | RED | 3 | No |
| CRVUSDT | 37 | RED | 11 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 1 | RED | 7 | No |
| CTUSDT | 37 | RED | 15 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 32 | GREEN | 9 | No |
| DATAUSDT | 2 | GREEN | 28 | No |
| DEEPUSDT | 12 | RED | 3 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 13 | GREEN | 8 | No |
| DOGEUSDT | 37 | GREEN | 26 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 10 | RED | 21 | No |
| DOSUSDT | 25 | RED | 12 | No |
| DOTUSDT | 37 | GREEN | 6 | No |
| DYMUSDT | 1 | GREEN | 25 | No |
| EDGEUSDT | 14 | RED | 9 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 27 | RED | 8 | No |
| ELICEUSDT | 17 | GREEN | 4 | No |
| ELSAUSDT | 36 | RED | 26 | Yes |
| ENAUSDT | 37 | RED | 27 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 32 | RED | 15 | No |
| ERAUSDT | 37 | RED | 10 | No |
| ESPUSDT | 19 | GREEN | 17 | No |
| ETCUSDT | 37 | GREEN | 16 | No |
| ETHFIUSDT | 37 | GREEN | 19 | No |
| ETHUSDT | 37 | GREEN | 33 | No |
| EULUSDT | 25 | GREEN | 18 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 37 | RED | 30 | No |
| FARTCOINUSDT | 37 | RED | 30 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 37 | GREEN | 15 | No |
| FFUSDT | 30 | RED | 22 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 25 | RED | 28 | No |
| FILUSDT | 37 | GREEN | 21 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 35 | GREEN | 4 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FLUXUSDT | 1 | GREEN | 10 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| GALAUSDT | 37 | GREEN | 5 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 3 | GREEN | 28 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 18 | GREEN | 8 | No |
| GRAMUSDT | 37 | RED | 6 | No |
| GRASSUSDT | 37 | RED | 8 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 37 | RED | 3 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 32 | RED | 6 | No |
| HAEDALUSDT | 11 | RED | 11 | No |
| HBARUSDT | 37 | RED | 20 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 32 | GREEN | 12 | No |
| HYPEUSDT | 37 | GREEN | 34 | No |
| ICNTUSDT | 37 | RED | 28 | No |
| ICPUSDT | 37 | GREEN | 9 | No |
| IDOLUSDT | 37 | GREEN | 30 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 37 | RED | 31 | No |
| INJUSDT | 37 | GREEN | 22 | No |
| INUSDT | 11 | RED | 12 | No |
| INXUSDT | 18 | RED | 3 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 6 | RED | 24 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 20 | GREEN | 0 | No |
| JCTUSDT | 37 | GREEN | 13 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 4 | GREEN | 25 | No |
| JSTUSDT | 10 | GREEN | 15 | No |
| JTOUSDT | 36 | GREEN | 23 | No |
| JUPUSDT | 37 | RED | 17 | No |
| KAIAUSDT | 13 | GREEN | 14 | No |
| KAITOUSDT | 37 | GREEN | 3 | No |
| KASUSDT | 37 | RED | 9 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 27 | RED | 28 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 37 | RED | 15 | No |
| LAUSDT | 11 | RED | 7 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 37 | RED | 2 | No |
| LINEAUSDT | 17 | GREEN | 4 | No |
| LINKUSDT | 37 | GREEN | 21 | No |
| LISTAUSDT | 22 | GREEN | 10 | No |
| LITUSDT | 37 | GREEN | 13 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 2 | RED | 2 | No |
| LSKUSDT | 29 | RED | 7 | No |
| LTCUSDT | 37 | GREEN | 30 | No |
| LUMIAUSDT | 2 | RED | 7 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 16 | RED | 9 | No |
| MAGICUSDT | 26 | GREEN | 28 | No |
| MAGMAUSDT | 33 | RED | 11 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 21 | RED | 13 | No |
| MARSCOINUSDT | 37 | GREEN | 13 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 28 | RED | 13 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 22 | GREEN | 15 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 27 | GREEN | 10 | No |
| MEUSDT | 25 | GREEN | 21 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MMTUSDT | 37 | RED | 19 | No |
| MONUSDT | 37 | GREEN | 25 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 33 | RED | 5 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 22 | RED | 24 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 33 | GREEN | 5 | No |
| MUSDT | 24 | GREEN | 6 | No |
| MYXUSDT | 32 | RED | 7 | No |
| NAORISUSDT | 34 | GREEN | 15 | No |
| NEARUSDT | 37 | GREEN | 30 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 26 | RED | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 35 | GREEN | 6 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 9 | RED | 16 | No |
| NOTUSDT | 2 | RED | 3 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 1 | RED | 7 | No |
| ONDOUSDT | 37 | RED | 15 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 33 | GREEN | 10 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 37 | RED | 8 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 31 | GREEN | 6 | No |
| OUSDT | 28 | RED | 27 | No |
| PARTIUSDT | 12 | GREEN | 9 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 35 | RED | 10 | No |
| PENGUUSDT | 37 | RED | 12 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 37 | GREEN | 29 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 37 | RED | 38 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 37 | GREEN | 27 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 29 | GREEN | 2 | No |
| PNUTUSDT | 16 | RED | 6 | No |
| POLUSDT | 36 | GREEN | 1 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 37 | GREEN | 32 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 35 | GREEN | 36 | No |
| POWRUSDT | 1 | GREEN | 10 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 34 | GREEN | 6 | No |
| PROSUSDT | 23 | RED | 26 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 37 | GREEN | 17 | No |
| PYTHUSDT | 37 | RED | 8 | No |
| QNTUSDT | 37 | GREEN | 28 | No |
| QUSDT | 34 | RED | 10 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 33 | RED | 19 | No |
| RAYUSDT | 37 | GREEN | 6 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| RENDERUSDT | 37 | GREEN | 12 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 12 | GREEN | 6 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 37 | RED | 29 | No |
| ROBOUSDT | 3 | GREEN | 8 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 30 | GREEN | 4 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 37 | GREEN | 14 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 24 | GREEN | 8 | No |
| SEIUSDT | 37 | GREEN | 13 | No |
| SENTUSDT | 24 | RED | 21 | No |
| SHELLUSDT | 8 | RED | 28 | No |
| SHIBUSDT | 37 | GREEN | 14 | No |
| SIRENUSDT | 21 | GREEN | 7 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 37 | RED | 29 | No |
| SKYUSDT | 33 | RED | 12 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 37 | GREEN | 33 | No |
| SOMIUSDT | 6 | GREEN | 8 | No |
| SONICUSDT | 2 | RED | 7 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 28 | RED | 9 | No |
| SPKUSDT | 30 | RED | 16 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 14 | GREEN | 17 | No |
| SSVUSDT | 17 | RED | 12 | No |
| STABLEUSDT | 18 | RED | 25 | No |
| STONKUSDT | 27 | GREEN | 16 | No |
| STRKUSDT | 37 | RED | 36 | No |
| STXUSDT | 37 | RED | 14 | No |
| SUIUSDT | 37 | GREEN | 25 | No |
| SUSDT | 21 | GREEN | 3 | No |
| SUSHIUSDT | 18 | RED | 6 | No |
| SYNUSDT | 21 | RED | 8 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 19 | GREEN | 34 | No |
| TAOUSDT | 37 | GREEN | 26 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 37 | GREEN | 6 | No |
| TLMUSDT | 7 | RED | 6 | No |
| TNSRUSDT | 1 | RED | 37 | No |
| TRBUSDT | 28 | RED | 8 | No |
| TREEUSDT | 2 | RED | 11 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 37 | GREEN | 21 | No |
| TRUSTUSDT | 8 | RED | 25 | No |
| TRXUSDT | 37 | RED | 5 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 37 | RED | 10 | No |
| UBUSDT | 27 | RED | 32 | No |
| UMAUSDT | 5 | RED | 10 | No |
| UNITASUSDT | 31 | RED | 7 | No |
| UNIUSDT | 37 | GREEN | 29 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 13 | RED | 4 | No |
| USELESSUSDT | 37 | GREEN | 11 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 25 | RED | 27 | No |
| VELVETUSDT | 33 | RED | 16 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 37 | RED | 6 | No |
| VVVUSDT | 37 | RED | 15 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 4 | GREEN | 3 | No |
| WIFUSDT | 37 | RED | 10 | No |
| WLDUSDT | 37 | GREEN | 18 | No |
| WLFIUSDT | 37 | RED | 13 | No |
| WOOUSDT | 15 | RED | 26 | No |
| WUSDT | 12 | GREEN | 11 | No |
| XANUSDT | 22 | RED | 12 | No |
| XLMUSDT | 37 | GREEN | 16 | No |
| XMRUSDT | 37 | GREEN | 29 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 37 | GREEN | 23 | No |
| XRPUSDT | 37 | RED | 26 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 16 | RED | 9 | No |
| ZBTUSDT | 4 | RED | 2 | No |
| ZECUSDT | 37 | GREEN | 33 | No |
| ZENUSDT | 31 | RED | 5 | No |
| ZESTUSDT | 12 | GREEN | 12 | No |
| ZETAUSDT | 25 | RED | 32 | No |
| ZKCUSDT | 3 | RED | 8 | No |
| ZKPUSDT | 6 | GREEN | 8 | No |
| ZKUSDT | 30 | RED | 2 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 37 | GREEN | 15 | No |
| 牛来USDT | 37 | RED | 4 | No |
| 龙虾USDT | 37 | RED | 13 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4691 |
| $1m–$10m 24h futures turnover | 50 | 4999 |
| $10m–$100m 24h futures turnover | 15 | 1219 |
| $100m+ 24h futures turnover | 2 | 579 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7633; negative outcomes: 15400; flat: 0
- Win rate among scored outcomes: 33.1%
- Gross positive outcomes: 48444.605560 USDT
- Gross negative outcomes: 92108.488776 USDT
- Total estimated net after trading fees: -43663.883217 USDT
- Profit factor (gross gains / gross losses): 0.526
- Average winning outcome: 6.346732 USDT
- Average losing outcome: -5.981071 USDT
- Mean estimated net result: -33.37 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2661 | 893 | 1768 | -32.04 |
| breakout | 3318 | 1025 | 2293 | -32.93 |
| ema_volume | 17054 | 5715 | 11339 | -33.66 |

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
