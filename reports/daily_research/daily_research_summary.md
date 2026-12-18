# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-17T17:30:52.075445+00:00
- Session ended UTC: not recorded
- Collector cycles: 127
- Distinct symbols observed: 212
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2562
- Watch-only RSI conditions (no entry): 4577
- Two-snapshot order-book shadow outcomes: 22861
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 12656
- Checks meeting 40+ same-colour candles: 13

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 814
- Breakout-based trend starts found: 12675 (LONG: 6514; SHORT: 6161)
- Average direction-matching candle share in first hour: 27.8%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 814
- Complete trend events with early-window measurements: 12675

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12675 | 42.0% | 6009/12675 (47.4%) | -0.0087% |
| 10 | 12675 | 34.3% | 6109/12675 (48.2%) | 0.0033% |
| 15 | 12675 | 31.8% | 6035/12675 (47.6%) | 0.0020% |
| 20 | 12675 | 30.5% | 5990/12675 (47.3%) | 0.0030% |
| 30 | 12675 | 29.1% | 6113/12675 (48.2%) | 0.0060% |
| 60 | 12675 | 27.8% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 17
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| HBARUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2334% | 0.3612% | 0.2116% | 5.94x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| IOTXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.889% | 1.0749% | -1.0308% | 21.969x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| KAIAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4307% | -0.5378% | -1.6795% | 0.021x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| BIRBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2791% | 0.5316% | 0.6525% | 0.119x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2858% | 2.0633% | 1.2622% | 0.367x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1628% | -0.0534% | 0.0076% | 0.452x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| CAPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.4899% | 0.5754% | 2.4406% | 1.646x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.9862% | 1.0859% | 0.7896% | 1.748x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1335% | -0.6492% | -0.6923% | 0.262x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| FILUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2983% | -0.1608% | -0.2411% | 1.325x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| AKEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.1752% | 0.9747% | 1.4581% | 2.702x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WIFUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3527% | -0.2648% | -0.2749% | 0.291x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| BRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5517% | 0.2537% | 0.2351% | 0.759x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4873% | -3.0216% | -1.5885% | 0.478x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| GRVTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2383% | -0.2383% | -0.5073% | 0.074x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| AEROUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1978% | 0.5387% | 0.1606% | 1.496x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LSKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3912% | -0.1569% | -0.168% | 8.396x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| OGUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3847% | 0.3847% | -2.6177% | 26.702x | 1/3 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| SKYUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3878% | -0.1943% | -0.1096% | 2.36x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| BARDUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2628% | 1.0596% | 1.5845% | 0.049x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RENDERUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.172% | 0.1918% | 0.4036% | 2.914x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| STXUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5917% | 1.1494% | 0.9412% | 1.69x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2189% | -0.2626% | 0.6704% | 0.288x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1428% | 0.5449% | 0.7031% | 0.022x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| EDGEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.7551% | 0.7008% | -0.1581% | 18.053x | 2/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| GRASSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3978% | -0.3445% | -0.2711% | 0.007x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| BIOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3203% | -0.4% | -0.4243% | 0.152x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| KAVAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5848% | 0.3752% | 0.3128% | 0.017x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| METUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5057% | -0.3167% | -0.4367% | 9.407x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| BSBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1523% | 0.612% | 1.1024% | 3.656x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| UAIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2122% | 0.4272% | 0.9886% | 2.158x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AKTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3786% | 0.3786% | -0.0748% | 0.836x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| EGLDUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2626% | 0.8807% | -2.7291% | 0.804x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| AAVEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1838% | 0.0% | 0.3353% | 0.315x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| ARXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1487% | 0.8095% | 0.9171% | 1.534x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GRAMUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1591% | 0.2256% | 0.248% | 1.894x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FFUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.284% | 0.3278% | -0.0766% | 6.964x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| CFXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0938% | 0.282% | 0.3059% | 7.2x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XMRUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5368% | 0.272% | 0.3063% | 1.081x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| CRVUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1531% | -0.1531% | -0.1609% | 1.399x | 0/2 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ARTYUSDT | SHORT | 2026-12-15 01:00 | 13 | 44 | 3 | 44 / 60 | 73.33% | 10.8874%
| BRUSDT | LONG | 2026-12-16 15:34 | 41 | 18 | 1 | 41 / 60 | 68.33% | 5.7974%
| AKEUSDT | LONG | 2026-12-17 14:54 | 41 | 17 | 2 | 41 / 60 | 68.33% | 4.5082%
| BRUSDT | LONG | 2026-12-14 17:50 | 40 | 20 | 0 | 40 / 60 | 66.67% | 11.1666%
| BTCUSDT | SHORT | 2026-12-16 05:35 | 20 | 40 | 0 | 40 / 60 | 66.67% | 1.3127%
| HYPEUSDT | SHORT | 2026-12-16 12:49 | 19 | 40 | 1 | 40 / 60 | 66.67% | 2.5417%
| PIEVERSEUSDT | SHORT | 2026-12-17 01:29 | 20 | 40 | 0 | 40 / 60 | 66.67% | 3.8974%
| ARXUSDT | LONG | 2026-12-17 11:08 | 40 | 20 | 0 | 40 / 60 | 66.67% | 3.9338%
| POWERUSDT | LONG | 2026-12-15 09:45 | 39 | 20 | 1 | 39 / 60 | 65.0% | 2.9797%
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
| STRKUSDT | SHORT | 2026-12-17 00:21 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.4503%
| GRVTUSDT | SHORT | 2026-12-17 00:08 | 22 | 38 | 0 | 38 / 60 | 63.33% | 11.1465%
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
| ZECUSDT | SHORT | 2026-12-17 08:01 | 23 | 37 | 0 | 37 / 60 | 61.67% | -0.147%
| OUSDT | SHORT | 2026-12-17 03:40 | 23 | 37 | 0 | 37 / 60 | 61.67% | 10.6024%
| OUSDT | SHORT | 2026-12-17 14:58 | 23 | 37 | 0 | 37 / 60 | 61.67% | 6.7571%
| INITUSDT | LONG | 2026-12-17 04:06 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.6275%
| CAPUSDT | SHORT | 2026-12-17 11:41 | 23 | 37 | 0 | 37 / 60 | 61.67% | 7.2283%
| STRKUSDT | LONG | 2026-12-17 05:39 | 37 | 22 | 1 | 37 / 60 | 61.67% | 1.0601%
| VVVUSDT | LONG | 2026-12-16 18:36 | 37 | 20 | 3 | 37 / 60 | 61.67% | 3.4368%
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
| BTCUSDT | LONG | 2026-12-17 16:26 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.3945%
| ZECUSDT | LONG | 2026-12-16 18:38 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.5246%
| HYPEUSDT | LONG | 2026-12-17 01:37 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.4609%
| POWERUSDT | LONG | 2026-12-17 09:04 | 36 | 24 | 0 | 36 / 60 | 60.0% | 9.828%
| NEARUSDT | LONG | 2026-12-17 03:37 | 36 | 22 | 2 | 36 / 60 | 60.0% | 0.5021%
| FARTCOINUSDT | LONG | 2026-12-17 13:11 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.0525%
| BASEDUSDT | SHORT | 2026-12-16 20:32 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.1642%
| AAVEUSDT | LONG | 2026-12-16 23:42 | 36 | 21 | 3 | 36 / 60 | 60.0% | 2.1289%
| AAVEUSDT | LONG | 2026-12-17 05:38 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.0404%
| PIEVERSEUSDT | SHORT | 2026-12-17 11:22 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.6393%
| FILUSDT | LONG | 2026-12-17 16:04 | 36 | 23 | 1 | 36 / 60 | 60.0% | 7.7968%
| BLESSUSDT | SHORT | 2026-12-17 06:22 | 21 | 36 | 3 | 36 / 60 | 60.0% | 6.1074%
| XMRUSDT | SHORT | 2026-12-16 21:14 | 22 | 36 | 2 | 36 / 60 | 60.0% | 1.4136%
| XMRUSDT | SHORT | 2026-12-17 04:55 | 22 | 36 | 2 | 36 / 60 | 60.0% | 0.7442%
| AKEUSDT | LONG | 2026-12-17 15:55 | 36 | 24 | 0 | 36 / 60 | 60.0% | 5.5187%
| IDOLUSDT | LONG | 2026-12-17 12:40 | 36 | 19 | 5 | 36 / 60 | 60.0% | 4.3026%
| ETHUSDT | SHORT | 2026-12-14 20:09 | 25 | 35 | 0 | 35 / 60 | 58.33% | 1.5063%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 18 | GREEN | 8 | No |
| 1000BONKUSDT | 58 | GREEN | 19 | No |
| 1000SATSUSDT | 43 | GREEN | 13 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 58 | RED | 29 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 58 | GREEN | 21 | No |
| AEONUSDT | 31 | RED | 29 | No |
| AEROUSDT | 58 | GREEN | 18 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 58 | GREEN | 33 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 58 | GREEN | 34 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 58 | GREEN | 23 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 50 | GREEN | 19 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 39 | GREEN | 20 | No |
| APTUSDT | 58 | GREEN | 30 | No |
| ARBUSDT | 58 | GREEN | 30 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 58 | GREEN | 16 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 19 | GREEN | 15 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 53 | GREEN | 7 | No |
| ARXUSDT | 48 | GREEN | 30 | No |
| ASTERUSDT | 58 | GREEN | 25 | No |
| ATOMUSDT | 58 | RED | 27 | No |
| ATUSDT | 36 | GREEN | 16 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 58 | GREEN | 29 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 24 | GREEN | 17 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 37 | GREEN | 21 | No |
| BANUSDT | 27 | RED | 5 | No |
| BARDUSDT | 35 | GREEN | 14 | No |
| BASEDUSDT | 22 | GREEN | 27 | No |
| BATUSDT | 31 | GREEN | 21 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 58 | RED | 29 | No |
| BEAMUSDT | 51 | RED | 27 | No |
| BEATUSDT | 56 | GREEN | 31 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 58 | GREEN | 15 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 36 | GREEN | 21 | No |
| BIOUSDT | 19 | GREEN | 21 | No |
| BIRBUSDT | 37 | GREEN | 25 | No |
| BLESSUSDT | 58 | GREEN | 25 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 58 | GREEN | 33 | No |
| BOMEUSDT | 32 | GREEN | 31 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 42 | RED | 31 | No |
| BSBUSDT | 46 | GREEN | 15 | No |
| BSVUSDT | 20 | RED | 4 | No |
| BTCUSDT | 58 | GREEN | 38 | Yes |
| BTWUSDT | 58 | RED | 32 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 39 | RED | 35 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 52 | GREEN | 19 | No |
| CFXUSDT | 35 | GREEN | 26 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 56 | GREEN | 23 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 46 | GREEN | 19 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 34 | RED | 8 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 30 | RED | 10 | No |
| COOKIEUSDT | 17 | GREEN | 3 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 49 | RED | 26 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 23 | RED | 21 | No |
| CRVUSDT | 58 | GREEN | 30 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 58 | GREEN | 18 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 39 | GREEN | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 53 | GREEN | 27 | No |
| DATAUSDT | 18 | GREEN | 6 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 37 | GREEN | 12 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 58 | GREEN | 30 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 58 | RED | 16 | No |
| DYMUSDT | 22 | GREEN | 20 | No |
| EDGEUSDT | 31 | RED | 18 | No |
| EGLDUSDT | 31 | RED | 30 | No |
| EIGENUSDT | 41 | GREEN | 27 | No |
| ELICEUSDT | 29 | RED | 6 | No |
| ELSAUSDT | 57 | GREEN | 24 | Yes |
| ENAUSDT | 58 | GREEN | 34 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 53 | GREEN | 12 | No |
| ERAUSDT | 49 | RED | 24 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 58 | GREEN | 24 | No |
| ETHFIUSDT | 58 | GREEN | 30 | No |
| ETHUSDT | 58 | GREEN | 35 | No |
| EULUSDT | 41 | GREEN | 7 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 58 | RED | 29 | No |
| FARTCOINUSDT | 58 | GREEN | 30 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 58 | RED | 27 | No |
| FFUSDT | 51 | GREEN | 24 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 46 | GREEN | 35 | No |
| FILUSDT | 58 | GREEN | 35 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 53 | GREEN | 24 | No |
| FLUIDUSDT | 13 | RED | 5 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 2 | RED | 5 | No |
| FRAXUSDT | 15 | RED | 34 | No |
| GALAUSDT | 58 | GREEN | 23 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 10 | GREEN | 9 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 29 | RED | 4 | No |
| GRAMUSDT | 58 | GREEN | 23 | No |
| GRASSUSDT | 58 | GREEN | 21 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 54 | RED | 30 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 53 | GREEN | 7 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 58 | GREEN | 27 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 58 | GREEN | 32 | No |
| ICNTUSDT | 58 | RED | 35 | No |
| ICPUSDT | 58 | GREEN | 28 | No |
| IDOLUSDT | 58 | GREEN | 25 | No |
| IMXUSDT | 15 | GREEN | 12 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 58 | GREEN | 35 | Yes |
| INJUSDT | 58 | GREEN | 28 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 27 | GREEN | 15 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 32 | GREEN | 20 | No |
| JCTUSDT | 53 | GREEN | 13 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 25 | GREEN | 8 | No |
| JTOUSDT | 57 | GREEN | 25 | No |
| JUPUSDT | 58 | GREEN | 27 | No |
| KAIAUSDT | 34 | GREEN | 15 | No |
| KAITOUSDT | 57 | RED | 23 | No |
| KASUSDT | 58 | GREEN | 22 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 37 | GREEN | 8 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 48 | RED | 19 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 58 | GREEN | 29 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 58 | GREEN | 24 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 58 | GREEN | 31 | No |
| LISTAUSDT | 28 | RED | 25 | No |
| LITUSDT | 58 | RED | 26 | No |
| LPTUSDT | 26 | GREEN | 6 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 45 | RED | 25 | No |
| LTCUSDT | 58 | RED | 30 | No |
| LUMIAUSDT | 19 | RED | 29 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 52 | RED | 13 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 42 | RED | 14 | No |
| MARSCOINUSDT | 58 | GREEN | 19 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 42 | RED | 15 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 38 | RED | 28 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 45 | GREEN | 24 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 18 | GREEN | 20 | No |
| MMTUSDT | 58 | GREEN | 25 | No |
| MONUSDT | 58 | GREEN | 26 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 54 | GREEN | 14 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 54 | GREEN | 20 | No |
| MUSDT | 41 | GREEN | 11 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 42 | GREEN | 4 | No |
| NEARUSDT | 58 | GREEN | 38 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 43 | GREEN | 13 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 54 | GREEN | 11 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 26 | GREEN | 35 | No |
| NOTUSDT | 14 | RED | 31 | No |
| NTSKUSDT | 13 | GREEN | 8 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 13 | GREEN | 8 | No |
| ONDOUSDT | 58 | GREEN | 27 | No |
| ONEUSDT | 30 | RED | 30 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 52 | GREEN | 15 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 58 | GREEN | 23 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 48 | GREEN | 23 | No |
| OUSDT | 49 | GREEN | 39 | Yes |
| PARTIUSDT | 28 | RED | 20 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 55 | GREEN | 30 | No |
| PENGUUSDT | 58 | GREEN | 27 | No |
| PEOPLEUSDT | 41 | GREEN | 21 | No |
| PEPEUSDT | 58 | GREEN | 32 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 58 | RED | 32 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 58 | GREEN | 22 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 45 | GREEN | 11 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 55 | GREEN | 17 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 58 | GREEN | 35 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 56 | RED | 38 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 55 | GREEN | 10 | No |
| PROSUSDT | 44 | GREEN | 17 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 58 | GREEN | 31 | No |
| PYTHUSDT | 58 | GREEN | 27 | No |
| QNTUSDT | 58 | GREEN | 24 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 49 | RED | 18 | No |
| RAYUSDT | 58 | GREEN | 18 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 15 | GREEN | 9 | No |
| RENDERUSDT | 58 | GREEN | 29 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 28 | GREEN | 11 | No |
| REZUSDT | 10 | GREEN | 10 | No |
| RIVERUSDT | 58 | GREEN | 29 | No |
| ROBOUSDT | 15 | GREEN | 16 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 51 | GREEN | 17 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 58 | GREEN | 29 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 43 | GREEN | 12 | No |
| SEIUSDT | 58 | GREEN | 25 | No |
| SENTUSDT | 45 | RED | 30 | No |
| SHELLUSDT | 29 | GREEN | 23 | No |
| SHIBUSDT | 58 | GREEN | 29 | No |
| SIRENUSDT | 33 | RED | 33 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 58 | RED | 17 | No |
| SKYUSDT | 48 | GREEN | 16 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 58 | GREEN | 30 | No |
| SOMIUSDT | 16 | GREEN | 12 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 28 | RED | 24 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 46 | RED | 27 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 46 | GREEN | 25 | No |
| STRKUSDT | 58 | RED | 32 | No |
| STXUSDT | 58 | RED | 21 | No |
| SUIUSDT | 58 | GREEN | 31 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 42 | RED | 22 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 35 | RED | 13 | No |
| TAIKOUSDT | 19 | GREEN | 21 | No |
| TAOUSDT | 58 | GREEN | 35 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 58 | GREEN | 27 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 39 | GREEN | 17 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 58 | GREEN | 32 | No |
| TRUSTUSDT | 29 | GREEN | 14 | No |
| TRXUSDT | 58 | GREEN | 13 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 54 | GREEN | 21 | No |
| UBUSDT | 48 | GREEN | 18 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 52 | RED | 14 | No |
| UNIUSDT | 58 | GREEN | 31 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 24 | RED | 6 | No |
| USELESSUSDT | 58 | GREEN | 36 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 41 | RED | 12 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 58 | GREEN | 21 | No |
| VTHOUSDT | 15 | GREEN | 24 | No |
| VVVUSDT | 58 | RED | 28 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 58 | GREEN | 28 | No |
| WLDUSDT | 58 | RED | 30 | No |
| WLFIUSDT | 58 | GREEN | 15 | No |
| WOOUSDT | 36 | GREEN | 20 | No |
| WUSDT | 29 | GREEN | 22 | No |
| XANUSDT | 33 | GREEN | 9 | No |
| XLMUSDT | 58 | GREEN | 31 | No |
| XMRUSDT | 58 | GREEN | 35 | No |
| XPINUSDT | 12 | GREEN | 31 | No |
| XPLUSDT | 58 | GREEN | 31 | No |
| XRPUSDT | 58 | GREEN | 32 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 37 | GREEN | 22 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 58 | GREEN | 31 | No |
| ZENUSDT | 47 | GREEN | 20 | No |
| ZESTUSDT | 27 | GREEN | 17 | No |
| ZETAUSDT | 46 | GREEN | 29 | No |
| ZILUSDT | 5 | RED | 24 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 51 | GREEN | 17 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 58 | RED | 30 | No |
| 牛来USDT | 54 | GREEN | 11 | No |
| 龙虾USDT | 58 | RED | 9 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4913 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 15 | 1500 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7309; negative outcomes: 15552; flat: 0
- Win rate among scored outcomes: 32.0%
- Gross positive outcomes: 24505.547449 USDT
- Gross negative outcomes: 57435.569723 USDT
- Total estimated net after trading fees: -32930.022275 USDT
- Profit factor (gross gains / gross losses): 0.427
- Average winning outcome: 3.352791 USDT
- Average losing outcome: -3.693131 USDT
- Mean estimated net result: -25.42 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3435 | 1412 | 2023 | -16.25 |
| breakout | 2325 | 489 | 1836 | -35.02 |
| ema_volume | 17101 | 5408 | 11693 | -25.96 |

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
