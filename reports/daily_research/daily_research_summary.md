# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-16T17:00:41.346633+00:00
- Session ended UTC: not recorded
- Collector cycles: 26
- Distinct symbols observed: 216
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2642
- Watch-only RSI conditions (no entry): 3460
- Two-snapshot order-book shadow outcomes: 23898
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 11425
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 818
- Breakout-based trend starts found: 12685 (LONG: 6019; SHORT: 6666)
- Average direction-matching candle share in first hour: 26.9%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 818
- Complete trend events with early-window measurements: 12685

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12685 | 41.5% | 5953/12685 (46.9%) | -0.0076% |
| 10 | 12685 | 33.6% | 6037/12685 (47.6%) | 0.0010% |
| 15 | 12685 | 31.0% | 5993/12685 (47.2%) | 0.0004% |
| 20 | 12685 | 29.7% | 5984/12685 (47.2%) | 0.0062% |
| 30 | 12685 | 28.2% | 5984/12685 (47.2%) | 0.0048% |
| 60 | 12685 | 26.9% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 24
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| KITEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.5746% | 0.5921% | 1.028% | 8.344x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ALGOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7404% | 1.845% | 1.9345% | 0.315x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9677% | 2.5084% | 5.5545% | 8.228x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VTHOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.169% | 0.7651% | 0.6295% | 25.677x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| RAVEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1625% | 1.5937% | 1.7376% | 0.168x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARIAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.6955% | -0.1997% | 1.2217% | 0.877x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5421% | 1.6611% | 0.8515% | 6.732x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BANKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8897% | 0.8% | 1.3651% | 1.928x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.0013% | 1.3618% | 1.1778% | 8.408x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4037% | 1.2958% | 5.5723% | 10.931x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LABUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3273% | 0.933% | 0.6926% | 2.038x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MARSCOINUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2131% | 0.4271% | -1.2841% | 2.821x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| CHIPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3762% | 1.0732% | 1.4312% | 1.643x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DEXEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3695% | 1.2422% | 1.2713% | 0.003x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ELSAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.5658% | 1.3636% | 1.1121% | 0.736x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SPKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1437% | 1.3081% | 0.9754% | 0.137x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GWEIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1944% | 0.6836% | 2.4937% | 112.247x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LINKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3214% | 0.6743% | 0.7578% | 1.594x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2392% | 0.6585% | 0.6438% | 1.659x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| XLMUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | 0.1597% | 0.2041% | 0.5182% | 1.72x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| KAIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2921% | 1.067% | 0.7584% | 0.774x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GRVTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2736% | 1.6644% | 0.9477% | 0.265x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FLOKIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3914% | 1.3167% | 2.681% | 2.196x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CRVUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1643% | 0.9942% | 0.7588% | 6.487x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MIRAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3629% | -0.5634% | -0.4695% | 3.584x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| UNITASUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.6667% | 1.0903% | 2.0246% | 3.876x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| TAIKOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0631% | 0.5504% | 1.2066% | 0.629x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3132% | 2.1412% | 1.9777% | 0.882x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WOOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1669% | -0.1669% | -0.0337% | 8.294x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| ETCUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0903% | 0.3626% | 0.3665% | 2.902x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CAPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0831% | 0.1579% | 0.4511% | 1.675x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ACTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1016% | 0.587% | -0.1852% | 0.096x | 2/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| CTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.151% | 0.6416% | 1.1026% | 0.22x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RVNUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3584% | -1.2433% | 2.4881% | 0.023x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1555% | 0.3125% | 1.0719% | 2.27x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1595% | 0.7702% | 0.6017% | 0.141x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ALLOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0421% | 0.5225% | 1.2605% | 2.238x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| RENDERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2067% | 1.1051% | 0.9771% | 0.86x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5566% | 0.806% | 1.3138% | 0.035x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7761% | 0.1567% | 2.5775% | 3.678x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000000MOGUSDT | 18 | GREEN | 8 | No |
| 1000BONKUSDT | 53 | GREEN | 16 | No |
| 1000SATSUSDT | 43 | GREEN | 13 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 53 | RED | 28 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 53 | RED | 23 | No |
| AEONUSDT | 21 | RED | 8 | No |
| AEROUSDT | 53 | GREEN | 21 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 53 | GREEN | 30 | No |
| ALGOUSDT | 53 | GREEN | 28 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 53 | RED | 29 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 50 | GREEN | 19 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 39 | GREEN | 20 | No |
| APTUSDT | 53 | RED | 28 | No |
| ARBUSDT | 53 | GREEN | 30 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 53 | RED | 20 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 14 | RED | 30 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 43 | RED | 6 | No |
| ARXUSDT | 43 | RED | 17 | No |
| ASTERUSDT | 53 | RED | 19 | No |
| ATOMUSDT | 53 | GREEN | 22 | No |
| ATUSDT | 31 | RED | 20 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 53 | RED | 30 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 19 | GREEN | 28 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 32 | RED | 22 | No |
| BANUSDT | 27 | RED | 5 | No |
| BARDUSDT | 30 | RED | 26 | No |
| BASEDUSDT | 17 | GREEN | 35 | No |
| BATUSDT | 21 | GREEN | 11 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 53 | RED | 35 | No |
| BEAMUSDT | 46 | RED | 13 | No |
| BEATUSDT | 51 | RED | 15 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 53 | GREEN | 19 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 31 | RED | 19 | No |
| BIOUSDT | 9 | RED | 13 | No |
| BIRBUSDT | 32 | GREEN | 18 | No |
| BLESSUSDT | 53 | GREEN | 32 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 53 | GREEN | 30 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 37 | GREEN | 38 | No |
| BSBUSDT | 41 | GREEN | 11 | No |
| BSVUSDT | 20 | RED | 4 | No |
| BTCUSDT | 53 | GREEN | 30 | Yes |
| BTWUSDT | 53 | RED | 37 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 34 | RED | 24 | No |
| CCUSDT | 8 | GREEN | 5 | No |
| CFGUSDT | 47 | GREEN | 22 | No |
| CFXUSDT | 30 | RED | 28 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 51 | RED | 20 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 41 | GREEN | 24 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 29 | GREEN | 10 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 30 | RED | 10 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 44 | RED | 23 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 15 | RED | 9 | No |
| CRVUSDT | 53 | RED | 22 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 53 | RED | 14 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 34 | RED | 24 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 48 | RED | 18 | No |
| DATAUSDT | 18 | GREEN | 6 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 32 | GREEN | 11 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 53 | GREEN | 27 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 53 | GREEN | 15 | No |
| DYMUSDT | 17 | RED | 11 | No |
| EDGEUSDT | 26 | RED | 28 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 31 | GREEN | 11 | No |
| ELICEUSDT | 19 | RED | 4 | No |
| ELSAUSDT | 52 | GREEN | 30 | Yes |
| ENAUSDT | 53 | RED | 31 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 48 | RED | 13 | No |
| ERAUSDT | 49 | RED | 24 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 53 | RED | 24 | No |
| ETHFIUSDT | 53 | RED | 19 | No |
| ETHUSDT | 53 | RED | 32 | No |
| EULUSDT | 31 | RED | 10 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 53 | RED | 30 | No |
| FARTCOINUSDT | 53 | RED | 35 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 53 | GREEN | 17 | No |
| FFUSDT | 46 | RED | 32 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 41 | GREEN | 32 | No |
| FILUSDT | 53 | RED | 28 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 48 | GREEN | 33 | No |
| FLUIDUSDT | 13 | RED | 5 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| FORMUSDT | 2 | RED | 5 | No |
| FRAXUSDT | 10 | RED | 33 | No |
| GALAUSDT | 53 | GREEN | 21 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 19 | RED | 21 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 29 | RED | 4 | No |
| GRAMUSDT | 53 | GREEN | 29 | No |
| GRASSUSDT | 53 | RED | 23 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 49 | GREEN | 31 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 48 | RED | 6 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 53 | RED | 27 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 42 | RED | 20 | No |
| HYPEUSDT | 53 | GREEN | 30 | No |
| ICNTUSDT | 53 | GREEN | 31 | No |
| ICPUSDT | 53 | GREEN | 23 | No |
| IDOLUSDT | 53 | GREEN | 29 | No |
| IMXUSDT | 10 | RED | 18 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 53 | RED | 32 | Yes |
| INJUSDT | 53 | RED | 29 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 22 | GREEN | 26 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 22 | GREEN | 3 | No |
| JCTUSDT | 53 | GREEN | 13 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 20 | GREEN | 13 | No |
| JSTUSDT | 25 | GREEN | 8 | No |
| JTOUSDT | 52 | RED | 25 | No |
| JUPUSDT | 53 | RED | 29 | No |
| KAIAUSDT | 29 | RED | 27 | No |
| KAITOUSDT | 52 | RED | 17 | No |
| KASUSDT | 53 | GREEN | 20 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 43 | GREEN | 21 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 53 | GREEN | 20 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 53 | RED | 17 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 53 | GREEN | 28 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 53 | GREEN | 24 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 40 | GREEN | 29 | No |
| LTCUSDT | 53 | RED | 29 | No |
| LUMIAUSDT | 14 | GREEN | 30 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 47 | RED | 26 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 37 | RED | 24 | No |
| MARSCOINUSDT | 53 | RED | 15 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 42 | RED | 15 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 33 | RED | 26 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 40 | RED | 14 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 13 | RED | 31 | No |
| MMTUSDT | 53 | RED | 23 | No |
| MONUSDT | 53 | GREEN | 19 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 49 | GREEN | 23 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 49 | GREEN | 12 | No |
| MUSDT | 36 | RED | 17 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 42 | GREEN | 4 | No |
| NEARUSDT | 53 | GREEN | 32 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 38 | GREEN | 10 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 49 | RED | 10 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 16 | GREEN | 18 | No |
| NOTUSDT | 4 | GREEN | 8 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 3 | GREEN | 3 | No |
| ONDOUSDT | 53 | GREEN | 25 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 47 | RED | 19 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 53 | RED | 23 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 43 | RED | 19 | No |
| OUSDT | 44 | GREEN | 36 | No |
| PARTIUSDT | 28 | RED | 20 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 50 | RED | 29 | No |
| PENGUUSDT | 53 | GREEN | 21 | No |
| PEOPLEUSDT | 31 | RED | 13 | No |
| PEPEUSDT | 53 | RED | 33 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 53 | RED | 31 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 53 | GREEN | 23 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 40 | RED | 16 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 50 | RED | 20 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 53 | RED | 34 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 51 | GREEN | 31 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 50 | GREEN | 22 | No |
| PROSUSDT | 39 | GREEN | 24 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 53 | RED | 30 | No |
| PYTHUSDT | 53 | GREEN | 20 | No |
| QNTUSDT | 53 | RED | 25 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 49 | RED | 18 | No |
| RAYUSDT | 53 | RED | 18 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 10 | GREEN | 11 | No |
| RENDERUSDT | 53 | RED | 29 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 23 | GREEN | 9 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 53 | RED | 27 | No |
| ROBOUSDT | 5 | RED | 5 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 46 | GREEN | 18 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 53 | RED | 29 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 38 | RED | 28 | No |
| SEIUSDT | 53 | RED | 24 | No |
| SENTUSDT | 40 | RED | 30 | No |
| SHELLUSDT | 24 | RED | 22 | No |
| SHIBUSDT | 53 | RED | 23 | No |
| SIRENUSDT | 23 | RED | 5 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 53 | GREEN | 27 | No |
| SKYUSDT | 38 | RED | 16 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 53 | RED | 35 | No |
| SOMIUSDT | 16 | GREEN | 12 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 46 | RED | 27 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 41 | GREEN | 25 | No |
| STRKUSDT | 53 | RED | 32 | No |
| STXUSDT | 53 | RED | 21 | No |
| SUIUSDT | 53 | RED | 28 | No |
| SUSDT | 23 | GREEN | 7 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 37 | RED | 30 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 35 | RED | 13 | No |
| TAIKOUSDT | 14 | GREEN | 27 | No |
| TAOUSDT | 53 | RED | 31 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 53 | GREEN | 23 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 34 | GREEN | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 53 | RED | 34 | No |
| TRUSTUSDT | 24 | GREEN | 26 | No |
| TRXUSDT | 53 | RED | 20 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 49 | RED | 21 | No |
| UBUSDT | 43 | GREEN | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 47 | RED | 22 | No |
| UNIUSDT | 53 | RED | 26 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 19 | RED | 4 | No |
| USELESSUSDT | 53 | GREEN | 27 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 41 | RED | 12 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 53 | RED | 23 | No |
| VTHOUSDT | 10 | GREEN | 28 | No |
| VVVUSDT | 53 | GREEN | 30 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 53 | GREEN | 22 | No |
| WLDUSDT | 53 | GREEN | 36 | No |
| WLFIUSDT | 53 | RED | 20 | No |
| WOOUSDT | 31 | RED | 22 | No |
| WUSDT | 24 | RED | 17 | No |
| XANUSDT | 23 | GREEN | 11 | No |
| XLMUSDT | 53 | RED | 33 | No |
| XMRUSDT | 53 | RED | 36 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 53 | RED | 26 | No |
| XRPUSDT | 53 | RED | 29 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 27 | RED | 16 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 53 | RED | 34 | No |
| ZENUSDT | 37 | RED | 14 | No |
| ZESTUSDT | 22 | GREEN | 13 | No |
| ZETAUSDT | 41 | RED | 33 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 46 | RED | 15 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 53 | GREEN | 25 | No |
| 牛来USDT | 49 | GREEN | 7 | No |
| 龙虾USDT | 53 | RED | 12 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4513 |
| $1m–$10m 24h futures turnover | 50 | 4852 |
| $10m–$100m 24h futures turnover | 14 | 1622 |
| $100m+ 24h futures turnover | 4 | 400 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7647; negative outcomes: 16251; flat: 0
- Win rate among scored outcomes: 32.0%
- Gross positive outcomes: 27911.426706 USDT
- Gross negative outcomes: 68414.403207 USDT
- Total estimated net after trading fees: -40502.976501 USDT
- Profit factor (gross gains / gross losses): 0.408
- Average winning outcome: 3.649984 USDT
- Average losing outcome: -4.209858 USDT
- Mean estimated net result: -30.06 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3114 | 1018 | 2096 | -25.27 |
| breakout | 2562 | 773 | 1789 | -40.74 |
| ema_volume | 18222 | 5856 | 12366 | -29.37 |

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
