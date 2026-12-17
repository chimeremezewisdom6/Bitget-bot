# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-17T17:30:52.075445+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 222
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2586
- Watch-only RSI conditions (no entry): 3634
- Two-snapshot order-book shadow outcomes: 23780
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 11991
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
- LONG/SHORT ignition candidates (score at least 4/7): 17
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| BEATUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.7863% | 2.347% | 1.1071% | 2.098x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MONUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 2.2699% | 2.9188% | 2.7412% | 2.927x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9709% | 1.2067% | 1.0274% | 9.888x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NTSKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8042% | 0.8545% | 2.3792% | 3.525x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| JOEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7027% | 0.7027% | 0.3041% | 0.943x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BOMEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.8132% | -0.4985% | 1.0396% | 4.149x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| NEARUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3056% | 0.5787% | 0.8329% | 2.163x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CAPUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -2.1194% | -4.327% | -3.8512% | 0.998x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SIRENUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -3.8532% | -9.8882% | -9.2815% | 1.488x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| XPLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3882% | 1.611% | 0.2974% | 11.886x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000BONKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2539% | 0.4069% | 0.2761% | 3.202x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KASUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1317% | 0.3078% | 0.3834% | 3.523x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5236% | -0.3497% | -1.3621% | 3.368x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| BIRBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.257% | -0.2705% | 0.3728% | 1.726x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.0057% | -1.3078% | -1.1753% | 2.22x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ARBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.0751% | -0.0844% | -0.0778% | 0.337x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| KITEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1141% | -0.4064% | -0.6915% | 7.076x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| GWEIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4902% | -0.2947% | -0.1113% | 6.869x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| JASMYUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1066% | 0.1068% | 0.5967% | 14.214x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GRASSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0978% | 0.6588% | 0.4608% | 1.562x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MUBARAKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3337% | -0.1857% | 0.1314% | 0.076x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZENUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1801% | 0.5119% | 0.3645% | 0.097x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| IDOLUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.435% | 0.3389% | 0.3276% | 0.184x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VIRTUALUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0715% | 0.5392% | 0.5789% | 2.956x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| WOOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5724% | -0.6536% | -0.8369% | 0.543x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| PROSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.463% | -0.2321% | -0.699% | 21.026x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| IMXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1359% | 0.4087% | 0.418% | 2.439x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4415% | -0.2212% | -0.2881% | 3.466x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ROBOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4108% | 0.3284% | 0.2516% | 1.282x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| UAIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4586% | -0.2827% | -0.2275% | 5.307x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ARUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4024% | 0.4024% | -0.8028% | 8.222x | 1/3 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ZECUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3479% | 0.3539% | 0.4306% | 0.698x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| FRAXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 1.6285% | 1.8845% | 0.1408% | 1.734x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.8156% | 1.2025% | 1.8966% | 1.339x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2211% | 0.3831% | 0.496% | 0.915x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FIGHTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.8737% | 0.7675% | 0.867% | 3.991x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BTWUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6077% | 0.9985% | 0.9557% | 0.989x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0721% | -0.4312% | -0.4314% | 2.398x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| TAOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4109% | 0.664% | 0.219% | 3.079x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FFUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1764% | 0.3977% | 0.741% | 4.548x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000BONKUSDT | 55 | GREEN | 22 | No |
| 1000SATSUSDT | 43 | GREEN | 13 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 55 | GREEN | 27 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 55 | GREEN | 22 | No |
| AEONUSDT | 28 | RED | 34 | No |
| AEROUSDT | 55 | GREEN | 18 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 55 | GREEN | 35 | No |
| AKTUSDT | 7 | GREEN | 11 | No |
| ALGOUSDT | 55 | GREEN | 32 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 55 | GREEN | 27 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 50 | GREEN | 19 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 39 | GREEN | 20 | No |
| APTUSDT | 55 | GREEN | 33 | No |
| ARBUSDT | 55 | GREEN | 36 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 53 | RED | 20 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 16 | GREEN | 18 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 48 | GREEN | 13 | No |
| ARXUSDT | 45 | GREEN | 28 | No |
| ASTERUSDT | 55 | GREEN | 22 | No |
| ATOMUSDT | 55 | GREEN | 25 | No |
| ATUSDT | 33 | GREEN | 19 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 55 | GREEN | 26 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 21 | RED | 20 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 34 | GREEN | 20 | No |
| BANUSDT | 27 | RED | 5 | No |
| BARDUSDT | 32 | GREEN | 14 | No |
| BASEDUSDT | 19 | RED | 28 | No |
| BATUSDT | 28 | GREEN | 24 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 55 | GREEN | 29 | No |
| BEAMUSDT | 46 | RED | 13 | No |
| BEATUSDT | 53 | GREEN | 33 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 55 | GREEN | 15 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 33 | GREEN | 23 | No |
| BIOUSDT | 16 | GREEN | 20 | No |
| BIRBUSDT | 34 | RED | 19 | No |
| BLESSUSDT | 55 | GREEN | 27 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 55 | GREEN | 36 | No |
| BOMEUSDT | 29 | GREEN | 31 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 39 | GREEN | 32 | No |
| BSBUSDT | 43 | GREEN | 15 | No |
| BSVUSDT | 20 | RED | 4 | No |
| BTCUSDT | 55 | GREEN | 37 | Yes |
| BTWUSDT | 55 | GREEN | 30 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 36 | RED | 37 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 49 | GREEN | 17 | No |
| CFXUSDT | 32 | GREEN | 29 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 53 | GREEN | 27 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 43 | GREEN | 17 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 31 | RED | 11 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 30 | RED | 10 | No |
| COOKIEUSDT | 14 | GREEN | 5 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 44 | RED | 23 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 20 | GREEN | 25 | No |
| CRVUSDT | 55 | GREEN | 32 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 55 | GREEN | 16 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 36 | GREEN | 20 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 50 | GREEN | 26 | No |
| DATAUSDT | 18 | GREEN | 6 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 34 | GREEN | 11 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 55 | GREEN | 32 | No |
| DOGSUSDT | 17 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 55 | GREEN | 14 | No |
| DYMUSDT | 17 | RED | 11 | No |
| EDGEUSDT | 28 | RED | 20 | No |
| EGLDUSDT | 28 | RED | 30 | No |
| EIGENUSDT | 38 | GREEN | 27 | No |
| ELICEUSDT | 26 | RED | 7 | No |
| ELSAUSDT | 54 | GREEN | 23 | Yes |
| ENAUSDT | 55 | GREEN | 33 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 50 | GREEN | 14 | No |
| ERAUSDT | 49 | RED | 24 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 55 | GREEN | 28 | No |
| ETHFIUSDT | 55 | GREEN | 31 | No |
| ETHUSDT | 55 | GREEN | 38 | No |
| EULUSDT | 38 | GREEN | 8 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 55 | RED | 30 | No |
| FARTCOINUSDT | 55 | GREEN | 31 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 55 | RED | 26 | No |
| FFUSDT | 48 | GREEN | 28 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 43 | GREEN | 34 | No |
| FILUSDT | 55 | GREEN | 38 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 50 | GREEN | 26 | No |
| FLUIDUSDT | 13 | RED | 5 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 30 | RED | 19 | No |
| FORMUSDT | 2 | RED | 5 | No |
| FRAXUSDT | 12 | RED | 35 | No |
| GALAUSDT | 55 | GREEN | 27 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 7 | GREEN | 5 | No |
| GIGGLEUSDT | 21 | GREEN | 23 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 29 | RED | 4 | No |
| GRAMUSDT | 55 | GREEN | 27 | No |
| GRASSUSDT | 55 | GREEN | 18 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 51 | RED | 27 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 50 | GREEN | 6 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 55 | GREEN | 32 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 44 | GREEN | 18 | No |
| HYPEUSDT | 55 | GREEN | 33 | No |
| ICNTUSDT | 55 | RED | 36 | No |
| ICPUSDT | 55 | GREEN | 30 | No |
| IDOLUSDT | 55 | GREEN | 30 | No |
| IMXUSDT | 12 | GREEN | 12 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 55 | GREEN | 34 | Yes |
| INJUSDT | 55 | GREEN | 33 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 24 | GREEN | 15 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 29 | GREEN | 26 | No |
| JCTUSDT | 53 | GREEN | 13 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 22 | GREEN | 5 | No |
| JSTUSDT | 25 | GREEN | 8 | No |
| JTOUSDT | 54 | GREEN | 29 | No |
| JUPUSDT | 55 | GREEN | 27 | No |
| KAIAUSDT | 31 | GREEN | 16 | No |
| KAITOUSDT | 54 | RED | 25 | No |
| KASUSDT | 55 | GREEN | 23 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 34 | GREEN | 13 | No |
| KBFGUSDT | 7 | RED | 2 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 45 | GREEN | 19 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 55 | GREEN | 28 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 55 | GREEN | 24 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 55 | GREEN | 36 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 55 | GREEN | 24 | No |
| LPTUSDT | 23 | GREEN | 5 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 42 | GREEN | 30 | No |
| LTCUSDT | 55 | RED | 29 | No |
| LUMIAUSDT | 16 | RED | 33 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 49 | RED | 15 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 39 | GREEN | 17 | No |
| MARSCOINUSDT | 55 | GREEN | 19 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 42 | RED | 15 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 35 | GREEN | 25 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 42 | GREEN | 25 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 15 | GREEN | 18 | No |
| MMTUSDT | 55 | GREEN | 26 | No |
| MONUSDT | 55 | GREEN | 28 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 51 | GREEN | 16 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 51 | GREEN | 24 | No |
| MUSDT | 38 | RED | 11 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 42 | GREEN | 4 | No |
| NEARUSDT | 55 | GREEN | 37 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 38 | GREEN | 10 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 51 | GREEN | 15 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 23 | GREEN | 35 | No |
| NOTUSDT | 11 | RED | 30 | No |
| NTSKUSDT | 10 | GREEN | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 10 | GREEN | 9 | No |
| ONDOUSDT | 55 | GREEN | 30 | No |
| ONEUSDT | 25 | GREEN | 10 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 49 | GREEN | 18 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 55 | GREEN | 22 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 45 | GREEN | 23 | No |
| OUSDT | 46 | GREEN | 36 | No |
| PARTIUSDT | 28 | RED | 20 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 52 | GREEN | 32 | No |
| PENGUUSDT | 55 | GREEN | 28 | No |
| PEOPLEUSDT | 38 | GREEN | 20 | No |
| PEPEUSDT | 55 | GREEN | 33 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 55 | GREEN | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 55 | GREEN | 26 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 42 | GREEN | 14 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 52 | GREEN | 21 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 55 | GREEN | 35 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 53 | RED | 37 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 52 | GREEN | 11 | No |
| PROSUSDT | 41 | GREEN | 21 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 55 | GREEN | 27 | No |
| PYTHUSDT | 55 | GREEN | 29 | No |
| QNTUSDT | 55 | GREEN | 25 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 49 | RED | 18 | No |
| RAYUSDT | 55 | GREEN | 21 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 12 | GREEN | 8 | No |
| RENDERUSDT | 55 | GREEN | 30 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 25 | GREEN | 9 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 55 | GREEN | 28 | No |
| ROBOUSDT | 12 | GREEN | 16 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 48 | GREEN | 21 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 55 | GREEN | 27 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 40 | RED | 14 | No |
| SEIUSDT | 55 | GREEN | 28 | No |
| SENTUSDT | 42 | GREEN | 27 | No |
| SHELLUSDT | 26 | GREEN | 26 | No |
| SHIBUSDT | 55 | GREEN | 28 | No |
| SIRENUSDT | 30 | RED | 31 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 55 | RED | 15 | No |
| SKYUSDT | 45 | GREEN | 20 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 55 | GREEN | 33 | No |
| SOMIUSDT | 16 | GREEN | 12 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 25 | RED | 19 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 46 | RED | 27 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 43 | GREEN | 27 | No |
| STRKUSDT | 55 | RED | 31 | No |
| STXUSDT | 55 | GREEN | 21 | No |
| SUIUSDT | 55 | GREEN | 32 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 39 | GREEN | 22 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 35 | RED | 13 | No |
| TAIKOUSDT | 16 | GREEN | 19 | No |
| TAOUSDT | 55 | GREEN | 34 | No |
| THETAUSDT | 20 | GREEN | 7 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 55 | GREEN | 28 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 34 | GREEN | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 55 | GREEN | 32 | No |
| TRUSTUSDT | 26 | GREEN | 14 | No |
| TRXUSDT | 55 | GREEN | 17 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 51 | GREEN | 22 | No |
| UBUSDT | 45 | GREEN | 19 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 49 | RED | 13 | No |
| UNIUSDT | 55 | GREEN | 32 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 19 | RED | 4 | No |
| USELESSUSDT | 55 | GREEN | 34 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 41 | RED | 12 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 55 | GREEN | 25 | No |
| VTHOUSDT | 12 | GREEN | 23 | No |
| VVVUSDT | 55 | RED | 26 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 55 | GREEN | 31 | No |
| WLDUSDT | 55 | RED | 29 | No |
| WLFIUSDT | 55 | GREEN | 14 | No |
| WOOUSDT | 33 | GREEN | 19 | No |
| WUSDT | 26 | GREEN | 24 | No |
| XANUSDT | 30 | GREEN | 9 | No |
| XLMUSDT | 55 | GREEN | 31 | No |
| XMRUSDT | 55 | GREEN | 32 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 55 | GREEN | 32 | No |
| XRPUSDT | 55 | GREEN | 34 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 34 | GREEN | 25 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 55 | GREEN | 31 | No |
| ZENUSDT | 44 | GREEN | 18 | No |
| ZESTUSDT | 24 | GREEN | 22 | No |
| ZETAUSDT | 43 | GREEN | 30 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 48 | GREEN | 15 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 55 | GREEN | 29 | No |
| 牛来USDT | 51 | GREEN | 13 | No |
| 龙虾USDT | 55 | GREEN | 12 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4450 |
| $1m–$10m 24h futures turnover | 50 | 4955 |
| $10m–$100m 24h futures turnover | 15 | 1402 |
| $100m+ 24h futures turnover | 3 | 398 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6825; negative outcomes: 16955; flat: 0
- Win rate among scored outcomes: 28.7%
- Gross positive outcomes: 26200.028035 USDT
- Gross negative outcomes: 64736.879927 USDT
- Total estimated net after trading fees: -38536.851892 USDT
- Profit factor (gross gains / gross losses): 0.405
- Average winning outcome: 3.838832 USDT
- Average losing outcome: -3.818159 USDT
- Mean estimated net result: -28.76 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2622 | 561 | 2061 | -39.64 |
| breakout | 3557 | 1070 | 2487 | -30.00 |
| ema_volume | 17601 | 5194 | 12407 | -26.88 |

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
