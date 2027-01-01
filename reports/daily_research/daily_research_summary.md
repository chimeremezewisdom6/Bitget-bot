# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2027-01-01T01:45:37.272592+00:00
- Session ended UTC: not recorded
- Collector cycles: 90
- Distinct symbols observed: 220
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2465
- Watch-only RSI conditions (no entry): 5495
- Two-snapshot order-book shadow outcomes: 22040
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 52
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 811
- Breakout-based trend starts found: 12678 (LONG: 6245; SHORT: 6433)
- Average direction-matching candle share in first hour: 27.6%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 811
- Complete trend events with early-window measurements: 12678

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12678 | 41.6% | 5937/12678 (46.8%) | 0.0679% |
| 10 | 12678 | 34.2% | 5992/12678 (47.3%) | 0.0665% |
| 15 | 12678 | 31.5% | 6013/12678 (47.4%) | 0.0687% |
| 20 | 12678 | 30.4% | 6033/12678 (47.6%) | 0.0521% |
| 30 | 12678 | 28.9% | 6096/12678 (48.1%) | 0.0595% |
| 60 | 12678 | 27.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 33
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| BTCUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.1849% | 0.2718% | 0.2794% | 7.773x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.2819% | 0.4172% | 0.3884% | 11.315x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.489% | 0.4438% | 0.3157% | 5.664x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.4562% | 0.5096% | 0.0422% | 25.18x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.2519% | 0.3024% | 0.3145% | 6.207x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AVAXUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.1979% | 0.2882% | 0.314% | 5.688x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SPKUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.5917% | -0.4608% | 0.7298% | 2.399x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2016% | 0.2555% | 0.2407% | 6.014x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1079% | 0.2248% | 0.1849% | 3.844x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LINKUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2416% | 0.3225% | 0.4364% | 0.662x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SHIBUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1674% | 0.2345% | 0.447% | 32.153x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3544% | 0.4053% | -0.1066% | 6.301x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MMTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2786% | 0.5587% | 2.0259% | 61.564x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BIGTIMEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.0949% | -0.355% | 0.4156% | 2.21x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| BANUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 2.5551% | 4.2909% | 5.4494% | 1.521x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1306% | 0.3158% | 0.2581% | 8.615x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5846% | 0.6219% | 0.5972% | 3.427x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NIGHTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9038% | 0.9038% | 0.2958% | 4.788x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BANKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7376% | 2.3096% | 2.1915% | 13.7x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| KGENUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3567% | -1.8514% | -1.8254% | 1.207x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| QNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2286% | 0.1317% | -0.024% | 1.655x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| 1000BONKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.0528% | -0.3158% | -0.2568% | 6.856x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| SPELLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.8163% | 0.1603% | 4.466% | 0.926x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| MAGMAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 4.6569% | 4.9799% | 5.0991% | 1.735x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| HOMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.5406% | 1.7645% | 0.9702% | 1.995x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7735% | 0.5606% | -0.1438% | 32.597x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| PEPEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1384% | 0.2638% | 0.2518% | 0.697x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| DOGEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2159% | 0.151% | -0.1545% | 6.972x | 2/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| PUMPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3049% | 0.2771% | 0.2443% | 1.976x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BCHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1138% | 0.2171% | 0.1219% | 0.778x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ACUUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8076% | 0.4461% | -1.7517% | 0.403x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| COWUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.073% | 0.0% | 0.7973% | 4.85x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| EULUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1465% | 0.4999% | 0.5076% | 0.289x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1839% | 0.2146% | 0.1661% | 3.959x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZENUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2601% | 0.2601% | 0.4928% | 0.685x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2541% | 0.193% | 0.1384% | 0.574x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETCUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1497% | 0.2354% | 0.2454% | 0.342x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CETUSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2633% | -0.1976% | -0.4166% | 3.95x | 2/1 | NO_CLEAR_OI_CONFIRMATION |
| AIOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2517% | 1.0145% | 0.7215% | 0.473x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| POLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1829% | 0.4048% | 0.9964% | 8.29x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| POWERUSDT | SHORT | 2026-12-29 04:48 | 16 | 44 | 0 | 44 / 60 | 73.33% | -7.2171%
| FRAXUSDT | SHORT | 2026-12-29 05:24 | 17 | 43 | 0 | 43 / 60 | 71.67% | 34.7799%
| BANANAUSDT | LONG | 2026-12-30 04:25 | 43 | 17 | 0 | 43 / 60 | 71.67% | 58.2727%
| HOMEUSDT | SHORT | 2026-12-31 11:56 | 18 | 42 | 0 | 42 / 60 | 70.0% | 10.1263%
| WLDUSDT | SHORT | 2026-12-31 14:05 | 15 | 42 | 3 | 42 / 60 | 70.0% | 5.6692%
| YBUSDT | SHORT | 2026-12-30 08:48 | 18 | 41 | 1 | 41 / 60 | 68.33% | 6.528%
| PUMPUSDT | LONG | 2026-12-31 11:46 | 41 | 16 | 3 | 41 / 60 | 68.33% | 5.1191%
| BTCUSDT | SHORT | 2026-12-29 10:11 | 20 | 40 | 0 | 40 / 60 | 66.67% | 0.6455%
| MAGMAUSDT | LONG | 2026-12-29 10:22 | 40 | 20 | 0 | 40 / 60 | 66.67% | 19.7205%
| ETHUSDT | SHORT | 2026-12-31 15:20 | 20 | 40 | 0 | 40 / 60 | 66.67% | 1.5047%
| TRIAUSDT | LONG | 2026-12-31 13:21 | 40 | 18 | 2 | 40 / 60 | 66.67% | 17.1713%
| RIVERUSDT | LONG | 2026-12-29 20:35 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.8594%
| PIEVERSEUSDT | SHORT | 2026-12-29 21:37 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.4235%
| REDUSDT | LONG | 2026-12-30 08:49 | 39 | 21 | 0 | 39 / 60 | 65.0% | 30.9829%
| FIGHTUSDT | SHORT | 2026-12-30 11:04 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0399%
| ROBOUSDT | LONG | 2026-12-30 04:21 | 39 | 19 | 2 | 39 / 60 | 65.0% | 8.2684%
| SOLUSDT | LONG | 2026-12-31 11:10 | 39 | 21 | 0 | 39 / 60 | 65.0% | 0.9045%
| HOMEUSDT | SHORT | 2026-12-31 08:02 | 21 | 39 | 0 | 39 / 60 | 65.0% | 3.256%
| SUIUSDT | SHORT | 2026-12-31 13:54 | 18 | 39 | 3 | 39 / 60 | 65.0% | 1.6028%
| INITUSDT | LONG | 2026-12-31 08:39 | 39 | 20 | 1 | 39 / 60 | 65.0% | 1.8937%
| FIGHTUSDT | SHORT | 2026-12-29 05:06 | 21 | 38 | 1 | 38 / 60 | 63.33% | -0.4726%
| FRAXUSDT | SHORT | 2026-12-29 23:30 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.6223%
| TRUSTUSDT | LONG | 2026-12-29 03:21 | 38 | 22 | 0 | 38 / 60 | 63.33% | 13.8835%
| PIEVERSEUSDT | SHORT | 2026-12-29 22:39 | 21 | 38 | 1 | 38 / 60 | 63.33% | 0.1868%
| MAGMAUSDT | LONG | 2026-12-30 15:10 | 38 | 22 | 0 | 38 / 60 | 63.33% | 34.4052%
| BANANAUSDT | SHORT | 2026-12-30 08:40 | 22 | 38 | 0 | 38 / 60 | 63.33% | 7.4126%
| RIVERUSDT | SHORT | 2026-12-30 15:50 | 21 | 38 | 1 | 38 / 60 | 63.33% | 3.8053%
| AVNTUSDT | LONG | 2026-12-30 02:20 | 38 | 20 | 2 | 38 / 60 | 63.33% | 8.7298%
| STONKUSDT | LONG | 2026-12-30 06:22 | 38 | 21 | 1 | 38 / 60 | 63.33% | 6.9363%
| SOLUSDT | SHORT | 2026-12-31 15:04 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.3553%
| XRPUSDT | SHORT | 2026-12-31 14:20 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.1766%
| STRKUSDT | LONG | 2026-12-31 23:03 | 38 | 22 | 0 | 38 / 60 | 63.33% | -0.7669%
| MINAUSDT | LONG | 2026-12-31 06:16 | 38 | 22 | 0 | 38 / 60 | 63.33% | 15.8158%
| PEPEUSDT | SHORT | 2026-12-31 13:54 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.852%
| BTWUSDT | LONG | 2026-12-31 15:22 | 38 | 21 | 1 | 38 / 60 | 63.33% | 8.0269%
| ZAMAUSDT | LONG | 2026-12-31 05:46 | 38 | 22 | 0 | 38 / 60 | 63.33% | 1.7237%
| SKYAIUSDT | SHORT | 2026-12-29 01:55 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.497%
| BANKUSDT | LONG | 2026-12-29 04:33 | 37 | 21 | 2 | 37 / 60 | 61.67% | 15.0574%
| BANKUSDT | LONG | 2026-12-29 14:06 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.9474%
| RIVERUSDT | LONG | 2026-12-29 13:03 | 37 | 21 | 2 | 37 / 60 | 61.67% | 8.2734%
| RIVERUSDT | LONG | 2026-12-29 21:52 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.5117%
| FIGHTUSDT | LONG | 2026-12-29 11:29 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.9526%
| POWERUSDT | SHORT | 2026-12-29 18:48 | 21 | 37 | 2 | 37 / 60 | 61.67% | 3.3311%
| TRUSTUSDT | SHORT | 2026-12-29 08:07 | 22 | 37 | 1 | 37 / 60 | 61.67% | 10.7974%
| PIEVERSEUSDT | LONG | 2026-12-29 14:42 | 37 | 23 | 0 | 37 / 60 | 61.67% | 4.8457%
| ARIAUSDT | SHORT | 2026-12-29 15:23 | 21 | 37 | 2 | 37 / 60 | 61.67% | 8.0012%
| NEARUSDT | SHORT | 2026-12-30 03:18 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.9438%
| HYPEUSDT | SHORT | 2026-12-30 06:59 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.6107%
| SKYAIUSDT | SHORT | 2026-12-30 05:17 | 21 | 37 | 2 | 37 / 60 | 61.67% | 6.563%
| SKYAIUSDT | LONG | 2026-12-30 08:19 | 37 | 23 | 0 | 37 / 60 | 61.67% | 15.1499%
| RIVERUSDT | LONG | 2026-12-30 14:01 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.6434%
| ICNTUSDT | SHORT | 2026-12-30 09:22 | 19 | 37 | 4 | 37 / 60 | 61.67% | 9.4992%
| INITUSDT | SHORT | 2026-12-30 02:17 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.106%
| BTCUSDT | SHORT | 2026-12-31 15:41 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.7355%
| HYPEUSDT | LONG | 2026-12-31 09:51 | 37 | 22 | 1 | 37 / 60 | 61.67% | 1.3748%
| TAOUSDT | LONG | 2026-12-31 09:48 | 37 | 22 | 1 | 37 / 60 | 61.67% | 1.5372%
| RIVERUSDT | SHORT | 2026-12-31 17:40 | 23 | 37 | 0 | 37 / 60 | 61.67% | 11.6727%
| SKYAIUSDT | SHORT | 2026-12-31 18:27 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.0589%
| C98USDT | LONG | 2026-12-31 23:40 | 37 | 23 | 0 | 37 / 60 | 61.67% | 19.2261%
| ARBUSDT | SHORT | 2026-12-31 14:28 | 23 | 37 | 0 | 37 / 60 | 61.67% | 2.0002%
| LINKUSDT | SHORT | 2026-12-31 15:19 | 21 | 37 | 2 | 37 / 60 | 61.67% | 2.3356%
| XLMUSDT | SHORT | 2026-12-31 15:35 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.5486%
| OUSDT | LONG | 2026-12-31 13:33 | 37 | 20 | 3 | 37 / 60 | 61.67% | 7.4257%
| BANUSDT | SHORT | 2026-12-31 16:13 | 22 | 37 | 1 | 37 / 60 | 61.67% | 8.2484%
| ZAMAUSDT | LONG | 2026-12-31 03:55 | 37 | 20 | 3 | 37 / 60 | 61.67% | 4.5124%
| HUMAUSDT | LONG | 2027-01-01 05:47 | 37 | 20 | 3 | 37 / 60 | 61.67% | 3.4804%
| ETHUSDT | SHORT | 2026-12-29 15:07 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.0719%
| BANKUSDT | SHORT | 2026-12-29 11:14 | 23 | 36 | 1 | 36 / 60 | 60.0% | 8.3961%
| ICNTUSDT | LONG | 2026-12-29 06:22 | 36 | 22 | 2 | 36 / 60 | 60.0% | 10.7047%
| BTWUSDT | SHORT | 2026-12-29 03:31 | 24 | 36 | 0 | 36 / 60 | 60.0% | 9.6961%
| FIGHTUSDT | SHORT | 2026-12-29 18:05 | 22 | 36 | 2 | 36 / 60 | 60.0% | 9.2605%
| STRKUSDT | SHORT | 2026-12-29 20:30 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.3453%
| TRUSTUSDT | SHORT | 2026-12-29 05:35 | 24 | 36 | 0 | 36 / 60 | 60.0% | 4.7542%
| TAOUSDT | SHORT | 2026-12-29 15:07 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.4018%
| BNBUSDT | SHORT | 2026-12-29 15:21 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.0984%
| BANUSDT | LONG | 2026-12-29 09:33 | 36 | 22 | 2 | 36 / 60 | 60.0% | -0.9942%
| PENGUUSDT | LONG | 2026-12-29 11:08 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.6733%
| FFUSDT | SHORT | 2026-12-29 10:01 | 21 | 36 | 3 | 36 / 60 | 60.0% | 4.4664%
| FOGOUSDT | LONG | 2026-12-29 12:32 | 36 | 22 | 2 | 36 / 60 | 60.0% | 7.0751%
| IDOLUSDT | SHORT | 2026-12-29 15:06 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.3243%
| ETHUSDT | SHORT | 2026-12-30 16:46 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.2703%
| ETHUSDT | LONG | 2026-12-30 23:37 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.5084%
| MAGMAUSDT | LONG | 2026-12-30 16:37 | 36 | 24 | 0 | 36 / 60 | 60.0% | 10.5594%
| MAGMAUSDT | SHORT | 2026-12-30 18:03 | 24 | 36 | 0 | 36 / 60 | 60.0% | 18.0955%
| SOLUSDT | LONG | 2026-12-30 23:37 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.8638%
| BANANAUSDT | LONG | 2026-12-30 03:20 | 36 | 24 | 0 | 36 / 60 | 60.0% | 13.1905%
| BANANAUSDT | LONG | 2026-12-30 15:23 | 36 | 24 | 0 | 36 / 60 | 60.0% | 13.7334%
| HOMEUSDT | SHORT | 2026-12-30 11:01 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.1096%
| HOMEUSDT | SHORT | 2026-12-30 18:04 | 23 | 36 | 1 | 36 / 60 | 60.0% | 3.8368%
| ALGOUSDT | SHORT | 2026-12-30 11:46 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.0394%
| FIGHTUSDT | SHORT | 2026-12-30 07:52 | 24 | 36 | 0 | 36 / 60 | 60.0% | -3.2932%
| AIOUSDT | LONG | 2026-12-30 08:06 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.433%
| AIOUSDT | LONG | 2026-12-30 15:29 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.3988%
| XLMUSDT | LONG | 2026-12-30 21:30 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.1513%
| BEATUSDT | LONG | 2026-12-30 17:04 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.2761%
| ZAMAUSDT | LONG | 2026-12-30 09:50 | 36 | 24 | 0 | 36 / 60 | 60.0% | -1.2965%
| FILUSDT | LONG | 2026-12-30 05:07 | 36 | 19 | 5 | 36 / 60 | 60.0% | 1.8395%
| MAGICUSDT | LONG | 2026-12-30 10:35 | 36 | 24 | 0 | 36 / 60 | 60.0% | -1.4066%
| PONSUSDT | LONG | 2026-12-30 23:56 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.0906%
| HAEDALUSDT | LONG | 2026-12-30 04:07 | 36 | 21 | 3 | 36 / 60 | 60.0% | 8.4856%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 30 | RED | 11 | No |
| 1000000MOGUSDT | 19 | GREEN | 2 | No |
| 1000BONKUSDT | 84 | RED | 4 | No |
| 1000SATSUSDT | 34 | GREEN | 3 | No |
| 1000XECUSDT | 10 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 5 | GREEN | 4 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 84 | RED | 29 | Yes |
| ACHUSDT | 25 | GREEN | 6 | No |
| ACTUSDT | 19 | GREEN | 18 | No |
| ACUUSDT | 15 | GREEN | 21 | Yes |
| ADAUSDT | 84 | RED | 15 | No |
| AEONUSDT | 41 | GREEN | 8 | No |
| AEROUSDT | 84 | RED | 9 | No |
| AEVOUSDT | 30 | GREEN | 12 | No |
| AIOUSDT | 30 | RED | 13 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 84 | RED | 18 | No |
| AKTUSDT | 15 | RED | 17 | No |
| ALGOUSDT | 84 | GREEN | 27 | No |
| ALLOUSDT | 84 | RED | 13 | No |
| ALTUSDT | 10 | RED | 8 | No |
| AMDLUSDT | 39 | GREEN | 16 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 15 | RED | 10 | No |
| API3USDT | 12 | RED | 10 | No |
| APRUSDT | 75 | GREEN | 10 | No |
| APTUSDT | 84 | RED | 21 | No |
| ARBUSDT | 84 | RED | 33 | No |
| ARCUSDT | 10 | GREEN | 11 | No |
| ARIAUSDT | 34 | RED | 17 | No |
| ARKMUSDT | 15 | RED | 16 | No |
| ARKUSDT | 24 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 16 | GREEN | 2 | No |
| ARUSDT | 82 | RED | 7 | No |
| ARXUSDT | 75 | GREEN | 23 | No |
| ASTERUSDT | 84 | RED | 7 | No |
| ATHUSDT | 25 | GREEN | 14 | No |
| ATOMUSDT | 84 | GREEN | 21 | No |
| ATUSDT | 84 | RED | 8 | No |
| AUCTIONUSDT | 20 | GREEN | 2 | No |
| AVAXUSDT | 84 | RED | 21 | No |
| AVNTUSDT | 25 | GREEN | 16 | No |
| AWEUSDT | 23 | GREEN | 11 | No |
| AXISUSDT | 75 | RED | 29 | No |
| AXLUSDT | 19 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| B2USDT | 50 | RED | 15 | No |
| BABYUSDT | 39 | GREEN | 8 | No |
| BANANAS31USDT | 10 | RED | 4 | No |
| BANANAUSDT | 25 | GREEN | 36 | No |
| BANKUSDT | 84 | GREEN | 26 | No |
| BANUSDT | 65 | RED | 34 | No |
| BARDUSDT | 84 | GREEN | 27 | No |
| BASEDUSDT | 84 | GREEN | 8 | No |
| BATUSDT | 64 | GREEN | 12 | No |
| BBUSDT | 10 | GREEN | 10 | No |
| BCHUSDT | 84 | GREEN | 21 | No |
| BEAMUSDT | 74 | GREEN | 6 | No |
| BEATUSDT | 79 | RED | 27 | No |
| BERAUSDT | 60 | GREEN | 23 | No |
| BGBUSDT | 84 | RED | 4 | No |
| BICOUSDT | 15 | GREEN | 28 | No |
| BIGTIMEUSDT | 61 | GREEN | 17 | No |
| BILLUSDT | 74 | GREEN | 20 | No |
| BIOUSDT | 70 | RED | 19 | No |
| BIRBUSDT | 84 | GREEN | 9 | No |
| BLESSUSDT | 84 | GREEN | 26 | No |
| BLURUSDT | 25 | GREEN | 31 | No |
| BNBUSDT | 84 | GREEN | 28 | No |
| BOMEUSDT | 45 | GREEN | 25 | No |
| BREVUSDT | 45 | GREEN | 5 | No |
| BRUSDT | 63 | GREEN | 4 | No |
| BSBUSDT | 59 | GREEN | 3 | No |
| BSVUSDT | 31 | GREEN | 3 | No |
| BTCUSDT | 83 | GREEN | 33 | No |
| BTWUSDT | 84 | GREEN | 31 | No |
| C98USDT | 10 | RED | 30 | No |
| CAKEUSDT | 12 | RED | 4 | No |
| CAPUSDT | 84 | RED | 21 | Yes |
| CARVUSDT | 5 | RED | 9 | No |
| CATIUSDT | 45 | GREEN | 5 | No |
| CCUSDT | 54 | RED | 25 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CETUSUSDT | 20 | GREEN | 14 | No |
| CFGUSDT | 84 | GREEN | 19 | No |
| CFXUSDT | 74 | RED | 20 | No |
| CHILLGUYUSDT | 5 | RED | 10 | No |
| CHIPUSDT | 84 | RED | 12 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 84 | RED | 13 | No |
| CLSUSDT | 30 | RED | 8 | No |
| COAIUSDT | 20 | RED | 5 | No |
| COMPUSDT | 55 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 30 | RED | 21 | No |
| CPUSDT | 35 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 49 | RED | 8 | No |
| CRVUSDT | 84 | GREEN | 11 | No |
| CTRUSDT | 30 | GREEN | 3 | No |
| CTUSDT | 79 | GREEN | 14 | No |
| CUSDT | 1 | RED | 5 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 74 | GREEN | 9 | No |
| DASHUSDT | 84 | RED | 16 | No |
| DATAUSDT | 39 | GREEN | 6 | No |
| DEEPUSDT | 5 | RED | 6 | No |
| DEXEUSDT | 24 | GREEN | 7 | No |
| DGAIUSDT | 25 | GREEN | 7 | No |
| DIAUSDT | 45 | RED | 16 | No |
| DOGEUSDT | 84 | RED | 27 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 15 | RED | 8 | No |
| DOSUSDT | 52 | GREEN | 16 | No |
| DOTUSDT | 84 | RED | 3 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYDXUSDT | 5 | RED | 10 | No |
| DYMUSDT | 55 | RED | 6 | No |
| EDGEUSDT | 84 | RED | 11 | No |
| EGLDUSDT | 80 | RED | 12 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 81 | RED | 8 | No |
| ELICEUSDT | 25 | RED | 4 | No |
| ELSAUSDT | 60 | GREEN | 3 | No |
| ENAUSDT | 84 | RED | 31 | No |
| ENJUSDT | 15 | RED | 29 | No |
| ENSOUSDT | 25 | GREEN | 9 | No |
| ENSUSDT | 49 | RED | 6 | No |
| ERAUSDT | 38 | GREEN | 9 | No |
| ESPUSDT | 24 | GREEN | 19 | No |
| ETCUSDT | 84 | RED | 12 | No |
| ETHFIUSDT | 84 | GREEN | 10 | No |
| ETHUSDT | 83 | GREEN | 33 | No |
| EULUSDT | 70 | RED | 27 | No |
| EVAAUSDT | 84 | RED | 26 | No |
| FARTCOINUSDT | 84 | GREEN | 22 | No |
| FCXUSDT | 10 | GREEN | 2 | No |
| FETUSDT | 84 | GREEN | 11 | No |
| FFUSDT | 84 | RED | 30 | No |
| FIGHTUSDT | 84 | RED | 31 | No |
| FILUSDT | 84 | RED | 24 | No |
| FLOCKUSDT | 10 | GREEN | 3 | No |
| FLOKIUSDT | 68 | GREEN | 17 | No |
| FLUIDUSDT | 35 | GREEN | 25 | No |
| FLUXUSDT | 25 | RED | 4 | No |
| FOGOUSDT | 55 | GREEN | 13 | No |
| FOLKSUSDT | 35 | GREEN | 15 | No |
| FORMUSDT | 47 | RED | 14 | No |
| FRAXUSDT | 84 | GREEN | 31 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 84 | RED | 3 | No |
| GENIUSUSDT | 55 | RED | 4 | No |
| GIGGLEUSDT | 39 | GREEN | 15 | No |
| GMTUSDT | 5 | RED | 5 | No |
| GPSUSDT | 49 | GREEN | 18 | No |
| GRAMUSDT | 84 | RED | 12 | No |
| GRASSUSDT | 84 | RED | 22 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 25 | RED | 14 | No |
| GRVTUSDT | 60 | RED | 21 | No |
| GUSDT | 30 | RED | 9 | No |
| GWEIUSDT | 79 | RED | 4 | No |
| HAEDALUSDT | 50 | RED | 13 | No |
| HBARUSDT | 84 | GREEN | 23 | No |
| HOLOUSDT | 20 | RED | 21 | No |
| HOMEUSDT | 60 | RED | 31 | No |
| HUMAUSDT | 35 | RED | 30 | No |
| HUSDT | 34 | RED | 9 | No |
| HYPERUSDT | 25 | GREEN | 23 | No |
| HYPEUSDT | 83 | RED | 30 | No |
| ICNTUSDT | 84 | RED | 38 | No |
| ICPUSDT | 84 | RED | 13 | No |
| IDOLUSDT | 74 | GREEN | 16 | No |
| IDUSDT | 35 | RED | 13 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 39 | RED | 7 | No |
| INFYUSDT | 15 | RED | 7 | No |
| INITUSDT | 84 | GREEN | 29 | No |
| INJUSDT | 84 | RED | 20 | No |
| INUSDT | 25 | GREEN | 23 | No |
| INXUSDT | 3 | RED | 4 | No |
| IOSTUSDT | 10 | GREEN | 16 | No |
| IOTAUSDT | 10 | GREEN | 16 | No |
| IOTXUSDT | 44 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 70 | GREEN | 17 | No |
| JASMYUSDT | 60 | RED | 12 | No |
| JCTUSDT | 75 | GREEN | 10 | No |
| JOEUSDT | 39 | RED | 11 | No |
| JSTUSDT | 65 | RED | 6 | No |
| JTOUSDT | 84 | RED | 16 | No |
| JUPUSDT | 84 | GREEN | 15 | No |
| KAIAUSDT | 84 | RED | 5 | No |
| KAITOUSDT | 64 | RED | 4 | No |
| KASUSDT | 84 | RED | 10 | No |
| KATUSDT | 30 | GREEN | 14 | No |
| KAVAUSDT | 40 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 59 | GREEN | 11 | No |
| KITEUSDT | 84 | RED | 12 | No |
| KMNOUSDT | 50 | GREEN | 37 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 79 | GREEN | 23 | No |
| LAUSDT | 16 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 84 | GREEN | 9 | No |
| LINKUSDT | 84 | GREEN | 21 | No |
| LISTAUSDT | 55 | RED | 4 | No |
| LITUSDT | 84 | RED | 10 | No |
| LPTUSDT | 35 | GREEN | 11 | No |
| LSKUSDT | 84 | GREEN | 4 | No |
| LTCUSDT | 84 | RED | 21 | No |
| LUMIAUSDT | 44 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 25 | RED | 7 | No |
| LYNUSDT | 1 | GREEN | 31 | No |
| MAGICUSDT | 42 | GREEN | 18 | No |
| MAGMAUSDT | 79 | RED | 31 | No |
| MANAUSDT | 10 | GREEN | 11 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 74 | RED | 9 | No |
| MARSCOINUSDT | 84 | RED | 8 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 64 | GREEN | 4 | No |
| MEMEUSDT | 80 | GREEN | 11 | No |
| METISUSDT | 20 | GREEN | 8 | No |
| METUSDT | 64 | GREEN | 15 | No |
| MEUSDT | 34 | GREEN | 12 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 30 | GREEN | 28 | No |
| MIRAUSDT | 70 | GREEN | 27 | No |
| MMTUSDT | 84 | GREEN | 15 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 84 | GREEN | 11 | No |
| MOODENGUSDT | 8 | GREEN | 12 | No |
| MORPHOUSDT | 84 | GREEN | 9 | No |
| MOVEUSDT | 55 | GREEN | 14 | No |
| MUBARAKUSDT | 79 | RED | 24 | No |
| MUSDT | 34 | RED | 31 | No |
| MYXUSDT | 20 | GREEN | 23 | No |
| NAORISUSDT | 56 | GREEN | 9 | No |
| NEARUSDT | 84 | RED | 36 | No |
| NEMUSDT | 49 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 84 | GREEN | 18 | No |
| NILUSDT | 20 | GREEN | 5 | No |
| NMRUSDT | 43 | RED | 17 | No |
| NOTUSDT | 80 | RED | 24 | No |
| NTSKUSDT | 50 | RED | 4 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 17 | RED | 9 | No |
| ONDOUSDT | 84 | GREEN | 25 | No |
| ONEUSDT | 15 | GREEN | 32 | No |
| ONGUSDT | 10 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 83 | GREEN | 24 | No |
| OPNUSDT | 15 | RED | 22 | No |
| OPUSDT | 84 | RED | 26 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 69 | RED | 5 | No |
| OUSDT | 83 | GREEN | 21 | Yes |
| PARTIUSDT | 54 | RED | 12 | No |
| PBRUSDT | 20 | GREEN | 4 | No |
| PENDLEUSDT | 84 | RED | 19 | No |
| PENGUUSDT | 84 | RED | 24 | No |
| PEOPLEUSDT | 55 | RED | 10 | No |
| PEPEUSDT | 84 | GREEN | 29 | No |
| PHAUSDT | 51 | GREEN | 17 | No |
| PIEVERSEUSDT | 84 | RED | 31 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 84 | RED | 21 | No |
| PIXELUSDT | 30 | GREEN | 2 | No |
| PLUMEUSDT | 64 | GREEN | 21 | No |
| PNUTUSDT | 1 | RED | 28 | No |
| POLUSDT | 84 | RED | 10 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 84 | RED | 24 | Yes |
| POPCATUSDT | 15 | GREEN | 23 | No |
| POWERUSDT | 84 | RED | 26 | No |
| POWRUSDT | 25 | RED | 28 | No |
| PRLUSDT | 45 | RED | 19 | No |
| PROMUSDT | 84 | GREEN | 5 | No |
| PROSUSDT | 59 | RED | 10 | No |
| PROVEUSDT | 25 | RED | 19 | No |
| PUMPUSDT | 84 | RED | 27 | No |
| PYTHUSDT | 84 | GREEN | 5 | No |
| QNTUSDT | 84 | GREEN | 15 | No |
| QUSDT | 66 | GREEN | 13 | No |
| RAREUSDT | 20 | RED | 4 | No |
| RAVEUSDT | 74 | RED | 15 | No |
| RAYUSDT | 84 | RED | 14 | No |
| RECALLUSDT | 40 | GREEN | 21 | No |
| REDUSDT | 50 | RED | 25 | No |
| RENDERUSDT | 84 | RED | 26 | No |
| RESOLVUSDT | 55 | RED | 14 | No |
| REUSDT | 64 | GREEN | 23 | No |
| REZUSDT | 25 | GREEN | 32 | No |
| RIVERUSDT | 84 | GREEN | 29 | No |
| ROBOUSDT | 70 | GREEN | 9 | No |
| RUNEUSDT | 79 | RED | 17 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAFEUSDT | 10 | RED | 9 | No |
| SAHARAUSDT | 40 | GREEN | 29 | No |
| SANDUSDT | 79 | RED | 12 | No |
| SAPIENUSDT | 74 | RED | 3 | No |
| SEIUSDT | 84 | GREEN | 13 | No |
| SENTUSDT | 79 | RED | 23 | No |
| SHELLUSDT | 59 | GREEN | 22 | No |
| SHIBUSDT | 84 | GREEN | 14 | No |
| SIRENUSDT | 65 | RED | 10 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 84 | GREEN | 27 | No |
| SKYUSDT | 75 | RED | 21 | No |
| SLXUSDT | 5 | GREEN | 10 | No |
| SOLUSDT | 83 | RED | 32 | No |
| SOMIUSDT | 55 | RED | 13 | No |
| SONICUSDT | 13 | GREEN | 6 | No |
| SOONUSDT | 40 | GREEN | 5 | No |
| SPACEUSDT | 35 | GREEN | 6 | No |
| SPELLUSDT | 5 | RED | 32 | No |
| SPKUSDT | 57 | RED | 9 | No |
| SPXUSDT | 30 | GREEN | 5 | No |
| SQDUSDT | 10 | RED | 5 | No |
| SSVUSDT | 5 | GREEN | 8 | No |
| STONKUSDT | 80 | RED | 13 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 83 | GREEN | 34 | Yes |
| STXUSDT | 84 | GREEN | 14 | No |
| SUIUSDT | 84 | RED | 32 | No |
| SUPERUSDT | 35 | RED | 16 | No |
| SUSDT | 5 | GREEN | 21 | No |
| SUSHIUSDT | 10 | RED | 8 | No |
| SYNUSDT | 64 | RED | 13 | No |
| SYRUPUSDT | 35 | GREEN | 3 | No |
| TAGUSDT | 49 | GREEN | 5 | No |
| TAIKOUSDT | 39 | RED | 17 | No |
| TAOUSDT | 84 | RED | 33 | No |
| THETAUSDT | 20 | GREEN | 4 | No |
| THEUSDT | 15 | RED | 13 | No |
| TIAUSDT | 84 | RED | 7 | No |
| TLMUSDT | 20 | RED | 9 | No |
| TNSRUSDT | 41 | RED | 12 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 34 | GREEN | 1 | No |
| TRBUSDT | 71 | GREEN | 7 | No |
| TRIAUSDT | 20 | GREEN | 31 | No |
| TRUMPUSDT | 84 | GREEN | 15 | No |
| TRUSTUSDT | 84 | RED | 30 | No |
| TRXUSDT | 84 | GREEN | 12 | No |
| TURBOUSDT | 10 | GREEN | 23 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 55 | RED | 6 | No |
| UBUSDT | 39 | RED | 19 | No |
| UMAUSDT | 15 | GREEN | 7 | No |
| UNITASUSDT | 74 | GREEN | 10 | No |
| UNIUSDT | 84 | RED | 29 | No |
| USDJPYUSDT | 40 | GREEN | 5 | No |
| USELESSUSDT | 84 | GREEN | 23 | No |
| USUALUSDT | 30 | GREEN | 8 | No |
| USUSDT | 15 | GREEN | 29 | No |
| VANAUSDT | 60 | RED | 8 | No |
| VELVETUSDT | 25 | RED | 33 | No |
| VETUSDT | 70 | RED | 6 | No |
| VIRTUALUSDT | 84 | GREEN | 14 | No |
| VTHOUSDT | 55 | GREEN | 12 | No |
| VVVUSDT | 84 | GREEN | 23 | No |
| WAXPUSDT | 10 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 51 | RED | 11 | No |
| WIFUSDT | 84 | RED | 16 | No |
| WLDUSDT | 84 | GREEN | 26 | No |
| WLFIUSDT | 84 | GREEN | 7 | No |
| WOOUSDT | 30 | RED | 18 | No |
| WUSDT | 85 | RED | 21 | No |
| XAIUSDT | 20 | RED | 24 | No |
| XANUSDT | 35 | RED | 11 | No |
| XLMUSDT | 84 | RED | 23 | No |
| XMRUSDT | 84 | RED | 14 | No |
| XPINUSDT | 10 | GREEN | 12 | No |
| XPLUSDT | 84 | GREEN | 14 | No |
| XRPUSDT | 83 | RED | 28 | No |
| XTZUSDT | 45 | RED | 27 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 20 | RED | 10 | No |
| ZAMAUSDT | 59 | RED | 21 | No |
| ZBTUSDT | 30 | RED | 2 | No |
| ZECUSDT | 83 | GREEN | 32 | No |
| ZENUSDT | 60 | RED | 15 | No |
| ZESTUSDT | 35 | RED | 10 | No |
| ZETAUSDT | 84 | GREEN | 12 | No |
| ZILUSDT | 75 | GREEN | 10 | No |
| ZKCUSDT | 20 | RED | 4 | No |
| ZKPUSDT | 15 | GREEN | 5 | No |
| ZKUSDT | 84 | RED | 18 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 84 | RED | 27 | No |
| ZRXUSDT | 10 | GREEN | 27 | No |
| 牛来USDT | 74 | GREEN | 13 | No |
| 龙虾USDT | 79 | RED | 18 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4893 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 16 | 1600 |
| $100m+ 24h futures turnover | 5 | 500 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5652; negative outcomes: 16388; flat: 0
- Win rate among scored outcomes: 25.6%
- Gross positive outcomes: 18887.149554 USDT
- Gross negative outcomes: 51901.061435 USDT
- Total estimated net after trading fees: -33013.911881 USDT
- Profit factor (gross gains / gross losses): 0.364
- Average winning outcome: 3.341675 USDT
- Average losing outcome: -3.167016 USDT
- Mean estimated net result: -26.39 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2913 | 598 | 2315 | -36.77 |
| breakout | 3588 | 1032 | 2556 | -21.29 |
| ema_volume | 15539 | 4022 | 11517 | -25.62 |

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
