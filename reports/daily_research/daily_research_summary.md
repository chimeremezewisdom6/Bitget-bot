# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-21T20:05:44.353256+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 228
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2508
- Watch-only RSI conditions (no entry): 3993
- Two-snapshot order-book shadow outcomes: 23499
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 16761
- Checks meeting 40+ same-colour candles: 15

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 823
- Breakout-based trend starts found: 12678 (LONG: 5935; SHORT: 6743)
- Average direction-matching candle share in first hour: 24.8%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 823
- Complete trend events with early-window measurements: 12678

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12678 | 39.7% | 5796/12678 (45.7%) | -0.0269% |
| 10 | 12678 | 31.6% | 5924/12678 (46.7%) | -0.0228% |
| 15 | 12678 | 28.9% | 5891/12678 (46.5%) | -0.0196% |
| 20 | 12678 | 27.5% | 5884/12678 (46.4%) | -0.0232% |
| 30 | 12678 | 26.1% | 5866/12678 (46.3%) | -0.0107% |
| 60 | 12678 | 24.8% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 200
- LONG/SHORT ignition candidates (score at least 4/7): 22
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| HUMAUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.8016% | 1.6162% | 1.6694% | 5.994x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.388% | 0.5831% | 0.3506% | 2.174x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BASEDUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6685% | 1.1252% | 1.0951% | 16.005x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1986% | 0.498% | 0.5988% | 0.02x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| EDGEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5856% | 1.5924% | 1.825% | 2.226x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MMTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.382% | -0.8365% | -0.997% | 1.591x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| LISTAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.6821% | -1.275% | -1.3305% | 0.216x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| PIEVERSEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3149% | 0.2847% | 0.3216% | 1.919x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2009% | 0.1562% | -0.172% | 1.832x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ARXUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.8018% | -0.8852% | -0.0993% | 1.128x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| ATOMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1671% | 0.5031% | 0.3948% | 0.16x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SAHARAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1347% | 0.2969% | 0.2718% | 2.213x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3727% | 0.229% | 0.6905% | 11.678x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| DRIFTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6612% | -0.3317% | -0.4145% | 8.321x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| KITEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0171% | 1.0386% | 2.6773% | 5.506x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| POWERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4147% | 0.6036% | 0.5635% | 0.151x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RESOLVUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6623% | 1.2209% | 1.1819% | 0.992x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ICNTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1749% | -0.9115% | -0.6079% | 0.297x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| TAOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1692% | -0.2476% | -0.4562% | 6.861x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| USELESSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4492% | -0.6176% | -0.6818% | 1.084x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| GRIFFAINUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.43% | -2.4267% | 1.1308% | 2.927x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| BIRBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.308% | 0.6525% | -0.5876% | 3.856x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| JTOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4376% | 0.4376% | 0.3784% | 0.542x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZILUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.7134% | 0.4745% | 0.4678% | 2.553x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2743% | -0.8763% | -1.0111% | 0.726x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| FOGOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1582% | 0.317% | 0.3468% | 0.068x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2549% | 0.1698% | 0.1414% | 2.151x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ALLOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4808% | 0.7924% | 0.2767% | 0.079x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| NTSKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1914% | 0.5555% | 1.199% | 0.116x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BLURUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3676% | 0.3676% | 0.3676% | 0.225x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CAPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2368% | 0.3773% | 0.2214% | 3.704x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XTZUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1102% | 0.2759% | 0.2709% | 0.008x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TRBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2478% | 0.3011% | 0.3426% | 0.279x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HAEDALUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.432% | 0.432% | unavailable | 86.86x | 1/0 | OI_HISTORY_UNAVAILABLE |
| RAVEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3188% | 0.6933% | 0.6742% | 0.186x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| QUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1254% | 0.3727% | 0.269% | 0.348x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HOMEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5143% | -0.2926% | 5.2891% | 0.644x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYAIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.6972% | -4.4665% | -4.5314% | 0.482x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ONDOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.2525% | 1.2821% | 0.9996% | 0.708x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0866% | -0.2589% | 1.0056% | 0.246x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| INITUSDT | SHORT | 2026-12-21 10:50 | 20 | 40 | 0 | 40 / 60 | 66.67% | 12.9584%
| TRUSTUSDT | LONG | 2026-12-21 13:49 | 40 | 20 | 0 | 40 / 60 | 66.67% | 0.4679%
| PEPEUSDT | LONG | 2026-12-18 21:50 | 39 | 20 | 1 | 39 / 60 | 65.0% | 1.7958%
| LISTAUSDT | SHORT | 2026-12-19 02:15 | 21 | 39 | 0 | 39 / 60 | 65.0% | 10.0715%
| RIVERUSDT | LONG | 2026-12-19 01:50 | 39 | 17 | 4 | 39 / 60 | 65.0% | 13.4293%
| TAOUSDT | LONG | 2026-12-19 06:49 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.5144%
| BTWUSDT | SHORT | 2026-12-20 09:06 | 21 | 39 | 0 | 39 / 60 | 65.0% | 18.3881%
| IDOLUSDT | SHORT | 2026-12-21 12:34 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0632%
| INITUSDT | SHORT | 2026-12-21 11:51 | 21 | 39 | 0 | 39 / 60 | 65.0% | 10.6538%
| IDOLUSDT | SHORT | 2026-12-21 12:34 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0632%
| LISTAUSDT | LONG | 2026-12-19 04:10 | 38 | 21 | 1 | 38 / 60 | 63.33% | 11.1248%
| FILUSDT | LONG | 2026-12-18 21:30 | 38 | 22 | 0 | 38 / 60 | 63.33% | 2.3736%
| ENAUSDT | LONG | 2026-12-19 20:53 | 38 | 20 | 2 | 38 / 60 | 63.33% | 6.3108%
| HYPEUSDT | SHORT | 2026-12-20 01:44 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3042%
| IDOLUSDT | SHORT | 2026-12-21 11:33 | 21 | 38 | 1 | 38 / 60 | 63.33% | 6.3388%
| INITUSDT | LONG | 2026-12-21 18:21 | 38 | 22 | 0 | 38 / 60 | 63.33% | 23.63%
| SKYAIUSDT | SHORT | 2026-12-21 17:16 | 22 | 38 | 0 | 38 / 60 | 63.33% | 10.5727%
| FRAXUSDT | LONG | 2026-12-21 02:14 | 38 | 19 | 3 | 38 / 60 | 63.33% | 5.7595%
| MAGMAUSDT | LONG | 2026-12-21 09:15 | 38 | 21 | 1 | 38 / 60 | 63.33% | 4.6508%
| PONSUSDT | LONG | 2026-12-21 03:50 | 38 | 22 | 0 | 38 / 60 | 63.33% | 2.3462%
| FOGOUSDT | LONG | 2026-12-21 13:02 | 38 | 20 | 2 | 38 / 60 | 63.33% | 12.1784%
| IDOLUSDT | SHORT | 2026-12-21 11:33 | 21 | 38 | 1 | 38 / 60 | 63.33% | 6.3388%
| SKYAIUSDT | LONG | 2026-12-18 15:08 | 37 | 18 | 5 | 37 / 60 | 61.67% | 6.4535%
| BTCUSDT | SHORT | 2026-12-19 17:06 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.5416%
| HYPEUSDT | LONG | 2026-12-18 21:48 | 37 | 23 | 0 | 37 / 60 | 61.67% | 0.7609%
| OUSDT | SHORT | 2026-12-19 01:56 | 23 | 37 | 0 | 37 / 60 | 61.67% | 4.128%
| XMRUSDT | LONG | 2026-12-19 10:53 | 37 | 20 | 3 | 37 / 60 | 61.67% | 2.7959%
| FRAXUSDT | LONG | 2026-12-20 12:46 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.4911%
| ALGOUSDT | SHORT | 2026-12-20 11:47 | 21 | 37 | 2 | 37 / 60 | 61.67% | 1.503%
| PIEVERSEUSDT | SHORT | 2026-12-20 02:47 | 23 | 37 | 0 | 37 / 60 | 61.67% | 2.1033%
| TRUMPUSDT | LONG | 2026-12-20 13:09 | 37 | 22 | 1 | 37 / 60 | 61.67% | -0.3031%
| XMRUSDT | LONG | 2026-12-20 03:59 | 37 | 19 | 4 | 37 / 60 | 61.67% | 0.2249%
| IDOLUSDT | SHORT | 2026-12-21 13:34 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.3911%
| BTWUSDT | LONG | 2026-12-21 19:05 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.5647%
| FRAXUSDT | LONG | 2026-12-21 06:26 | 37 | 23 | 0 | 37 / 60 | 61.67% | 13.2539%
| ENAUSDT | LONG | 2026-12-21 13:58 | 37 | 20 | 3 | 37 / 60 | 61.67% | 0.426%
| FIGHTUSDT | SHORT | 2026-12-21 01:58 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.8864%
| PONSUSDT | SHORT | 2026-12-21 05:15 | 19 | 37 | 4 | 37 / 60 | 61.67% | 1.4625%
| IDOLUSDT | SHORT | 2026-12-21 13:34 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.3911%
| ETHUSDT | LONG | 2026-12-19 07:33 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.4941%
| ETHUSDT | SHORT | 2026-12-19 16:31 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.5927%
| PEPEUSDT | LONG | 2026-12-19 00:27 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.6605%
| PEPEUSDT | LONG | 2026-12-19 07:27 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.9329%
| ENAUSDT | LONG | 2026-12-18 20:53 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.865%
| EVAAUSDT | LONG | 2026-12-19 01:11 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.2108%
| BTWUSDT | SHORT | 2026-12-19 07:15 | 24 | 36 | 0 | 36 / 60 | 60.0% | 5.7619%
| PONSUSDT | LONG | 2026-12-19 00:34 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.1581%
| BIRBUSDT | LONG | 2026-12-19 07:23 | 36 | 13 | 11 | 36 / 60 | 60.0% | 2.7061%
| ZECUSDT | SHORT | 2026-12-20 09:48 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.1745%
| HYPEUSDT | LONG | 2026-12-20 00:29 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.018%
| HYPEUSDT | SHORT | 2026-12-20 09:36 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4154%
| NEARUSDT | LONG | 2026-12-19 21:05 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.8851%
| STRKUSDT | SHORT | 2026-12-20 10:01 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.0562%
| OUSDT | LONG | 2026-12-20 08:31 | 36 | 23 | 1 | 36 / 60 | 60.0% | -0.1807%
| ARBUSDT | LONG | 2026-12-20 02:34 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.6385%
| ALGOUSDT | LONG | 2026-12-20 16:33 | 36 | 20 | 4 | 36 / 60 | 60.0% | 3.0628%
| VETUSDT | SHORT | 2026-12-20 06:10 | 23 | 36 | 1 | 36 / 60 | 60.0% | 3.1591%
| AKEUSDT | SHORT | 2026-12-20 09:32 | 24 | 36 | 0 | 36 / 60 | 60.0% | 16.3015%
| PIEVERSEUSDT | SHORT | 2026-12-19 21:39 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.6567%
| EVAAUSDT | SHORT | 2026-12-20 15:01 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.082%
| INJUSDT | LONG | 2026-12-19 21:00 | 36 | 20 | 4 | 36 / 60 | 60.0% | 1.7626%
| FIGHTUSDT | LONG | 2026-12-20 12:48 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.4053%
| ROBOUSDT | LONG | 2026-12-21 13:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 4.4903%
| HOMEUSDT | LONG | 2026-12-21 12:39 | 36 | 24 | 0 | 36 / 60 | 60.0% | 23.1049%
| FIGHTUSDT | SHORT | 2026-12-21 13:39 | 23 | 36 | 1 | 36 / 60 | 60.0% | 1.0373%
| FIGHTUSDT | SHORT | 2026-12-21 15:13 | 23 | 36 | 1 | 36 / 60 | 60.0% | 8.2356%
| CYSUSDT | SHORT | 2026-12-21 12:45 | 23 | 36 | 1 | 36 / 60 | 60.0% | 3.2869%
| GWEIUSDT | LONG | 2026-12-21 12:45 | 36 | 20 | 4 | 36 / 60 | 60.0% | 10.1277%
| ROBOUSDT | LONG | 2026-12-21 13:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 4.4903%
| BTCUSDT | LONG | 2026-12-18 21:43 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.1443%
| MMTUSDT | LONG | 2026-12-19 04:01 | 35 | 22 | 3 | 35 / 60 | 58.33% | 6.766%
| NEARUSDT | LONG | 2026-12-19 01:29 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.4087%
| NEARUSDT | SHORT | 2026-12-19 05:12 | 25 | 35 | 0 | 35 / 60 | 58.33% | -0.6067%
| WLDUSDT | LONG | 2026-12-19 05:04 | 35 | 21 | 4 | 35 / 60 | 58.33% | 2.2481%
| LISTAUSDT | SHORT | 2026-12-19 00:58 | 25 | 35 | 0 | 35 / 60 | 58.33% | 5.3625%
| ENAUSDT | LONG | 2026-12-18 23:28 | 35 | 23 | 2 | 35 / 60 | 58.33% | 1.2028%
| TAOUSDT | LONG | 2026-12-19 10:33 | 35 | 24 | 1 | 35 / 60 | 58.33% | 0.0664%
| EVAAUSDT | LONG | 2026-12-19 05:55 | 35 | 24 | 1 | 35 / 60 | 58.33% | 3.1649%
| FRAXUSDT | SHORT | 2026-12-19 05:20 | 23 | 35 | 2 | 35 / 60 | 58.33% | 1.0742%
| FIGHTUSDT | SHORT | 2026-12-19 02:21 | 25 | 35 | 0 | 35 / 60 | 58.33% | 1.8023%
| FIGHTUSDT | SHORT | 2026-12-19 09:21 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.2046%
| XLMUSDT | LONG | 2026-12-19 01:29 | 35 | 23 | 2 | 35 / 60 | 58.33% | 0.3998%
| USELESSUSDT | LONG | 2026-12-19 00:56 | 35 | 20 | 5 | 35 / 60 | 58.33% | 4.6397%
| APTUSDT | LONG | 2026-12-19 08:17 | 35 | 23 | 2 | 35 / 60 | 58.33% | 1.3903%
| TRUSTUSDT | LONG | 2026-12-19 03:43 | 35 | 25 | 0 | 35 / 60 | 58.33% | 15.0147%
| BLESSUSDT | LONG | 2026-12-19 02:33 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.9957%
| ZECUSDT | SHORT | 2026-12-20 15:29 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.6072%
| SKYAIUSDT | SHORT | 2026-12-20 00:11 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.4709%
| BTWUSDT | SHORT | 2026-12-20 12:00 | 25 | 35 | 0 | 35 / 60 | 58.33% | 5.555%
| CYSUSDT | LONG | 2026-12-20 05:44 | 35 | 24 | 1 | 35 / 60 | 58.33% | 8.8376%
| STRKUSDT | LONG | 2026-12-20 05:45 | 35 | 25 | 0 | 35 / 60 | 58.33% | 4.6194%
| BTCUSDT | SHORT | 2026-12-20 21:37 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.5447%
| ZECUSDT | SHORT | 2026-12-21 05:15 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.8016%
| HYPEUSDT | SHORT | 2026-12-21 17:14 | 25 | 35 | 0 | 35 / 60 | 58.33% | 1.1589%
| INITUSDT | LONG | 2026-12-21 06:34 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.3473%
| INITUSDT | SHORT | 2026-12-21 16:38 | 25 | 35 | 0 | 35 / 60 | 58.33% | 5.2184%
| BTWUSDT | SHORT | 2026-12-21 06:50 | 25 | 35 | 0 | 35 / 60 | 58.33% | 12.2129%
| ONDOUSDT | LONG | 2026-12-21 02:05 | 35 | 17 | 8 | 35 / 60 | 58.33% | 4.2414%
| NEARUSDT | SHORT | 2026-12-21 12:47 | 23 | 35 | 2 | 35 / 60 | 58.33% | 0.5865%
| POWERUSDT | SHORT | 2026-12-21 08:50 | 25 | 35 | 0 | 35 / 60 | 58.33% | 3.5688%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 23 | GREEN | 3 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 75 | RED | 6 | No |
| 1000SATSUSDT | 58 | GREEN | 5 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 75 | RED | 21 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 75 | GREEN | 15 | No |
| AEONUSDT | 48 | RED | 4 | No |
| AEROUSDT | 75 | RED | 10 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 75 | RED | 28 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 75 | GREEN | 29 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 75 | RED | 11 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 67 | RED | 7 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 61 | RED | 17 | No |
| APTUSDT | 75 | RED | 18 | No |
| ARBUSDT | 75 | RED | 24 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 70 | GREEN | 4 | No |
| ARXUSDT | 65 | GREEN | 20 | No |
| ASTERUSDT | 75 | RED | 10 | No |
| ATOMUSDT | 75 | RED | 11 | No |
| ATUSDT | 53 | RED | 21 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 75 | RED | 23 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 16 | GREEN | 2 | No |
| AXISUSDT | 46 | RED | 5 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 34 | RED | 25 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 54 | RED | 7 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 52 | GREEN | 9 | No |
| BASEDUSDT | 39 | GREEN | 7 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 75 | RED | 27 | No |
| BEAMUSDT | 68 | RED | 3 | No |
| BEATUSDT | 71 | RED | 18 | No |
| BERAUSDT | 35 | GREEN | 4 | No |
| BGBUSDT | 75 | GREEN | 7 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 40 | GREEN | 10 | No |
| BILLUSDT | 51 | RED | 13 | No |
| BIOUSDT | 36 | GREEN | 5 | No |
| BIRBUSDT | 54 | GREEN | 26 | No |
| BLESSUSDT | 75 | GREEN | 23 | No |
| BLURUSDT | 22 | GREEN | 1 | No |
| BNBUSDT | 75 | RED | 29 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 57 | RED | 11 | No |
| BSBUSDT | 58 | GREEN | 8 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 75 | GREEN | 33 | Yes |
| BTWUSDT | 75 | GREEN | 36 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 56 | GREEN | 3 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 69 | GREEN | 13 | No |
| CFXUSDT | 52 | RED | 24 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 73 | RED | 20 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 63 | RED | 15 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 41 | RED | 11 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 52 | GREEN | 5 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 66 | GREEN | 2 | No |
| CROSSUSDT | 17 | RED | 21 | No |
| CROUSDT | 38 | GREEN | 4 | No |
| CRVUSDT | 75 | RED | 11 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 75 | GREEN | 10 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 51 | RED | 26 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 70 | RED | 9 | No |
| DATAUSDT | 35 | GREEN | 6 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 25 | RED | 1 | No |
| DOGEUSDT | 75 | RED | 30 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 33 | GREEN | 17 | No |
| DOTUSDT | 75 | RED | 14 | No |
| DRIFTUSDT | 7 | GREEN | 5 | No |
| DYMUSDT | 34 | GREEN | 17 | No |
| EDGEUSDT | 48 | GREEN | 30 | No |
| EGLDUSDT | 48 | RED | 19 | No |
| EIGENUSDT | 58 | RED | 12 | No |
| ELICEUSDT | 36 | RED | 4 | No |
| ELSAUSDT | 67 | RED | 11 | Yes |
| ENAUSDT | 75 | RED | 32 | No |
| ENSOUSDT | 19 | RED | 4 | No |
| ENSUSDT | 70 | RED | 3 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 36 | GREEN | 4 | No |
| ETCUSDT | 75 | RED | 22 | No |
| ETHFIUSDT | 75 | RED | 9 | No |
| ETHUSDT | 75 | GREEN | 33 | No |
| EULUSDT | 56 | RED | 3 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 75 | GREEN | 27 | No |
| FARTCOINUSDT | 75 | RED | 24 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 75 | GREEN | 18 | No |
| FFUSDT | 68 | GREEN | 7 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 63 | GREEN | 33 | No |
| FILUSDT | 75 | RED | 24 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 70 | GREEN | 14 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 9 | GREEN | 19 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 16 | RED | 8 | No |
| FRAXUSDT | 32 | GREEN | 34 | No |
| FUSDT | 7 | GREEN | 8 | No |
| GALAUSDT | 75 | GREEN | 16 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 27 | RED | 14 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 46 | GREEN | 3 | No |
| GRAMUSDT | 75 | GREEN | 8 | No |
| GRASSUSDT | 73 | RED | 3 | No |
| GRIFFAINUSDT | 22 | RED | 20 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 66 | RED | 16 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 65 | RED | 26 | No |
| HAEDALUSDT | 20 | RED | 8 | No |
| HBARUSDT | 75 | RED | 17 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 28 | RED | 34 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 30 | GREEN | 12 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 75 | RED | 33 | No |
| ICNTUSDT | 75 | RED | 33 | No |
| ICPUSDT | 75 | RED | 14 | No |
| IDOLUSDT | 75 | RED | 31 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 22 | RED | 6 | No |
| INFYUSDT | 24 | GREEN | 3 | No |
| INITUSDT | 75 | GREEN | 35 | Yes |
| INJUSDT | 75 | RED | 20 | No |
| INUSDT | 22 | RED | 7 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 44 | RED | 10 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 47 | RED | 8 | No |
| JASMYUSDT | 47 | RED | 9 | No |
| JCTUSDT | 70 | RED | 8 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 40 | GREEN | 6 | No |
| JTOUSDT | 74 | GREEN | 18 | No |
| JUPUSDT | 75 | RED | 14 | No |
| KAIAUSDT | 51 | RED | 5 | No |
| KAITOUSDT | 67 | RED | 3 | No |
| KASUSDT | 75 | GREEN | 10 | No |
| KATUSDT | 13 | GREEN | 29 | No |
| KAVAUSDT | 54 | GREEN | 6 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 65 | GREEN | 12 | No |
| KMNOUSDT | 10 | GREEN | 7 | No |
| KUAISHOUUSDT | 19 | RED | 5 | No |
| LABUSDT | 73 | RED | 15 | No |
| LAUSDT | 19 | RED | 15 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 75 | RED | 8 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 75 | RED | 23 | No |
| LISTAUSDT | 46 | RED | 30 | No |
| LITUSDT | 75 | RED | 16 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 62 | RED | 11 | No |
| LTCUSDT | 75 | RED | 28 | No |
| LUMIAUSDT | 36 | GREEN | 4 | No |
| LUNAUSDT | 12 | RED | 6 | No |
| LUNCUSDT | 32 | RED | 20 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 64 | GREEN | 18 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 59 | RED | 33 | No |
| MARSCOINUSDT | 75 | GREEN | 7 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 59 | RED | 3 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 49 | RED | 24 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 60 | RED | 7 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 22 | GREEN | 9 | No |
| MIRAUSDT | 23 | RED | 9 | No |
| MMTUSDT | 75 | GREEN | 22 | No |
| MONUSDT | 73 | GREEN | 2 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 71 | GREEN | 10 | No |
| MOVEUSDT | 28 | GREEN | 13 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 71 | GREEN | 7 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 62 | RED | 6 | No |
| NEARUSDT | 75 | RED | 29 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 55 | RED | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 71 | GREEN | 12 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 31 | RED | 23 | No |
| NTSKUSDT | 25 | GREEN | 6 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 75 | GREEN | 29 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 69 | RED | 5 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 75 | GREEN | 10 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 14 | GREEN | 8 | No |
| ORDIUSDT | 65 | RED | 4 | No |
| OUSDT | 66 | RED | 28 | Yes |
| PARTIUSDT | 50 | GREEN | 5 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 72 | RED | 13 | No |
| PENGUUSDT | 75 | GREEN | 8 | No |
| PEOPLEUSDT | 56 | GREEN | 4 | No |
| PEPEUSDT | 75 | GREEN | 27 | Yes |
| PHAUSDT | 15 | RED | 14 | No |
| PIEVERSEUSDT | 75 | GREEN | 29 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 75 | RED | 17 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 55 | RED | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 72 | GREEN | 7 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 75 | GREEN | 29 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 73 | GREEN | 33 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 72 | RED | 12 | No |
| PROSUSDT | 61 | GREEN | 16 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 75 | RED | 18 | No |
| PYTHUSDT | 75 | RED | 12 | No |
| QNTUSDT | 75 | RED | 12 | No |
| QUSDT | 50 | GREEN | 14 | No |
| RAREUSDT | 34 | GREEN | 5 | No |
| RAVEUSDT | 61 | GREEN | 21 | No |
| RAYUSDT | 75 | RED | 6 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 75 | RED | 13 | No |
| RESOLVUSDT | 36 | RED | 21 | No |
| REUSDT | 45 | GREEN | 8 | No |
| REZUSDT | 15 | RED | 16 | No |
| RIVERUSDT | 75 | GREEN | 24 | No |
| ROBOUSDT | 22 | GREEN | 10 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 68 | RED | 10 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 35 | GREEN | 8 | No |
| SANDUSDT | 75 | RED | 11 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 60 | GREEN | 21 | No |
| SEIUSDT | 75 | RED | 13 | No |
| SENTUSDT | 62 | RED | 14 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 75 | RED | 11 | No |
| SIRENUSDT | 50 | RED | 14 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 75 | RED | 33 | No |
| SKYUSDT | 65 | RED | 22 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 75 | GREEN | 29 | No |
| SOMIUSDT | 31 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 45 | GREEN | 14 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 51 | RED | 15 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 27 | RED | 6 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 61 | RED | 8 | No |
| STRKUSDT | 75 | GREEN | 31 | Yes |
| STXUSDT | 75 | RED | 6 | No |
| SUIUSDT | 75 | RED | 33 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 13 | GREEN | 7 | No |
| TAGUSDT | 57 | GREEN | 23 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 75 | RED | 22 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 75 | RED | 17 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 56 | GREEN | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 75 | RED | 23 | No |
| TRUSTUSDT | 46 | GREEN | 25 | No |
| TRXUSDT | 75 | RED | 11 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 69 | RED | 13 | No |
| UBUSDT | 53 | RED | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 69 | RED | 8 | No |
| UNIUSDT | 75 | RED | 17 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 75 | GREEN | 23 | No |
| USUALUSDT | 22 | GREEN | 6 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 61 | RED | 2 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 32 | GREEN | 6 | No |
| VIRTUALUSDT | 75 | RED | 10 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 75 | RED | 28 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 20 | GREEN | 4 | No |
| WIFUSDT | 75 | RED | 12 | No |
| WLDUSDT | 75 | GREEN | 21 | No |
| WLFIUSDT | 75 | RED | 11 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 46 | GREEN | 13 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 75 | GREEN | 22 | No |
| XMRUSDT | 75 | GREEN | 26 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 75 | GREEN | 11 | No |
| XRPUSDT | 75 | RED | 29 | Yes |
| XTZUSDT | 18 | GREEN | 12 | No |
| XVGUSDT | 30 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 47 | RED | 11 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 75 | GREEN | 30 | No |
| ZENUSDT | 62 | RED | 10 | No |
| ZESTUSDT | 33 | GREEN | 6 | No |
| ZETAUSDT | 63 | GREEN | 12 | No |
| ZILUSDT | 22 | GREEN | 8 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 68 | RED | 11 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 75 | GREEN | 12 | No |
| 牛来USDT | 71 | GREEN | 6 | No |
| 龙虾USDT | 70 | RED | 12 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4878 |
| $1m–$10m 24h futures turnover | 50 | 4804 |
| $10m–$100m 24h futures turnover | 16 | 1992 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5494; negative outcomes: 18005; flat: 0
- Win rate among scored outcomes: 23.4%
- Gross positive outcomes: 26824.025901 USDT
- Gross negative outcomes: 72084.086510 USDT
- Total estimated net after trading fees: -45260.060609 USDT
- Profit factor (gross gains / gross losses): 0.372
- Average winning outcome: 4.882422 USDT
- Average losing outcome: -4.003559 USDT
- Mean estimated net result: -34.07 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3309 | 778 | 2531 | -36.53 |
| breakout | 2946 | 511 | 2435 | -42.83 |
| ema_volume | 17244 | 4205 | 13039 | -32.10 |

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
