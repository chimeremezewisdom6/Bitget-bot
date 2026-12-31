# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-31T01:10:45.381351+00:00
- Session ended UTC: not recorded
- Collector cycles: 4
- Distinct symbols observed: 215
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2543
- Watch-only RSI conditions (no entry): 4373
- Two-snapshot order-book shadow outcomes: 23084
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 52
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 15

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 818
- Breakout-based trend starts found: 12675 (LONG: 6279; SHORT: 6396)
- Average direction-matching candle share in first hour: 26.9%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 818
- Complete trend events with early-window measurements: 12675

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12675 | 41.1% | 5794/12675 (45.7%) | 0.0371% |
| 10 | 12675 | 33.4% | 5899/12675 (46.5%) | 0.0384% |
| 15 | 12675 | 30.8% | 5894/12675 (46.5%) | 0.0412% |
| 20 | 12675 | 29.6% | 5906/12675 (46.6%) | 0.0338% |
| 30 | 12675 | 28.1% | 6002/12675 (47.4%) | 0.0483% |
| 60 | 12675 | 26.9% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 27
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| FFUSDT | LONG | 8 / 7 | IGNITION_CANDIDATE | 0.6003% | 1.7787% | 1.8796% | 3.968x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MUBARAKUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.4873% | 1.7033% | 1.3708% | 0.151x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PHAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.3194% | 2.7797% | 5.3729% | 3.722x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ETCUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1226% | 0.6575% | 0.597% | 0.507x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2993% | 0.4231% | 0.5241% | 1.558x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZRXUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7407% | 0.8902% | 0.632% | 3.765x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HBARUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3419% | 1.4693% | 1.6382% | 1.54x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AXISUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.04% | 0.3612% | 1.2664% | 2.93x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EULUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3026% | 0.3171% | 0.1691% | 0.373x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| EDGEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1658% | 0.7506% | 0.8011% | 1.236x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3073% | 0.4412% | 0.4045% | 0.402x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2276% | 0.5021% | 0.5895% | 1.112x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HAEDALUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4329% | -0.4329% | 0.6422% | 10.049x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| RENDERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.1453% | 0.4091% | 0.433% | 0.635x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SOMIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.4634% | 1.1892% | 0.6491% | 6.446x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ACHUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.85% | -1.0602% | 0.9404% | 81.954x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| NEARUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.0152% | 1.8778% | 1.6553% | 1.222x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.0882% | -3.5222% | 1.1837% | 2.459x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| COWUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.394% | -0.3155% | 1.4532% | 7.41x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AVAXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0171% | 0.43% | 0.3089% | 0.175x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| DASHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1128% | 1.1969% | 1.0306% | 0.137x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3528% | 0.5438% | 0.6205% | 0.343x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| POWERUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5425% | -0.5678% | -0.5358% | 0.669x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| FILUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1516% | 0.5655% | 0.8694% | 1.042x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WLFIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5806% | 0.5806% | 0.3288% | 1.429x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0166% | 0.7681% | 1.2137% | 0.56x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2921% | 0.2604% | 0.2971% | 0.328x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.2433% | 0.7371% | 0.9303% | 0.211x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PROVEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.411% | 6.9292% | 25.4394% | 1.354x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PRLUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.3401% | 0.5146% | 0.6022% | 51.384x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| STXUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.592% | 0.5678% | 2.22x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| POPCATUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.6592% | -0.4275% | 0.7736% | 9.857x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| DIAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4775% | -0.8832% | 1.0678% | 0.115x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| LABUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1828% | 0.4583% | 0.5338% | 0.168x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RAYUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0827% | 0.9098% | 1.2408% | 0.014x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EIGENUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1443% | 0.4354% | 1.15% | 2.13x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1072% | 0.1612% | -0.1877% | 0.125x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ATHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5% | -0.7128% | -0.2497% | 1.511x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| GALAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2326% | -0.3484% | 0.6936% | 0.511x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| REUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1025% | -0.1981% | 0.3636% | 0.053x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| POWERUSDT | SHORT | 2026-12-29 04:48 | 16 | 44 | 0 | 44 / 60 | 73.33% | -7.2171%
| FRAXUSDT | SHORT | 2026-12-29 05:24 | 17 | 43 | 0 | 43 / 60 | 71.67% | 34.7799%
| BANANAUSDT | LONG | 2026-12-30 04:25 | 43 | 17 | 0 | 43 / 60 | 71.67% | 58.2727%
| BLESSUSDT | LONG | 2026-12-28 14:20 | 42 | 15 | 3 | 42 / 60 | 70.0% | 7.9581%
| YBUSDT | SHORT | 2026-12-30 08:48 | 18 | 41 | 1 | 41 / 60 | 68.33% | 6.528%
| MAGMAUSDT | LONG | 2026-12-28 15:24 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.4665%
| FRAXUSDT | LONG | 2026-12-28 15:45 | 40 | 20 | 0 | 40 / 60 | 66.67% | 19.6589%
| CATIUSDT | LONG | 2026-12-28 11:22 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.2337%
| BTCUSDT | SHORT | 2026-12-29 10:11 | 20 | 40 | 0 | 40 / 60 | 66.67% | 0.6455%
| MAGMAUSDT | LONG | 2026-12-29 10:22 | 40 | 20 | 0 | 40 / 60 | 66.67% | 19.7205%
| SKYAIUSDT | LONG | 2026-12-28 02:07 | 39 | 20 | 1 | 39 / 60 | 65.0% | -1.1707%
| AKEUSDT | LONG | 2026-12-28 11:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 10.2276%
| ARXUSDT | SHORT | 2026-12-28 13:55 | 18 | 39 | 3 | 39 / 60 | 65.0% | 4.4225%
| RIVERUSDT | LONG | 2026-12-29 20:35 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.8594%
| PIEVERSEUSDT | SHORT | 2026-12-29 21:37 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.4235%
| REDUSDT | LONG | 2026-12-30 08:49 | 39 | 21 | 0 | 39 / 60 | 65.0% | 30.9829%
| FIGHTUSDT | SHORT | 2026-12-30 11:04 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0399%
| ROBOUSDT | LONG | 2026-12-30 04:21 | 39 | 19 | 2 | 39 / 60 | 65.0% | 8.2684%
| FRAXUSDT | LONG | 2026-12-28 22:10 | 38 | 22 | 0 | 38 / 60 | 63.33% | 5.8211%
| OUSDT | LONG | 2026-12-28 22:32 | 38 | 15 | 7 | 38 / 60 | 63.33% | 2.7632%
| FIGHTUSDT | SHORT | 2026-12-28 23:04 | 20 | 38 | 2 | 38 / 60 | 63.33% | 3.5895%
| ELSAUSDT | LONG | 2026-12-28 05:45 | 38 | 20 | 2 | 38 / 60 | 63.33% | 13.4632%
| PENDLEUSDT | LONG | 2026-12-28 21:05 | 38 | 20 | 2 | 38 / 60 | 63.33% | 2.2093%
| IDOLUSDT | SHORT | 2026-12-28 06:59 | 22 | 38 | 0 | 38 / 60 | 63.33% | 4.3548%
| FIGHTUSDT | SHORT | 2026-12-29 05:06 | 21 | 38 | 1 | 38 / 60 | 63.33% | -0.4726%
| FRAXUSDT | SHORT | 2026-12-29 23:30 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.6223%
| TRUSTUSDT | LONG | 2026-12-29 03:21 | 38 | 22 | 0 | 38 / 60 | 63.33% | 13.8835%
| PIEVERSEUSDT | SHORT | 2026-12-29 22:39 | 21 | 38 | 1 | 38 / 60 | 63.33% | 0.1868%
| MAGMAUSDT | LONG | 2026-12-30 15:10 | 38 | 22 | 0 | 38 / 60 | 63.33% | 34.4052%
| BANANAUSDT | SHORT | 2026-12-30 08:40 | 22 | 38 | 0 | 38 / 60 | 63.33% | 7.4126%
| RIVERUSDT | SHORT | 2026-12-30 15:50 | 21 | 38 | 1 | 38 / 60 | 63.33% | 3.8053%
| AVNTUSDT | LONG | 2026-12-30 02:20 | 38 | 20 | 2 | 38 / 60 | 63.33% | 8.7298%
| STONKUSDT | LONG | 2026-12-30 06:22 | 38 | 21 | 1 | 38 / 60 | 63.33% | 6.9363%
| FRAXUSDT | LONG | 2026-12-28 14:44 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.4534%
| BTWUSDT | SHORT | 2026-12-28 15:00 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.8945%
| BANUSDT | LONG | 2026-12-28 07:38 | 37 | 22 | 1 | 37 / 60 | 61.67% | 6.9116%
| INITUSDT | SHORT | 2026-12-28 16:03 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.8349%
| AAVEUSDT | LONG | 2026-12-28 22:42 | 37 | 16 | 7 | 37 / 60 | 61.67% | 3.324%
| BLESSUSDT | SHORT | 2026-12-28 18:57 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.2023%
| ARXUSDT | SHORT | 2026-12-28 14:55 | 20 | 37 | 3 | 37 / 60 | 61.67% | 2.7803%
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
| BTCUSDT | SHORT | 2026-12-28 01:25 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.7035%
| SOLUSDT | SHORT | 2026-12-28 01:48 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.2905%
| SOLUSDT | LONG | 2026-12-28 22:42 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.9228%
| HOMEUSDT | LONG | 2026-12-28 08:32 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.9693%
| BANKUSDT | LONG | 2026-12-28 09:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 7.3045%
| BANKUSDT | SHORT | 2026-12-28 16:47 | 22 | 36 | 2 | 36 / 60 | 60.0% | -3.04%
| ENAUSDT | SHORT | 2026-12-28 01:51 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.7754%
| ENAUSDT | SHORT | 2026-12-28 06:30 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.9677%
| BANUSDT | LONG | 2026-12-28 08:42 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.4615%
| STRKUSDT | SHORT | 2026-12-28 13:25 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.5066%
| USELESSUSDT | SHORT | 2026-12-28 07:10 | 22 | 36 | 2 | 36 / 60 | 60.0% | 0.9912%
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

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 30 | RED | 11 | No |
| 1000000MOGUSDT | 26 | GREEN | 2 | No |
| 1000BONKUSDT | 85 | GREEN | 27 | No |
| 1000SATSUSDT | 42 | GREEN | 3 | No |
| 1000XECUSDT | 10 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 5 | GREEN | 4 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 85 | GREEN | 33 | Yes |
| ACHUSDT | 19 | GREEN | 13 | No |
| ACTUSDT | 26 | GREEN | 19 | No |
| ACUUSDT | 9 | GREEN | 33 | Yes |
| ADAUSDT | 85 | GREEN | 29 | No |
| AEONUSDT | 45 | GREEN | 8 | No |
| AEROUSDT | 85 | GREEN | 32 | No |
| AEVOUSDT | 31 | GREEN | 12 | No |
| AIOUSDT | 24 | GREEN | 22 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 85 | GREEN | 30 | No |
| AKTUSDT | 15 | RED | 17 | No |
| ALGOUSDT | 85 | GREEN | 30 | No |
| ALLOUSDT | 85 | RED | 21 | No |
| ALTUSDT | 12 | RED | 8 | No |
| AMDLUSDT | 44 | GREEN | 16 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 21 | RED | 10 | No |
| API3USDT | 13 | RED | 10 | No |
| APRUSDT | 72 | GREEN | 29 | No |
| APTUSDT | 85 | GREEN | 33 | No |
| ARBUSDT | 85 | GREEN | 34 | Yes |
| ARCUSDT | 11 | GREEN | 11 | No |
| ARIAUSDT | 40 | RED | 17 | No |
| ARKMUSDT | 9 | GREEN | 27 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 23 | GREEN | 2 | Yes |
| ARUSDT | 81 | GREEN | 23 | No |
| ARXUSDT | 69 | RED | 23 | No |
| ASTERUSDT | 81 | GREEN | 11 | No |
| ATHUSDT | 19 | RED | 12 | No |
| ATOMUSDT | 85 | GREEN | 30 | No |
| ATUSDT | 85 | RED | 11 | No |
| AUCTIONUSDT | 20 | GREEN | 2 | No |
| AUSDT | 3 | GREEN | 8 | No |
| AVAXUSDT | 85 | GREEN | 33 | No |
| AVNTUSDT | 19 | GREEN | 24 | No |
| AWEUSDT | 23 | GREEN | 11 | No |
| AXISUSDT | 74 | GREEN | 20 | No |
| AXLUSDT | 26 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| B2USDT | 40 | GREEN | 6 | No |
| BABYUSDT | 46 | GREEN | 8 | No |
| BANANAS31USDT | 4 | GREEN | 2 | No |
| BANANAUSDT | 19 | RED | 30 | No |
| BANKUSDT | 79 | RED | 25 | No |
| BANUSDT | 64 | GREEN | 30 | No |
| BARDUSDT | 85 | GREEN | 30 | No |
| BASEDUSDT | 81 | GREEN | 31 | No |
| BATUSDT | 70 | GREEN | 15 | No |
| BBUSDT | 13 | GREEN | 10 | No |
| BCHUSDT | 85 | GREEN | 31 | No |
| BEAMUSDT | 71 | GREEN | 6 | No |
| BEATUSDT | 78 | GREEN | 33 | No |
| BERAUSDT | 59 | GREEN | 19 | No |
| BGBUSDT | 85 | RED | 20 | No |
| BICOUSDT | 10 | GREEN | 6 | No |
| BIGTIMEUSDT | 57 | GREEN | 19 | No |
| BILLUSDT | 75 | GREEN | 22 | No |
| BIOUSDT | 68 | GREEN | 26 | No |
| BIRBUSDT | 86 | GREEN | 14 | No |
| BLESSUSDT | 85 | RED | 30 | No |
| BLURUSDT | 21 | GREEN | 3 | No |
| BNBUSDT | 85 | GREEN | 35 | No |
| BOMEUSDT | 44 | GREEN | 25 | No |
| BREVUSDT | 39 | GREEN | 13 | No |
| BRUSDT | 66 | GREEN | 4 | No |
| BSBUSDT | 66 | GREEN | 3 | No |
| BSVUSDT | 32 | GREEN | 3 | No |
| BTCUSDT | 85 | GREEN | 35 | No |
| BTWUSDT | 85 | RED | 32 | No |
| CAKEUSDT | 12 | RED | 4 | No |
| CAPUSDT | 85 | RED | 19 | Yes |
| CARVUSDT | 5 | RED | 9 | No |
| CATIUSDT | 39 | GREEN | 22 | No |
| CCUSDT | 49 | GREEN | 14 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CETUSUSDT | 14 | GREEN | 22 | No |
| CFGUSDT | 81 | GREEN | 16 | No |
| CFXUSDT | 76 | RED | 14 | No |
| CHILLGUYUSDT | 5 | RED | 10 | No |
| CHIPUSDT | 83 | GREEN | 16 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 85 | GREEN | 17 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 30 | RED | 8 | No |
| COAIUSDT | 21 | RED | 5 | No |
| COMPUSDT | 61 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 24 | GREEN | 20 | No |
| CPUSDT | 40 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 47 | RED | 10 | No |
| CRVUSDT | 86 | GREEN | 25 | No |
| CTRUSDT | 32 | GREEN | 3 | No |
| CTUSDT | 85 | GREEN | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 76 | GREEN | 10 | No |
| DASHUSDT | 86 | RED | 31 | No |
| DATAUSDT | 46 | GREEN | 6 | No |
| DEEPUSDT | 8 | RED | 6 | No |
| DEXEUSDT | 25 | GREEN | 7 | No |
| DGAIUSDT | 27 | GREEN | 7 | No |
| DIAUSDT | 44 | RED | 17 | No |
| DOGEUSDT | 85 | GREEN | 30 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 21 | RED | 8 | No |
| DOSUSDT | 51 | GREEN | 14 | No |
| DOTUSDT | 85 | GREEN | 19 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 61 | RED | 6 | No |
| EDGEUSDT | 82 | GREEN | 18 | No |
| EGLDUSDT | 74 | RED | 23 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 78 | GREEN | 16 | No |
| ELICEUSDT | 27 | RED | 4 | No |
| ELSAUSDT | 61 | RED | 15 | No |
| ENAUSDT | 85 | GREEN | 34 | No |
| ENJUSDT | 9 | RED | 31 | No |
| ENSOUSDT | 25 | GREEN | 9 | No |
| ENSUSDT | 56 | RED | 6 | No |
| ERAUSDT | 42 | GREEN | 9 | No |
| ESPUSDT | 29 | GREEN | 19 | No |
| ETCUSDT | 85 | GREEN | 34 | No |
| ETHFIUSDT | 86 | GREEN | 33 | No |
| ETHUSDT | 85 | GREEN | 32 | No |
| EULUSDT | 71 | GREEN | 34 | No |
| EVAAUSDT | 85 | GREEN | 30 | No |
| FARTCOINUSDT | 85 | GREEN | 31 | No |
| FETUSDT | 85 | GREEN | 28 | No |
| FFUSDT | 85 | GREEN | 25 | No |
| FIGHTUSDT | 85 | RED | 36 | No |
| FILUSDT | 85 | RED | 28 | No |
| FLOCKUSDT | 12 | GREEN | 3 | No |
| FLOKIUSDT | 72 | GREEN | 17 | No |
| FLUIDUSDT | 25 | RED | 10 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 56 | GREEN | 14 | No |
| FOLKSUSDT | 35 | GREEN | 15 | No |
| FORMUSDT | 49 | RED | 14 | No |
| FRAXUSDT | 79 | GREEN | 33 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 85 | GREEN | 21 | No |
| GENIUSUSDT | 54 | RED | 4 | No |
| GIGGLEUSDT | 45 | GREEN | 16 | No |
| GMTUSDT | 8 | RED | 5 | No |
| GPSUSDT | 51 | GREEN | 18 | No |
| GRAMUSDT | 85 | GREEN | 20 | No |
| GRASSUSDT | 85 | GREEN | 24 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 25 | RED | 14 | No |
| GRVTUSDT | 53 | GREEN | 12 | No |
| GUSDT | 30 | RED | 9 | No |
| GWEIUSDT | 80 | GREEN | 11 | No |
| HAEDALUSDT | 46 | GREEN | 14 | No |
| HBARUSDT | 85 | GREEN | 36 | No |
| HOLOUSDT | 20 | RED | 21 | No |
| HOMEUSDT | 54 | RED | 33 | No |
| HUMAUSDT | 30 | GREEN | 26 | No |
| HUSDT | 35 | RED | 9 | No |
| HYPERUSDT | 24 | GREEN | 24 | No |
| HYPEUSDT | 85 | GREEN | 33 | No |
| ICNTUSDT | 85 | GREEN | 31 | No |
| ICPUSDT | 85 | GREEN | 27 | No |
| IDOLUSDT | 81 | GREEN | 16 | No |
| IDUSDT | 25 | GREEN | 29 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 15 | RED | 7 | No |
| INITUSDT | 85 | RED | 32 | Yes |
| INJUSDT | 85 | GREEN | 34 | No |
| INUSDT | 30 | GREEN | 23 | No |
| INXUSDT | 5 | RED | 4 | No |
| IOSTUSDT | 10 | GREEN | 16 | No |
| IOTAUSDT | 10 | GREEN | 16 | No |
| IOTXUSDT | 51 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 64 | GREEN | 19 | No |
| JASMYUSDT | 63 | RED | 12 | No |
| JCTUSDT | 76 | GREEN | 10 | No |
| JOEUSDT | 46 | RED | 11 | No |
| JSTUSDT | 65 | RED | 16 | No |
| JTOUSDT | 85 | GREEN | 25 | No |
| JUPUSDT | 85 | GREEN | 32 | No |
| KAIAUSDT | 86 | GREEN | 15 | No |
| KAITOUSDT | 65 | GREEN | 18 | No |
| KASUSDT | 85 | GREEN | 29 | No |
| KATUSDT | 30 | GREEN | 14 | No |
| KAVAUSDT | 40 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 54 | GREEN | 31 | No |
| KITEUSDT | 85 | GREEN | 29 | No |
| KMNOUSDT | 44 | GREEN | 25 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 80 | GREEN | 31 | No |
| LAUSDT | 18 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 86 | GREEN | 28 | No |
| LINEAUSDT | 6 | RED | 7 | No |
| LINKUSDT | 85 | GREEN | 37 | No |
| LISTAUSDT | 57 | RED | 4 | No |
| LITUSDT | 85 | GREEN | 30 | No |
| LPTUSDT | 36 | GREEN | 11 | No |
| LQTYUSDT | 3 | GREEN | 2 | No |
| LSKUSDT | 80 | GREEN | 19 | No |
| LTCUSDT | 85 | GREEN | 33 | No |
| LUMIAUSDT | 48 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 15 | GREEN | 13 | No |
| LYNUSDT | 2 | GREEN | 31 | No |
| MAGICUSDT | 39 | GREEN | 29 | No |
| MAGMAUSDT | 79 | RED | 32 | No |
| MANAUSDT | 9 | GREEN | 15 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 81 | RED | 9 | No |
| MARSCOINUSDT | 85 | GREEN | 33 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 69 | GREEN | 4 | No |
| MEMEUSDT | 76 | GREEN | 21 | No |
| METISUSDT | 19 | GREEN | 8 | No |
| METUSDT | 62 | GREEN | 30 | No |
| MEUSDT | 37 | GREEN | 12 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 21 | RED | 6 | No |
| MIRAUSDT | 68 | GREEN | 15 | No |
| MMTUSDT | 85 | GREEN | 24 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 85 | GREEN | 23 | No |
| MOODENGUSDT | 8 | GREEN | 12 | No |
| MORPHOUSDT | 85 | GREEN | 22 | No |
| MOVEUSDT | 49 | GREEN | 24 | No |
| MOVRUSDT | 2 | RED | 20 | No |
| MUBARAKUSDT | 86 | GREEN | 23 | No |
| MUSDT | 28 | RED | 9 | No |
| MYXUSDT | 23 | GREEN | 23 | No |
| NAORISUSDT | 57 | GREEN | 7 | No |
| NEARUSDT | 85 | GREEN | 34 | No |
| NEMUSDT | 52 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 84 | GREEN | 31 | No |
| NILUSDT | 10 | GREEN | 18 | No |
| NMRUSDT | 42 | GREEN | 11 | No |
| NOTUSDT | 77 | GREEN | 27 | No |
| NTSKUSDT | 44 | RED | 9 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 14 | GREEN | 6 | No |
| ONDOUSDT | 85 | RED | 29 | No |
| ONEUSDT | 15 | GREEN | 32 | No |
| ONGUSDT | 10 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 79 | GREEN | 2 | No |
| OPNUSDT | 15 | RED | 22 | No |
| OPUSDT | 85 | GREEN | 32 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 73 | RED | 5 | No |
| OUSDT | 85 | GREEN | 24 | Yes |
| PARTIUSDT | 62 | RED | 12 | No |
| PBRUSDT | 20 | GREEN | 4 | No |
| PENDLEUSDT | 84 | GREEN | 30 | No |
| PENGUUSDT | 85 | GREEN | 36 | No |
| PEOPLEUSDT | 49 | GREEN | 24 | No |
| PEPEUSDT | 85 | RED | 31 | No |
| PHAUSDT | 50 | GREEN | 17 | No |
| PIEVERSEUSDT | 85 | RED | 33 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 85 | GREEN | 26 | No |
| PIXELUSDT | 30 | GREEN | 2 | No |
| PLUMEUSDT | 65 | GREEN | 23 | No |
| PNUTUSDT | 5 | RED | 28 | No |
| POLUSDT | 84 | RED | 26 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 85 | GREEN | 36 | Yes |
| POPCATUSDT | 9 | RED | 26 | No |
| POWERUSDT | 85 | RED | 28 | No |
| POWRUSDT | 30 | RED | 28 | No |
| PRLUSDT | 39 | GREEN | 6 | No |
| PROMUSDT | 82 | GREEN | 10 | No |
| PROSUSDT | 66 | RED | 10 | No |
| PROVEUSDT | 19 | GREEN | 37 | No |
| PUMPUSDT | 85 | RED | 31 | No |
| PYTHUSDT | 85 | GREEN | 26 | No |
| QNTUSDT | 85 | GREEN | 29 | No |
| QUSDT | 60 | RED | 9 | No |
| RAREUSDT | 20 | RED | 4 | No |
| RAVEUSDT | 75 | RED | 22 | No |
| RAYUSDT | 85 | GREEN | 29 | No |
| RECALLUSDT | 41 | GREEN | 21 | No |
| REDUSDT | 44 | RED | 29 | No |
| RENDERUSDT | 85 | GREEN | 35 | No |
| RESOLVUSDT | 55 | RED | 14 | No |
| REUSDT | 65 | GREEN | 26 | No |
| REZUSDT | 20 | GREEN | 15 | No |
| RIVERUSDT | 85 | RED | 30 | No |
| ROBOUSDT | 67 | GREEN | 15 | No |
| RUNEUSDT | 85 | GREEN | 31 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAHARAUSDT | 35 | RED | 26 | No |
| SANDUSDT | 80 | RED | 24 | No |
| SAPIENUSDT | 80 | RED | 3 | No |
| SEIUSDT | 85 | GREEN | 31 | No |
| SENTUSDT | 80 | RED | 21 | No |
| SHELLUSDT | 65 | GREEN | 20 | No |
| SHIBUSDT | 85 | GREEN | 31 | No |
| SIRENUSDT | 67 | RED | 10 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 85 | RED | 27 | No |
| SKYUSDT | 79 | GREEN | 21 | No |
| SLXUSDT | 5 | GREEN | 10 | No |
| SOLUSDT | 85 | GREEN | 36 | No |
| SOMIUSDT | 49 | GREEN | 30 | No |
| SONICUSDT | 15 | GREEN | 6 | No |
| SOONUSDT | 40 | GREEN | 5 | No |
| SPACEUSDT | 39 | GREEN | 6 | No |
| SPKUSDT | 57 | GREEN | 20 | No |
| SPXUSDT | 30 | GREEN | 5 | No |
| SQDUSDT | 16 | RED | 5 | No |
| SSVUSDT | 7 | GREEN | 8 | No |
| STABLEUSDT | 5 | GREEN | 17 | No |
| STONKUSDT | 78 | GREEN | 34 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 85 | RED | 35 | Yes |
| STXUSDT | 86 | GREEN | 30 | No |
| SUIUSDT | 85 | GREEN | 32 | No |
| SUPERUSDT | 29 | GREEN | 23 | No |
| SUSDT | 7 | GREEN | 21 | No |
| SUSHIUSDT | 12 | RED | 8 | No |
| SYNUSDT | 61 | RED | 15 | No |
| SYRUPUSDT | 35 | GREEN | 3 | No |
| TAGUSDT | 56 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 85 | GREEN | 35 | No |
| THETAUSDT | 10 | GREEN | 9 | No |
| THEUSDT | 15 | RED | 13 | No |
| TIAUSDT | 85 | GREEN | 24 | No |
| TLMUSDT | 20 | RED | 9 | No |
| TNSRUSDT | 38 | RED | 18 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 37 | GREEN | 1 | No |
| TRBUSDT | 70 | GREEN | 17 | No |
| TREEUSDT | 4 | GREEN | 20 | No |
| TRIAUSDT | 11 | RED | 33 | No |
| TRUMPUSDT | 85 | RED | 29 | No |
| TRUSTUSDT | 85 | RED | 30 | No |
| TRXUSDT | 85 | GREEN | 24 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 57 | RED | 6 | No |
| UBUSDT | 46 | RED | 19 | No |
| UMAUSDT | 16 | RED | 9 | No |
| UNITASUSDT | 82 | GREEN | 10 | No |
| UNIUSDT | 85 | GREEN | 35 | No |
| USDJPYUSDT | 35 | GREEN | 1 | No |
| USELESSUSDT | 85 | GREEN | 28 | No |
| USUALUSDT | 25 | RED | 7 | No |
| USUSDT | 10 | RED | 24 | No |
| VANAUSDT | 66 | RED | 8 | No |
| VELVETUSDT | 28 | RED | 33 | No |
| VETUSDT | 64 | GREEN | 20 | No |
| VIRTUALUSDT | 86 | GREEN | 21 | No |
| VTHOUSDT | 49 | RED | 21 | No |
| VVVUSDT | 85 | GREEN | 30 | No |
| WAXPUSDT | 10 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 54 | RED | 11 | No |
| WIFUSDT | 85 | GREEN | 27 | No |
| WLDUSDT | 85 | GREEN | 29 | No |
| WLFIUSDT | 85 | GREEN | 21 | No |
| WOOUSDT | 36 | RED | 18 | No |
| WUSDT | 81 | GREEN | 30 | No |
| XAIUSDT | 10 | RED | 24 | No |
| XANUSDT | 26 | GREEN | 5 | No |
| XLMUSDT | 85 | GREEN | 32 | No |
| XMRUSDT | 85 | GREEN | 26 | No |
| XPINUSDT | 11 | GREEN | 12 | No |
| XPLUSDT | 85 | GREEN | 25 | No |
| XRPUSDT | 85 | GREEN | 37 | No |
| XTZUSDT | 35 | RED | 18 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 14 | GREEN | 18 | No |
| ZAMAUSDT | 61 | GREEN | 26 | No |
| ZBTUSDT | 32 | RED | 2 | No |
| ZECUSDT | 85 | GREEN | 32 | No |
| ZENUSDT | 61 | GREEN | 29 | No |
| ZESTUSDT | 36 | RED | 10 | No |
| ZETAUSDT | 81 | GREEN | 14 | No |
| ZILUSDT | 69 | GREEN | 24 | No |
| ZKCUSDT | 22 | RED | 4 | No |
| ZKPUSDT | 7 | RED | 2 | No |
| ZKUSDT | 85 | GREEN | 27 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 85 | GREEN | 31 | No |
| ZRXUSDT | 10 | GREEN | 27 | No |
| 牛来USDT | 77 | GREEN | 13 | No |
| 龙虾USDT | 80 | RED | 13 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4556 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 16 | 1504 |
| $100m+ 24h futures turnover | 5 | 404 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6917; negative outcomes: 16167; flat: 0
- Win rate among scored outcomes: 30.0%
- Gross positive outcomes: 24279.066804 USDT
- Gross negative outcomes: 60028.268992 USDT
- Total estimated net after trading fees: -35749.202188 USDT
- Profit factor (gross gains / gross losses): 0.404
- Average winning outcome: 3.510057 USDT
- Average losing outcome: -3.713012 USDT
- Mean estimated net result: -27.23 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2850 | 725 | 2125 | -35.39 |
| breakout | 2999 | 1015 | 1984 | -19.78 |
| ema_volume | 17235 | 5177 | 12058 | -27.17 |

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
