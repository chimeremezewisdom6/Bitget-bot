# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-13T02:14:55.353131+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 326
- Current Bitget turnover-watchlist contracts: 117
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2648
- Watch-only RSI conditions (no entry): 4295
- Two-snapshot order-book shadow outcomes: 23057
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 8298
- Checks meeting 40+ same-colour candles: 10

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 804
- Breakout-based trend starts found: 12675 (LONG: 6271; SHORT: 6404)
- Average direction-matching candle share in first hour: 27.2%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 804
- Complete trend events with early-window measurements: 12675

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12675 | 41.6% | 6170/12675 (48.7%) | -0.0085% |
| 10 | 12675 | 33.9% | 6204/12675 (48.9%) | -0.0078% |
| 15 | 12675 | 31.3% | 6183/12675 (48.8%) | -0.0074% |
| 20 | 12675 | 30.0% | 6128/12675 (48.3%) | -0.0192% |
| 30 | 12675 | 28.6% | 6123/12675 (48.3%) | -0.0069% |
| 60 | 12675 | 27.2% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 282
- LONG/SHORT ignition candidates (score at least 4/7): 19
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| KAIAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9113% | 0.6719% | -0.1723% | 18.125x | 5/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| RAVEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.4229% | -0.9349% | -0.3822% | 0.261x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| AUCTIONUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4174% | 1.2155% | 2.4312% | 0.138x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ESPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4087% | 0.4087% | 0.0559% | 2.688x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5325% | -1.4654% | unavailable | 2.596x | 0/1 | OI_HISTORY_UNAVAILABLE |
| MEGAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3876% | 0.8044% | 0.5861% | 0.389x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ACTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.8444% | 2.21% | 4.6976% | 2.969x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.6563% | 4.7522% | 17.6065% | 0.94x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WLFIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7587% | 1.2195% | 0.0969% | 2.241x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4461% | -0.5708% | 0.5769% | 1.217x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8507% | 0.7554% | 0.3721% | 0.72x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1387% | 0.1855% | 0.8616% | 3.509x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| CFGUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1311% | 0.1969% | unavailable | 3.3x | 1/0 | OI_HISTORY_UNAVAILABLE |
| REZUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3982% | 0.6789% | -0.3834% | 0.594x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| STRKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2709% | -1.297% | -0.8614% | 0.21x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| FIGHTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.253% | 0.4936% | 0.3122% | 0.516x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3888% | 0.3888% | -1.5043% | 141.021x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| SQDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.0741% | 0.9657% | 0.0625% | 1.018x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XPINUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2013% | -0.1869% | 0.2699% | 0.147x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| KASUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1609% | 0.4437% | 0.4299% | 0.096x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETCUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2843% | -0.3247% | 7.4487% | 0.66x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| TRXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0652% | 0.2945% | 0.303% | 0.55x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1284% | 0.2571% | 0.262% | 0.067x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RUNEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1367% | -0.4542% | -0.3155% | 2.202x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| BSBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6481% | -0.4022% | 0.1724% | 7.043x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2766% | 0.5024% | 0.0653% | 5.814x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| UBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.3258% | 0.2714% | 0.0695% | 0.624x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.308% | 0.4769% | 0.0526% | 1.046x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2032% | 0.4481% | 0.2026% | 3.72x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FIDAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1241% | -0.1684% | 0.5078% | 0.353x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2888% | 0.4461% | 0.4473% | 1.148x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.1918% | -0.1434% | 0.2553% | 0.622x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6876% | -0.3683% | 0.5237% | 3.291x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1555% | 0.2669% | 0.7507% | 0.059x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3115% | 0.1901% | -5.1362% | 0.154x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| XLMUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0723% | -0.4879% | -0.6094% | 9.876x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| LTCUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1008% | 0.2525% | 0.4078% | 0.052x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BCHUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1508% | 0.1724% | 0.3451% | 0.554x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3167% | -0.5089% | 0.2018% | 1.054x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MOVRUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5861% | 0.2922% | 0.4075% | 4.759x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| ENAUSDT | SHORT | 2026-12-10 00:58 | 23 | 35 | 2 | 35 / 60 | 58.33% | 0.9036%
| ALLOUSDT | LONG | 2026-12-09 12:02 | 35 | 25 | 0 | 35 / 60 | 58.33% | 4.0368%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 3 | RED | 26 | No |
| 1000BONKUSDT | 38 | GREEN | 8 | No |
| 1000SATSUSDT | 28 | RED | 9 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 38 | GREEN | 30 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 26 | RED | 36 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 38 | GREEN | 16 | No |
| AEONUSDT | 17 | GREEN | 19 | No |
| AEROUSDT | 38 | RED | 11 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 38 | RED | 30 | No |
| ALGOUSDT | 38 | GREEN | 26 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 38 | GREEN | 30 | No |
| ALTUSDT | 5 | RED | 4 | No |
| AMDLUSDT | 36 | RED | 11 | No |
| APEUSDT | 26 | GREEN | 8 | No |
| API3USDT | 3 | GREEN | 6 | No |
| APRUSDT | 36 | GREEN | 7 | No |
| APTUSDT | 38 | GREEN | 24 | No |
| ARBUSDT | 38 | GREEN | 26 | No |
| ARCUSDT | 15 | GREEN | 12 | No |
| ARIAUSDT | 38 | GREEN | 18 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 1 | RED | 20 | No |
| ARTYUSDT | 15 | RED | 5 | No |
| ARUSDT | 37 | GREEN | 5 | No |
| ARXUSDT | 33 | RED | 16 | No |
| ASTERUSDT | 38 | RED | 11 | No |
| ATOMUSDT | 38 | RED | 16 | No |
| ATUSDT | 16 | RED | 24 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 7 | GREEN | 10 | No |
| AVAXUSDT | 38 | RED | 25 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 22 | RED | 9 | No |
| AXLUSDT | 2 | RED | 7 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 27 | RED | 4 | No |
| BANANAS31USDT | 6 | RED | 3 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 13 | RED | 10 | No |
| BARDUSDT | 15 | RED | 24 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 11 | GREEN | 4 | No |
| BBUSDT | 14 | RED | 13 | No |
| BCHUSDT | 38 | GREEN | 31 | No |
| BEAMUSDT | 31 | GREEN | 6 | No |
| BEATUSDT | 38 | RED | 25 | No |
| BERAUSDT | 26 | RED | 9 | No |
| BGBUSDT | 38 | GREEN | 14 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 25 | GREEN | 18 | No |
| BILLUSDT | 20 | GREEN | 17 | No |
| BIOUSDT | 6 | GREEN | 1 | No |
| BIRBUSDT | 17 | GREEN | 23 | No |
| BLESSUSDT | 38 | RED | 31 | No |
| BLURUSDT | 14 | GREEN | 5 | No |
| BNBUSDT | 38 | GREEN | 26 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 25 | GREEN | 15 | No |
| BSBUSDT | 26 | GREEN | 12 | No |
| BSVUSDT | 15 | RED | 2 | No |
| BTCUSDT | 38 | GREEN | 31 | Yes |
| BTWUSDT | 38 | GREEN | 30 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 19 | RED | 18 | No |
| CCUSDT | 1 | GREEN | 4 | No |
| CFGUSDT | 35 | GREEN | 4 | No |
| CFXUSDT | 15 | GREEN | 37 | No |
| CHILLGUYUSDT | 2 | GREEN | 16 | No |
| CHIPUSDT | 38 | RED | 12 | No |
| CKBUSDT | 26 | RED | 30 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 26 | RED | 3 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 36 | RED | 10 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 11 | RED | 3 | No |
| CRVUSDT | 38 | GREEN | 12 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 1 | RED | 7 | No |
| CTUSDT | 38 | GREEN | 13 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 33 | GREEN | 7 | No |
| DATAUSDT | 3 | RED | 19 | No |
| DEEPUSDT | 12 | RED | 3 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 14 | GREEN | 5 | No |
| DOGEUSDT | 38 | GREEN | 29 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 11 | RED | 15 | No |
| DOSUSDT | 25 | RED | 12 | No |
| DOTUSDT | 38 | GREEN | 8 | No |
| DYMUSDT | 2 | RED | 26 | No |
| EDGEUSDT | 15 | RED | 9 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 27 | RED | 8 | No |
| ELICEUSDT | 17 | GREEN | 4 | No |
| ELSAUSDT | 37 | RED | 17 | Yes |
| ENAUSDT | 38 | RED | 31 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 33 | GREEN | 28 | No |
| ERAUSDT | 37 | RED | 10 | No |
| ESPUSDT | 20 | GREEN | 9 | No |
| ETCUSDT | 38 | GREEN | 28 | No |
| ETHFIUSDT | 38 | GREEN | 12 | No |
| ETHUSDT | 38 | GREEN | 33 | No |
| EULUSDT | 26 | RED | 21 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 38 | GREEN | 30 | No |
| FARTCOINUSDT | 38 | RED | 24 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 38 | GREEN | 13 | No |
| FFUSDT | 31 | RED | 15 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 26 | GREEN | 38 | No |
| FILUSDT | 38 | RED | 26 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 35 | GREEN | 4 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FLUXUSDT | 2 | RED | 19 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| FORMUSDT | 1 | RED | 16 | No |
| GALAUSDT | 38 | GREEN | 3 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 4 | RED | 29 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 18 | GREEN | 8 | No |
| GRAMUSDT | 38 | RED | 11 | No |
| GRASSUSDT | 38 | RED | 15 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 38 | GREEN | 7 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 33 | RED | 10 | No |
| HAEDALUSDT | 11 | RED | 11 | No |
| HBARUSDT | 38 | RED | 20 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 32 | GREEN | 12 | No |
| HYPEUSDT | 38 | GREEN | 35 | No |
| ICNTUSDT | 38 | GREEN | 33 | No |
| ICPUSDT | 38 | GREEN | 10 | No |
| IDOLUSDT | 38 | GREEN | 24 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 38 | GREEN | 41 | Yes |
| INJUSDT | 38 | GREEN | 22 | No |
| INUSDT | 12 | RED | 5 | No |
| INXUSDT | 18 | RED | 3 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 7 | RED | 18 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 21 | GREEN | 4 | No |
| JCTUSDT | 38 | RED | 14 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 5 | RED | 39 | No |
| JSTUSDT | 11 | GREEN | 7 | No |
| JTOUSDT | 37 | GREEN | 14 | No |
| JUPUSDT | 38 | RED | 20 | No |
| KAIAUSDT | 14 | GREEN | 22 | No |
| KAITOUSDT | 38 | GREEN | 4 | No |
| KASUSDT | 38 | GREEN | 24 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 28 | RED | 25 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 38 | RED | 15 | No |
| LAUSDT | 11 | RED | 7 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 38 | GREEN | 7 | No |
| LINEAUSDT | 18 | GREEN | 6 | No |
| LINKUSDT | 38 | GREEN | 28 | No |
| LISTAUSDT | 23 | GREEN | 3 | No |
| LITUSDT | 38 | GREEN | 21 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 3 | RED | 5 | No |
| LSKUSDT | 29 | RED | 7 | No |
| LTCUSDT | 38 | RED | 27 | No |
| LUMIAUSDT | 2 | RED | 7 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 16 | RED | 9 | No |
| MAGICUSDT | 26 | GREEN | 28 | No |
| MAGMAUSDT | 34 | RED | 10 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 22 | RED | 13 | No |
| MARSCOINUSDT | 38 | RED | 18 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 29 | GREEN | 17 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 22 | GREEN | 15 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 27 | GREEN | 10 | No |
| MEUSDT | 25 | GREEN | 21 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MMTUSDT | 38 | RED | 12 | No |
| MONUSDT | 38 | RED | 22 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 34 | GREEN | 10 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 23 | RED | 16 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 34 | RED | 8 | No |
| MUSDT | 25 | RED | 8 | No |
| MYXUSDT | 33 | RED | 13 | No |
| NAORISUSDT | 35 | GREEN | 13 | No |
| NEARUSDT | 38 | GREEN | 31 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 26 | RED | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 36 | RED | 15 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 10 | GREEN | 20 | No |
| NOTUSDT | 2 | RED | 3 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 2 | RED | 9 | No |
| ONDOUSDT | 38 | GREEN | 23 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 33 | GREEN | 10 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 38 | GREEN | 7 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 31 | GREEN | 6 | No |
| OUSDT | 29 | RED | 14 | No |
| PARTIUSDT | 13 | GREEN | 14 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 36 | RED | 15 | No |
| PENGUUSDT | 38 | GREEN | 13 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 38 | GREEN | 35 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 38 | RED | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 38 | GREEN | 34 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 29 | GREEN | 2 | No |
| PNUTUSDT | 16 | RED | 6 | No |
| POLUSDT | 36 | GREEN | 1 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 38 | GREEN | 33 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 36 | GREEN | 30 | No |
| POWRUSDT | 2 | RED | 9 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 35 | RED | 16 | No |
| PROSUSDT | 24 | GREEN | 21 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 38 | RED | 25 | No |
| PYTHUSDT | 38 | RED | 20 | No |
| QNTUSDT | 38 | RED | 24 | No |
| QUSDT | 34 | RED | 10 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 34 | RED | 18 | No |
| RAYUSDT | 38 | GREEN | 10 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| RENDERUSDT | 38 | GREEN | 19 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 12 | GREEN | 6 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 38 | GREEN | 29 | No |
| ROBOUSDT | 4 | RED | 8 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 31 | GREEN | 14 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 38 | GREEN | 15 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 24 | GREEN | 8 | No |
| SEIUSDT | 38 | GREEN | 17 | No |
| SENTUSDT | 25 | GREEN | 11 | No |
| SHELLUSDT | 9 | GREEN | 32 | No |
| SHIBUSDT | 38 | GREEN | 15 | No |
| SIRENUSDT | 21 | GREEN | 7 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 38 | RED | 28 | No |
| SKYUSDT | 34 | GREEN | 21 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 38 | RED | 31 | No |
| SOMIUSDT | 6 | GREEN | 8 | No |
| SONICUSDT | 3 | RED | 4 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 29 | RED | 9 | No |
| SPKUSDT | 31 | GREEN | 19 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 15 | GREEN | 29 | No |
| SSVUSDT | 17 | RED | 12 | No |
| STABLEUSDT | 19 | GREEN | 13 | No |
| STONKUSDT | 28 | RED | 11 | No |
| STRKUSDT | 38 | RED | 33 | No |
| STXUSDT | 38 | RED | 10 | No |
| SUIUSDT | 38 | GREEN | 26 | No |
| SUSDT | 21 | GREEN | 3 | No |
| SUSHIUSDT | 19 | GREEN | 3 | No |
| SYNUSDT | 22 | GREEN | 25 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 20 | GREEN | 17 | No |
| TAOUSDT | 38 | GREEN | 30 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 38 | RED | 18 | No |
| TLMUSDT | 7 | RED | 6 | No |
| TNSRUSDT | 2 | RED | 32 | No |
| TRBUSDT | 28 | RED | 8 | No |
| TREEUSDT | 2 | RED | 11 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 38 | GREEN | 29 | No |
| TRUSTUSDT | 9 | RED | 21 | No |
| TRXUSDT | 38 | GREEN | 15 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 38 | RED | 19 | No |
| UBUSDT | 28 | RED | 25 | No |
| UMAUSDT | 6 | RED | 27 | No |
| UNITASUSDT | 32 | RED | 17 | No |
| UNIUSDT | 38 | GREEN | 23 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 13 | RED | 4 | No |
| USELESSUSDT | 38 | GREEN | 13 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 26 | GREEN | 21 | No |
| VELVETUSDT | 34 | RED | 9 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 38 | GREEN | 12 | No |
| VVVUSDT | 38 | RED | 27 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 4 | GREEN | 3 | No |
| WIFUSDT | 38 | GREEN | 13 | No |
| WLDUSDT | 38 | GREEN | 32 | No |
| WLFIUSDT | 38 | GREEN | 20 | No |
| WOOUSDT | 16 | GREEN | 17 | No |
| WUSDT | 12 | GREEN | 11 | No |
| XANUSDT | 22 | RED | 12 | No |
| XLMUSDT | 38 | RED | 31 | No |
| XMRUSDT | 38 | RED | 33 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 38 | RED | 26 | No |
| XRPUSDT | 38 | RED | 31 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 17 | RED | 25 | No |
| ZBTUSDT | 4 | RED | 2 | No |
| ZECUSDT | 38 | GREEN | 34 | No |
| ZENUSDT | 32 | GREEN | 14 | No |
| ZESTUSDT | 12 | GREEN | 12 | No |
| ZETAUSDT | 26 | RED | 24 | No |
| ZKCUSDT | 4 | RED | 15 | No |
| ZKPUSDT | 6 | GREEN | 8 | No |
| ZKUSDT | 31 | GREEN | 5 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 38 | GREEN | 17 | No |
| 牛来USDT | 38 | GREEN | 2 | No |
| 龙虾USDT | 38 | RED | 15 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4693 |
| $1m–$10m 24h futures turnover | 50 | 4998 |
| $10m–$100m 24h futures turnover | 15 | 1222 |
| $100m+ 24h futures turnover | 2 | 575 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7684; negative outcomes: 15373; flat: 0
- Win rate among scored outcomes: 33.3%
- Gross positive outcomes: 51644.240306 USDT
- Gross negative outcomes: 94941.366400 USDT
- Total estimated net after trading fees: -43297.126095 USDT
- Profit factor (gross gains / gross losses): 0.544
- Average winning outcome: 6.721010 USDT
- Average losing outcome: -6.175852 USDT
- Mean estimated net result: -33.03 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2679 | 902 | 1777 | -37.53 |
| breakout | 3333 | 1037 | 2296 | -28.98 |
| ema_volume | 17045 | 5745 | 11300 | -33.12 |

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
