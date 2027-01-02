# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2027-01-01T01:45:37.272592+00:00
- Session ended UTC: not recorded
- Collector cycles: 293
- Distinct symbols observed: 225
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2523
- Watch-only RSI conditions (no entry): 4060
- Two-snapshot order-book shadow outcomes: 23417
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 52
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 811
- Breakout-based trend starts found: 12675 (LONG: 6298; SHORT: 6377)
- Average direction-matching candle share in first hour: 27.3%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 811
- Complete trend events with early-window measurements: 12675

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12675 | 41.3% | 5982/12675 (47.2%) | 0.0738% |
| 10 | 12675 | 33.9% | 6033/12675 (47.6%) | 0.0727% |
| 15 | 12675 | 31.2% | 6036/12675 (47.6%) | 0.0739% |
| 20 | 12675 | 30.0% | 6056/12675 (47.8%) | 0.0578% |
| 30 | 12675 | 28.6% | 6123/12675 (48.3%) | 0.0625% |
| 60 | 12675 | 27.3% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 203
- LONG/SHORT ignition candidates (score at least 4/7): 37
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| INITUSDT | LONG | 8 / 7 | IGNITION_CANDIDATE | 0.4861% | 0.5936% | 0.6994% | 1.966x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| HOMEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.3674% | 5.0875% | 3.8319% | 2.314x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZAMAUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.7861% | -0.6515% | 0.2351% | 2.324x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2357% | 0.3052% | 0.3946% | 1.353x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ENJUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -1.2958% | -2.1776% | -1.5611% | 10.201x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| APTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3947% | 0.5601% | 0.1076% | 0.727x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| REDUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -2.5591% | -1.9802% | -1.9884% | 2.152x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| TIAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5085% | 0.9791% | 0.091% | 1.78x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SENTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1686% | -0.3785% | -0.3532% | 0.721x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| MOVEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3739% | 0.3739% | -0.0288% | 14.707x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| POWERUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3232% | 0.863% | 0.6135% | 0.1x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4421% | 0.9352% | 0.5833% | 0.252x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MONUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.8046% | -1.5964% | -0.3476% | 2.54x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| WUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3432% | 0.2056% | -0.2478% | 1.956x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| RENDERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1996% | 0.2311% | 0.0132% | 1.623x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3138% | 0.3138% | 0.3529% | 23.717x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZENUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3122% | 0.5692% | 0.2502% | 2.501x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7022% | 0.9859% | 0.5465% | 1.758x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EULUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.0155% | 0.1865% | 0.2727% | 2.949x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GENIUSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.444% | -0.4636% | -0.2121% | 4.819x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| BERAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3049% | 0.458% | -0.4062% | 0.141x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| AKTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6057% | 0.9726% | 0.4563% | 12.07x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1787% | 0.3551% | 0.3215% | 4.77x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| POPCATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4613% | 0.4944% | 0.416% | 0.312x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| USUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -2.0755% | -2.0015% | -1.9216% | 3.25x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| RIVERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1046% | 1.5726% | 1.2847% | 1.229x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| C98USDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -1.2937% | -0.7802% | 0.9457% | 4.706x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ONDOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4511% | 0.3757% | -0.4291% | 2.126x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| UNIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.152% | 0.239% | -0.0488% | 1.931x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| TURBOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -3.6207% | -6.2081% | -3.6124% | 1.208x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| XLMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3009% | 0.3301% | 0.2464% | 11.682x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -2.6504% | -2.1838% | -0.0483% | 6.339x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| QNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0746% | 1.3688% | 1.1733% | 2.054x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2582% | 0.2582% | 0.2468% | 1.348x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUMPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0286% | 0.3297% | 0.384% | 1.854x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| OPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1328% | 0.1661% | -0.0964% | 12.273x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| PONSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4899% | 0.3971% | -0.3229% | 0.791x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| KMNOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3358% | 0.3919% | 0.5074% | 0.744x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MARSCOINUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5211% | -0.4938% | -0.1298% | 1.53x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| GWEIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1399% | 0.3514% | 0.5957% | 2.21x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000000MOGUSDT | 18 | GREEN | 2 | No |
| 1000BONKUSDT | 83 | RED | 4 | No |
| 1000SATSUSDT | 34 | GREEN | 3 | No |
| 1000XECUSDT | 10 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 10 | GREEN | 16 | No |
| 1MCHEEMSUSDT | 5 | GREEN | 24 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 83 | RED | 29 | Yes |
| ACHUSDT | 25 | GREEN | 6 | No |
| ACTUSDT | 18 | GREEN | 18 | No |
| ACUUSDT | 15 | GREEN | 21 | Yes |
| ADAUSDT | 83 | RED | 15 | No |
| AEONUSDT | 41 | GREEN | 8 | No |
| AEROUSDT | 83 | RED | 9 | No |
| AEVOUSDT | 30 | GREEN | 12 | No |
| AIOUSDT | 30 | RED | 13 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 84 | RED | 18 | No |
| AKTUSDT | 20 | RED | 9 | No |
| ALGOUSDT | 83 | GREEN | 27 | No |
| ALLOUSDT | 83 | RED | 13 | No |
| ALTUSDT | 10 | RED | 8 | No |
| AMDLUSDT | 44 | RED | 9 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 15 | RED | 10 | No |
| API3USDT | 12 | RED | 10 | No |
| APRUSDT | 75 | GREEN | 10 | No |
| APTUSDT | 83 | RED | 21 | No |
| ARBUSDT | 83 | RED | 33 | No |
| ARCUSDT | 15 | RED | 6 | No |
| ARIAUSDT | 34 | RED | 17 | No |
| ARKMUSDT | 15 | RED | 16 | No |
| ARKUSDT | 23 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 16 | GREEN | 2 | No |
| ARUSDT | 82 | RED | 7 | No |
| ARXUSDT | 75 | GREEN | 23 | No |
| ASTERUSDT | 83 | RED | 7 | No |
| ASTRUSDT | 5 | GREEN | 9 | No |
| ATHUSDT | 25 | GREEN | 14 | No |
| ATOMUSDT | 83 | GREEN | 21 | No |
| ATUSDT | 83 | RED | 8 | No |
| AUCTIONUSDT | 20 | GREEN | 2 | No |
| AVAXUSDT | 83 | RED | 21 | No |
| AVNTUSDT | 25 | GREEN | 16 | No |
| AWEUSDT | 23 | GREEN | 11 | No |
| AXISUSDT | 75 | RED | 29 | No |
| AXLUSDT | 18 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| B2USDT | 50 | RED | 15 | No |
| BABYUSDT | 39 | GREEN | 8 | No |
| BANANAS31USDT | 10 | RED | 4 | No |
| BANANAUSDT | 25 | GREEN | 36 | No |
| BANKUSDT | 83 | GREEN | 26 | No |
| BANUSDT | 65 | RED | 34 | No |
| BARDUSDT | 83 | GREEN | 27 | No |
| BASEDUSDT | 83 | GREEN | 8 | No |
| BATUSDT | 64 | GREEN | 12 | No |
| BBUSDT | 10 | GREEN | 10 | No |
| BCHUSDT | 83 | GREEN | 21 | No |
| BEAMUSDT | 73 | GREEN | 6 | No |
| BEATUSDT | 78 | RED | 27 | No |
| BERAUSDT | 60 | GREEN | 23 | No |
| BGBUSDT | 83 | RED | 4 | No |
| BICOUSDT | 15 | GREEN | 28 | No |
| BIGTIMEUSDT | 60 | GREEN | 17 | No |
| BILLUSDT | 74 | GREEN | 20 | No |
| BIOUSDT | 70 | RED | 19 | No |
| BIRBUSDT | 83 | GREEN | 9 | No |
| BLESSUSDT | 83 | GREEN | 26 | No |
| BLURUSDT | 25 | GREEN | 31 | No |
| BNBUSDT | 83 | GREEN | 28 | No |
| BOMEUSDT | 45 | GREEN | 25 | No |
| BREVUSDT | 45 | GREEN | 5 | No |
| BRUSDT | 62 | GREEN | 4 | No |
| BSBUSDT | 64 | RED | 11 | No |
| BSVUSDT | 30 | GREEN | 3 | No |
| BTCUSDT | 83 | GREEN | 33 | No |
| BTWUSDT | 83 | GREEN | 31 | No |
| C98USDT | 10 | RED | 30 | No |
| CAKEUSDT | 12 | RED | 4 | No |
| CAPUSDT | 83 | RED | 21 | Yes |
| CARVUSDT | 5 | RED | 9 | No |
| CATIUSDT | 45 | GREEN | 5 | No |
| CCUSDT | 53 | RED | 25 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CETUSUSDT | 20 | GREEN | 14 | No |
| CFGUSDT | 83 | GREEN | 19 | No |
| CFXUSDT | 78 | GREEN | 16 | No |
| CHILLGUYUSDT | 5 | RED | 10 | No |
| CHIPUSDT | 83 | RED | 12 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 83 | RED | 13 | No |
| CLSUSDT | 30 | RED | 8 | No |
| COAIUSDT | 20 | RED | 5 | No |
| COMPUSDT | 55 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 30 | RED | 21 | No |
| CPUSDT | 35 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 49 | RED | 8 | No |
| CRVUSDT | 83 | GREEN | 11 | No |
| CTRUSDT | 30 | GREEN | 3 | No |
| CTUSDT | 83 | RED | 7 | No |
| CUSDT | 5 | GREEN | 6 | No |
| CVCUSDT | 15 | GREEN | 27 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 73 | GREEN | 9 | No |
| DASHUSDT | 83 | RED | 16 | No |
| DATAUSDT | 38 | GREEN | 6 | No |
| DEEPUSDT | 5 | RED | 6 | No |
| DEXEUSDT | 23 | GREEN | 7 | No |
| DGAIUSDT | 30 | RED | 8 | No |
| DIAUSDT | 45 | RED | 16 | No |
| DOGEUSDT | 83 | RED | 27 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 15 | RED | 8 | No |
| DOSUSDT | 57 | RED | 5 | No |
| DOTUSDT | 83 | RED | 3 | No |
| DRIFTUSDT | 15 | RED | 6 | No |
| DYDXUSDT | 5 | RED | 10 | No |
| DYMUSDT | 55 | RED | 6 | No |
| EDGEUSDT | 83 | RED | 11 | No |
| EGLDUSDT | 80 | RED | 12 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 81 | RED | 8 | No |
| ELICEUSDT | 25 | RED | 4 | No |
| ELSAUSDT | 59 | GREEN | 3 | No |
| ENAUSDT | 83 | RED | 31 | No |
| ENJUSDT | 15 | RED | 29 | No |
| ENSOUSDT | 25 | GREEN | 9 | No |
| ENSUSDT | 48 | RED | 6 | No |
| ERAUSDT | 37 | GREEN | 9 | No |
| ESPUSDT | 24 | GREEN | 19 | No |
| ETCUSDT | 83 | RED | 12 | No |
| ETHFIUSDT | 83 | GREEN | 10 | No |
| ETHUSDT | 83 | GREEN | 33 | No |
| EULUSDT | 70 | RED | 27 | No |
| EVAAUSDT | 83 | RED | 26 | No |
| FARTCOINUSDT | 83 | GREEN | 22 | No |
| FCXUSDT | 10 | GREEN | 2 | No |
| FETUSDT | 83 | GREEN | 11 | No |
| FFUSDT | 83 | RED | 30 | No |
| FIGHTUSDT | 83 | RED | 31 | No |
| FILUSDT | 83 | RED | 24 | No |
| FLOCKUSDT | 10 | GREEN | 3 | No |
| FLOKIUSDT | 72 | RED | 24 | No |
| FLUIDUSDT | 35 | GREEN | 25 | No |
| FLUXUSDT | 25 | RED | 4 | No |
| FOGOUSDT | 60 | GREEN | 21 | No |
| FOLKSUSDT | 35 | GREEN | 15 | No |
| FORMUSDT | 47 | RED | 14 | No |
| FRAXUSDT | 83 | GREEN | 31 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 83 | RED | 3 | No |
| GENIUSUSDT | 60 | RED | 13 | No |
| GIGGLEUSDT | 38 | GREEN | 15 | No |
| GMTUSDT | 5 | RED | 5 | No |
| GPSUSDT | 48 | GREEN | 18 | No |
| GRAMUSDT | 83 | RED | 12 | No |
| GRASSUSDT | 83 | RED | 22 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 25 | RED | 14 | No |
| GRVTUSDT | 60 | RED | 21 | No |
| GUSDT | 30 | RED | 9 | No |
| GWEIUSDT | 78 | RED | 4 | No |
| HAEDALUSDT | 50 | RED | 13 | No |
| HBARUSDT | 83 | GREEN | 23 | No |
| HOLOUSDT | 20 | RED | 21 | No |
| HOMEUSDT | 60 | RED | 31 | No |
| HUMAUSDT | 35 | RED | 30 | No |
| HUSDT | 33 | RED | 9 | No |
| HYPERUSDT | 25 | GREEN | 23 | No |
| HYPEUSDT | 83 | RED | 30 | No |
| ICNTUSDT | 83 | RED | 38 | No |
| ICPUSDT | 83 | RED | 13 | No |
| IDOLUSDT | 73 | GREEN | 16 | No |
| IDUSDT | 35 | RED | 13 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 39 | RED | 7 | No |
| INFYUSDT | 15 | RED | 7 | No |
| INITUSDT | 83 | GREEN | 29 | No |
| INJUSDT | 83 | RED | 20 | No |
| INUSDT | 25 | GREEN | 23 | No |
| INXUSDT | 3 | RED | 4 | No |
| IOSTUSDT | 10 | GREEN | 16 | No |
| IOTAUSDT | 10 | GREEN | 16 | No |
| IOTXUSDT | 43 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 70 | GREEN | 17 | No |
| JASMYUSDT | 65 | GREEN | 15 | No |
| JCTUSDT | 75 | GREEN | 10 | No |
| JOEUSDT | 38 | RED | 11 | No |
| JSTUSDT | 65 | RED | 6 | No |
| JTOUSDT | 83 | RED | 16 | No |
| JUPUSDT | 83 | GREEN | 15 | No |
| KAIAUSDT | 83 | RED | 5 | No |
| KAITOUSDT | 63 | RED | 4 | No |
| KASUSDT | 83 | RED | 10 | No |
| KATUSDT | 30 | GREEN | 14 | No |
| KAVAUSDT | 40 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 59 | GREEN | 11 | No |
| KITEUSDT | 83 | RED | 12 | No |
| KMNOUSDT | 50 | GREEN | 37 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 78 | GREEN | 23 | No |
| LAUSDT | 15 | GREEN | 13 | No |
| LAYERUSDT | 20 | GREEN | 19 | No |
| LDOUSDT | 83 | GREEN | 9 | No |
| LINKUSDT | 83 | GREEN | 21 | No |
| LISTAUSDT | 55 | RED | 4 | No |
| LITUSDT | 83 | RED | 10 | No |
| LPTUSDT | 35 | GREEN | 11 | No |
| LQTYUSDT | 1 | GREEN | 10 | No |
| LSKUSDT | 83 | GREEN | 4 | No |
| LTCUSDT | 83 | RED | 21 | No |
| LUMIAUSDT | 43 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 25 | RED | 7 | No |
| MAGICUSDT | 41 | GREEN | 18 | No |
| MAGMAUSDT | 78 | RED | 31 | No |
| MANAUSDT | 10 | GREEN | 11 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 78 | GREEN | 24 | No |
| MARSCOINUSDT | 83 | RED | 8 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 64 | GREEN | 4 | No |
| MEMEUSDT | 79 | GREEN | 11 | No |
| METISUSDT | 20 | GREEN | 8 | No |
| METUSDT | 63 | GREEN | 15 | No |
| MEUSDT | 33 | GREEN | 12 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 30 | GREEN | 28 | No |
| MIRAUSDT | 69 | GREEN | 27 | No |
| MMTUSDT | 83 | GREEN | 15 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 83 | GREEN | 11 | No |
| MOODENGUSDT | 8 | GREEN | 12 | No |
| MORPHOUSDT | 83 | GREEN | 9 | No |
| MOVEUSDT | 55 | GREEN | 14 | No |
| MUBARAKUSDT | 78 | RED | 24 | No |
| MUSDT | 34 | RED | 31 | No |
| MYXUSDT | 20 | GREEN | 23 | No |
| NAORISUSDT | 56 | GREEN | 9 | No |
| NEARUSDT | 83 | RED | 36 | No |
| NEMUSDT | 49 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 83 | GREEN | 18 | No |
| NILUSDT | 20 | GREEN | 5 | No |
| NMRUSDT | 43 | RED | 17 | No |
| NOTUSDT | 80 | RED | 24 | No |
| NTSKUSDT | 50 | RED | 4 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 17 | RED | 9 | No |
| ONDOUSDT | 83 | GREEN | 25 | No |
| ONEUSDT | 15 | GREEN | 32 | No |
| ONGUSDT | 10 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 82 | GREEN | 24 | No |
| OPNUSDT | 15 | RED | 22 | No |
| OPUSDT | 83 | RED | 26 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 68 | RED | 5 | No |
| OUSDT | 83 | GREEN | 21 | Yes |
| PARTIUSDT | 54 | RED | 12 | No |
| PBRUSDT | 20 | GREEN | 4 | No |
| PENDLEUSDT | 83 | RED | 19 | No |
| PENGUUSDT | 83 | RED | 24 | No |
| PEOPLEUSDT | 55 | RED | 10 | No |
| PEPEUSDT | 83 | GREEN | 29 | No |
| PHAUSDT | 51 | GREEN | 17 | No |
| PIEVERSEUSDT | 83 | RED | 31 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 83 | RED | 21 | No |
| PIXELUSDT | 30 | GREEN | 2 | No |
| PLUMEUSDT | 69 | GREEN | 11 | No |
| POLUSDT | 84 | RED | 10 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 83 | RED | 24 | Yes |
| POPCATUSDT | 15 | GREEN | 23 | No |
| POWERUSDT | 83 | RED | 26 | No |
| POWRUSDT | 25 | RED | 28 | No |
| PRLUSDT | 45 | RED | 19 | No |
| PROMUSDT | 83 | GREEN | 5 | No |
| PROSUSDT | 58 | RED | 10 | No |
| PROVEUSDT | 25 | RED | 19 | No |
| PUMPUSDT | 83 | RED | 27 | No |
| PYTHUSDT | 83 | GREEN | 5 | No |
| QNTUSDT | 83 | GREEN | 15 | No |
| QUSDT | 66 | GREEN | 13 | No |
| RAREUSDT | 19 | RED | 4 | No |
| RAVEUSDT | 73 | RED | 15 | No |
| RAYUSDT | 84 | RED | 14 | No |
| RECALLUSDT | 45 | GREEN | 7 | No |
| REDUSDT | 50 | RED | 25 | No |
| RENDERUSDT | 83 | RED | 26 | No |
| RESOLVUSDT | 60 | RED | 19 | No |
| REUSDT | 63 | GREEN | 23 | No |
| REZUSDT | 25 | GREEN | 32 | No |
| RIVERUSDT | 83 | GREEN | 29 | No |
| ROBOUSDT | 70 | GREEN | 9 | No |
| RUNEUSDT | 84 | GREEN | 20 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAFEUSDT | 10 | RED | 9 | No |
| SAHARAUSDT | 40 | GREEN | 29 | No |
| SANDUSDT | 78 | RED | 12 | No |
| SAPIENUSDT | 73 | RED | 3 | No |
| SEIUSDT | 83 | GREEN | 13 | No |
| SENTUSDT | 78 | RED | 23 | No |
| SHELLUSDT | 58 | GREEN | 22 | No |
| SHIBUSDT | 83 | GREEN | 14 | No |
| SIRENUSDT | 65 | RED | 10 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 83 | GREEN | 27 | No |
| SKYUSDT | 80 | RED | 15 | No |
| SLXUSDT | 5 | GREEN | 10 | No |
| SOLUSDT | 83 | RED | 32 | No |
| SOMIUSDT | 55 | RED | 13 | No |
| SONICUSDT | 13 | GREEN | 6 | No |
| SOONUSDT | 45 | RED | 6 | No |
| SPACEUSDT | 40 | RED | 19 | No |
| SPELLUSDT | 5 | RED | 32 | No |
| SPKUSDT | 57 | RED | 9 | No |
| SPXUSDT | 35 | RED | 7 | No |
| SQDUSDT | 10 | RED | 5 | No |
| SSVUSDT | 5 | GREEN | 8 | No |
| STONKUSDT | 80 | RED | 13 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 83 | GREEN | 34 | Yes |
| STXUSDT | 84 | GREEN | 14 | No |
| SUIUSDT | 83 | RED | 32 | No |
| SUPERUSDT | 35 | RED | 16 | No |
| SUSDT | 5 | GREEN | 21 | No |
| SUSHIUSDT | 10 | RED | 8 | No |
| SYNUSDT | 63 | RED | 13 | No |
| SYRUPUSDT | 40 | GREEN | 5 | No |
| TAGUSDT | 53 | GREEN | 8 | No |
| TAIKOUSDT | 38 | RED | 17 | No |
| TAOUSDT | 83 | RED | 33 | No |
| THETAUSDT | 20 | GREEN | 4 | No |
| THEUSDT | 15 | RED | 13 | No |
| TIAUSDT | 83 | RED | 7 | No |
| TLMUSDT | 25 | GREEN | 27 | No |
| TNSRUSDT | 41 | RED | 12 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 34 | GREEN | 1 | No |
| TRBUSDT | 70 | GREEN | 7 | No |
| TRIAUSDT | 20 | GREEN | 31 | No |
| TRUMPUSDT | 83 | GREEN | 15 | No |
| TRUSTUSDT | 83 | RED | 30 | No |
| TRXUSDT | 83 | GREEN | 12 | No |
| TURBOUSDT | 10 | GREEN | 23 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 55 | RED | 6 | No |
| UBUSDT | 43 | GREEN | 30 | No |
| UMAUSDT | 15 | GREEN | 7 | No |
| UNITASUSDT | 74 | GREEN | 10 | No |
| UNIUSDT | 83 | RED | 29 | No |
| USDJPYUSDT | 39 | GREEN | 5 | No |
| USELESSUSDT | 83 | GREEN | 23 | No |
| USUALUSDT | 30 | GREEN | 8 | No |
| USUSDT | 15 | GREEN | 29 | No |
| VANAUSDT | 60 | RED | 8 | No |
| VELVETUSDT | 25 | RED | 33 | No |
| VETUSDT | 70 | RED | 6 | No |
| VIRTUALUSDT | 83 | GREEN | 14 | No |
| VTHOUSDT | 55 | GREEN | 12 | No |
| VVVUSDT | 83 | GREEN | 23 | No |
| WAXPUSDT | 10 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 51 | RED | 11 | No |
| WIFUSDT | 83 | RED | 16 | No |
| WLDUSDT | 83 | GREEN | 26 | No |
| WLFIUSDT | 83 | GREEN | 7 | No |
| WOOUSDT | 30 | RED | 18 | No |
| WUSDT | 85 | RED | 21 | No |
| XAIUSDT | 20 | RED | 24 | No |
| XANUSDT | 35 | RED | 11 | No |
| XLMUSDT | 83 | RED | 23 | No |
| XMRUSDT | 83 | RED | 14 | No |
| XPINUSDT | 10 | GREEN | 12 | No |
| XPLUSDT | 83 | GREEN | 14 | No |
| XRPUSDT | 83 | RED | 28 | No |
| XTZUSDT | 45 | RED | 27 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 20 | RED | 10 | No |
| ZAMAUSDT | 58 | RED | 21 | No |
| ZBTUSDT | 30 | RED | 2 | No |
| ZECUSDT | 83 | GREEN | 32 | No |
| ZENUSDT | 60 | RED | 15 | No |
| ZESTUSDT | 34 | RED | 10 | No |
| ZETAUSDT | 83 | GREEN | 12 | No |
| ZILUSDT | 75 | GREEN | 10 | No |
| ZKCUSDT | 20 | RED | 4 | No |
| ZKPUSDT | 15 | GREEN | 5 | No |
| ZKUSDT | 83 | RED | 18 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 83 | RED | 27 | No |
| ZRXUSDT | 10 | GREEN | 27 | No |
| 牛来USDT | 74 | GREEN | 13 | No |
| 龙虾USDT | 78 | RED | 18 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4411 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 16 | 1600 |
| $100m+ 24h futures turnover | 5 | 500 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7650; negative outcomes: 15767; flat: 0
- Win rate among scored outcomes: 32.7%
- Gross positive outcomes: 31035.115500 USDT
- Gross negative outcomes: 63913.394265 USDT
- Total estimated net after trading fees: -32878.278765 USDT
- Profit factor (gross gains / gross losses): 0.486
- Average winning outcome: 4.056878 USDT
- Average losing outcome: -4.053618 USDT
- Mean estimated net result: -24.50 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3231 | 1323 | 1908 | -1.45 |
| breakout | 2121 | 414 | 1707 | -55.19 |
| ema_volume | 18065 | 5913 | 12152 | -25.02 |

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
