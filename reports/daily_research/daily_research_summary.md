# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-16T17:00:41.346633+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 293
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2726
- Watch-only RSI conditions (no entry): 3292
- Two-snapshot order-book shadow outcomes: 23982
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 10804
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
- LONG/SHORT ignition candidates (score at least 4/7): 59
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| AKEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.3802% | 2.3141% | 2.3919% | 7.624x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GIGGLEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.1564% | 1.1564% | 0.7799% | 1.912x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| IOTXUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.4642% | 0.9663% | 1.2249% | 15.317x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ALGOUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.993% | 0.6744% | -0.3418% | 6.893x | 5/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| SEIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4266% | 0.4623% | 0.5336% | 0.175x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUSTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.0486% | 1.4179% | 1.1796% | 2.622x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9849% | 1.2698% | 2.1449% | 78.912x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SANDUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.266% | 0.3041% | 0.5511% | 2.079x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4695% | 0.7849% | 0.8325% | 6.837x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MEGAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4193% | 0.975% | 0.7559% | 3.114x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5693% | 0.9043% | 0.7938% | 0.997x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TAIKOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3636% | 0.9464% | 0.8433% | 1.505x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MUBARAKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.1574% | 0.8462% | 0.9611% | 6.826x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5784% | 0.4244% | 0.3979% | 2.327x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| NEMUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1371% | 0.4125% | 0.3029% | 0.022x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BSBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5752% | 1.6066% | 1.5669% | 0.754x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ELSAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1485% | 2.8153% | 3.1439% | 0.464x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DASHUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.387% | 0.1931% | 0.0649% | 2.081x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZESTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5937% | 0.9289% | 0.7474% | 10.996x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RUNEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1923% | 0.1923% | 0.2544% | 0.309x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MOODENGUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.316% | 0.6341% | 0.3822% | 7.472x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000SATSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.713% | 0.713% | -0.6392% | 1.842x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| XRPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2906% | 0.4156% | -0.1412% | 4.418x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ENAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5556% | 1.2431% | 1.6063% | 1.269x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8312% | 3.8523% | 6.0139% | 1.528x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 3.4516% | 5.7428% | 6.4389% | 1.409x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BARDUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.1553% | 0.8963% | -0.0878% | 1.654x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| TAOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5823% | 0.3174% | 0.5564% | 3.589x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4403% | 0.9468% | 0.9897% | 4.025x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5401% | 0.578% | 0.5963% | 0.043x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1834% | 0.5258% | 0.3372% | 2.542x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DOTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5714% | 0.956% | 0.9626% | 0.749x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| QNTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.603% | 0.6122% | 0.7703% | 2.502x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1841% | 0.2456% | 0.4874% | 1.923x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ETCUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1353% | 0.3617% | 0.1078% | 2.177x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LABUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2665% | 0.5882% | 0.2187% | 0.971x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KASUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4213% | 0.9412% | 1.1386% | 0.941x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3998% | 0.5338% | -0.0117% | 20.399x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ALLOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0416% | -0.083% | 0.3987% | 4.494x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.0003% | 1.5421% | 1.706% | 8.0x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000000MOGUSDT | 15 | GREEN | 6 | No |
| 1000BONKUSDT | 50 | GREEN | 19 | No |
| 1000SATSUSDT | 40 | GREEN | 13 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 50 | GREEN | 30 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 38 | GREEN | 24 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 50 | GREEN | 24 | No |
| AEONUSDT | 21 | RED | 8 | No |
| AEROUSDT | 50 | GREEN | 22 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 50 | GREEN | 33 | No |
| ALGOUSDT | 50 | GREEN | 34 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 50 | RED | 27 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 47 | GREEN | 21 | No |
| APEUSDT | 38 | GREEN | 12 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 39 | GREEN | 20 | No |
| APTUSDT | 50 | GREEN | 29 | No |
| ARBUSDT | 50 | GREEN | 34 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 50 | GREEN | 18 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 11 | GREEN | 30 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 43 | RED | 6 | No |
| ARXUSDT | 40 | GREEN | 14 | No |
| ASTERUSDT | 50 | GREEN | 20 | No |
| ATOMUSDT | 50 | GREEN | 25 | No |
| ATUSDT | 28 | GREEN | 16 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 50 | RED | 27 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 14 | GREEN | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 16 | GREEN | 30 | No |
| BABYUSDT | 39 | GREEN | 6 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 29 | GREEN | 23 | No |
| BANUSDT | 24 | RED | 8 | No |
| BARDUSDT | 27 | GREEN | 25 | No |
| BASEDUSDT | 14 | GREEN | 35 | No |
| BATUSDT | 21 | GREEN | 11 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 50 | RED | 33 | No |
| BEAMUSDT | 43 | GREEN | 17 | No |
| BEATUSDT | 48 | RED | 18 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 50 | GREEN | 20 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 28 | RED | 17 | No |
| BIOUSDT | 9 | RED | 13 | No |
| BIRBUSDT | 29 | GREEN | 20 | No |
| BLESSUSDT | 50 | GREEN | 33 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 50 | GREEN | 30 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 34 | GREEN | 38 | No |
| BSBUSDT | 38 | GREEN | 12 | No |
| BSVUSDT | 20 | RED | 4 | No |
| BTCUSDT | 50 | GREEN | 33 | Yes |
| BTWUSDT | 50 | RED | 34 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 31 | RED | 27 | No |
| CCUSDT | 6 | GREEN | 15 | No |
| CFGUSDT | 44 | GREEN | 24 | No |
| CFXUSDT | 27 | RED | 29 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 48 | RED | 21 | No |
| CIBRUSDT | 7 | GREEN | 5 | No |
| CKBUSDT | 38 | GREEN | 25 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 26 | GREEN | 14 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 30 | RED | 10 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 39 | RED | 14 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 15 | RED | 9 | No |
| CRVUSDT | 50 | GREEN | 20 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 50 | GREEN | 16 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 31 | RED | 25 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 45 | GREEN | 19 | No |
| DATAUSDT | 15 | RED | 8 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 29 | GREEN | 12 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 50 | GREEN | 32 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 50 | GREEN | 15 | No |
| DYMUSDT | 14 | RED | 11 | No |
| EDGEUSDT | 23 | RED | 30 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 31 | GREEN | 11 | No |
| ELICEUSDT | 19 | RED | 4 | No |
| ELSAUSDT | 49 | GREEN | 27 | Yes |
| ENAUSDT | 50 | RED | 32 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 45 | GREEN | 12 | No |
| ERAUSDT | 46 | RED | 25 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 50 | GREEN | 29 | No |
| ETHFIUSDT | 50 | RED | 19 | No |
| ETHUSDT | 50 | GREEN | 30 | No |
| EULUSDT | 31 | RED | 10 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 50 | GREEN | 31 | No |
| FARTCOINUSDT | 50 | RED | 30 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 50 | GREEN | 20 | No |
| FFUSDT | 43 | GREEN | 31 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 38 | GREEN | 30 | No |
| FILUSDT | 50 | GREEN | 30 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 45 | GREEN | 34 | No |
| FLUIDUSDT | 10 | RED | 5 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| FORMUSDT | 2 | RED | 5 | No |
| FRAXUSDT | 7 | RED | 31 | No |
| GALAUSDT | 50 | GREEN | 22 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 16 | GREEN | 25 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 26 | GREEN | 5 | No |
| GRAMUSDT | 50 | GREEN | 34 | No |
| GRASSUSDT | 50 | RED | 22 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 46 | GREEN | 31 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 45 | RED | 5 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 50 | GREEN | 26 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 39 | RED | 21 | No |
| HYPEUSDT | 50 | GREEN | 31 | No |
| ICNTUSDT | 50 | RED | 30 | No |
| ICPUSDT | 50 | GREEN | 27 | No |
| IDOLUSDT | 50 | GREEN | 32 | No |
| IMXUSDT | 7 | GREEN | 13 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 50 | GREEN | 31 | Yes |
| INJUSDT | 50 | GREEN | 27 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 27 | GREEN | 21 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 19 | GREEN | 21 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 22 | GREEN | 3 | No |
| JCTUSDT | 50 | GREEN | 16 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 17 | GREEN | 14 | No |
| JSTUSDT | 20 | GREEN | 12 | No |
| JTOUSDT | 49 | GREEN | 20 | No |
| JUPUSDT | 50 | RED | 29 | No |
| KAIAUSDT | 26 | GREEN | 22 | No |
| KAITOUSDT | 49 | GREEN | 16 | No |
| KASUSDT | 50 | GREEN | 22 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 40 | GREEN | 26 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 50 | GREEN | 22 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 50 | GREEN | 15 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 50 | GREEN | 28 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 50 | GREEN | 26 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 37 | GREEN | 26 | No |
| LTCUSDT | 50 | GREEN | 27 | No |
| LUMIAUSDT | 11 | GREEN | 29 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 44 | RED | 30 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 34 | RED | 21 | No |
| MARSCOINUSDT | 50 | GREEN | 14 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 39 | GREEN | 14 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 30 | GREEN | 28 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 37 | RED | 12 | No |
| MEUSDT | 32 | GREEN | 15 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 10 | RED | 26 | No |
| MMTUSDT | 50 | GREEN | 24 | No |
| MONUSDT | 50 | RED | 21 | No |
| MOODENGUSDT | 28 | GREEN | 11 | No |
| MORPHOUSDT | 46 | GREEN | 26 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 46 | GREEN | 14 | No |
| MUSDT | 33 | RED | 13 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 42 | GREEN | 4 | No |
| NEARUSDT | 50 | GREEN | 34 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 35 | GREEN | 11 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 46 | RED | 7 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 16 | GREEN | 18 | No |
| NOTUSDT | 4 | GREEN | 8 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 3 | GREEN | 3 | No |
| ONDOUSDT | 50 | GREEN | 29 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 44 | RED | 18 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 50 | GREEN | 21 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 40 | GREEN | 19 | No |
| OUSDT | 41 | GREEN | 36 | No |
| PARTIUSDT | 25 | RED | 20 | No |
| PBRUSDT | 17 | RED | 10 | No |
| PENDLEUSDT | 47 | GREEN | 29 | No |
| PENGUUSDT | 50 | GREEN | 22 | No |
| PEOPLEUSDT | 31 | RED | 13 | No |
| PEPEUSDT | 50 | RED | 31 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 50 | GREEN | 31 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 50 | GREEN | 27 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 37 | GREEN | 16 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 47 | RED | 19 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 50 | GREEN | 33 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 48 | GREEN | 31 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 47 | GREEN | 23 | No |
| PROSUSDT | 36 | GREEN | 27 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 50 | GREEN | 27 | No |
| PYTHUSDT | 50 | GREEN | 22 | No |
| QNTUSDT | 50 | GREEN | 25 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 24 | GREEN | 19 | No |
| RAVEUSDT | 46 | GREEN | 20 | No |
| RAYUSDT | 50 | RED | 14 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 7 | GREEN | 14 | No |
| RENDERUSDT | 50 | GREEN | 27 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 20 | GREEN | 14 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 50 | RED | 26 | No |
| ROBOUSDT | 5 | RED | 5 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 43 | GREEN | 17 | No |
| RVNUSDT | 7 | RED | 31 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 50 | RED | 27 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 35 | RED | 27 | No |
| SEIUSDT | 50 | GREEN | 24 | No |
| SENTUSDT | 37 | RED | 26 | No |
| SHELLUSDT | 21 | RED | 20 | No |
| SHIBUSDT | 50 | GREEN | 24 | No |
| SIRENUSDT | 23 | RED | 5 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 50 | GREEN | 24 | No |
| SKYUSDT | 38 | RED | 16 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 50 | RED | 32 | No |
| SOMIUSDT | 13 | GREEN | 11 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 43 | RED | 25 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 38 | GREEN | 26 | No |
| STRKUSDT | 50 | GREEN | 31 | No |
| STXUSDT | 50 | GREEN | 18 | No |
| SUIUSDT | 50 | GREEN | 30 | No |
| SUSDT | 23 | GREEN | 7 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 34 | GREEN | 32 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 32 | GREEN | 13 | No |
| TAIKOUSDT | 11 | GREEN | 31 | No |
| TAOUSDT | 50 | GREEN | 31 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 50 | GREEN | 25 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 9 | RED | 11 | No |
| TRBUSDT | 34 | GREEN | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 50 | GREEN | 30 | No |
| TRUSTUSDT | 21 | GREEN | 30 | No |
| TRXUSDT | 50 | GREEN | 23 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 46 | GREEN | 20 | No |
| UBUSDT | 40 | GREEN | 20 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 44 | GREEN | 21 | No |
| UNIUSDT | 50 | GREEN | 29 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 18 | GREEN | 1 | No |
| USELESSUSDT | 50 | GREEN | 29 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 38 | RED | 9 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 50 | GREEN | 22 | No |
| VTHOUSDT | 7 | GREEN | 29 | No |
| VVVUSDT | 50 | GREEN | 34 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 50 | GREEN | 26 | No |
| WLDUSDT | 50 | GREEN | 33 | No |
| WLFIUSDT | 50 | RED | 17 | No |
| WOOUSDT | 28 | GREEN | 22 | No |
| WUSDT | 21 | GREEN | 16 | No |
| XANUSDT | 23 | GREEN | 11 | No |
| XLMUSDT | 50 | RED | 30 | No |
| XMRUSDT | 50 | RED | 30 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 50 | GREEN | 29 | No |
| XRPUSDT | 50 | RED | 29 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 27 | RED | 16 | No |
| ZBTUSDT | 13 | GREEN | 14 | No |
| ZECUSDT | 50 | GREEN | 31 | No |
| ZENUSDT | 37 | RED | 14 | No |
| ZESTUSDT | 19 | GREEN | 15 | No |
| ZETAUSDT | 38 | GREEN | 29 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 43 | GREEN | 14 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 50 | GREEN | 28 | No |
| 牛来USDT | 44 | RED | 10 | No |
| 龙虾USDT | 50 | RED | 9 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4431 |
| $1m–$10m 24h futures turnover | 50 | 4820 |
| $10m–$100m 24h futures turnover | 14 | 1672 |
| $100m+ 24h futures turnover | 4 | 386 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7592; negative outcomes: 16390; flat: 0
- Win rate among scored outcomes: 31.7%
- Gross positive outcomes: 30195.212827 USDT
- Gross negative outcomes: 65109.728042 USDT
- Total estimated net after trading fees: -34914.515216 USDT
- Profit factor (gross gains / gross losses): 0.464
- Average winning outcome: 3.977241 USDT
- Average losing outcome: -3.972528 USDT
- Mean estimated net result: -25.59 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3585 | 1213 | 2372 | -19.49 |
| breakout | 2313 | 621 | 1692 | -29.85 |
| ema_volume | 18084 | 5758 | 12326 | -26.25 |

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
