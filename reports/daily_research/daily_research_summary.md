# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-10T10:32:19.037063+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 294
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2658
- Watch-only RSI conditions (no entry): 4152
- Two-snapshot order-book shadow outcomes: 23190
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 7498
- Checks meeting 40+ same-colour candles: 8

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 798
- Breakout-based trend starts found: 12680 (LONG: 6331; SHORT: 6349)
- Average direction-matching candle share in first hour: 28.4%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 798
- Complete trend events with early-window measurements: 12680

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12680 | 42.1% | 6147/12680 (48.5%) | 0.0070% |
| 10 | 12680 | 34.6% | 6164/12680 (48.6%) | 0.0047% |
| 15 | 12680 | 32.3% | 6123/12680 (48.3%) | -0.0041% |
| 20 | 12680 | 31.0% | 6087/12680 (48.0%) | -0.0166% |
| 30 | 12680 | 29.6% | 6144/12680 (48.5%) | -0.0019% |
| 60 | 12680 | 28.4% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 279
- LONG/SHORT ignition candidates (score at least 4/7): 36
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ETHFIUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.445% | -0.9445% | -0.7987% | 8.124x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| LINEAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9439% | 0.9439% | 0.7791% | 2.084x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.386% | -0.9965% | -1.0981% | 1.126x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| MMTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.7333% | -2.168% | 0.3686% | 0.422x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000XECUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2561% | -0.8697% | -1.1406% | 26.249x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| ALLOUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.0991% | -0.7711% | -0.1031% | 0.224x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| PENDLEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3486% | -0.2834% | -0.1753% | 2.162x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| KAVAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2699% | 0.4054% | 0.1227% | 109.765x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HAEDALUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5861% | -0.9489% | -1.412% | 5.705x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| ETHUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2861% | -0.5672% | 1.6881% | 0.382x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2357% | -0.1837% | 1.7791% | 0.3x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| LINKUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.253% | -0.6301% | -0.595% | 0.451x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| AWEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9243% | 1.1664% | 0.7444% | 0.481x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AUCTIONUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4174% | 1.2155% | 2.4312% | 0.138x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4541% | 1.3397% | 1.4624% | 3.312x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| 龙虾USDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2003% | 0.2003% | 1.1034% | 6.038x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| UNITASUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5431% | -0.5431% | 6.0773% | 5.391x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CAKEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1829% | -0.7124% | -0.6953% | 1.159x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ELICEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.196% | 0.196% | 0.4856% | 4.294x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| UBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1553% | -0.322% | -0.1105% | 0.315x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ZECUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2557% | -0.7965% | -0.8444% | 1.591x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| XRPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1797% | -0.3332% | -0.3162% | 0.461x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SUIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.192% | -0.279% | -0.2216% | 0.753x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ENAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2786% | -0.3961% | -0.1746% | 0.664x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| APTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1463% | -0.4086% | -0.1342% | 0.38x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| AVAXUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2493% | -0.3203% | -0.182% | 1.909x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| INJUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4262% | -0.8889% | -0.6636% | 3.956x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| XLMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2556% | 0.5038% | 0.008% | 5.051x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| XPLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2206% | -1.1796% | -1.5938% | 1.844x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| PUMPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.211% | -0.2531% | -0.4267% | 1.812x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| AKEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7125% | -1.7078% | -2.9373% | 6.923x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| QNTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1935% | -0.6305% | -0.5013% | 1.512x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| PROMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1897% | 0.6099% | 0.4464% | 0.3x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZENUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1899% | -0.4735% | -0.8885% | 0.107x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| REZUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3982% | 0.6789% | -0.3834% | 0.594x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| SHELLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.8816% | 1.5217% | 0.3484% | 1.518x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.0749% | -0.3558% | 0.7745% | 0.378x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.308% | 0.4769% | 0.0526% | 1.046x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ACTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 2.7916% | 2.7564% | 8.4264% | 1730.544x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.5977% | -2.5829% | -0.9656% | 4.841x | 0/3 | NO_CLEAR_OI_CONFIRMATION |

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
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000BONKUSDT | 34 | GREEN | 9 | No |
| 1000SATSUSDT | 24 | GREEN | 12 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 11 | GREEN | 15 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 34 | GREEN | 26 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 22 | GREEN | 17 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 34 | GREEN | 21 | No |
| AEONUSDT | 16 | RED | 16 | No |
| AEROUSDT | 34 | GREEN | 11 | No |
| AEVOUSDT | 10 | GREEN | 1 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 34 | RED | 34 | No |
| ALGOUSDT | 34 | GREEN | 29 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 34 | GREEN | 31 | No |
| ALTUSDT | 5 | RED | 4 | No |
| AMDLUSDT | 34 | GREEN | 17 | No |
| APEUSDT | 22 | RED | 17 | No |
| API3USDT | 2 | GREEN | 14 | No |
| APRUSDT | 34 | RED | 14 | No |
| APTUSDT | 34 | RED | 26 | No |
| ARBUSDT | 34 | RED | 26 | No |
| ARCUSDT | 15 | GREEN | 12 | No |
| ARIAUSDT | 34 | RED | 22 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 11 | GREEN | 14 | No |
| ARUSDT | 34 | GREEN | 6 | No |
| ARXUSDT | 33 | RED | 16 | No |
| ASTERUSDT | 34 | GREEN | 13 | No |
| ATOMUSDT | 34 | GREEN | 11 | No |
| ATUSDT | 12 | RED | 21 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 7 | GREEN | 10 | No |
| AVAXUSDT | 34 | GREEN | 28 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 18 | GREEN | 31 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 16 | GREEN | 16 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 23 | GREEN | 15 | No |
| BANANAS31USDT | 2 | GREEN | 4 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 10 | GREEN | 8 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 8 | GREEN | 3 | No |
| BBUSDT | 11 | GREEN | 5 | No |
| BCHUSDT | 34 | RED | 33 | No |
| BEAMUSDT | 29 | RED | 1 | No |
| BEATUSDT | 34 | GREEN | 15 | No |
| BERAUSDT | 22 | GREEN | 10 | No |
| BGBUSDT | 34 | RED | 10 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 25 | GREEN | 18 | No |
| BILLUSDT | 20 | GREEN | 17 | No |
| BIOUSDT | 3 | GREEN | 9 | No |
| BIRBUSDT | 15 | RED | 11 | No |
| BLESSUSDT | 34 | RED | 32 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 34 | RED | 32 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 24 | RED | 7 | No |
| BSBUSDT | 22 | GREEN | 22 | No |
| BSVUSDT | 14 | RED | 2 | No |
| BTCUSDT | 34 | RED | 30 | Yes |
| BTWUSDT | 34 | GREEN | 30 | No |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 15 | GREEN | 22 | No |
| CCUSDT | 1 | GREEN | 4 | No |
| CFGUSDT | 33 | GREEN | 4 | No |
| CFXUSDT | 13 | RED | 7 | No |
| CHILLGUYUSDT | 1 | RED | 4 | No |
| CHIPUSDT | 34 | GREEN | 14 | No |
| CKBUSDT | 22 | GREEN | 24 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 12 | GREEN | 11 | No |
| COMPUSDT | 22 | GREEN | 6 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 33 | GREEN | 17 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 11 | RED | 3 | No |
| CRVUSDT | 34 | GREEN | 17 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 34 | RED | 25 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 29 | RED | 11 | No |
| DEEPUSDT | 12 | RED | 3 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 34 | RED | 27 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 8 | GREEN | 8 | No |
| DOSUSDT | 25 | RED | 12 | No |
| DOTUSDT | 34 | RED | 11 | No |
| EDGEUSDT | 13 | GREEN | 14 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 27 | RED | 8 | No |
| ELICEUSDT | 16 | GREEN | 2 | No |
| ELSAUSDT | 33 | GREEN | 11 | Yes |
| ENAUSDT | 34 | RED | 32 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 32 | RED | 15 | No |
| ERAUSDT | 34 | GREEN | 17 | No |
| ESPUSDT | 17 | RED | 14 | No |
| ETCUSDT | 34 | GREEN | 15 | No |
| ETHFIUSDT | 34 | RED | 17 | No |
| ETHUSDT | 34 | RED | 32 | No |
| EULUSDT | 22 | GREEN | 13 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 34 | RED | 31 | No |
| FARTCOINUSDT | 34 | GREEN | 15 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 34 | RED | 23 | No |
| FFUSDT | 27 | GREEN | 24 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 22 | GREEN | 31 | No |
| FILUSDT | 34 | RED | 30 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 33 | GREEN | 14 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 22 | GREEN | 1 | No |
| GALAUSDT | 34 | GREEN | 15 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 16 | GREEN | 7 | No |
| GRAMUSDT | 34 | GREEN | 12 | No |
| GRASSUSDT | 34 | GREEN | 19 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 34 | GREEN | 7 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 30 | RED | 5 | No |
| HAEDALUSDT | 11 | RED | 11 | No |
| HBARUSDT | 34 | GREEN | 21 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 22 | RED | 11 | No |
| HUSDT | 31 | RED | 19 | No |
| HYPEUSDT | 34 | RED | 34 | No |
| ICNTUSDT | 34 | GREEN | 18 | No |
| ICPUSDT | 34 | GREEN | 18 | No |
| IDOLUSDT | 34 | GREEN | 26 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 34 | RED | 28 | No |
| INJUSDT | 34 | RED | 27 | No |
| INUSDT | 8 | RED | 9 | No |
| INXUSDT | 18 | RED | 3 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 3 | RED | 29 | No |
| IRYSUSDT | 29 | RED | 11 | No |
| JASMYUSDT | 19 | GREEN | 9 | No |
| JCTUSDT | 34 | GREEN | 16 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 2 | RED | 13 | No |
| JSTUSDT | 9 | RED | 12 | No |
| JTOUSDT | 33 | GREEN | 23 | No |
| JUPUSDT | 34 | RED | 21 | No |
| KAIAUSDT | 12 | GREEN | 9 | No |
| KAITOUSDT | 34 | GREEN | 12 | No |
| KASUSDT | 34 | RED | 11 | No |
| KATUSDT | 4 | GREEN | 23 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 24 | GREEN | 19 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 34 | RED | 18 | No |
| LAUSDT | 10 | RED | 22 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 34 | GREEN | 6 | No |
| LINEAUSDT | 16 | GREEN | 11 | No |
| LINKUSDT | 34 | RED | 32 | No |
| LISTAUSDT | 22 | GREEN | 10 | No |
| LITUSDT | 34 | RED | 26 | No |
| LPTUSDT | 15 | RED | 7 | No |
| LQTYUSDT | 1 | GREEN | 4 | No |
| LSKUSDT | 27 | GREEN | 7 | No |
| LTCUSDT | 34 | RED | 28 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 16 | RED | 9 | No |
| MAGICUSDT | 26 | GREEN | 28 | No |
| MAGMAUSDT | 30 | RED | 16 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 19 | GREEN | 12 | No |
| MARSCOINUSDT | 34 | RED | 23 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 28 | RED | 13 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 22 | GREEN | 15 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 27 | GREEN | 10 | No |
| MEUSDT | 25 | GREEN | 21 | No |
| MINAUSDT | 11 | RED | 10 | No |
| MMTUSDT | 34 | GREEN | 32 | No |
| MONUSDT | 34 | RED | 17 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 30 | RED | 9 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 19 | RED | 26 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 32 | RED | 9 | No |
| MUSDT | 23 | RED | 8 | No |
| MYXUSDT | 29 | RED | 8 | No |
| NAORISUSDT | 34 | GREEN | 15 | No |
| NEARUSDT | 34 | GREEN | 33 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 25 | RED | 8 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 32 | GREEN | 9 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 6 | GREEN | 28 | No |
| NTSKUSDT | 1 | GREEN | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 34 | RED | 23 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 32 | RED | 5 | No |
| OPUSDT | 34 | RED | 13 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 28 | RED | 12 | No |
| OUSDT | 25 | RED | 21 | No |
| PARTIUSDT | 10 | RED | 11 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 34 | RED | 15 | No |
| PENGUUSDT | 34 | GREEN | 15 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 34 | GREEN | 30 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 34 | RED | 28 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 34 | RED | 18 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 29 | GREEN | 2 | No |
| PNUTUSDT | 16 | RED | 6 | No |
| POLUSDT | 34 | RED | 14 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 34 | RED | 36 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 32 | RED | 32 | No |
| PROMUSDT | 31 | GREEN | 14 | No |
| PROSUSDT | 20 | GREEN | 8 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 34 | GREEN | 22 | No |
| PYTHUSDT | 34 | RED | 9 | No |
| QNTUSDT | 34 | RED | 15 | No |
| QUSDT | 31 | RED | 16 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 30 | RED | 17 | No |
| RAYUSDT | 34 | GREEN | 20 | No |
| RENDERUSDT | 34 | RED | 22 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 12 | GREEN | 6 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 34 | GREEN | 26 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 27 | GREEN | 19 | No |
| SAHARAUSDT | 27 | GREEN | 10 | No |
| SANDUSDT | 34 | RED | 26 | No |
| SAPIENUSDT | 21 | GREEN | 23 | No |
| SEIUSDT | 34 | RED | 10 | No |
| SENTUSDT | 21 | GREEN | 19 | No |
| SHELLUSDT | 5 | GREEN | 32 | No |
| SHIBUSDT | 34 | RED | 22 | No |
| SIRENUSDT | 21 | GREEN | 7 | No |
| SKLUSDT | 1 | RED | 19 | No |
| SKYAIUSDT | 34 | GREEN | 25 | No |
| SKYUSDT | 30 | RED | 14 | No |
| SLXUSDT | 11 | RED | 11 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 34 | RED | 33 | No |
| SOMIUSDT | 6 | GREEN | 8 | No |
| SOONUSDT | 16 | RED | 19 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 28 | RED | 9 | No |
| SPKUSDT | 28 | GREEN | 10 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 11 | GREEN | 30 | No |
| SSVUSDT | 17 | RED | 12 | No |
| STABLEUSDT | 17 | RED | 5 | No |
| STONKUSDT | 25 | RED | 19 | No |
| STRKUSDT | 34 | GREEN | 34 | No |
| STXUSDT | 34 | GREEN | 16 | No |
| SUIUSDT | 34 | RED | 30 | No |
| SUSDT | 19 | RED | 5 | No |
| SUSHIUSDT | 17 | RED | 2 | No |
| SYNUSDT | 18 | GREEN | 31 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 16 | RED | 28 | No |
| TAOUSDT | 34 | RED | 28 | No |
| THETAUSDT | 16 | GREEN | 10 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 34 | RED | 12 | No |
| TLMUSDT | 7 | RED | 6 | No |
| TRBUSDT | 27 | GREEN | 13 | No |
| TREEUSDT | 2 | RED | 11 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 34 | RED | 28 | No |
| TRUSTUSDT | 5 | RED | 24 | No |
| TRXUSDT | 34 | RED | 15 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 34 | GREEN | 10 | No |
| UBUSDT | 24 | RED | 13 | No |
| UMAUSDT | 2 | RED | 30 | No |
| UNITASUSDT | 28 | GREEN | 12 | No |
| UNIUSDT | 34 | RED | 26 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 13 | RED | 4 | No |
| USELESSUSDT | 34 | GREEN | 22 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 4 | GREEN | 8 | No |
| VANAUSDT | 22 | GREEN | 9 | No |
| VELVETUSDT | 32 | RED | 21 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 34 | GREEN | 13 | No |
| VVVUSDT | 34 | RED | 24 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 3 | RED | 5 | No |
| WIFUSDT | 34 | RED | 17 | No |
| WLDUSDT | 34 | RED | 23 | No |
| WLFIUSDT | 34 | GREEN | 24 | No |
| WOOUSDT | 12 | GREEN | 31 | No |
| WUSDT | 12 | GREEN | 11 | No |
| XANUSDT | 22 | RED | 12 | No |
| XLMUSDT | 34 | GREEN | 29 | No |
| XMRUSDT | 34 | RED | 29 | No |
| XPINUSDT | 8 | GREEN | 5 | No |
| XPLUSDT | 34 | GREEN | 27 | No |
| XRPUSDT | 34 | GREEN | 29 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 13 | RED | 9 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 34 | GREEN | 31 | No |
| ZENUSDT | 29 | GREEN | 5 | No |
| ZESTUSDT | 11 | RED | 16 | No |
| ZETAUSDT | 22 | RED | 30 | No |
| ZKPUSDT | 6 | GREEN | 8 | No |
| ZKUSDT | 27 | RED | 11 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 34 | GREEN | 28 | No |
| 牛来USDT | 34 | GREEN | 3 | No |
| 龙虾USDT | 34 | GREEN | 12 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4687 |
| $1m–$10m 24h futures turnover | 50 | 4999 |
| $10m–$100m 24h futures turnover | 14 | 1210 |
| $100m+ 24h futures turnover | 4 | 589 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7640; negative outcomes: 15550; flat: 0
- Win rate among scored outcomes: 32.9%
- Gross positive outcomes: 46390.809493 USDT
- Gross negative outcomes: 92584.570924 USDT
- Total estimated net after trading fees: -46193.761431 USDT
- Profit factor (gross gains / gross losses): 0.501
- Average winning outcome: 6.072095 USDT
- Average losing outcome: -5.953992 USDT
- Mean estimated net result: -35.17 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2673 | 878 | 1795 | -40.73 |
| breakout | 3324 | 1031 | 2293 | -31.74 |
| ema_volume | 17193 | 5731 | 11462 | -34.97 |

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
