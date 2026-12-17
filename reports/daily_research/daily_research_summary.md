# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-17T17:30:52.075445+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 223
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2564
- Watch-only RSI conditions (no entry): 3598
- Two-snapshot order-book shadow outcomes: 23838
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 11791
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 813
- Breakout-based trend starts found: 12679 (LONG: 6481; SHORT: 6198)
- Average direction-matching candle share in first hour: 27.9%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 813
- Complete trend events with early-window measurements: 12679

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12679 | 42.1% | 6002/12679 (47.3%) | -0.0123% |
| 10 | 12679 | 34.4% | 6101/12679 (48.1%) | 0.0000% |
| 15 | 12679 | 31.9% | 6035/12679 (47.6%) | -0.0002% |
| 20 | 12679 | 30.7% | 5996/12679 (47.3%) | 0.0018% |
| 30 | 12679 | 29.2% | 6114/12679 (48.2%) | 0.0055% |
| 60 | 12679 | 27.9% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 23
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| JUPUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.4475% | 0.5475% | 1.9674% | 3.407x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| STXUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5559% | 0.8361% | 1.3746% | 12.284x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| UBUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.0575% | 0.7391% | 0.6995% | 1.513x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUMPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.6794% | 1.1921% | 1.0254% | 5.677x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XPLUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9009% | 1.0989% | 0.9442% | 0.863x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CRVUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5939% | 0.8185% | 0.6841% | 0.388x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BIOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.318% | 1.2841% | 0.4148% | 0.814x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| UAIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1767% | 0.3185% | 0.2447% | 1.838x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LDOUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.8034% | -0.8971% | 1.0254% | 2.174x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| RENDERUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.0471% | 0.3875% | 0.6942% | 2.045x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7916% | -1.0092% | -4.7356% | 0.205x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| ORDIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.9782% | 1.4292% | 2.373% | 2.992x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6827% | 1.4911% | 3.1649% | 50.14x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZESTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6923% | 0.2716% | 2.4549% | 3.73x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SHELLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2212% | 0.5707% | 0.4285% | 0.3x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BOMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2264% | 0.2945% | 1.0973% | 2.183x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BEATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.4503% | 1.9927% | 0.2407% | 1.356x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| INJUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2778% | 0.3574% | 0.3845% | 1.034x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CHIPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4543% | 0.7403% | 2.092% | 0.372x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| USELESSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6323% | 0.4762% | 0.4096% | 0.421x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7899% | 0.4329% | 0.2034% | 0.538x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LABUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5353% | 2.2772% | 2.2591% | 1.665x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.179% | -0.2926% | -0.3373% | 1.071x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| REDUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1267% | -0.3793% | 1.7557% | 392.199x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1261% | 0.6975% | 1.1116% | 0.337x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BILLUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0274% | 0.2197% | 1.8984% | 1.989x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| UNITASUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.1401% | -1.461% | -0.9344% | 4.472x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| BSBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4232% | 0.7473% | 0.7503% | 0.952x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KAVAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2502% | 0.5017% | 0.0955% | 11.224x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ROBOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1641% | -0.3276% | 0.7086% | 0.034x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.335% | 0.1672% | 2.2765% | 1.514x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RUNEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4446% | -0.4889% | -0.5009% | 0.241x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| CLSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0758% | -0.0758% | 1.7646% | 5.463x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4024% | 0.4024% | -0.8028% | 8.222x | 1/3 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| DOGSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1389% | 0.8392% | 2.5928% | 0.053x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5361% | 0.9201% | 5.8227% | 0.487x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2726% | -0.1018% | 0.3507% | 0.485x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3502% | -0.4453% | 0.3235% | 0.198x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3594% | -0.168% | -0.409% | 2.829x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| PIEVERSEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4442% | -0.8159% | -0.727% | 0.333x | 2/3 | NO_CLEAR_OI_CONFIRMATION |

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
| 1000BONKUSDT | 54 | GREEN | 20 | No |
| 1000SATSUSDT | 43 | GREEN | 13 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 54 | GREEN | 28 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 54 | GREEN | 23 | No |
| AEONUSDT | 27 | RED | 34 | No |
| AEROUSDT | 54 | GREEN | 17 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 54 | GREEN | 37 | No |
| AKTUSDT | 6 | GREEN | 10 | No |
| ALGOUSDT | 54 | GREEN | 31 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 54 | GREEN | 28 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 50 | GREEN | 19 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 39 | GREEN | 20 | No |
| APTUSDT | 54 | GREEN | 35 | No |
| ARBUSDT | 54 | GREEN | 36 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 53 | RED | 20 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 15 | GREEN | 18 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 48 | GREEN | 13 | No |
| ARXUSDT | 44 | GREEN | 29 | No |
| ASTERUSDT | 54 | GREEN | 22 | No |
| ATOMUSDT | 54 | GREEN | 26 | No |
| ATUSDT | 32 | GREEN | 19 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 54 | GREEN | 26 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 20 | RED | 20 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 33 | GREEN | 22 | No |
| BANUSDT | 27 | RED | 5 | No |
| BARDUSDT | 31 | GREEN | 14 | No |
| BASEDUSDT | 18 | GREEN | 28 | No |
| BATUSDT | 27 | GREEN | 24 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 54 | GREEN | 28 | No |
| BEAMUSDT | 46 | RED | 13 | No |
| BEATUSDT | 52 | GREEN | 31 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 54 | GREEN | 14 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 32 | GREEN | 21 | No |
| BIOUSDT | 15 | GREEN | 18 | No |
| BIRBUSDT | 33 | RED | 20 | No |
| BLESSUSDT | 54 | RED | 27 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 54 | GREEN | 34 | No |
| BOMEUSDT | 28 | GREEN | 30 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 38 | GREEN | 32 | No |
| BSBUSDT | 42 | GREEN | 14 | No |
| BSVUSDT | 20 | RED | 4 | No |
| BTCUSDT | 54 | GREEN | 35 | Yes |
| BTWUSDT | 54 | GREEN | 30 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 35 | RED | 34 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 48 | GREEN | 18 | No |
| CFXUSDT | 31 | GREEN | 29 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 52 | GREEN | 25 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 42 | GREEN | 18 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 30 | RED | 12 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 30 | RED | 10 | No |
| COOKIEUSDT | 13 | GREEN | 5 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 44 | RED | 23 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 19 | GREEN | 24 | No |
| CRVUSDT | 54 | GREEN | 31 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 54 | GREEN | 16 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 35 | GREEN | 19 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 49 | GREEN | 27 | No |
| DATAUSDT | 18 | GREEN | 6 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 33 | GREEN | 10 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 54 | GREEN | 31 | No |
| DOGSUSDT | 16 | GREEN | 10 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 54 | GREEN | 14 | No |
| DYMUSDT | 17 | RED | 11 | No |
| EDGEUSDT | 27 | RED | 19 | No |
| EGLDUSDT | 27 | RED | 29 | No |
| EIGENUSDT | 37 | GREEN | 27 | No |
| ELICEUSDT | 25 | RED | 7 | No |
| ELSAUSDT | 53 | GREEN | 24 | Yes |
| ENAUSDT | 54 | GREEN | 33 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 49 | GREEN | 13 | No |
| ERAUSDT | 49 | RED | 24 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 54 | GREEN | 28 | No |
| ETHFIUSDT | 54 | GREEN | 30 | No |
| ETHUSDT | 54 | GREEN | 38 | No |
| EULUSDT | 37 | GREEN | 9 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 54 | RED | 30 | No |
| FARTCOINUSDT | 54 | GREEN | 30 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 54 | GREEN | 27 | No |
| FFUSDT | 47 | GREEN | 28 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 42 | GREEN | 32 | No |
| FILUSDT | 54 | GREEN | 39 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 49 | GREEN | 26 | No |
| FLUIDUSDT | 13 | RED | 5 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 29 | GREEN | 18 | No |
| FORMUSDT | 2 | RED | 5 | No |
| FRAXUSDT | 11 | RED | 35 | No |
| GALAUSDT | 54 | GREEN | 29 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 6 | GREEN | 5 | No |
| GIGGLEUSDT | 20 | GREEN | 23 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 29 | RED | 4 | No |
| GRAMUSDT | 54 | GREEN | 27 | No |
| GRASSUSDT | 54 | GREEN | 18 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 50 | RED | 25 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 49 | GREEN | 6 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 54 | GREEN | 32 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 43 | GREEN | 18 | No |
| HYPEUSDT | 54 | GREEN | 33 | No |
| ICNTUSDT | 54 | RED | 37 | No |
| ICPUSDT | 54 | GREEN | 29 | No |
| IDOLUSDT | 54 | GREEN | 28 | No |
| IMXUSDT | 11 | GREEN | 11 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 54 | GREEN | 32 | Yes |
| INJUSDT | 54 | GREEN | 32 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 23 | GREEN | 16 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 28 | GREEN | 26 | No |
| JCTUSDT | 53 | GREEN | 13 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 21 | GREEN | 4 | No |
| JSTUSDT | 25 | GREEN | 8 | No |
| JTOUSDT | 53 | GREEN | 29 | No |
| JUPUSDT | 54 | GREEN | 27 | No |
| KAIAUSDT | 30 | GREEN | 18 | No |
| KAITOUSDT | 53 | RED | 25 | No |
| KASUSDT | 54 | GREEN | 22 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 33 | GREEN | 13 | No |
| KBFGUSDT | 6 | RED | 2 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 44 | GREEN | 21 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 54 | GREEN | 28 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 54 | GREEN | 22 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 54 | GREEN | 36 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 54 | GREEN | 23 | No |
| LPTUSDT | 22 | GREEN | 5 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 41 | GREEN | 29 | No |
| LTCUSDT | 54 | GREEN | 30 | No |
| LUMIAUSDT | 15 | RED | 33 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 48 | RED | 14 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 38 | GREEN | 16 | No |
| MARSCOINUSDT | 54 | GREEN | 18 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 42 | RED | 15 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 34 | GREEN | 23 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 41 | GREEN | 26 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 14 | GREEN | 17 | No |
| MMTUSDT | 54 | GREEN | 26 | No |
| MONUSDT | 54 | GREEN | 28 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 50 | RED | 16 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 50 | GREEN | 24 | No |
| MUSDT | 37 | GREEN | 10 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 42 | GREEN | 4 | No |
| NEARUSDT | 54 | GREEN | 36 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 38 | GREEN | 10 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 50 | GREEN | 15 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 22 | GREEN | 35 | No |
| NOTUSDT | 10 | RED | 30 | No |
| NTSKUSDT | 9 | GREEN | 8 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 9 | GREEN | 9 | No |
| ONDOUSDT | 54 | GREEN | 31 | No |
| ONEUSDT | 25 | GREEN | 10 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 48 | GREEN | 16 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 54 | GREEN | 20 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 44 | GREEN | 24 | No |
| OUSDT | 45 | GREEN | 36 | No |
| PARTIUSDT | 28 | RED | 20 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 51 | GREEN | 30 | No |
| PENGUUSDT | 54 | GREEN | 27 | No |
| PEOPLEUSDT | 37 | GREEN | 19 | No |
| PEPEUSDT | 54 | GREEN | 31 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 54 | RED | 31 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 54 | GREEN | 27 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 41 | GREEN | 13 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 51 | GREEN | 20 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 54 | GREEN | 33 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 52 | RED | 36 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 51 | GREEN | 10 | No |
| PROSUSDT | 40 | GREEN | 23 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 54 | RED | 28 | No |
| PYTHUSDT | 54 | GREEN | 29 | No |
| QNTUSDT | 54 | GREEN | 25 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 49 | RED | 18 | No |
| RAYUSDT | 54 | GREEN | 20 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 11 | GREEN | 8 | No |
| RENDERUSDT | 54 | GREEN | 29 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 24 | GREEN | 9 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 54 | GREEN | 28 | No |
| ROBOUSDT | 11 | GREEN | 15 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 47 | GREEN | 19 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 54 | GREEN | 28 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 39 | RED | 16 | No |
| SEIUSDT | 54 | GREEN | 28 | No |
| SENTUSDT | 41 | GREEN | 27 | No |
| SHELLUSDT | 25 | GREEN | 25 | No |
| SHIBUSDT | 54 | GREEN | 27 | No |
| SIRENUSDT | 29 | RED | 30 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 54 | RED | 16 | No |
| SKYUSDT | 44 | GREEN | 21 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 54 | GREEN | 33 | No |
| SOMIUSDT | 16 | GREEN | 12 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 24 | RED | 18 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 46 | RED | 27 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 42 | GREEN | 26 | No |
| STRKUSDT | 54 | GREEN | 30 | No |
| STXUSDT | 54 | GREEN | 21 | No |
| SUIUSDT | 54 | GREEN | 32 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 38 | GREEN | 22 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 35 | RED | 13 | No |
| TAIKOUSDT | 15 | GREEN | 18 | No |
| TAOUSDT | 54 | GREEN | 35 | No |
| THETAUSDT | 19 | RED | 7 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 54 | GREEN | 29 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 34 | GREEN | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 54 | GREEN | 33 | No |
| TRUSTUSDT | 25 | GREEN | 14 | No |
| TRXUSDT | 54 | GREEN | 17 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 50 | GREEN | 24 | No |
| UBUSDT | 44 | GREEN | 19 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 48 | RED | 13 | No |
| UNIUSDT | 54 | GREEN | 32 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 19 | RED | 4 | No |
| USELESSUSDT | 54 | GREEN | 31 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 41 | RED | 12 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 54 | GREEN | 26 | No |
| VTHOUSDT | 11 | GREEN | 20 | No |
| VVVUSDT | 54 | RED | 27 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 54 | GREEN | 30 | No |
| WLDUSDT | 54 | GREEN | 27 | No |
| WLFIUSDT | 54 | GREEN | 15 | No |
| WOOUSDT | 32 | GREEN | 19 | No |
| WUSDT | 25 | GREEN | 25 | No |
| XANUSDT | 29 | GREEN | 9 | No |
| XLMUSDT | 54 | GREEN | 31 | No |
| XMRUSDT | 54 | GREEN | 30 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 54 | GREEN | 30 | No |
| XRPUSDT | 54 | GREEN | 35 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 33 | GREEN | 27 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 54 | GREEN | 30 | No |
| ZENUSDT | 43 | GREEN | 17 | No |
| ZESTUSDT | 23 | GREEN | 23 | No |
| ZETAUSDT | 42 | GREEN | 29 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 47 | GREEN | 16 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 54 | GREEN | 29 | No |
| 牛来USDT | 50 | GREEN | 13 | No |
| 龙虾USDT | 54 | GREEN | 14 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4447 |
| $1m–$10m 24h futures turnover | 50 | 4955 |
| $10m–$100m 24h futures turnover | 15 | 1401 |
| $100m+ 24h futures turnover | 3 | 399 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6837; negative outcomes: 17001; flat: 0
- Win rate among scored outcomes: 28.7%
- Gross positive outcomes: 26221.947167 USDT
- Gross negative outcomes: 64960.345490 USDT
- Total estimated net after trading fees: -38738.398324 USDT
- Profit factor (gross gains / gross losses): 0.404
- Average winning outcome: 3.835300 USDT
- Average losing outcome: -3.820972 USDT
- Mean estimated net result: -28.84 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2628 | 561 | 2067 | -40.11 |
| breakout | 3564 | 1073 | 2491 | -29.95 |
| ema_volume | 17646 | 5203 | 12443 | -26.94 |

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
