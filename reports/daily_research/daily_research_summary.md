# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-10T10:32:19.037063+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 283
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2623
- Watch-only RSI conditions (no entry): 4076
- Two-snapshot order-book shadow outcomes: 23301
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 7298
- Checks meeting 40+ same-colour candles: 8

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 797
- Breakout-based trend starts found: 12680 (LONG: 6370; SHORT: 6310)
- Average direction-matching candle share in first hour: 28.7%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 797
- Complete trend events with early-window measurements: 12680

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12680 | 42.4% | 6139/12680 (48.4%) | 0.0012% |
| 10 | 12680 | 34.9% | 6140/12680 (48.4%) | -0.0026% |
| 15 | 12680 | 32.6% | 6089/12680 (48.0%) | -0.0127% |
| 20 | 12680 | 31.3% | 6050/12680 (47.7%) | -0.0235% |
| 30 | 12680 | 30.0% | 6121/12680 (48.3%) | -0.0085% |
| 60 | 12680 | 28.7% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 272
- LONG/SHORT ignition candidates (score at least 4/7): 22
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| LINEAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9439% | 0.9439% | 0.7791% | 2.084x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| COAIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8827% | 1.2658% | 0.7279% | 53.51x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SAPIENUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5412% | 1.6413% | 5.1707% | 0.182x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000XECUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2561% | -0.8697% | -1.1406% | 26.249x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| KAVAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2699% | 0.4054% | 0.1227% | 109.765x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HAEDALUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5861% | -0.9489% | -1.412% | 5.705x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| EVAAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7546% | 1.5456% | 0.7933% | 17.025x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MOVRUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.2722% | 1.5159% | 1.3017% | 2.249x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AWEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9243% | 1.1664% | 0.7444% | 0.481x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AUCTIONUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4174% | 1.2155% | 2.4312% | 0.138x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7467% | 0.7555% | 0.3052% | 0.82x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CAKEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1829% | -0.7124% | -0.6953% | 1.159x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| STRKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5883% | -0.1684% | 0.3632% | 1.514x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1191% | 0.5326% | 0.3114% | 0.196x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XPLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4196% | 0.7155% | 0.2247% | 2.648x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3667% | 0.7009% | 0.6782% | 0.36x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PROMUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2483% | -0.2238% | -0.2679% | 0.912x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| UBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1553% | -0.322% | -0.1105% | 0.315x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| REZUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3982% | 0.6789% | -0.3834% | 0.594x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BANUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 3.0095% | 2.4631% | 0.2499% | 7.896x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| WETUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5257% | 0.619% | 0.5281% | 1.916x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BANANAS31USDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3177% | -0.8885% | -4.7178% | 11.364x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| USELESSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0621% | 0.5751% | 0.5381% | 0.202x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RAVEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3825% | 0.3441% | 0.059% | 7.626x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1017% | -0.4057% | -0.2156% | 0.453x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| ALLOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2065% | 0.2228% | 2.1511% | 1.65x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RAYUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.315% | 0.2954% | 0.356x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XANUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5366% | 0.9768% | -0.1933% | 7.347x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| PENGUUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1195% | 0.4207% | 0.4348% | 1.271x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| MORPHOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3629% | -0.3786% | -0.0491% | 3.618x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| APEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2123% | 0.6397% | 0.3593% | 0.753x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARIAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2658% | 0.6646% | 0.8158% | 0.022x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1221% | -0.0916% | 0.1479% | 0.331x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| XPINUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2711% | 0.2711% | 0.1557% | 2.357x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MAGMAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1373% | 0.2305% | 0.2612% | 6.833x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| PLUMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1124% | 0.225% | 0.0% | 2.423x | 1/0 | NO_CLEAR_OI_CONFIRMATION |
| EIGENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1462% | -0.7267% | -0.4057% | 1.998x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| VELVETUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0148% | -0.3253% | 0.5097% | 5.006x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SOONUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2694% | -0.5819% | -0.594% | 1.483x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| TAGUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7243% | -1.3253% | -0.5939% | 0.015x | 0/2 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| INITUSDT | LONG | 2026-12-09 13:12 | 45 | 14 | 1 | 45 / 60 | 75.0% | 8.0119%
| ENAUSDT | LONG | 2026-12-08 17:14 | 44 | 14 | 2 | 44 / 60 | 73.33% | 10.3888%
| PEPEUSDT | SHORT | 2026-12-10 00:47 | 18 | 41 | 1 | 41 / 60 | 68.33% | 1.2082%
| SKYAIUSDT | SHORT | 2026-12-10 06:09 | 19 | 41 | 0 | 41 / 60 | 68.33% | 22.3795%
| NMRUSDT | LONG | 2026-12-09 14:08 | 41 | 15 | 4 | 41 / 60 | 68.33% | 1.3812%
| POWERUSDT | SHORT | 2026-12-07 10:22 | 19 | 40 | 1 | 40 / 60 | 66.67% | 4.8176%
| HYPEUSDT | SHORT | 2026-12-07 12:44 | 20 | 40 | 0 | 40 / 60 | 66.67% | 2.7784%
| INITUSDT | LONG | 2026-12-08 11:33 | 40 | 20 | 0 | 40 / 60 | 66.67% | 8.0029%
| BTCUSDT | SHORT | 2026-12-10 08:11 | 20 | 40 | 0 | 40 / 60 | 66.67% | 1.5282%
| PONSUSDT | LONG | 2026-12-09 22:52 | 40 | 20 | 0 | 40 / 60 | 66.67% | 7.6997%
| ELSAUSDT | LONG | 2026-12-07 15:54 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.7511%
| ZETAUSDT | LONG | 2026-12-09 00:55 | 39 | 21 | 0 | 39 / 60 | 65.0% | 19.3424%
| ETHUSDT | SHORT | 2026-12-10 08:11 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.5119%
| ZECUSDT | SHORT | 2026-12-09 16:35 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.4346%
| HYPEUSDT | LONG | 2026-12-09 12:18 | 39 | 21 | 0 | 39 / 60 | 65.0% | 2.3413%
| HYPEUSDT | SHORT | 2026-12-07 09:36 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.425%
| ALGOUSDT | SHORT | 2026-12-07 11:55 | 20 | 38 | 2 | 38 / 60 | 63.33% | 3.8599%
| ENAUSDT | SHORT | 2026-12-07 22:49 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.4169%
| XLMUSDT | SHORT | 2026-12-07 23:33 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.5341%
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
| SOLUSDT | SHORT | 2026-12-07 12:45 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.7359%
| ZETAUSDT | LONG | 2026-12-07 01:51 | 36 | 22 | 2 | 36 / 60 | 60.0% | 6.7524%
| ZETAUSDT | LONG | 2026-12-07 08:56 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.4858%
| ZETAUSDT | LONG | 2026-12-07 16:55 | 36 | 24 | 0 | 36 / 60 | 60.0% | 12.0169%
| ZETAUSDT | LONG | 2026-12-07 18:00 | 36 | 24 | 0 | 36 / 60 | 60.0% | 6.8422%
| PEPEUSDT | LONG | 2026-12-07 07:32 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.1482%
| DOGEUSDT | SHORT | 2026-12-07 12:23 | 22 | 36 | 2 | 36 / 60 | 60.0% | 0.9788%
| PIEVERSEUSDT | LONG | 2026-12-07 09:03 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.4864%
| CKBUSDT | SHORT | 2026-12-07 11:55 | 21 | 36 | 3 | 36 / 60 | 60.0% | 4.2959%
| BLESSUSDT | LONG | 2026-12-07 16:16 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.5095%
| SKYAIUSDT | LONG | 2026-12-07 14:51 | 36 | 24 | 0 | 36 / 60 | 60.0% | -2.1514%
| EVAAUSDT | LONG | 2026-12-07 02:53 | 36 | 22 | 2 | 36 / 60 | 60.0% | 2.6801%
| ESPUSDT | LONG | 2026-12-07 08:59 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.1578%
| ELSAUSDT | SHORT | 2026-12-07 12:57 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.9979%
| ELSAUSDT | LONG | 2026-12-07 14:54 | 36 | 23 | 1 | 36 / 60 | 60.0% | 10.6418%
| XPLUSDT | LONG | 2026-12-07 08:28 | 36 | 21 | 3 | 36 / 60 | 60.0% | 1.0491%
| VVVUSDT | LONG | 2026-12-07 06:14 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.361%
| PONSUSDT | LONG | 2026-12-07 17:45 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.4796%
| LABUSDT | LONG | 2026-12-07 02:01 | 36 | 22 | 2 | 36 / 60 | 60.0% | 2.9499%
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

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 12 | RED | 8 | No |
| 1000BONKUSDT | 33 | GREEN | 8 | No |
| 1000SATSUSDT | 23 | RED | 11 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 10 | GREEN | 28 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 33 | GREEN | 29 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 21 | RED | 25 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 33 | GREEN | 18 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 33 | RED | 10 | No |
| AEVOUSDT | 10 | GREEN | 1 | No |
| AGLDUSDT | 3 | RED | 26 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 33 | RED | 36 | No |
| ALGOUSDT | 33 | RED | 27 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 33 | RED | 34 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 33 | GREEN | 20 | No |
| APEUSDT | 21 | RED | 23 | No |
| API3USDT | 1 | RED | 29 | No |
| APRUSDT | 33 | RED | 18 | No |
| APTUSDT | 33 | GREEN | 21 | No |
| ARBUSDT | 33 | RED | 31 | No |
| ARCUSDT | 15 | GREEN | 12 | No |
| ARIAUSDT | 33 | GREEN | 24 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 10 | GREEN | 5 | No |
| ARUSDT | 33 | GREEN | 7 | No |
| ARXUSDT | 33 | RED | 16 | No |
| ASTERUSDT | 33 | GREEN | 12 | No |
| ATOMUSDT | 33 | RED | 17 | No |
| ATUSDT | 12 | RED | 21 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 7 | GREEN | 10 | No |
| AVAXUSDT | 33 | GREEN | 21 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 17 | GREEN | 34 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 15 | GREEN | 7 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 23 | GREEN | 15 | No |
| BANANAS31USDT | 1 | RED | 15 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 9 | RED | 30 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 8 | GREEN | 3 | No |
| BBUSDT | 10 | GREEN | 6 | No |
| BCHUSDT | 33 | RED | 30 | No |
| BEAMUSDT | 28 | RED | 1 | No |
| BEATUSDT | 33 | RED | 15 | No |
| BERAUSDT | 22 | GREEN | 10 | No |
| BGBUSDT | 33 | GREEN | 14 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 25 | GREEN | 18 | No |
| BILLUSDT | 20 | GREEN | 17 | No |
| BIOUSDT | 2 | RED | 14 | No |
| BIRBUSDT | 15 | RED | 11 | No |
| BLESSUSDT | 33 | GREEN | 30 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 33 | GREEN | 31 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 24 | RED | 7 | No |
| BSBUSDT | 21 | GREEN | 12 | No |
| BSVUSDT | 14 | RED | 2 | No |
| BTCUSDT | 33 | GREEN | 32 | Yes |
| BTWUSDT | 33 | GREEN | 31 | No |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 14 | GREEN | 13 | No |
| CFGUSDT | 33 | GREEN | 4 | No |
| CFXUSDT | 13 | RED | 7 | No |
| CHILLGUYUSDT | 1 | RED | 4 | No |
| CHIPUSDT | 33 | RED | 21 | No |
| CKBUSDT | 21 | GREEN | 24 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 11 | GREEN | 11 | No |
| COMPUSDT | 21 | GREEN | 3 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 32 | RED | 5 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 11 | RED | 3 | No |
| CRVUSDT | 33 | RED | 12 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 33 | GREEN | 17 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 28 | GREEN | 10 | No |
| DEEPUSDT | 12 | RED | 3 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 33 | GREEN | 27 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 8 | GREEN | 8 | No |
| DOSUSDT | 25 | RED | 12 | No |
| DOTUSDT | 33 | RED | 10 | No |
| EDGEUSDT | 12 | RED | 17 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 27 | RED | 8 | No |
| ELICEUSDT | 15 | RED | 7 | No |
| ELSAUSDT | 33 | GREEN | 11 | Yes |
| ENAUSDT | 33 | GREEN | 30 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 31 | RED | 11 | No |
| ERAUSDT | 33 | RED | 10 | No |
| ESPUSDT | 16 | GREEN | 15 | No |
| ETCUSDT | 33 | RED | 14 | No |
| ETHFIUSDT | 33 | RED | 15 | No |
| ETHUSDT | 33 | GREEN | 31 | No |
| EULUSDT | 21 | RED | 14 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 33 | RED | 30 | No |
| FARTCOINUSDT | 33 | GREEN | 29 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 33 | GREEN | 19 | No |
| FFUSDT | 26 | RED | 32 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 21 | GREEN | 30 | No |
| FILUSDT | 33 | GREEN | 22 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 32 | RED | 9 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 21 | RED | 5 | No |
| GALAUSDT | 33 | GREEN | 11 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 16 | GREEN | 7 | No |
| GRAMUSDT | 33 | RED | 18 | No |
| GRASSUSDT | 33 | GREEN | 8 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 33 | GREEN | 10 | No |
| GUSDT | 20 | GREEN | 12 | No |
| GWEIUSDT | 29 | RED | 6 | No |
| HAEDALUSDT | 11 | RED | 11 | No |
| HBARUSDT | 33 | RED | 16 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 20 | GREEN | 14 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 22 | RED | 11 | No |
| HUSDT | 31 | RED | 19 | No |
| HYPEUSDT | 33 | GREEN | 30 | No |
| ICNTUSDT | 33 | GREEN | 27 | No |
| ICPUSDT | 33 | GREEN | 17 | No |
| IDOLUSDT | 33 | RED | 25 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 33 | RED | 34 | No |
| INJUSDT | 33 | RED | 29 | No |
| INUSDT | 8 | RED | 9 | No |
| INXUSDT | 18 | RED | 3 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 2 | GREEN | 30 | No |
| IRYSUSDT | 29 | RED | 11 | No |
| JASMYUSDT | 19 | GREEN | 9 | No |
| JCTUSDT | 33 | RED | 24 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 2 | RED | 13 | No |
| JSTUSDT | 9 | RED | 12 | No |
| JTOUSDT | 32 | RED | 15 | No |
| JUPUSDT | 33 | RED | 19 | No |
| KAIAUSDT | 11 | RED | 10 | No |
| KAITOUSDT | 33 | RED | 15 | No |
| KASUSDT | 33 | GREEN | 13 | No |
| KATUSDT | 3 | GREEN | 30 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 23 | GREEN | 31 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 33 | RED | 20 | No |
| LAUSDT | 9 | GREEN | 32 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 33 | GREEN | 4 | No |
| LINEAUSDT | 16 | GREEN | 11 | No |
| LINKUSDT | 33 | GREEN | 27 | No |
| LISTAUSDT | 22 | GREEN | 10 | No |
| LITUSDT | 33 | RED | 22 | No |
| LPTUSDT | 15 | RED | 7 | No |
| LSKUSDT | 27 | GREEN | 7 | No |
| LTCUSDT | 33 | GREEN | 21 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 16 | RED | 9 | No |
| MAGICUSDT | 26 | GREEN | 28 | No |
| MAGMAUSDT | 29 | GREEN | 10 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 18 | GREEN | 19 | No |
| MARSCOINUSDT | 33 | RED | 30 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 28 | RED | 13 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 21 | RED | 23 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 26 | GREEN | 6 | No |
| MEUSDT | 25 | GREEN | 21 | No |
| MINAUSDT | 11 | RED | 10 | No |
| MMTUSDT | 33 | RED | 14 | No |
| MONUSDT | 33 | RED | 10 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 29 | RED | 12 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 18 | GREEN | 24 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 32 | RED | 9 | No |
| MUSDT | 23 | RED | 8 | No |
| MYXUSDT | 29 | RED | 8 | No |
| NAORISUSDT | 33 | RED | 24 | No |
| NEARUSDT | 33 | RED | 32 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 24 | RED | 5 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 31 | RED | 10 | No |
| NILUSDT | 12 | RED | 20 | No |
| NMRUSDT | 5 | RED | 31 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 33 | RED | 21 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 22 | RED | 22 | No |
| OPGUSDT | 31 | GREEN | 8 | No |
| OPUSDT | 33 | RED | 16 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 28 | RED | 12 | No |
| OUSDT | 24 | RED | 28 | No |
| PARTIUSDT | 10 | RED | 11 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 33 | RED | 17 | No |
| PENGUUSDT | 33 | GREEN | 20 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 33 | GREEN | 33 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 33 | RED | 31 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 33 | GREEN | 20 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 29 | GREEN | 2 | No |
| PNUTUSDT | 15 | RED | 9 | No |
| POLUSDT | 33 | RED | 19 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 33 | RED | 32 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 31 | RED | 33 | No |
| PROMUSDT | 30 | RED | 10 | No |
| PROSUSDT | 20 | GREEN | 8 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 33 | RED | 24 | No |
| PYTHUSDT | 33 | GREEN | 17 | No |
| QNTUSDT | 33 | RED | 24 | No |
| QUSDT | 30 | GREEN | 9 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 29 | GREEN | 19 | No |
| RAYUSDT | 33 | GREEN | 19 | No |
| RENDERUSDT | 33 | RED | 26 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 12 | GREEN | 6 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 33 | GREEN | 26 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 26 | GREEN | 15 | No |
| SAHARAUSDT | 27 | GREEN | 10 | No |
| SANDUSDT | 33 | RED | 18 | No |
| SAPIENUSDT | 20 | GREEN | 22 | No |
| SEIUSDT | 33 | RED | 25 | No |
| SENTUSDT | 20 | RED | 20 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 33 | GREEN | 22 | No |
| SIRENUSDT | 21 | GREEN | 7 | No |
| SKYAIUSDT | 33 | GREEN | 31 | No |
| SKYUSDT | 29 | RED | 10 | No |
| SLXUSDT | 10 | RED | 6 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 33 | GREEN | 33 | No |
| SOMIUSDT | 5 | RED | 15 | No |
| SOONUSDT | 16 | RED | 19 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 27 | RED | 4 | No |
| SPKUSDT | 27 | RED | 7 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 10 | GREEN | 7 | No |
| SSVUSDT | 17 | RED | 12 | No |
| STABLEUSDT | 17 | RED | 5 | No |
| STONKUSDT | 24 | GREEN | 20 | No |
| STRKUSDT | 33 | RED | 31 | No |
| STXUSDT | 33 | RED | 7 | No |
| SUIUSDT | 33 | RED | 27 | No |
| SUSDT | 18 | RED | 8 | No |
| SUSHIUSDT | 16 | RED | 11 | No |
| SYNUSDT | 17 | RED | 17 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 15 | GREEN | 2 | No |
| TAOUSDT | 33 | RED | 30 | No |
| THETAUSDT | 16 | GREEN | 10 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 33 | GREEN | 11 | No |
| TLMUSDT | 7 | RED | 6 | No |
| TRBUSDT | 26 | GREEN | 20 | No |
| TREEUSDT | 2 | RED | 11 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 33 | RED | 29 | No |
| TRUSTUSDT | 4 | GREEN | 31 | No |
| TRXUSDT | 33 | RED | 9 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 33 | RED | 25 | No |
| UBUSDT | 24 | RED | 13 | No |
| UMAUSDT | 1 | GREEN | 33 | No |
| UNITASUSDT | 27 | RED | 4 | No |
| UNIUSDT | 33 | RED | 26 | No |
| USDBRLUSDT | 31 | GREEN | 6 | No |
| USDJPYUSDT | 13 | RED | 4 | No |
| USELESSUSDT | 33 | RED | 24 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 4 | GREEN | 8 | No |
| VANAUSDT | 21 | RED | 16 | No |
| VELVETUSDT | 32 | RED | 21 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 33 | GREEN | 12 | No |
| VVVUSDT | 33 | GREEN | 29 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WETUSDT | 2 | RED | 19 | No |
| WIFUSDT | 33 | RED | 16 | No |
| WLDUSDT | 33 | GREEN | 25 | No |
| WLFIUSDT | 33 | RED | 10 | No |
| WOOUSDT | 11 | GREEN | 12 | No |
| WUSDT | 12 | GREEN | 11 | No |
| XANUSDT | 21 | RED | 15 | No |
| XLMUSDT | 33 | GREEN | 26 | No |
| XMRUSDT | 33 | GREEN | 26 | No |
| XPINUSDT | 8 | GREEN | 5 | No |
| XPLUSDT | 33 | GREEN | 22 | No |
| XRPUSDT | 33 | RED | 31 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 12 | RED | 22 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 33 | GREEN | 31 | No |
| ZENUSDT | 28 | GREEN | 11 | No |
| ZESTUSDT | 10 | RED | 14 | No |
| ZETAUSDT | 21 | GREEN | 31 | No |
| ZKPUSDT | 6 | GREEN | 8 | No |
| ZKUSDT | 26 | RED | 10 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 33 | RED | 24 | No |
| 牛来USDT | 33 | RED | 8 | No |
| 龙虾USDT | 33 | RED | 12 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4688 |
| $1m–$10m 24h futures turnover | 50 | 4999 |
| $10m–$100m 24h futures turnover | 14 | 1208 |
| $100m+ 24h futures turnover | 4 | 591 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7677; negative outcomes: 15624; flat: 0
- Win rate among scored outcomes: 32.9%
- Gross positive outcomes: 44218.414526 USDT
- Gross negative outcomes: 88964.235184 USDT
- Total estimated net after trading fees: -44745.820658 USDT
- Profit factor (gross gains / gross losses): 0.497
- Average winning outcome: 5.759856 USDT
- Average losing outcome: -5.694075 USDT
- Mean estimated net result: -33.82 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2748 | 914 | 1834 | -40.16 |
| breakout | 3336 | 1029 | 2307 | -28.68 |
| ema_volume | 17217 | 5734 | 11483 | -33.81 |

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
