# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-30T00:40:40.476145+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 214
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2460
- Watch-only RSI conditions (no entry): 4411
- Two-snapshot order-book shadow outcomes: 23129
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 52
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 14

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 827
- Breakout-based trend starts found: 12683 (LONG: 6096; SHORT: 6587)
- Average direction-matching candle share in first hour: 24.9%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 827
- Complete trend events with early-window measurements: 12683

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12683 | 39.8% | 5571/12683 (43.9%) | -0.0276% |
| 10 | 12683 | 31.6% | 5728/12683 (45.2%) | -0.0160% |
| 15 | 12683 | 28.8% | 5713/12683 (45.0%) | -0.0085% |
| 20 | 12683 | 27.5% | 5774/12683 (45.5%) | -0.0073% |
| 30 | 12683 | 26.1% | 5918/12683 (46.7%) | 0.0165% |
| 60 | 12683 | 24.9% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 23
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ICNTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.0585% | -1.4428% | -0.4456% | 0.494x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| INITUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3388% | 0.3567% | 0.4173% | 0.821x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BANUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8029% | 0.8434% | -0.0271% | 1.52x | 5/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| DIAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5295% | 0.6627% | 1.157% | 0.26x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8908% | 0.7208% | -0.5764% | 0.956x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| HYPERUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.0014% | 1.3494% | 1.1369% | 0.507x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| USELESSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4932% | 0.3904% | 0.5153% | 10.908x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0% | 0.6812% | 0.6924% | 1.651x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BILLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2704% | 0.3307% | 0.532% | 96.405x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZILUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6218% | -0.5187% | -0.2898% | 5.842x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| NIGHTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2903% | 1.3447% | 1.3016% | 5.376x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| STXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3466% | 0.9297% | 0.1682% | 2.822x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4432% | -0.3366% | 0.2577% | 36.275x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SPACEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4333% | 0.8029% | 0.4689% | 0.901x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3874% | 0.4813% | 0.2881% | 2.682x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| BTWUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.8955% | -3.8208% | -2.9693% | 0.789x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| PUMPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4091% | -0.205% | 0.2954% | 1.975x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1553% | -0.1359% | 0.2107% | 2.063x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5964% | 1.0302% | 1.0113% | 1.109x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| INJUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1211% | -0.2821% | 0.2933% | 4.868x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5556% | 2.5081% | 3.562% | 0.38x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BARDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0953% | 2.7397% | 2.6302% | 4.338x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ZRXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7752% | 2.8481% | 3.4218% | 1.554x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CCUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2189% | 0.8703% | 0.8341% | 0.096x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AXISUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2385% | 1.3124% | 1.8942% | 0.199x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PHAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2185% | -0.1094% | 0.9133% | 8.016x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CAPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1157% | -0.1157% | -0.1253% | 23.192x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| RAYUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1269% | 0.2542% | 0.2664% | 1.456x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| QNTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1146% | 0.1146% | 0.289% | 27.805x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| UNITASUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.4815% | 0.3774% | 1.0748% | 3.823x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VTHOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2706% | -0.1084% | 0.3301% | 6.643x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| YBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1206% | 0.4666% | -0.032% | 11.791x | 1/3 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BIOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1619% | 0.4874% | 0.4029% | 0.363x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2917% | -0.0974% | -0.104% | 2.907x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| BANANAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.0856% | -2.9299% | -0.0858% | 1.098x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SUIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0726% | 0.0% | 0.0799% | 1.127x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| TRUSTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 2.6339% | 4.1782% | 3.8373% | 0.693x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1181% | 0.2641% | 0.2438% | 0.48x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CATIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1661% | 0.2612% | 0.5377% | 0.74x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CETUSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.5337% | -1.5033% | -4.2783% | 3.275x | 3/2 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| POWERUSDT | SHORT | 2026-12-29 04:48 | 16 | 44 | 0 | 44 / 60 | 73.33% | -7.2171%
| FRAXUSDT | SHORT | 2026-12-29 05:24 | 17 | 43 | 0 | 43 / 60 | 71.67% | 34.7799%
| BLESSUSDT | LONG | 2026-12-28 14:20 | 42 | 15 | 3 | 42 / 60 | 70.0% | 7.9581%
| ZECUSDT | SHORT | 2026-12-27 20:00 | 19 | 41 | 0 | 41 / 60 | 68.33% | 2.1745%
| MAGMAUSDT | LONG | 2026-12-28 15:24 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.4665%
| FRAXUSDT | LONG | 2026-12-28 15:45 | 40 | 20 | 0 | 40 / 60 | 66.67% | 19.6589%
| CATIUSDT | LONG | 2026-12-28 11:22 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.2337%
| BTCUSDT | SHORT | 2026-12-29 10:11 | 20 | 40 | 0 | 40 / 60 | 66.67% | 0.6455%
| MAGMAUSDT | LONG | 2026-12-29 10:22 | 40 | 20 | 0 | 40 / 60 | 66.67% | 19.7205%
| ENAUSDT | SHORT | 2026-12-27 20:37 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.749%
| SKYAIUSDT | LONG | 2026-12-28 02:07 | 39 | 20 | 1 | 39 / 60 | 65.0% | -1.1707%
| AKEUSDT | LONG | 2026-12-28 11:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 10.2276%
| ARXUSDT | SHORT | 2026-12-28 13:55 | 18 | 39 | 3 | 39 / 60 | 65.0% | 4.4225%
| RIVERUSDT | LONG | 2026-12-29 20:35 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.8594%
| PIEVERSEUSDT | SHORT | 2026-12-29 21:37 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.4235%
| PEPEUSDT | SHORT | 2026-12-27 20:42 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.0737%
| IDUSDT | LONG | 2026-12-27 07:37 | 38 | 16 | 6 | 38 / 60 | 63.33% | 0.4418%
| BLESSUSDT | LONG | 2026-12-27 06:21 | 38 | 21 | 1 | 38 / 60 | 63.33% | 4.8095%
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
| NEARUSDT | SHORT | 2026-12-27 00:37 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.3488%
| INITUSDT | SHORT | 2026-12-27 03:59 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.0121%
| SAHARAUSDT | SHORT | 2026-12-27 03:45 | 23 | 37 | 0 | 37 / 60 | 61.67% | 2.2402%
| SAHARAUSDT | SHORT | 2026-12-27 15:31 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.081%
| USELESSUSDT | SHORT | 2026-12-27 20:16 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.5106%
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
| SOLUSDT | SHORT | 2026-12-27 20:40 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.0467%
| ZECUSDT | LONG | 2026-12-27 03:10 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.5091%
| HYPEUSDT | LONG | 2026-12-27 13:26 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.3412%
| TAOUSDT | LONG | 2026-12-27 13:12 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.0533%
| PEPEUSDT | LONG | 2026-12-27 05:29 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.305%
| BTWUSDT | LONG | 2026-12-27 12:11 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.4051%
| RIVERUSDT | LONG | 2026-12-27 14:07 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.5936%
| UNIUSDT | SHORT | 2026-12-27 00:34 | 19 | 36 | 5 | 36 / 60 | 60.0% | 0.5332%
| BLESSUSDT | LONG | 2026-12-27 19:46 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.6706%
| PIEVERSEUSDT | SHORT | 2026-12-27 12:04 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.1604%
| PIPPINUSDT | LONG | 2026-12-27 14:02 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.8047%
| BNBUSDT | LONG | 2026-12-27 14:36 | 36 | 23 | 1 | 36 / 60 | 60.0% | -0.1467%
| BEATUSDT | SHORT | 2026-12-27 17:48 | 20 | 36 | 4 | 36 / 60 | 60.0% | 6.5366%
| FIGHTUSDT | SHORT | 2026-12-27 05:32 | 20 | 36 | 4 | 36 / 60 | 60.0% | 1.4632%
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
| BTCUSDT | LONG | 2026-12-27 08:23 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.3026%
| ZECUSDT | SHORT | 2026-12-27 10:05 | 25 | 35 | 0 | 35 / 60 | 58.33% | -0.1586%
| BIGTIMEUSDT | LONG | 2026-12-27 01:45 | 35 | 25 | 0 | 35 / 60 | 58.33% | 10.9536%
| HYPEUSDT | SHORT | 2026-12-27 20:22 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.4381%
| TAOUSDT | SHORT | 2026-12-27 20:36 | 22 | 35 | 3 | 35 / 60 | 58.33% | 1.5221%
| BTWUSDT | SHORT | 2026-12-27 15:03 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.0124%
| ENAUSDT | LONG | 2026-12-27 08:18 | 35 | 24 | 1 | 35 / 60 | 58.33% | 0.9552%
| PUMPUSDT | SHORT | 2026-12-27 19:09 | 20 | 35 | 5 | 35 / 60 | 58.33% | 2.1156%
| INITUSDT | LONG | 2026-12-27 16:37 | 35 | 25 | 0 | 35 / 60 | 58.33% | -1.3989%
| SAHARAUSDT | LONG | 2026-12-27 07:14 | 35 | 23 | 2 | 35 / 60 | 58.33% | 2.4161%
| RIVERUSDT | LONG | 2026-12-27 04:05 | 35 | 23 | 2 | 35 / 60 | 58.33% | 1.3632%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 32 | RED | 11 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 86 | GREEN | 13 | No |
| 1000SATSUSDT | 48 | GREEN | 3 | No |
| 1000XECUSDT | 10 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 5 | GREEN | 4 | No |
| 1MCHEEMSUSDT | 7 | RED | 13 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 86 | GREEN | 30 | Yes |
| ACEUSDT | 3 | GREEN | 16 | No |
| ACHUSDT | 13 | RED | 16 | No |
| ACTUSDT | 23 | GREEN | 20 | No |
| ACUUSDT | 1 | RED | 12 | No |
| ADAUSDT | 86 | GREEN | 14 | No |
| AEONUSDT | 46 | GREEN | 8 | No |
| AEROUSDT | 86 | GREEN | 16 | No |
| AEVOUSDT | 29 | GREEN | 9 | No |
| AGLDUSDT | 3 | RED | 9 | No |
| AIOUSDT | 18 | GREEN | 27 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 86 | GREEN | 20 | No |
| AKTUSDT | 15 | RED | 17 | No |
| ALGOUSDT | 86 | RED | 33 | No |
| ALLOUSDT | 86 | RED | 21 | No |
| ALTUSDT | 13 | RED | 8 | No |
| AMDLUSDT | 49 | GREEN | 16 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 28 | RED | 10 | No |
| API3USDT | 16 | RED | 10 | No |
| APRUSDT | 72 | GREEN | 31 | No |
| APTUSDT | 86 | GREEN | 20 | No |
| ARBUSDT | 86 | RED | 24 | Yes |
| ARCUSDT | 13 | GREEN | 11 | No |
| ARIAUSDT | 41 | RED | 25 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 28 | GREEN | 2 | Yes |
| ARUSDT | 81 | GREEN | 14 | No |
| ARXUSDT | 67 | GREEN | 28 | No |
| ASTERUSDT | 86 | GREEN | 11 | No |
| ATHUSDT | 10 | GREEN | 5 | No |
| ATOMUSDT | 86 | GREEN | 23 | No |
| ATUSDT | 82 | RED | 6 | No |
| AUCTIONUSDT | 22 | GREEN | 2 | No |
| AUSDT | 3 | GREEN | 8 | No |
| AVAXUSDT | 86 | GREEN | 21 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 23 | GREEN | 11 | No |
| AXISUSDT | 76 | GREEN | 15 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| AZTECUSDT | 5 | GREEN | 6 | No |
| B2USDT | 42 | GREEN | 6 | No |
| BABYUSDT | 50 | GREEN | 8 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANANAUSDT | 13 | GREEN | 31 | No |
| BANKUSDT | 73 | GREEN | 29 | No |
| BANUSDT | 64 | RED | 27 | No |
| BARDUSDT | 82 | GREEN | 29 | No |
| BASEDUSDT | 75 | GREEN | 29 | No |
| BATUSDT | 66 | GREEN | 14 | No |
| BBUSDT | 18 | GREEN | 10 | No |
| BCHUSDT | 86 | GREEN | 22 | No |
| BEAMUSDT | 75 | GREEN | 6 | No |
| BEATUSDT | 79 | RED | 22 | No |
| BERAUSDT | 56 | GREEN | 6 | No |
| BGBUSDT | 86 | GREEN | 7 | No |
| BICOUSDT | 11 | GREEN | 6 | No |
| BIGTIMEUSDT | 53 | GREEN | 18 | No |
| BILLUSDT | 71 | GREEN | 7 | No |
| BIOUSDT | 67 | GREEN | 12 | No |
| BIRBUSDT | 80 | RED | 12 | No |
| BLESSUSDT | 86 | GREEN | 32 | No |
| BLURUSDT | 23 | GREEN | 3 | No |
| BNBUSDT | 86 | GREEN | 30 | No |
| BOMEUSDT | 38 | GREEN | 16 | No |
| BREVUSDT | 32 | RED | 16 | No |
| BRUSDT | 68 | GREEN | 4 | No |
| BSBUSDT | 73 | GREEN | 3 | No |
| BSVUSDT | 37 | GREEN | 3 | No |
| BTCUSDT | 86 | GREEN | 32 | No |
| BTWUSDT | 86 | RED | 38 | Yes |
| CAKEUSDT | 12 | RED | 4 | No |
| CAPUSDT | 86 | GREEN | 11 | Yes |
| CATIUSDT | 33 | GREEN | 15 | No |
| CCUSDT | 44 | GREEN | 16 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CETUSUSDT | 8 | GREEN | 25 | No |
| CFGUSDT | 80 | GREEN | 12 | No |
| CFXUSDT | 78 | RED | 14 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 84 | GREEN | 9 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 86 | GREEN | 13 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 30 | RED | 8 | No |
| COAIUSDT | 22 | RED | 4 | No |
| COMPUSDT | 68 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 15 | GREEN | 4 | No |
| CPUSDT | 45 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 47 | RED | 10 | No |
| CRVUSDT | 86 | GREEN | 16 | No |
| CTRUSDT | 32 | GREEN | 3 | No |
| CTUSDT | 86 | GREEN | 13 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 70 | GREEN | 13 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 87 | GREEN | 13 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 10 | RED | 6 | No |
| DEXEUSDT | 25 | GREEN | 7 | No |
| DGAIUSDT | 28 | GREEN | 7 | No |
| DIAUSDT | 38 | GREEN | 25 | No |
| DOGEUSDT | 86 | RED | 23 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 25 | RED | 8 | No |
| DOSUSDT | 43 | GREEN | 12 | No |
| DOTUSDT | 86 | GREEN | 11 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 60 | GREEN | 6 | No |
| EDGEUSDT | 80 | RED | 14 | No |
| EGLDUSDT | 68 | GREEN | 17 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 73 | GREEN | 7 | No |
| ELICEUSDT | 28 | GREEN | 3 | No |
| ELSAUSDT | 61 | RED | 19 | No |
| ENAUSDT | 86 | GREEN | 31 | No |
| ENSOUSDT | 20 | RED | 8 | No |
| ENSUSDT | 60 | RED | 6 | No |
| ERAUSDT | 44 | GREEN | 17 | No |
| ESPUSDT | 26 | GREEN | 3 | No |
| ETCUSDT | 86 | GREEN | 8 | No |
| ETHFIUSDT | 86 | GREEN | 17 | No |
| ETHUSDT | 86 | GREEN | 31 | No |
| EULUSDT | 69 | RED | 12 | No |
| EVAAUSDT | 86 | GREEN | 28 | No |
| FARTCOINUSDT | 86 | GREEN | 15 | No |
| FETUSDT | 86 | GREEN | 14 | No |
| FFUSDT | 86 | RED | 30 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 86 | GREEN | 31 | No |
| FILUSDT | 86 | GREEN | 28 | No |
| FLOCKUSDT | 12 | GREEN | 3 | No |
| FLOKIUSDT | 78 | GREEN | 17 | No |
| FLUIDUSDT | 20 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 50 | GREEN | 14 | No |
| FOLKSUSDT | 36 | GREEN | 15 | No |
| FORMUSDT | 49 | RED | 14 | No |
| FRAXUSDT | 73 | RED | 30 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 87 | RED | 9 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 48 | RED | 22 | No |
| GIGGLEUSDT | 42 | GREEN | 2 | No |
| GMTUSDT | 8 | RED | 5 | No |
| GPSUSDT | 53 | GREEN | 18 | No |
| GRAMUSDT | 86 | RED | 20 | No |
| GRASSUSDT | 86 | GREEN | 27 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 26 | RED | 14 | No |
| GRVTUSDT | 57 | GREEN | 13 | No |
| GUSDT | 33 | RED | 9 | No |
| GWEIUSDT | 77 | GREEN | 14 | No |
| HAEDALUSDT | 40 | RED | 24 | No |
| HBARUSDT | 86 | RED | 18 | No |
| HOLOUSDT | 20 | RED | 21 | No |
| HOMEUSDT | 53 | GREEN | 30 | No |
| HUMAUSDT | 29 | GREEN | 25 | No |
| HUSDT | 37 | RED | 9 | No |
| HYPERUSDT | 18 | GREEN | 25 | No |
| HYPEUSDT | 86 | GREEN | 35 | No |
| ICNTUSDT | 86 | RED | 34 | No |
| ICPUSDT | 86 | GREEN | 12 | No |
| IDOLUSDT | 86 | RED | 15 | No |
| IDUSDT | 23 | GREEN | 29 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 19 | RED | 7 | No |
| INITUSDT | 86 | GREEN | 29 | Yes |
| INJUSDT | 86 | GREEN | 26 | No |
| INUSDT | 34 | GREEN | 23 | No |
| INXUSDT | 6 | RED | 4 | No |
| IOSTUSDT | 10 | GREEN | 16 | No |
| IOTAUSDT | 12 | GREEN | 16 | No |
| IOTXUSDT | 57 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 60 | GREEN | 17 | No |
| JASMYUSDT | 65 | RED | 12 | No |
| JCTUSDT | 81 | GREEN | 12 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JOEUSDT | 50 | RED | 11 | No |
| JSTUSDT | 56 | RED | 13 | No |
| JTOUSDT | 86 | GREEN | 16 | No |
| JUPUSDT | 86 | GREEN | 18 | No |
| KAIAUSDT | 81 | RED | 3 | No |
| KAITOUSDT | 65 | GREEN | 7 | No |
| KASUSDT | 86 | GREEN | 14 | No |
| KATUSDT | 36 | GREEN | 14 | No |
| KAVAUSDT | 41 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 48 | RED | 15 | No |
| KITEUSDT | 84 | GREEN | 10 | No |
| KMNOUSDT | 38 | GREEN | 12 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 81 | RED | 13 | No |
| LAUSDT | 21 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 86 | GREEN | 9 | No |
| LINEAUSDT | 11 | RED | 7 | No |
| LINKUSDT | 86 | RED | 26 | No |
| LISTAUSDT | 57 | RED | 4 | No |
| LITUSDT | 86 | GREEN | 21 | No |
| LPTUSDT | 39 | GREEN | 11 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 76 | GREEN | 9 | No |
| LTCUSDT | 86 | GREEN | 22 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 15 | GREEN | 13 | No |
| LYNUSDT | 5 | GREEN | 31 | No |
| MAGICUSDT | 30 | GREEN | 4 | No |
| MAGMAUSDT | 78 | GREEN | 32 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 84 | RED | 9 | No |
| MARSCOINUSDT | 86 | GREEN | 20 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 70 | GREEN | 5 | No |
| MEMEUSDT | 74 | GREEN | 26 | No |
| METISUSDT | 15 | GREEN | 11 | No |
| METUSDT | 56 | RED | 15 | No |
| MEUSDT | 35 | GREEN | 13 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 21 | RED | 6 | No |
| MIRAUSDT | 66 | GREEN | 16 | No |
| MMTUSDT | 86 | RED | 24 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 86 | RED | 13 | No |
| MOODENGUSDT | 8 | GREEN | 12 | No |
| MORPHOUSDT | 86 | GREEN | 8 | No |
| MOVEUSDT | 45 | RED | 21 | No |
| MOVRUSDT | 9 | RED | 20 | No |
| MUBARAKUSDT | 82 | GREEN | 12 | No |
| MUSDT | 31 | RED | 9 | No |
| MYXUSDT | 18 | GREEN | 5 | No |
| NAORISUSDT | 52 | GREEN | 7 | No |
| NEARUSDT | 86 | GREEN | 32 | No |
| NEMUSDT | 58 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 82 | GREEN | 17 | No |
| NILUSDT | 13 | GREEN | 18 | No |
| NMRUSDT | 47 | RED | 13 | No |
| NOTUSDT | 72 | GREEN | 14 | No |
| NTSKUSDT | 38 | GREEN | 5 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 86 | GREEN | 20 | No |
| ONEUSDT | 15 | GREEN | 32 | No |
| ONGUSDT | 12 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 82 | GREEN | 2 | No |
| OPNUSDT | 15 | RED | 20 | No |
| OPUSDT | 86 | GREEN | 29 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 76 | RED | 5 | No |
| OUSDT | 86 | RED | 26 | Yes |
| PARTIUSDT | 63 | RED | 12 | No |
| PBRUSDT | 22 | GREEN | 4 | No |
| PENDLEUSDT | 83 | GREEN | 26 | No |
| PENGUUSDT | 86 | GREEN | 30 | No |
| PEOPLEUSDT | 43 | RED | 8 | No |
| PEPEUSDT | 86 | GREEN | 34 | No |
| PHAUSDT | 44 | GREEN | 11 | No |
| PIEVERSEUSDT | 86 | GREEN | 33 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 86 | GREEN | 19 | No |
| PIXELUSDT | 28 | GREEN | 1 | No |
| PLUMEUSDT | 59 | GREEN | 8 | No |
| PNUTUSDT | 9 | RED | 28 | No |
| POLUSDT | 83 | GREEN | 10 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 86 | GREEN | 30 | No |
| POWERUSDT | 86 | RED | 28 | No |
| POWRUSDT | 28 | GREEN | 25 | No |
| PRLUSDT | 35 | RED | 8 | No |
| PROMUSDT | 84 | GREEN | 11 | No |
| PROSUSDT | 71 | RED | 10 | No |
| PROVEUSDT | 11 | GREEN | 1 | No |
| PUMPUSDT | 86 | GREEN | 28 | No |
| PYTHUSDT | 86 | GREEN | 8 | No |
| QNTUSDT | 86 | GREEN | 9 | No |
| QUSDT | 64 | RED | 8 | No |
| RAREUSDT | 20 | RED | 4 | No |
| RAVEUSDT | 71 | GREEN | 11 | No |
| RAYUSDT | 86 | GREEN | 13 | No |
| RECALLUSDT | 40 | GREEN | 22 | No |
| REDUSDT | 35 | RED | 3 | No |
| RENDERUSDT | 86 | GREEN | 16 | No |
| RESOLVUSDT | 56 | RED | 14 | No |
| REUSDT | 56 | RED | 14 | No |
| REZUSDT | 24 | GREEN | 15 | No |
| RIVERUSDT | 86 | RED | 30 | No |
| ROBOUSDT | 63 | GREEN | 13 | No |
| RUNEUSDT | 86 | RED | 18 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAHARAUSDT | 34 | RED | 25 | No |
| SANDUSDT | 78 | RED | 27 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 84 | GREEN | 2 | No |
| SEIUSDT | 86 | GREEN | 11 | No |
| SENTUSDT | 81 | GREEN | 14 | No |
| SHELLUSDT | 60 | RED | 11 | No |
| SHIBUSDT | 86 | GREEN | 19 | No |
| SIRENUSDT | 67 | RED | 10 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 86 | GREEN | 34 | No |
| SKYUSDT | 76 | RED | 17 | No |
| SLXUSDT | 10 | GREEN | 10 | No |
| SOLUSDT | 86 | GREEN | 31 | No |
| SOMIUSDT | 44 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 42 | GREEN | 5 | No |
| SPACEUSDT | 39 | GREEN | 5 | No |
| SPKUSDT | 55 | GREEN | 22 | No |
| SPXUSDT | 30 | GREEN | 5 | No |
| SQDUSDT | 21 | RED | 5 | No |
| SSVUSDT | 7 | GREEN | 8 | No |
| STABLEUSDT | 6 | GREEN | 17 | No |
| STONKUSDT | 78 | RED | 12 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 86 | RED | 31 | Yes |
| STXUSDT | 86 | GREEN | 19 | No |
| SUIUSDT | 86 | RED | 28 | No |
| SUPERUSDT | 20 | RED | 19 | No |
| SUSDT | 13 | GREEN | 21 | No |
| SUSHIUSDT | 15 | RED | 8 | No |
| SYNUSDT | 63 | RED | 13 | No |
| SYRUPUSDT | 36 | GREEN | 3 | No |
| TAGUSDT | 60 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 86 | GREEN | 29 | No |
| THETAUSDT | 12 | GREEN | 9 | No |
| THEUSDT | 15 | RED | 13 | No |
| TIAUSDT | 86 | RED | 8 | No |
| TLMUSDT | 22 | RED | 9 | No |
| TNSRUSDT | 39 | RED | 18 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 37 | GREEN | 1 | No |
| TRBUSDT | 66 | GREEN | 11 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 7 | No |
| TRUMPUSDT | 86 | GREEN | 23 | No |
| TRUSTUSDT | 86 | RED | 37 | No |
| TRXUSDT | 86 | GREEN | 13 | No |
| TSTOCKUSDT | 1 | RED | 3 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 64 | RED | 6 | No |
| UBUSDT | 52 | RED | 19 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 86 | GREEN | 11 | No |
| UNIUSDT | 86 | GREEN | 32 | No |
| USDBRLUSDT | 3 | RED | 4 | No |
| USDJPYUSDT | 31 | GREEN | 4 | No |
| USELESSUSDT | 86 | GREEN | 25 | No |
| USUALUSDT | 25 | RED | 7 | No |
| USUSDT | 14 | RED | 24 | No |
| VANAUSDT | 73 | RED | 8 | No |
| VELVETUSDT | 30 | RED | 33 | No |
| VETUSDT | 55 | GREEN | 8 | No |
| VIRTUALUSDT | 86 | GREEN | 7 | No |
| VTHOUSDT | 43 | GREEN | 10 | No |
| VVVUSDT | 86 | GREEN | 31 | No |
| WAXPUSDT | 11 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 58 | RED | 11 | No |
| WIFUSDT | 86 | RED | 24 | No |
| WLDUSDT | 86 | RED | 28 | No |
| WLFIUSDT | 86 | GREEN | 9 | No |
| WOOUSDT | 41 | RED | 18 | No |
| WUSDT | 77 | GREEN | 27 | No |
| XAIUSDT | 10 | RED | 24 | No |
| XANUSDT | 30 | GREEN | 5 | No |
| XLMUSDT | 86 | GREEN | 25 | No |
| XMRUSDT | 86 | GREEN | 24 | No |
| XPINUSDT | 14 | GREEN | 12 | No |
| XPLUSDT | 86 | GREEN | 22 | No |
| XRPUSDT | 86 | GREEN | 27 | No |
| XTZUSDT | 35 | RED | 18 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 8 | GREEN | 16 | No |
| ZAMAUSDT | 60 | GREEN | 25 | No |
| ZBTUSDT | 34 | RED | 2 | No |
| ZECUSDT | 86 | GREEN | 30 | No |
| ZENUSDT | 57 | GREEN | 6 | No |
| ZESTUSDT | 41 | RED | 10 | No |
| ZETAUSDT | 86 | GREEN | 13 | No |
| ZILUSDT | 63 | GREEN | 16 | No |
| ZKCUSDT | 25 | RED | 4 | No |
| ZKPUSDT | 7 | RED | 2 | No |
| ZKUSDT | 86 | GREEN | 19 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 86 | RED | 22 | No |
| ZRXUSDT | 8 | GREEN | 22 | No |
| 牛来USDT | 79 | GREEN | 14 | No |
| 龙虾USDT | 81 | RED | 3 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4852 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 15 | 1306 |
| $100m+ 24h futures turnover | 4 | 400 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5613; negative outcomes: 17516; flat: 0
- Win rate among scored outcomes: 24.3%
- Gross positive outcomes: 16804.845973 USDT
- Gross negative outcomes: 56831.725943 USDT
- Total estimated net after trading fees: -40026.879970 USDT
- Profit factor (gross gains / gross losses): 0.296
- Average winning outcome: 2.993915 USDT
- Average losing outcome: -3.244561 USDT
- Mean estimated net result: -30.53 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2802 | 644 | 2158 | -29.55 |
| breakout | 3243 | 755 | 2488 | -35.68 |
| ema_volume | 17084 | 4214 | 12870 | -29.71 |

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
