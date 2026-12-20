# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-20T19:33:15.691952+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 221
- Current Bitget turnover-watchlist contracts: 123
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2575
- Watch-only RSI conditions (no entry): 3809
- Two-snapshot order-book shadow outcomes: 23616
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 15520
- Checks meeting 40+ same-colour candles: 14

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 816
- Breakout-based trend starts found: 12685 (LONG: 6537; SHORT: 6148)
- Average direction-matching candle share in first hour: 26.0%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 816
- Complete trend events with early-window measurements: 12685

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12685 | 40.6% | 5867/12685 (46.3%) | -0.0265% |
| 10 | 12685 | 32.6% | 5967/12685 (47.0%) | -0.0203% |
| 15 | 12685 | 30.1% | 5898/12685 (46.5%) | -0.0280% |
| 20 | 12685 | 28.8% | 5851/12685 (46.1%) | -0.0330% |
| 30 | 12685 | 27.4% | 5876/12685 (46.3%) | -0.0257% |
| 60 | 12685 | 26.0% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 204
- LONG/SHORT ignition candidates (score at least 4/7): 14
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| STXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2047% | 0.2047% | 0.1111% | 171.03x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MMTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9091% | 1.2928% | 0.9926% | 0.63x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CYSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2309% | 1.0946% | 4.5697% | 1.951x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PROSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9598% | 0.9444% | 0.9029% | 1.207x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BASEDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7183% | 1.0724% | 0.3841% | 0.017x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MUBARAKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4534% | -0.7304% | -0.8654% | 0.522x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ZETAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2331% | -0.326% | -0.2716% | 2.197x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| BEATUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3976% | -0.3276% | -0.123% | 0.067x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| INITUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2651% | -1.1406% | -2.3067% | 3.816x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| USELESSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.3543% | -1.6945% | -1.1337% | 2.826x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| ARBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3673% | -0.2511% | 0.4371% | 0.042x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1721% | 0.7792% | 0.9058% | 4.085x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FRAXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1009% | 0.8824% | 0.648% | 0.377x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6693% | -0.4966% | 0.3498% | 0.223x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| WOOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7928% | -2.0134% | -1.9043% | 0.21x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| FORMUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4946% | -0.4946% | -0.4857% | 32.961x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| PYTHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4561% | -0.4561% | -0.4895% | 4.033x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| GRIFFAINUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1149% | -2.2497% | 1.3947% | 0.31x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AXISUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.179% | -0.2534% | unavailable | 2.927x | 0/1 | OI_HISTORY_UNAVAILABLE |
| FFUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3151% | -0.5658% | -0.3829% | 0.868x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| 牛来USDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0805% | 1.0566% | 1.4804% | 1.771x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| OPGUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5092% | -0.3189% | -0.5879% | 0.738x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ORDIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2675% | 0.357% | 0.2391% | 54.648x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| QUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3658% | -0.2829% | -0.2612% | 26.556x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| BRUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6486% | -1.286% | -1.1405% | 25.269x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| UAIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2859% | -1.169% | -1.5476% | 1.893x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| HYPEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1132% | 0.1777% | 0.1404% | 2.515x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1864% | -0.24% | -0.3325% | 2.101x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| TAOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2488% | -0.2141% | -0.1043% | 1.027x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| PIEVERSEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1613% | -0.3778% | -0.292% | 3.308x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| FIGHTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3925% | -0.3164% | -0.225% | 2.386x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| EIGENUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.4902% | 0.3038% | 1.565x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1799% | -0.2248% | 0.416% | 0.018x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| MORPHOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.15% | -0.5003% | -0.5602% | 1.527x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| QNTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2211% | 0.2047% | 0.1755% | 1.057x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SIRENUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3941% | 1.494% | 1.0834% | 5.012x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2786% | -0.2786% | -0.317% | 0.486x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| VIRTUALUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.3894% | -0.0326% | -0.09% | 5.395x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| FLOKIUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.1256% | -0.2509% | -0.3385% | 0.455x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| PENGUUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | -0.0593% | 0.1187% | 0.2952% | 0.405x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| BLESSUSDT | LONG | 2026-12-18 00:10 | 42 | 18 | 0 | 42 / 60 | 70.0% | 33.7396%
| ALGOUSDT | SHORT | 2026-12-18 13:24 | 19 | 40 | 1 | 40 / 60 | 66.67% | 2.8922%
| PIEVERSEUSDT | LONG | 2026-12-17 19:16 | 40 | 20 | 0 | 40 / 60 | 66.67% | 3.5166%
| BANUSDT | SHORT | 2026-12-18 09:37 | 19 | 40 | 1 | 40 / 60 | 66.67% | 12.1867%
| LISTAUSDT | LONG | 2026-12-18 07:03 | 39 | 20 | 1 | 39 / 60 | 65.0% | 0.741%
| FRAXUSDT | LONG | 2026-12-17 21:34 | 39 | 21 | 0 | 39 / 60 | 65.0% | 5.254%
| PEPEUSDT | LONG | 2026-12-18 21:50 | 39 | 20 | 1 | 39 / 60 | 65.0% | 1.7958%
| LISTAUSDT | SHORT | 2026-12-19 02:15 | 21 | 39 | 0 | 39 / 60 | 65.0% | 10.0715%
| RIVERUSDT | LONG | 2026-12-19 01:50 | 39 | 17 | 4 | 39 / 60 | 65.0% | 13.4293%
| TAOUSDT | LONG | 2026-12-19 06:49 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.5144%
| BTWUSDT | SHORT | 2026-12-20 09:06 | 21 | 39 | 0 | 39 / 60 | 65.0% | 18.3881%
| BTCUSDT | SHORT | 2026-12-17 23:07 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.7722%
| ETHUSDT | SHORT | 2026-12-18 12:06 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3533%
| STRKUSDT | LONG | 2026-12-18 17:01 | 38 | 22 | 0 | 38 / 60 | 63.33% | 0.3827%
| BANUSDT | LONG | 2026-12-18 05:05 | 38 | 21 | 1 | 38 / 60 | 63.33% | 2.3363%
| LISTAUSDT | LONG | 2026-12-19 04:10 | 38 | 21 | 1 | 38 / 60 | 63.33% | 11.1248%
| FILUSDT | LONG | 2026-12-18 21:30 | 38 | 22 | 0 | 38 / 60 | 63.33% | 2.3736%
| ENAUSDT | LONG | 2026-12-19 20:53 | 38 | 20 | 2 | 38 / 60 | 63.33% | 6.3108%
| HYPEUSDT | SHORT | 2026-12-20 01:44 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3042%
| ZECUSDT | SHORT | 2026-12-18 08:04 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.0104%
| HYPEUSDT | LONG | 2026-12-18 03:31 | 37 | 21 | 2 | 37 / 60 | 61.67% | 0.3556%
| RIVERUSDT | LONG | 2026-12-18 07:38 | 37 | 20 | 3 | 37 / 60 | 61.67% | -0.8621%
| AKEUSDT | LONG | 2026-12-18 16:07 | 37 | 23 | 0 | 37 / 60 | 61.67% | 3.3032%
| PIEVERSEUSDT | LONG | 2026-12-18 08:01 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.8881%
| EVAAUSDT | LONG | 2026-12-18 12:01 | 37 | 19 | 4 | 37 / 60 | 61.67% | 4.782%
| BANUSDT | SHORT | 2026-12-18 10:45 | 21 | 37 | 2 | 37 / 60 | 61.67% | 3.4946%
| PIUSDT | LONG | 2026-12-18 14:19 | 37 | 22 | 1 | 37 / 60 | 61.67% | 2.1784%
| NMRUSDT | LONG | 2026-12-18 08:06 | 37 | 21 | 2 | 37 / 60 | 61.67% | 0.6319%
| FFUSDT | LONG | 2026-12-18 15:07 | 37 | 20 | 3 | 37 / 60 | 61.67% | 9.516%
| PROSUSDT | LONG | 2026-12-18 16:02 | 37 | 19 | 4 | 37 / 60 | 61.67% | 4.797%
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
| IDOLUSDT | LONG | 2026-12-17 12:40 | 36 | 19 | 5 | 36 / 60 | 60.0% | 4.3026%
| BTCUSDT | LONG | 2026-12-18 06:01 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.0439%
| ETHUSDT | SHORT | 2026-12-17 23:14 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.7664%
| HYPEUSDT | SHORT | 2026-12-18 02:16 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.6181%
| OUSDT | LONG | 2026-12-17 19:13 | 36 | 24 | 0 | 36 / 60 | 60.0% | 11.4693%
| LISTAUSDT | LONG | 2026-12-18 10:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.9988%
| LISTAUSDT | LONG | 2026-12-18 16:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | -2.4998%
| ENAUSDT | SHORT | 2026-12-18 09:07 | 23 | 36 | 1 | 36 / 60 | 60.0% | 1.4449%
| FRAXUSDT | LONG | 2026-12-18 03:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.4235%
| NEARUSDT | SHORT | 2026-12-18 13:16 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4616%
| SIRENUSDT | LONG | 2026-12-17 21:26 | 36 | 19 | 5 | 36 / 60 | 60.0% | 7.4038%
| BCHUSDT | SHORT | 2026-12-18 12:50 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.1317%
| PONSUSDT | SHORT | 2026-12-17 19:48 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.2094%
| PONSUSDT | SHORT | 2026-12-17 23:00 | 21 | 36 | 3 | 36 / 60 | 60.0% | 3.9275%
| PONSUSDT | SHORT | 2026-12-18 05:56 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.0102%
| XMRUSDT | LONG | 2026-12-18 15:49 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.734%
| BEATUSDT | LONG | 2026-12-17 20:34 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.5%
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
| SOLUSDT | SHORT | 2026-12-18 01:20 | 24 | 35 | 1 | 35 / 60 | 58.33% | 1.1444%
| HYPEUSDT | LONG | 2026-12-18 04:32 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.3446%
| OUSDT | SHORT | 2026-12-18 00:04 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.5131%
| OUSDT | SHORT | 2026-12-18 07:38 | 25 | 35 | 0 | 35 / 60 | 58.33% | 7.0213%
| LISTAUSDT | LONG | 2026-12-18 04:53 | 35 | 21 | 4 | 35 / 60 | 58.33% | 1.3082%
| LISTAUSDT | LONG | 2026-12-18 05:59 | 35 | 22 | 3 | 35 / 60 | 58.33% | 2.2583%
| LISTAUSDT | LONG | 2026-12-18 11:19 | 35 | 25 | 0 | 35 / 60 | 58.33% | 5.3208%
| CAPUSDT | SHORT | 2026-12-17 20:59 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.6286%
| POWERUSDT | LONG | 2026-12-17 22:19 | 35 | 24 | 1 | 35 / 60 | 58.33% | -0.7634%
| ICNTUSDT | LONG | 2026-12-18 08:13 | 35 | 24 | 1 | 35 / 60 | 58.33% | 3.4032%
| FIGHTUSDT | LONG | 2026-12-18 04:50 | 35 | 24 | 1 | 35 / 60 | 58.33% | -0.6023%
| BTWUSDT | LONG | 2026-12-18 10:24 | 35 | 25 | 0 | 35 / 60 | 58.33% | 2.0289%
| AKEUSDT | LONG | 2026-12-18 07:43 | 35 | 24 | 1 | 35 / 60 | 58.33% | 4.0197%
| ALGOUSDT | LONG | 2026-12-18 14:44 | 35 | 24 | 1 | 35 / 60 | 58.33% | 1.5123%
| ARXUSDT | LONG | 2026-12-18 14:53 | 35 | 24 | 1 | 35 / 60 | 58.33% | 10.2336%
| LTCUSDT | LONG | 2026-12-18 16:42 | 35 | 20 | 5 | 35 / 60 | 58.33% | 0.0243%
| EVAAUSDT | SHORT | 2026-12-17 23:00 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.0476%
| XLMUSDT | LONG | 2026-12-17 21:47 | 35 | 23 | 2 | 35 / 60 | 58.33% | 0.156%
| XLMUSDT | SHORT | 2026-12-18 13:13 | 21 | 35 | 4 | 35 / 60 | 58.33% | 0.6819%
| BCHUSDT | SHORT | 2026-12-18 09:01 | 19 | 35 | 6 | 35 / 60 | 58.33% | 0.9425%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 20 | GREEN | 3 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 70 | GREEN | 6 | No |
| 1000SATSUSDT | 55 | GREEN | 7 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 70 | GREEN | 19 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 70 | GREEN | 16 | No |
| AEONUSDT | 43 | GREEN | 5 | No |
| AEROUSDT | 70 | GREEN | 24 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 70 | GREEN | 28 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 70 | GREEN | 30 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 70 | RED | 18 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 60 | RED | 4 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 56 | GREEN | 26 | No |
| APTUSDT | 70 | RED | 15 | No |
| ARBUSDT | 70 | RED | 27 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 34 | GREEN | 2 | Yes |
| ARUSDT | 65 | RED | 8 | No |
| ARXUSDT | 60 | GREEN | 13 | No |
| ASTERUSDT | 70 | GREEN | 15 | No |
| ATOMUSDT | 70 | RED | 14 | No |
| ATUSDT | 48 | RED | 9 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 70 | GREEN | 18 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 16 | GREEN | 2 | No |
| AXISUSDT | 43 | GREEN | 5 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 29 | GREEN | 9 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 49 | GREEN | 21 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 47 | GREEN | 13 | No |
| BASEDUSDT | 34 | GREEN | 13 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 70 | RED | 26 | No |
| BEAMUSDT | 63 | GREEN | 5 | No |
| BEATUSDT | 68 | RED | 16 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 70 | GREEN | 9 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 33 | GREEN | 11 | No |
| BILLUSDT | 48 | RED | 10 | No |
| BIOUSDT | 31 | GREEN | 11 | No |
| BIRBUSDT | 49 | GREEN | 22 | No |
| BLESSUSDT | 70 | GREEN | 28 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 70 | GREEN | 29 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 54 | RED | 13 | No |
| BSBUSDT | 51 | RED | 19 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 70 | RED | 33 | Yes |
| BTWUSDT | 70 | GREEN | 30 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 51 | GREEN | 17 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 64 | GREEN | 12 | No |
| CFXUSDT | 47 | GREEN | 9 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 68 | RED | 13 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 58 | RED | 25 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 34 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 47 | GREEN | 8 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 61 | RED | 1 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 35 | RED | 3 | No |
| CRVUSDT | 70 | GREEN | 10 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 9 | GREEN | 26 | No |
| CTUSDT | 70 | RED | 7 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 46 | GREEN | 33 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 65 | RED | 11 | No |
| DATAUSDT | 30 | GREEN | 3 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 22 | GREEN | 0 | No |
| DOGEUSDT | 70 | RED | 27 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 70 | GREEN | 5 | No |
| DYMUSDT | 27 | GREEN | 11 | No |
| EDGEUSDT | 43 | RED | 12 | No |
| EGLDUSDT | 43 | GREEN | 27 | No |
| EIGENUSDT | 53 | GREEN | 12 | No |
| ELICEUSDT | 29 | RED | 6 | No |
| ELSAUSDT | 67 | RED | 11 | Yes |
| ENAUSDT | 70 | RED | 30 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 65 | GREEN | 3 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 70 | RED | 20 | No |
| ETHFIUSDT | 70 | GREEN | 17 | No |
| ETHUSDT | 70 | RED | 31 | No |
| EULUSDT | 53 | GREEN | 2 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 70 | GREEN | 33 | No |
| FARTCOINUSDT | 70 | GREEN | 22 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 70 | RED | 15 | No |
| FFUSDT | 63 | RED | 11 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 58 | GREEN | 35 | No |
| FILUSDT | 70 | GREEN | 13 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 65 | RED | 18 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 11 | GREEN | 2 | No |
| FRAXUSDT | 27 | GREEN | 27 | No |
| GALAUSDT | 70 | GREEN | 10 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 22 | GREEN | 15 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 39 | GREEN | 1 | No |
| GRAMUSDT | 70 | GREEN | 8 | No |
| GRASSUSDT | 70 | RED | 4 | No |
| GRIFFAINUSDT | 17 | RED | 21 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 59 | GREEN | 5 | No |
| GUSDT | 26 | GREEN | 8 | No |
| GWEIUSDT | 58 | GREEN | 9 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 70 | RED | 19 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 70 | GREEN | 37 | No |
| ICNTUSDT | 70 | RED | 26 | No |
| ICPUSDT | 70 | GREEN | 11 | No |
| IDOLUSDT | 68 | GREEN | 13 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 15 | GREEN | 12 | No |
| INFYUSDT | 21 | GREEN | 4 | No |
| INITUSDT | 70 | RED | 32 | Yes |
| INJUSDT | 70 | GREEN | 23 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 39 | RED | 3 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 42 | GREEN | 16 | No |
| JASMYUSDT | 43 | RED | 5 | No |
| JCTUSDT | 65 | GREEN | 12 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 37 | GREEN | 6 | No |
| JTOUSDT | 69 | RED | 19 | No |
| JUPUSDT | 70 | GREEN | 11 | No |
| KAIAUSDT | 46 | GREEN | 3 | No |
| KAITOUSDT | 67 | RED | 3 | No |
| KASUSDT | 70 | GREEN | 8 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 49 | GREEN | 6 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 60 | GREEN | 4 | No |
| KMNOUSDT | 7 | GREEN | 5 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 70 | RED | 16 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 70 | GREEN | 11 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 70 | GREEN | 23 | No |
| LISTAUSDT | 41 | RED | 26 | No |
| LITUSDT | 70 | GREEN | 14 | No |
| LPTUSDT | 33 | GREEN | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 57 | RED | 8 | No |
| LTCUSDT | 70 | GREEN | 29 | No |
| LUMIAUSDT | 31 | RED | 5 | No |
| LUNAUSDT | 7 | GREEN | 27 | No |
| LUNCUSDT | 29 | RED | 17 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 43 | GREEN | 20 | No |
| MAGMAUSDT | 59 | GREEN | 4 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 54 | RED | 13 | No |
| MARSCOINUSDT | 70 | GREEN | 23 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 54 | GREEN | 9 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 48 | RED | 15 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 57 | RED | 7 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 22 | GREEN | 9 | No |
| MIRAUSDT | 23 | RED | 9 | No |
| MMTUSDT | 70 | GREEN | 29 | No |
| MONUSDT | 70 | GREEN | 3 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 66 | RED | 8 | No |
| MOVEUSDT | 23 | RED | 4 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 66 | RED | 11 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 59 | RED | 8 | No |
| NEARUSDT | 70 | GREEN | 30 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 48 | GREEN | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 66 | RED | 11 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 26 | GREEN | 16 | No |
| NTSKUSDT | 18 | RED | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 70 | RED | 32 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 64 | RED | 7 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 70 | GREEN | 12 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 60 | GREEN | 8 | No |
| OUSDT | 61 | RED | 30 | Yes |
| PARTIUSDT | 43 | RED | 7 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 67 | RED | 17 | No |
| PENGUUSDT | 70 | GREEN | 23 | No |
| PEOPLEUSDT | 53 | GREEN | 7 | No |
| PEPEUSDT | 70 | RED | 30 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 70 | RED | 36 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 70 | RED | 14 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 55 | RED | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 67 | GREEN | 13 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 70 | GREEN | 34 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 68 | RED | 30 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 9 | GREEN | 5 | No |
| PROMUSDT | 67 | RED | 21 | No |
| PROSUSDT | 56 | GREEN | 14 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 70 | RED | 29 | No |
| PYTHUSDT | 70 | GREEN | 7 | No |
| QNTUSDT | 70 | RED | 13 | No |
| QUSDT | 45 | RED | 4 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 56 | RED | 21 | No |
| RAYUSDT | 70 | GREEN | 6 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 70 | GREEN | 14 | No |
| RESOLVUSDT | 31 | GREEN | 32 | No |
| REUSDT | 40 | RED | 5 | No |
| REZUSDT | 11 | GREEN | 14 | No |
| RIVERUSDT | 70 | RED | 28 | No |
| ROBOUSDT | 15 | GREEN | 16 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 63 | GREEN | 7 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 70 | GREEN | 16 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 55 | GREEN | 3 | No |
| SEIUSDT | 70 | GREEN | 8 | No |
| SENTUSDT | 57 | RED | 4 | No |
| SHELLUSDT | 41 | RED | 5 | No |
| SHIBUSDT | 70 | GREEN | 9 | No |
| SIRENUSDT | 45 | GREEN | 21 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 70 | GREEN | 31 | No |
| SKYUSDT | 60 | GREEN | 6 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 70 | GREEN | 30 | No |
| SOMIUSDT | 31 | RED | 10 | No |
| SONICUSDT | 16 | GREEN | 6 | No |
| SOONUSDT | 40 | GREEN | 12 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 48 | RED | 19 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 58 | GREEN | 9 | No |
| STRKUSDT | 70 | GREEN | 40 | Yes |
| STXUSDT | 70 | GREEN | 3 | No |
| SUIUSDT | 70 | GREEN | 23 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 54 | GREEN | 18 | No |
| SYRUPUSDT | 6 | GREEN | 4 | No |
| TAGUSDT | 52 | RED | 7 | No |
| TAIKOUSDT | 31 | GREEN | 11 | No |
| TAOUSDT | 70 | GREEN | 25 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 70 | GREEN | 10 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 49 | RED | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 70 | GREEN | 19 | No |
| TRUSTUSDT | 41 | RED | 20 | No |
| TRXUSDT | 70 | GREEN | 16 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 66 | RED | 15 | No |
| UBUSDT | 53 | RED | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 64 | RED | 6 | No |
| UNIUSDT | 70 | RED | 24 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 70 | RED | 31 | No |
| USUALUSDT | 19 | GREEN | 5 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 58 | RED | 3 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 27 | RED | 30 | No |
| VIRTUALUSDT | 70 | GREEN | 10 | No |
| VTHOUSDT | 22 | GREEN | 12 | No |
| VVVUSDT | 70 | GREEN | 36 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 13 | RED | 14 | No |
| WIFUSDT | 70 | GREEN | 14 | No |
| WLDUSDT | 70 | RED | 23 | No |
| WLFIUSDT | 70 | RED | 7 | No |
| WOOUSDT | 48 | GREEN | 18 | No |
| WUSDT | 41 | GREEN | 6 | No |
| XANUSDT | 45 | GREEN | 5 | No |
| XLMUSDT | 70 | GREEN | 16 | No |
| XMRUSDT | 70 | GREEN | 29 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 70 | RED | 16 | No |
| XRPUSDT | 70 | GREEN | 30 | Yes |
| XTZUSDT | 11 | RED | 6 | No |
| XVGUSDT | 25 | RED | 9 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 42 | GREEN | 22 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 70 | GREEN | 36 | No |
| ZENUSDT | 57 | GREEN | 6 | No |
| ZESTUSDT | 33 | GREEN | 6 | No |
| ZETAUSDT | 58 | GREEN | 21 | No |
| ZILUSDT | 17 | RED | 15 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 63 | GREEN | 5 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 70 | RED | 13 | No |
| 牛来USDT | 66 | GREEN | 24 | No |
| 龙虾USDT | 63 | GREEN | 8 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4902 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 20 | 1608 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 8028; negative outcomes: 15588; flat: 0
- Win rate among scored outcomes: 34.0%
- Gross positive outcomes: 28890.090758 USDT
- Gross negative outcomes: 59299.313592 USDT
- Total estimated net after trading fees: -30409.222834 USDT
- Profit factor (gross gains / gross losses): 0.487
- Average winning outcome: 3.598666 USDT
- Average losing outcome: -3.804164 USDT
- Mean estimated net result: -22.48 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3264 | 855 | 2409 | -29.80 |
| breakout | 3783 | 1636 | 2147 | -11.06 |
| ema_volume | 16569 | 5537 | 11032 | -23.64 |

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
