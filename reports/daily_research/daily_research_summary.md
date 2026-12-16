# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-16T17:00:41.346633+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 285
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2681
- Watch-only RSI conditions (no entry): 3244
- Two-snapshot order-book shadow outcomes: 24075
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 11004
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 818
- Breakout-based trend starts found: 12683 (LONG: 6018; SHORT: 6665)
- Average direction-matching candle share in first hour: 27.0%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 818
- Complete trend events with early-window measurements: 12683

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12683 | 41.6% | 5961/12683 (47.0%) | -0.0081% |
| 10 | 12683 | 33.7% | 6041/12683 (47.6%) | 0.0008% |
| 15 | 12683 | 31.0% | 6000/12683 (47.3%) | 0.0002% |
| 20 | 12683 | 29.7% | 5985/12683 (47.2%) | 0.0057% |
| 30 | 12683 | 28.3% | 5980/12683 (47.1%) | 0.0038% |
| 60 | 12683 | 27.0% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 28
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ELSAUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.2851% | 2.3372% | 1.2099% | 0.097x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| IOTXUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.429% | 1.3995% | 1.7631% | 2.056x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SOMIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5171% | 0.7124% | 0.7126% | 5.192x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| OPGUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.4535% | -3.4875% | -4.4476% | 1.808x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ARKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4396% | 1.3304% | 1.9443% | 2.063x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5391% | -0.3315% | -0.1947% | 0.434x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| ACTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4349% | -0.5748% | -0.1669% | 0.419x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| WUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.0903% | -0.4702% | -0.3878% | 29.065x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| SHELLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1978% | -0.2635% | -0.8399% | 7.906x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| RVNUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -3.2479% | -6.9079% | -11.7126% | 1.768x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SENTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.2474% | -1.0004% | -1.6785% | 5.711x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| PROMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.2702% | 1.3223% | 1.3884% | 3.714x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GIGGLEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6017% | 0.4866% | 0.2814% | 4.135x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| BEATUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5694% | -0.2596% | 0.3885% | 0.899x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GWEIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1961% | -0.6829% | -0.5463% | 0.826x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| PEPEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.547% | -0.3289% | -0.499% | 0.691x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| STRKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.61% | -0.6374% | 1.5943% | 0.428x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUMPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.769% | -0.7941% | -1.6141% | 0.379x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| LTCUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5689% | -0.7652% | -1.0495% | 0.519x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| WLDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.9578% | 4.8755% | 5.1521% | 1.03x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.0596% | 0.2512% | 0.3305% | 0.286x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.8797% | 2.2642% | 1.9795% | 0.797x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1207% | 0.9127% | 0.6296% | 0.932x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| EDGEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.9164% | -1.5367% | -0.8957% | 0.403x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| XMRUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.427% | -0.6165% | -0.8222% | 0.144x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| MORPHOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5954% | -0.1574% | -0.62% | 0.429x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| CKBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.8481% | -0.6182% | -0.0444% | 1.94x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| MANTRAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7395% | -0.33% | -0.1957% | 36.579x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| UBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4216% | -0.4487% | -0.5484% | 1.875x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ALLOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0208% | 0.2568% | 0.3987% | 3.566x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.066% | 1.2036% | 0.8975% | 1.933x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CHIPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.248% | 0.9296% | 6.013x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.369% | -0.1848% | -0.4735% | 3.943x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| BEAMUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1724% | 0.2597% | 0.2889% | 3.934x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PYTHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4911% | -0.4654% | -0.7071% | 0.971x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| BSBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3196% | 0.6283% | 0.5893% | 1.849x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| STXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0594% | -0.1186% | -1.2082% | 3.795x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| JTOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4132% | -0.2759% | -1.2979% | 2.443x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| TOWNSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.4803% | -0.9917% | -0.4575% | 14.143x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| RAYUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.414% | 0.2463% | 0.5162% | 2.427x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ARTYUSDT | SHORT | 2026-12-15 01:00 | 13 | 44 | 3 | 44 / 60 | 73.33% | 10.8874%
| INITUSDT | LONG | 2026-12-13 13:39 | 41 | 19 | 0 | 41 / 60 | 68.33% | 18.1201%
| BTWUSDT | SHORT | 2026-12-13 21:09 | 19 | 41 | 0 | 41 / 60 | 68.33% | 3.9293%
| BRUSDT | LONG | 2026-12-16 15:34 | 41 | 18 | 1 | 41 / 60 | 68.33% | 5.7974%
| ARIAUSDT | SHORT | 2026-12-12 17:28 | 17 | 40 | 3 | 40 / 60 | 66.67% | 3.5372%
| INITUSDT | SHORT | 2026-12-14 02:44 | 20 | 40 | 0 | 40 / 60 | 66.67% | 16.2409%
| STRKUSDT | LONG | 2026-12-14 02:07 | 40 | 20 | 0 | 40 / 60 | 66.67% | 4.5535%
| SKYAIUSDT | LONG | 2026-12-13 14:25 | 40 | 19 | 1 | 40 / 60 | 66.67% | 9.5991%
| BRUSDT | LONG | 2026-12-14 17:50 | 40 | 20 | 0 | 40 / 60 | 66.67% | 11.1666%
| BTCUSDT | SHORT | 2026-12-16 05:35 | 20 | 40 | 0 | 40 / 60 | 66.67% | 1.3127%
| HYPEUSDT | SHORT | 2026-12-16 12:49 | 19 | 40 | 1 | 40 / 60 | 66.67% | 2.5417%
| INITUSDT | LONG | 2026-12-13 11:12 | 39 | 20 | 1 | 39 / 60 | 65.0% | 4.1267%
| POWERUSDT | LONG | 2026-12-15 09:45 | 39 | 20 | 1 | 39 / 60 | 65.0% | 2.9797%
| BTCUSDT | SHORT | 2026-12-14 03:20 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3155%
| INITUSDT | SHORT | 2026-12-14 01:08 | 22 | 38 | 0 | 38 / 60 | 63.33% | 6.7659%
| SKYAIUSDT | SHORT | 2026-12-13 07:33 | 20 | 38 | 2 | 38 / 60 | 63.33% | 4.3586%
| BRUSDT | LONG | 2026-12-14 16:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 2.3783%
| STRKUSDT | LONG | 2026-12-14 17:41 | 38 | 21 | 1 | 38 / 60 | 63.33% | 5.082%
| FIGHTUSDT | LONG | 2026-12-14 21:08 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.8057%
| ARBUSDT | SHORT | 2026-12-14 22:09 | 19 | 38 | 3 | 38 / 60 | 63.33% | 3.3361%
| IDOLUSDT | SHORT | 2026-12-15 13:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 7.4126%
| USELESSUSDT | LONG | 2026-12-15 08:39 | 38 | 17 | 5 | 38 / 60 | 63.33% | 5.5979%
| ZECUSDT | SHORT | 2026-12-16 06:54 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.0966%
| OUSDT | SHORT | 2026-12-16 08:03 | 22 | 38 | 0 | 38 / 60 | 63.33% | 10.4742%
| ENAUSDT | SHORT | 2026-12-16 15:38 | 20 | 38 | 2 | 38 / 60 | 63.33% | 3.3208%
| SUIUSDT | SHORT | 2026-12-16 05:32 | 15 | 38 | 7 | 38 / 60 | 63.33% | 1.1549%
| CFXUSDT | LONG | 2026-12-16 13:00 | 38 | 22 | 0 | 38 / 60 | 63.33% | -1.2279%
| BLESSUSDT | SHORT | 2026-12-16 13:41 | 19 | 38 | 3 | 38 / 60 | 63.33% | 6.9144%
| ETHUSDT | SHORT | 2026-12-14 03:23 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.1675%
| INITUSDT | LONG | 2026-12-13 12:39 | 37 | 23 | 0 | 37 / 60 | 61.67% | 7.0699%
| NEARUSDT | SHORT | 2026-12-13 06:22 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.1748%
| ENAUSDT | LONG | 2026-12-14 01:41 | 37 | 21 | 2 | 37 / 60 | 61.67% | 3.0125%
| SKYAIUSDT | LONG | 2026-12-14 02:18 | 37 | 17 | 6 | 37 / 60 | 61.67% | 2.0838%
| SAPIENUSDT | LONG | 2026-12-14 02:15 | 37 | 22 | 1 | 37 / 60 | 61.67% | 4.4427%
| OUSDT | LONG | 2026-12-14 20:36 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.7236%
| STRKUSDT | SHORT | 2026-12-15 09:02 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.4143%
| STRKUSDT | LONG | 2026-12-15 15:00 | 37 | 22 | 1 | 37 / 60 | 61.67% | -2.0523%
| BNBUSDT | SHORT | 2026-12-15 01:56 | 21 | 37 | 2 | 37 / 60 | 61.67% | -0.0714%
| BNBUSDT | SHORT | 2026-12-15 05:35 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.0158%
| CFGUSDT | LONG | 2026-12-15 10:47 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.7615%
| TRUMPUSDT | LONG | 2026-12-15 08:33 | 37 | 23 | 0 | 37 / 60 | 61.67% | 3.2325%
| BCHUSDT | SHORT | 2026-12-15 05:20 | 22 | 37 | 1 | 37 / 60 | 61.67% | 0.5835%
| CAPUSDT | LONG | 2026-12-15 14:01 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.8006%
| ZESTUSDT | LONG | 2026-12-15 09:13 | 37 | 21 | 2 | 37 / 60 | 61.67% | 1.793%
| ETHUSDT | SHORT | 2026-12-16 05:52 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.0%
| FRAXUSDT | SHORT | 2026-12-16 03:37 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.9167%
| ZECUSDT | SHORT | 2026-12-15 23:19 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.6609%
| HYPEUSDT | LONG | 2026-12-16 03:03 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.4322%
| HYPEUSDT | SHORT | 2026-12-16 06:09 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.7283%
| TAOUSDT | LONG | 2026-12-16 02:36 | 37 | 22 | 1 | 37 / 60 | 61.67% | 3.7206%
| IDOLUSDT | LONG | 2026-12-16 10:58 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.7395%
| XMRUSDT | LONG | 2026-12-16 02:05 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.926%
| ZECUSDT | LONG | 2026-12-14 01:41 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.1821%
| INITUSDT | LONG | 2026-12-13 14:59 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.8576%
| BTWUSDT | SHORT | 2026-12-14 00:03 | 23 | 36 | 1 | 36 / 60 | 60.0% | 1.9061%
| PEPEUSDT | LONG | 2026-12-13 13:10 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.1091%
| PEPEUSDT | LONG | 2026-12-14 00:08 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.7217%
| FIGHTUSDT | LONG | 2026-12-13 12:53 | 36 | 23 | 1 | 36 / 60 | 60.0% | 3.8719%
| ENAUSDT | LONG | 2026-12-13 17:28 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.0444%
| ARBUSDT | LONG | 2026-12-14 01:24 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.0314%
| PIEVERSEUSDT | LONG | 2026-12-13 16:50 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.1261%
| ACTUSDT | LONG | 2026-12-14 03:42 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.5715%
| XPLUSDT | LONG | 2026-12-13 21:32 | 36 | 24 | 0 | 36 / 60 | 60.0% | 5.1781%
| BRUSDT | LONG | 2026-12-14 17:08 | 36 | 24 | 0 | 36 / 60 | 60.0% | 8.6658%
| BIGTIMEUSDT | LONG | 2026-12-15 00:01 | 36 | 21 | 3 | 36 / 60 | 60.0% | 7.4016%
| ETHUSDT | SHORT | 2026-12-15 02:41 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.4267%
| STRKUSDT | LONG | 2026-12-15 07:09 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.2247%
| BANKUSDT | SHORT | 2026-12-15 07:49 | 17 | 36 | 7 | 36 / 60 | 60.0% | 3.1373%
| BANKUSDT | LONG | 2026-12-15 09:02 | 36 | 22 | 2 | 36 / 60 | 60.0% | 23.7595%
| ENAUSDT | LONG | 2026-12-15 08:48 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.6212%
| ENAUSDT | SHORT | 2026-12-15 14:43 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.5663%
| INITUSDT | SHORT | 2026-12-14 21:10 | 24 | 36 | 0 | 36 / 60 | 60.0% | 5.3908%
| POWERUSDT | LONG | 2026-12-15 01:24 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.8274%
| MANTRAUSDT | LONG | 2026-12-14 21:47 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.3816%
| MANTRAUSDT | LONG | 2026-12-15 01:12 | 36 | 20 | 4 | 36 / 60 | 60.0% | 6.1712%
| FIGHTUSDT | SHORT | 2026-12-15 15:03 | 24 | 36 | 0 | 36 / 60 | 60.0% | 4.0312%
| SKYAIUSDT | SHORT | 2026-12-15 14:23 | 24 | 36 | 0 | 36 / 60 | 60.0% | -2.3507%
| ARBUSDT | LONG | 2026-12-15 11:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.6914%
| INJUSDT | LONG | 2026-12-15 04:13 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.7255%
| PONSUSDT | LONG | 2026-12-15 12:29 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.3638%
| IDOLUSDT | SHORT | 2026-12-15 12:24 | 24 | 36 | 0 | 36 / 60 | 60.0% | 14.6113%
| SYNUSDT | SHORT | 2026-12-15 11:32 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.7322%
| BIGTIMEUSDT | LONG | 2026-12-15 00:01 | 36 | 21 | 3 | 36 / 60 | 60.0% | 7.4016%
| ZAMAUSDT | LONG | 2026-12-15 08:25 | 36 | 20 | 4 | 36 / 60 | 60.0% | -0.6491%
| BTCUSDT | SHORT | 2026-12-16 13:40 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.61%
| ETHUSDT | SHORT | 2026-12-16 13:40 | 23 | 36 | 1 | 36 / 60 | 60.0% | 1.8253%
| SOLUSDT | SHORT | 2026-12-16 05:55 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.8159%
| SOLUSDT | SHORT | 2026-12-16 13:40 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.5511%
| ZECUSDT | SHORT | 2026-12-16 08:08 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.5418%
| POWERUSDT | LONG | 2026-12-16 00:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.8837%
| POWERUSDT | LONG | 2026-12-16 04:13 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.4735%
| BTWUSDT | SHORT | 2026-12-16 12:46 | 24 | 36 | 0 | 36 / 60 | 60.0% | 6.0667%
| APTUSDT | SHORT | 2026-12-16 06:16 | 18 | 36 | 6 | 36 / 60 | 60.0% | 1.0335%
| ARBUSDT | LONG | 2026-12-16 01:52 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.2921%
| FFUSDT | LONG | 2026-12-16 15:37 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.0478%
| IDOLUSDT | SHORT | 2026-12-16 08:57 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.3137%
| XMRUSDT | SHORT | 2026-12-16 15:30 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.9158%
| TAIKOUSDT | LONG | 2026-12-16 02:41 | 36 | 22 | 2 | 36 / 60 | 60.0% | 2.5695%
| OUSDT | LONG | 2026-12-12 05:37 | 35 | 24 | 1 | 35 / 60 | 58.33% | -0.5712%
| ARIAUSDT | LONG | 2026-12-12 14:42 | 35 | 23 | 2 | 35 / 60 | 58.33% | 10.1081%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 16 | GREEN | 6 | No |
| 1000BONKUSDT | 51 | GREEN | 18 | No |
| 1000SATSUSDT | 41 | GREEN | 14 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 51 | GREEN | 28 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 39 | GREEN | 21 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 51 | RED | 24 | No |
| AEONUSDT | 21 | RED | 8 | No |
| AEROUSDT | 51 | GREEN | 22 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 51 | GREEN | 31 | No |
| ALGOUSDT | 51 | GREEN | 32 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 51 | RED | 27 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 48 | GREEN | 21 | No |
| APEUSDT | 39 | GREEN | 13 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 39 | GREEN | 20 | No |
| APTUSDT | 51 | GREEN | 27 | No |
| ARBUSDT | 51 | GREEN | 32 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 51 | RED | 20 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 12 | GREEN | 29 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 43 | RED | 6 | No |
| ARXUSDT | 41 | RED | 15 | No |
| ASTERUSDT | 51 | RED | 20 | No |
| ATOMUSDT | 51 | GREEN | 25 | No |
| ATUSDT | 29 | RED | 18 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 51 | RED | 28 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 15 | GREEN | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 17 | GREEN | 29 | No |
| BABYUSDT | 40 | GREEN | 5 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 30 | GREEN | 21 | No |
| BANUSDT | 25 | RED | 7 | No |
| BARDUSDT | 28 | RED | 24 | No |
| BASEDUSDT | 15 | GREEN | 34 | No |
| BATUSDT | 21 | GREEN | 11 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 51 | RED | 32 | No |
| BEAMUSDT | 44 | GREEN | 15 | No |
| BEATUSDT | 49 | GREEN | 17 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 51 | GREEN | 18 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 29 | RED | 18 | No |
| BIOUSDT | 9 | RED | 13 | No |
| BIRBUSDT | 30 | RED | 22 | No |
| BLESSUSDT | 51 | GREEN | 31 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 51 | GREEN | 31 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 35 | GREEN | 39 | No |
| BSBUSDT | 39 | GREEN | 11 | No |
| BSVUSDT | 20 | RED | 4 | No |
| BTCUSDT | 51 | GREEN | 31 | Yes |
| BTWUSDT | 51 | RED | 36 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 32 | RED | 26 | No |
| CCUSDT | 6 | GREEN | 15 | No |
| CFGUSDT | 45 | GREEN | 24 | No |
| CFXUSDT | 28 | RED | 29 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 49 | RED | 20 | No |
| CIBRUSDT | 8 | GREEN | 5 | No |
| CKBUSDT | 39 | GREEN | 23 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 27 | GREEN | 12 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 30 | RED | 10 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 39 | RED | 14 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 15 | RED | 9 | No |
| CRVUSDT | 51 | RED | 21 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 51 | GREEN | 15 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 32 | RED | 26 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 46 | GREEN | 18 | No |
| DATAUSDT | 16 | GREEN | 6 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 30 | GREEN | 13 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 51 | GREEN | 29 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 51 | GREEN | 16 | No |
| DYMUSDT | 15 | RED | 11 | No |
| EDGEUSDT | 24 | RED | 30 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 31 | GREEN | 11 | No |
| ELICEUSDT | 19 | RED | 4 | No |
| ELSAUSDT | 50 | GREEN | 28 | Yes |
| ENAUSDT | 51 | RED | 31 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 46 | GREEN | 11 | No |
| ERAUSDT | 47 | RED | 24 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 51 | GREEN | 26 | No |
| ETHFIUSDT | 51 | RED | 18 | No |
| ETHUSDT | 51 | GREEN | 31 | No |
| EULUSDT | 31 | RED | 10 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 51 | GREEN | 30 | No |
| FARTCOINUSDT | 51 | RED | 33 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 51 | GREEN | 20 | No |
| FFUSDT | 44 | GREEN | 32 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 39 | GREEN | 30 | No |
| FILUSDT | 51 | GREEN | 29 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 46 | GREEN | 36 | No |
| FLUIDUSDT | 11 | RED | 5 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| FORMUSDT | 2 | RED | 5 | No |
| FRAXUSDT | 8 | RED | 32 | No |
| GALAUSDT | 51 | GREEN | 22 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 17 | GREEN | 24 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 27 | RED | 4 | No |
| GRAMUSDT | 51 | GREEN | 32 | No |
| GRASSUSDT | 51 | RED | 22 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 47 | GREEN | 30 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 46 | RED | 5 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 51 | RED | 27 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 40 | GREEN | 21 | No |
| HYPEUSDT | 51 | RED | 31 | No |
| ICNTUSDT | 51 | GREEN | 30 | No |
| ICPUSDT | 51 | GREEN | 25 | No |
| IDOLUSDT | 51 | GREEN | 31 | No |
| IMXUSDT | 8 | RED | 14 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 51 | GREEN | 31 | Yes |
| INJUSDT | 51 | GREEN | 26 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 28 | GREEN | 20 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 20 | GREEN | 26 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 22 | GREEN | 3 | No |
| JCTUSDT | 51 | GREEN | 15 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 18 | GREEN | 12 | No |
| JSTUSDT | 20 | GREEN | 12 | No |
| JTOUSDT | 50 | RED | 22 | No |
| JUPUSDT | 51 | RED | 29 | No |
| KAIAUSDT | 27 | RED | 23 | No |
| KAITOUSDT | 50 | RED | 15 | No |
| KASUSDT | 51 | GREEN | 22 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 41 | GREEN | 26 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 51 | GREEN | 22 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 51 | RED | 16 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 51 | GREEN | 27 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 51 | GREEN | 27 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 38 | GREEN | 28 | No |
| LTCUSDT | 51 | RED | 29 | No |
| LUMIAUSDT | 12 | GREEN | 27 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 45 | RED | 28 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 35 | RED | 22 | No |
| MARSCOINUSDT | 51 | RED | 15 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 40 | RED | 15 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 31 | GREEN | 28 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 38 | RED | 13 | No |
| MEUSDT | 32 | GREEN | 15 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 11 | RED | 28 | No |
| MMTUSDT | 51 | GREEN | 23 | No |
| MONUSDT | 51 | RED | 21 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 47 | GREEN | 24 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 47 | RED | 13 | No |
| MUSDT | 34 | RED | 12 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 42 | GREEN | 4 | No |
| NEARUSDT | 51 | GREEN | 34 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 36 | GREEN | 10 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 47 | RED | 8 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 16 | GREEN | 18 | No |
| NOTUSDT | 4 | GREEN | 8 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 3 | GREEN | 3 | No |
| ONDOUSDT | 51 | GREEN | 29 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 45 | RED | 19 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 51 | GREEN | 20 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 41 | GREEN | 17 | No |
| OUSDT | 42 | GREEN | 36 | No |
| PARTIUSDT | 26 | RED | 20 | No |
| PBRUSDT | 18 | RED | 11 | No |
| PENDLEUSDT | 48 | GREEN | 28 | No |
| PENGUUSDT | 51 | GREEN | 20 | No |
| PEOPLEUSDT | 31 | RED | 13 | No |
| PEPEUSDT | 51 | RED | 32 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 51 | RED | 31 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 51 | GREEN | 25 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 38 | GREEN | 14 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 48 | RED | 19 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 51 | GREEN | 30 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 49 | GREEN | 30 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 48 | RED | 22 | No |
| PROSUSDT | 37 | GREEN | 27 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 51 | GREEN | 27 | No |
| PYTHUSDT | 51 | GREEN | 23 | No |
| QNTUSDT | 51 | GREEN | 25 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 25 | GREEN | 18 | No |
| RAVEUSDT | 47 | RED | 19 | No |
| RAYUSDT | 51 | RED | 16 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 8 | GREEN | 12 | No |
| RENDERUSDT | 51 | GREEN | 27 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 21 | GREEN | 13 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 51 | RED | 27 | No |
| ROBOUSDT | 5 | RED | 5 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 44 | GREEN | 19 | No |
| RVNUSDT | 8 | RED | 32 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 51 | RED | 27 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 36 | RED | 28 | No |
| SEIUSDT | 51 | GREEN | 22 | No |
| SENTUSDT | 38 | RED | 27 | No |
| SHELLUSDT | 22 | RED | 22 | No |
| SHIBUSDT | 51 | GREEN | 23 | No |
| SIRENUSDT | 23 | RED | 5 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 51 | GREEN | 25 | No |
| SKYUSDT | 38 | RED | 16 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 51 | RED | 33 | No |
| SOMIUSDT | 14 | GREEN | 12 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 44 | RED | 25 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 39 | GREEN | 25 | No |
| STRKUSDT | 51 | GREEN | 30 | No |
| STXUSDT | 51 | GREEN | 19 | No |
| SUIUSDT | 51 | GREEN | 29 | No |
| SUSDT | 23 | GREEN | 7 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 35 | GREEN | 30 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 33 | GREEN | 12 | No |
| TAIKOUSDT | 12 | GREEN | 28 | No |
| TAOUSDT | 51 | GREEN | 30 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 51 | GREEN | 23 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 10 | RED | 15 | No |
| TRBUSDT | 34 | GREEN | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 51 | GREEN | 30 | No |
| TRUSTUSDT | 22 | GREEN | 29 | No |
| TRXUSDT | 51 | GREEN | 21 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 47 | GREEN | 19 | No |
| UBUSDT | 41 | GREEN | 19 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 45 | GREEN | 21 | No |
| UNIUSDT | 51 | GREEN | 28 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 18 | GREEN | 1 | No |
| USELESSUSDT | 51 | GREEN | 27 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 39 | RED | 10 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 51 | GREEN | 22 | No |
| VTHOUSDT | 8 | GREEN | 29 | No |
| VVVUSDT | 51 | GREEN | 33 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 51 | GREEN | 24 | No |
| WLDUSDT | 51 | GREEN | 36 | No |
| WLFIUSDT | 51 | GREEN | 17 | No |
| WOOUSDT | 29 | RED | 21 | No |
| WUSDT | 22 | GREEN | 16 | No |
| XANUSDT | 23 | GREEN | 11 | No |
| XLMUSDT | 51 | RED | 32 | No |
| XMRUSDT | 51 | RED | 33 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 51 | GREEN | 27 | No |
| XRPUSDT | 51 | RED | 29 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 27 | RED | 16 | No |
| ZBTUSDT | 14 | GREEN | 13 | No |
| ZECUSDT | 51 | GREEN | 30 | No |
| ZENUSDT | 37 | RED | 14 | No |
| ZESTUSDT | 20 | GREEN | 13 | No |
| ZETAUSDT | 39 | GREEN | 28 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 44 | GREEN | 13 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 51 | GREEN | 28 | No |
| 牛来USDT | 44 | RED | 10 | No |
| 龙虾USDT | 51 | RED | 10 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4431 |
| $1m–$10m 24h futures turnover | 50 | 4820 |
| $10m–$100m 24h futures turnover | 14 | 1671 |
| $100m+ 24h futures turnover | 4 | 388 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7554; negative outcomes: 16521; flat: 0
- Win rate among scored outcomes: 31.4%
- Gross positive outcomes: 30134.588622 USDT
- Gross negative outcomes: 65173.658728 USDT
- Total estimated net after trading fees: -35039.070106 USDT
- Profit factor (gross gains / gross losses): 0.462
- Average winning outcome: 3.989223 USDT
- Average losing outcome: -3.944898 USDT
- Mean estimated net result: -25.58 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3546 | 1216 | 2330 | -18.53 |
| breakout | 2406 | 610 | 1796 | -30.41 |
| ema_volume | 18123 | 5728 | 12395 | -26.31 |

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
