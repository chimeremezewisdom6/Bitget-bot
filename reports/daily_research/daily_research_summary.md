# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-15T16:26:47.472192+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 342
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2756
- Watch-only RSI conditions (no entry): 4491
- Two-snapshot order-book shadow outcomes: 22753
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 9498
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 817
- Breakout-based trend starts found: 12688 (LONG: 6029; SHORT: 6659)
- Average direction-matching candle share in first hour: 26.4%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 817
- Complete trend events with early-window measurements: 12688

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12688 | 41.1% | 5976/12688 (47.1%) | -0.0158% |
| 10 | 12688 | 33.1% | 6075/12688 (47.9%) | -0.0108% |
| 15 | 12688 | 30.4% | 6047/12688 (47.7%) | -0.0103% |
| 20 | 12688 | 29.1% | 5973/12688 (47.1%) | -0.0111% |
| 30 | 12688 | 27.7% | 5919/12688 (46.7%) | -0.0113% |
| 60 | 12688 | 26.4% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 267
- LONG/SHORT ignition candidates (score at least 4/7): 42
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| KITEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5385% | 0.6042% | -0.2468% | 2.873x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ZBTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.35% | 0.7649% | 0.8406% | 2.395x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.469% | 0.7949% | 0.9408% | 1.973x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SHIBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.127% | 0.2543% | 0.9047% | 3.26x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| POWRUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4535% | -0.3028% | -0.433% | 21.109x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| VIRTUALUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1205% | 0.4837% | 0.5099% | 7.365x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LDOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2729% | 0.6024% | 0.4131% | 2.544x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1016% | 0.6373% | 0.6299% | 2.468x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SOLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1262% | 0.5922% | 0.6576% | 1.89x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3216% | 1.0291% | 1.9072% | 2.72x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| UNIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2089% | 0.235% | 0.6696% | 2.184x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1741% | 0.6122% | 0.4077% | 2.366x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8307% | 2.3249% | 2.5895% | 1.716x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| API3USDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1335% | -0.2001% | -0.0667% | 5.095x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| FLOCKUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5707% | -0.3676% | -0.4897% | 4.285x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| FFUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5004% | 0.9495% | 1.2102% | 0.115x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.77% | 1.2573% | 1.0766% | 2.084x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BSBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4393% | 0.3037% | 0.7105% | 2.785x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MANTRAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5993% | 2.3628% | 1.7835% | 0.857x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ASTERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4166% | 0.705% | 0.5167% | 1.991x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SANDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.189% | 0.3408% | 0.2594% | 1.408x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MORPHOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.22% | 0.283% | 0.496% | 25.703x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NIGHTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3742% | -0.4888% | -2.7874% | 39.83x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| HYPEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.285% | 0.6572% | 0.7383% | 0.641x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5645% | -1.6179% | -1.9085% | 1.517x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| DOGEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.067% | 0.5394% | 0.6788% | 3.191x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2597% | 0.5208% | 0.8315% | 0.759x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0578% | 0.3504% | 0.4878% | 2.199x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| APTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2155% | 0.2464% | 0.3496% | 2.253x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.187% | 0.7792% | 0.3652% | 1.363x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1631% | 0.7108% | 0.9928% | 2.688x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ALLOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.19% | -0.2181% | 0.3415% | 0.11x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MOVRUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3622% | -2.7635% | -7.7463% | 2.638x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| ARKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -3.0877% | -3.6288% | 1.3364% | 1.987x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| XPLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8457% | 0.7605% | 1.4791% | 0.361x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| WETUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3616% | -0.4271% | -0.4419% | 2.79x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ERAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.151% | -0.6441% | 1.5484% | 0.347x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2604% | 0.2082% | -0.1372% | 2.091x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| EIGENUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.638% | 0.638% | 0.8566% | 0.869x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4633% | -0.3974% | 0.1625% | 2.366x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ARTYUSDT | SHORT | 2026-12-15 01:00 | 13 | 44 | 3 | 44 / 60 | 73.33% | 10.8874%
| ACTUSDT | LONG | 2026-12-11 05:03 | 43 | 16 | 1 | 43 / 60 | 71.67% | 6.1173%
| INITUSDT | LONG | 2026-12-13 13:39 | 41 | 19 | 0 | 41 / 60 | 68.33% | 18.1201%
| BTWUSDT | SHORT | 2026-12-13 21:09 | 19 | 41 | 0 | 41 / 60 | 68.33% | 3.9293%
| DOODUSDT | LONG | 2026-12-12 09:05 | 40 | 18 | 2 | 40 / 60 | 66.67% | 9.2671%
| BTWUSDT | LONG | 2026-12-12 09:30 | 40 | 20 | 0 | 40 / 60 | 66.67% | 10.7805%
| POWERUSDT | LONG | 2026-12-12 10:58 | 40 | 20 | 0 | 40 / 60 | 66.67% | 8.1785%
| DOODUSDT | LONG | 2026-12-12 09:05 | 40 | 18 | 2 | 40 / 60 | 66.67% | 9.2671%
| ARIAUSDT | SHORT | 2026-12-12 17:28 | 17 | 40 | 3 | 40 / 60 | 66.67% | 3.5372%
| INITUSDT | SHORT | 2026-12-14 02:44 | 20 | 40 | 0 | 40 / 60 | 66.67% | 16.2409%
| STRKUSDT | LONG | 2026-12-14 02:07 | 40 | 20 | 0 | 40 / 60 | 66.67% | 4.5535%
| SKYAIUSDT | LONG | 2026-12-13 14:25 | 40 | 19 | 1 | 40 / 60 | 66.67% | 9.5991%
| BRUSDT | LONG | 2026-12-14 17:50 | 40 | 20 | 0 | 40 / 60 | 66.67% | 11.1666%
| ACTUSDT | SHORT | 2026-12-11 08:18 | 19 | 39 | 2 | 39 / 60 | 65.0% | 6.5979%
| TNSRUSDT | LONG | 2026-12-13 00:04 | 39 | 18 | 3 | 39 / 60 | 65.0% | 21.2102%
| INITUSDT | LONG | 2026-12-13 11:12 | 39 | 20 | 1 | 39 / 60 | 65.0% | 4.1267%
| POWERUSDT | LONG | 2026-12-15 09:45 | 39 | 20 | 1 | 39 / 60 | 65.0% | 2.9797%
| MARSCOINUSDT | LONG | 2026-12-11 10:45 | 38 | 19 | 3 | 38 / 60 | 63.33% | 13.9024%
| ALLOUSDT | LONG | 2026-12-11 10:02 | 38 | 18 | 4 | 38 / 60 | 63.33% | 2.6582%
| ELSAUSDT | LONG | 2026-12-11 08:36 | 38 | 19 | 3 | 38 / 60 | 63.33% | 4.3356%
| PIEVERSEUSDT | SHORT | 2026-12-12 11:04 | 21 | 38 | 1 | 38 / 60 | 63.33% | 2.5983%
| SKYAIUSDT | LONG | 2026-12-12 09:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 4.7373%
| KITEUSDT | SHORT | 2026-12-12 03:16 | 21 | 38 | 1 | 38 / 60 | 63.33% | 10.2006%
| INITUSDT | LONG | 2026-12-12 17:56 | 38 | 20 | 2 | 38 / 60 | 63.33% | 3.7847%
| BTCUSDT | SHORT | 2026-12-14 03:20 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3155%
| INITUSDT | SHORT | 2026-12-14 01:08 | 22 | 38 | 0 | 38 / 60 | 63.33% | 6.7659%
| SKYAIUSDT | SHORT | 2026-12-13 07:33 | 20 | 38 | 2 | 38 / 60 | 63.33% | 4.3586%
| BRUSDT | LONG | 2026-12-14 16:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 2.3783%
| STRKUSDT | LONG | 2026-12-14 17:41 | 38 | 21 | 1 | 38 / 60 | 63.33% | 5.082%
| FIGHTUSDT | LONG | 2026-12-14 21:08 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.8057%
| ARBUSDT | SHORT | 2026-12-14 22:09 | 19 | 38 | 3 | 38 / 60 | 63.33% | 3.3361%
| IDOLUSDT | SHORT | 2026-12-15 13:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 7.4126%
| USELESSUSDT | LONG | 2026-12-15 08:39 | 38 | 17 | 5 | 38 / 60 | 63.33% | 5.5979%
| OPNUSDT | LONG | 2026-12-11 08:07 | 37 | 15 | 8 | 37 / 60 | 61.67% | 8.2413%
| UBUSDT | SHORT | 2026-12-12 05:39 | 22 | 37 | 1 | 37 / 60 | 61.67% | 10.881%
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
| LABUSDT | LONG | 2026-12-11 09:46 | 35 | 20 | 5 | 35 / 60 | 58.33% | 1.7992%
| ARIAUSDT | LONG | 2026-12-11 10:10 | 35 | 24 | 1 | 35 / 60 | 58.33% | -1.3353%
| OPNUSDT | LONG | 2026-12-11 16:00 | 35 | 22 | 3 | 35 / 60 | 58.33% | 2.7382%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 9 | GREEN | 10 | No |
| 1000BONKUSDT | 44 | GREEN | 11 | No |
| 1000SATSUSDT | 34 | RED | 13 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 44 | GREEN | 28 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 32 | RED | 29 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 44 | GREEN | 22 | No |
| AEONUSDT | 20 | GREEN | 3 | No |
| AEROUSDT | 44 | RED | 27 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 44 | RED | 28 | No |
| ALGOUSDT | 44 | GREEN | 29 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 44 | RED | 27 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 40 | RED | 15 | No |
| APEUSDT | 31 | GREEN | 6 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 39 | GREEN | 20 | No |
| APTUSDT | 44 | RED | 29 | No |
| ARBUSDT | 44 | GREEN | 29 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 44 | GREEN | 28 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 5 | RED | 30 | No |
| ARTYUSDT | 21 | GREEN | 13 | Yes |
| ARUSDT | 41 | RED | 13 | No |
| ARXUSDT | 33 | RED | 16 | No |
| ASTERUSDT | 44 | GREEN | 24 | No |
| ATOMUSDT | 44 | RED | 19 | No |
| ATUSDT | 22 | GREEN | 21 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 44 | RED | 28 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 8 | RED | 12 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 33 | RED | 4 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 23 | GREEN | 27 | No |
| BANUSDT | 17 | GREEN | 7 | No |
| BARDUSDT | 21 | RED | 15 | No |
| BASEDUSDT | 8 | GREEN | 23 | No |
| BATUSDT | 17 | GREEN | 19 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 44 | RED | 30 | No |
| BEAMUSDT | 37 | GREEN | 9 | No |
| BEATUSDT | 42 | GREEN | 27 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 44 | RED | 15 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 27 | GREEN | 12 | No |
| BILLUSDT | 22 | RED | 21 | No |
| BIOUSDT | 9 | RED | 13 | No |
| BIRBUSDT | 23 | RED | 26 | No |
| BLESSUSDT | 44 | RED | 32 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 44 | GREEN | 30 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 28 | RED | 32 | No |
| BSBUSDT | 32 | RED | 21 | No |
| BSVUSDT | 16 | RED | 8 | No |
| BTCUSDT | 44 | GREEN | 33 | Yes |
| BTWUSDT | 44 | RED | 36 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 25 | RED | 36 | No |
| CCUSDT | 2 | GREEN | 11 | No |
| CFGUSDT | 38 | GREEN | 28 | No |
| CFXUSDT | 21 | GREEN | 29 | No |
| CHILLGUYUSDT | 2 | GREEN | 16 | No |
| CHIPUSDT | 42 | RED | 31 | No |
| CKBUSDT | 32 | GREEN | 27 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 30 | RED | 10 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 39 | RED | 14 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 14 | GREEN | 7 | No |
| CRVUSDT | 44 | GREEN | 24 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 44 | RED | 21 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 25 | RED | 27 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 39 | GREEN | 11 | No |
| DATAUSDT | 9 | GREEN | 16 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 23 | GREEN | 13 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 44 | RED | 29 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 25 | RED | 12 | No |
| DOTUSDT | 44 | GREEN | 11 | No |
| DYMUSDT | 7 | RED | 11 | No |
| EDGEUSDT | 17 | GREEN | 23 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 30 | GREEN | 18 | No |
| ELICEUSDT | 19 | RED | 4 | No |
| ELSAUSDT | 43 | RED | 23 | Yes |
| ENAUSDT | 44 | RED | 32 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 39 | GREEN | 11 | No |
| ERAUSDT | 40 | GREEN | 25 | No |
| ESPUSDT | 25 | GREEN | 27 | No |
| ETCUSDT | 44 | GREEN | 21 | No |
| ETHFIUSDT | 44 | GREEN | 15 | No |
| ETHUSDT | 44 | GREEN | 31 | No |
| EULUSDT | 31 | RED | 10 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 44 | GREEN | 29 | No |
| FARTCOINUSDT | 44 | GREEN | 28 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 44 | RED | 20 | No |
| FFUSDT | 37 | GREEN | 26 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 32 | RED | 32 | No |
| FILUSDT | 44 | GREEN | 29 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 39 | GREEN | 18 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| FORMUSDT | 2 | RED | 5 | No |
| FRAXUSDT | 1 | GREEN | 32 | No |
| GALAUSDT | 44 | GREEN | 21 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 10 | RED | 20 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 20 | GREEN | 6 | No |
| GRAMUSDT | 44 | GREEN | 26 | No |
| GRASSUSDT | 44 | GREEN | 24 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 39 | RED | 4 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 39 | GREEN | 23 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 44 | GREEN | 22 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 33 | RED | 20 | No |
| HYPEUSDT | 44 | GREEN | 30 | No |
| ICNTUSDT | 44 | RED | 30 | No |
| ICPUSDT | 44 | GREEN | 17 | No |
| IDOLUSDT | 44 | GREEN | 29 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 44 | RED | 32 | Yes |
| INJUSDT | 44 | RED | 30 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 13 | GREEN | 25 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 22 | GREEN | 3 | No |
| JCTUSDT | 44 | RED | 14 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 11 | RED | 21 | No |
| JSTUSDT | 15 | RED | 16 | No |
| JTOUSDT | 43 | GREEN | 23 | No |
| JUPUSDT | 44 | GREEN | 30 | No |
| KAIAUSDT | 20 | RED | 31 | No |
| KAITOUSDT | 43 | GREEN | 13 | No |
| KASUSDT | 44 | GREEN | 15 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 10 | RED | 18 | No |
| KITEUSDT | 34 | GREEN | 18 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 44 | GREEN | 27 | No |
| LAUSDT | 13 | GREEN | 19 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 44 | GREEN | 10 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 44 | RED | 29 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 44 | GREEN | 32 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 31 | GREEN | 26 | No |
| LTCUSDT | 44 | GREEN | 30 | No |
| LUMIAUSDT | 5 | RED | 30 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 17 | RED | 33 | No |
| MAGICUSDT | 29 | RED | 28 | No |
| MAGMAUSDT | 38 | RED | 25 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 28 | GREEN | 32 | No |
| MARSCOINUSDT | 44 | GREEN | 14 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 33 | GREEN | 15 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 24 | RED | 31 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 31 | GREEN | 22 | No |
| MEUSDT | 28 | GREEN | 17 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 4 | RED | 32 | No |
| MMTUSDT | 44 | GREEN | 18 | No |
| MONUSDT | 44 | GREEN | 22 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 40 | RED | 20 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 40 | GREEN | 12 | No |
| MUSDT | 27 | GREEN | 14 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 41 | RED | 11 | No |
| NEARUSDT | 44 | GREEN | 36 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 29 | GREEN | 10 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 40 | RED | 19 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 13 | RED | 9 | No |
| NOTUSDT | 4 | GREEN | 8 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 3 | GREEN | 3 | No |
| ONDOUSDT | 44 | GREEN | 24 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 38 | RED | 28 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 44 | GREEN | 15 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 34 | RED | 10 | No |
| OUSDT | 35 | RED | 35 | No |
| PARTIUSDT | 19 | RED | 18 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 41 | RED | 33 | No |
| PENGUUSDT | 44 | GREEN | 22 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 44 | GREEN | 32 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 44 | GREEN | 31 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 44 | RED | 31 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 31 | RED | 14 | No |
| PNUTUSDT | 20 | GREEN | 29 | No |
| POLUSDT | 41 | GREEN | 16 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 44 | GREEN | 30 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 42 | GREEN | 34 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 41 | GREEN | 12 | No |
| PROSUSDT | 30 | GREEN | 14 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 44 | GREEN | 27 | No |
| PYTHUSDT | 44 | RED | 20 | No |
| QNTUSDT | 44 | RED | 26 | No |
| QUSDT | 37 | RED | 12 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 40 | GREEN | 21 | No |
| RAYUSDT | 44 | GREEN | 10 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| RENDERUSDT | 44 | GREEN | 28 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 14 | RED | 17 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 44 | GREEN | 28 | No |
| ROBOUSDT | 5 | RED | 5 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 37 | RED | 10 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 44 | GREEN | 31 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 29 | RED | 30 | No |
| SEIUSDT | 44 | RED | 21 | No |
| SENTUSDT | 31 | RED | 25 | No |
| SHELLUSDT | 15 | GREEN | 30 | No |
| SHIBUSDT | 44 | RED | 23 | No |
| SIRENUSDT | 23 | RED | 5 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 44 | GREEN | 31 | No |
| SKYUSDT | 38 | RED | 16 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 44 | RED | 31 | No |
| SOMIUSDT | 6 | GREEN | 8 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 36 | RED | 6 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 31 | GREEN | 16 | No |
| STRKUSDT | 44 | GREEN | 35 | No |
| STXUSDT | 44 | RED | 16 | No |
| SUIUSDT | 44 | GREEN | 31 | No |
| SUSDT | 23 | GREEN | 7 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 28 | RED | 28 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 26 | RED | 20 | No |
| TAIKOUSDT | 5 | GREEN | 33 | No |
| TAOUSDT | 44 | RED | 30 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 44 | RED | 17 | No |
| TLMUSDT | 7 | RED | 6 | No |
| TNSRUSDT | 8 | RED | 16 | No |
| TOWNSUSDT | 3 | GREEN | 11 | No |
| TRBUSDT | 33 | RED | 12 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 44 | GREEN | 31 | No |
| TRUSTUSDT | 15 | GREEN | 24 | No |
| TRXUSDT | 44 | RED | 13 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 39 | GREEN | 20 | No |
| UBUSDT | 34 | RED | 14 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 38 | RED | 15 | No |
| UNIUSDT | 44 | GREEN | 29 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 14 | GREEN | 6 | No |
| USELESSUSDT | 44 | RED | 30 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 31 | GREEN | 12 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 44 | RED | 10 | No |
| VVVUSDT | 44 | GREEN | 29 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 7 | RED | 6 | No |
| WIFUSDT | 44 | RED | 34 | No |
| WLDUSDT | 44 | GREEN | 27 | No |
| WLFIUSDT | 44 | GREEN | 16 | No |
| WOOUSDT | 21 | RED | 13 | No |
| WUSDT | 14 | RED | 9 | No |
| XANUSDT | 23 | GREEN | 11 | No |
| XLMUSDT | 44 | RED | 33 | No |
| XMRUSDT | 44 | RED | 30 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 44 | GREEN | 25 | No |
| XRPUSDT | 44 | RED | 29 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 23 | GREEN | 27 | No |
| ZBTUSDT | 6 | GREEN | 12 | No |
| ZECUSDT | 44 | GREEN | 30 | No |
| ZENUSDT | 37 | RED | 14 | No |
| ZESTUSDT | 13 | GREEN | 13 | No |
| ZETAUSDT | 32 | GREEN | 29 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 37 | GREEN | 14 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 44 | GREEN | 22 | No |
| 牛来USDT | 40 | GREEN | 7 | No |
| 龙虾USDT | 44 | RED | 15 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4698 |
| $1m–$10m 24h futures turnover | 50 | 4997 |
| $10m–$100m 24h futures turnover | 17 | 1234 |
| $100m+ 24h futures turnover | 4 | 553 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7868; negative outcomes: 14885; flat: 0
- Win rate among scored outcomes: 34.6%
- Gross positive outcomes: 61232.202424 USDT
- Gross negative outcomes: 97490.461981 USDT
- Total estimated net after trading fees: -36258.259557 USDT
- Profit factor (gross gains / gross losses): 0.628
- Average winning outcome: 7.782435 USDT
- Average losing outcome: -6.549578 USDT
- Mean estimated net result: -27.72 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2535 | 925 | 1610 | -16.56 |
| breakout | 3363 | 1058 | 2305 | -24.74 |
| ema_volume | 16855 | 5885 | 10970 | -30.00 |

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
