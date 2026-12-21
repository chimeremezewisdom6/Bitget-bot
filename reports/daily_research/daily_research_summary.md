# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-20T19:33:15.691952+00:00
- Session ended UTC: not recorded
- Collector cycles: 161
- Distinct symbols observed: 219
- Current Bitget turnover-watchlist contracts: 123
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2544
- Watch-only RSI conditions (no entry): 4643
- Two-snapshot order-book shadow outcomes: 22813
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 16245
- Checks meeting 40+ same-colour candles: 15

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 818
- Breakout-based trend starts found: 12685 (LONG: 6472; SHORT: 6213)
- Average direction-matching candle share in first hour: 25.5%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 818
- Complete trend events with early-window measurements: 12685

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12685 | 40.3% | 5840/12685 (46.0%) | -0.0266% |
| 10 | 12685 | 32.2% | 5939/12685 (46.8%) | -0.0206% |
| 15 | 12685 | 29.7% | 5869/12685 (46.3%) | -0.0281% |
| 20 | 12685 | 28.4% | 5834/12685 (46.0%) | -0.0335% |
| 30 | 12685 | 26.9% | 5853/12685 (46.1%) | -0.0262% |
| 60 | 12685 | 25.5% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 200
- LONG/SHORT ignition candidates (score at least 4/7): 21
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| EDGEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.49% | 1.1341% | 0.9594% | 1.417x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BEAMUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.2399% | 0.8618% | 2.2292% | 0.304x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RESOLVUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5056% | 0.8114% | 0.7812% | 0.997x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.0808% | 1.2998% | 1.3867% | 3.538x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ARXUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4534% | -2.3221% | -0.9922% | 0.042x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| HYPEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.168% | -0.3158% | -0.228% | 1.657x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| NOTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8211% | 1.5827% | 2.1745% | 1.478x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MAGMAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.1355% | 2.6837% | 2.7885% | 1.737x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BIRBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4687% | 0.6989% | 0.9055% | 0.63x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| WIFUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3646% | -0.546% | -0.6501% | 0.079x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| BLESSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | 0.5652% | 0.6098% | 0.5825% | 1.785x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| MARSCOINUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6943% | 0.7667% | 0.8205% | 1.144x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5579% | 1.0087% | 0.7586% | 7.538x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ALLOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5841% | -0.4148% | -0.4474% | 0.169x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| KAIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3172% | 0.3968% | 1.2288% | 53.351x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AXISUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.571% | 0.6556% | 6.5189% | 2.413x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XTZUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.9322% | -1.29% | -0.885% | 0.259x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| DRIFTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4666% | 0.155% | 2.3038% | 4.099x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ADAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2358% | -0.3142% | -0.2222% | 2.798x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| LISTAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5694% | 2.255% | 0.8406% | 0.412x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ZKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.491% | -1.7771% | -1.1003% | 0.591x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| ZETAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3719% | -0.7411% | 0.2119% | 0.145x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.23% | 0.7% | 0.7248% | 0.143x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FFUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2799% | 1.1509% | 0.9957% | 0.341x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| IRYSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.695% | 0.5397% | 0.4513% | 0.253x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MANTRAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1633% | 0.3271% | 0.3596% | 0.163x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BEATUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2315% | 0.5807% | 0.6568% | 1.454x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GRVTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5122% | 1.336% | 1.9144% | 0.132x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VANAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.2349% | 0.2191% | 2.7699% | 2.363x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SENTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4351% | 1.0748% | 0.9052% | 0.604x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CROSSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.242% | -0.0948% | 0.3782% | 4.031x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FOGOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.439% | 0.2629% | 0.3827% | 1.667x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BTWUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -3.7898% | -8.8919% | -7.9029% | 1.434x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| PEPEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1491% | -0.2977% | -0.377% | 0.355x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| CYSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1155% | 0.9548% | 1.039% | 0.261x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3105% | 0.4898% | 0.0292% | 1.874x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FETUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3802% | -0.2538% | 0.2683% | 0.739x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.4725% | 1.1117% | 1.9531% | 0.357x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.5% | 1.1296% | 1.765x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3853% | 0.1792% | 0.0509% | 0.381x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 0GUSDT | 23 | GREEN | 3 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 73 | GREEN | 5 | No |
| 1000SATSUSDT | 58 | GREEN | 5 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 73 | RED | 20 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 73 | GREEN | 14 | No |
| AEONUSDT | 46 | GREEN | 4 | No |
| AEROUSDT | 73 | GREEN | 28 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 73 | GREEN | 29 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 73 | RED | 30 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 73 | RED | 16 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 65 | RED | 4 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 59 | GREEN | 25 | No |
| APTUSDT | 73 | GREEN | 12 | No |
| ARBUSDT | 73 | RED | 25 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 68 | RED | 6 | No |
| ARXUSDT | 63 | GREEN | 8 | No |
| ASTERUSDT | 73 | GREEN | 14 | No |
| ATOMUSDT | 73 | RED | 11 | No |
| ATUSDT | 51 | RED | 10 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 73 | RED | 14 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 16 | GREEN | 2 | No |
| AXISUSDT | 46 | RED | 5 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 34 | RED | 25 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 52 | RED | 19 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 50 | GREEN | 14 | No |
| BASEDUSDT | 37 | GREEN | 10 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 73 | GREEN | 20 | No |
| BEAMUSDT | 66 | GREEN | 5 | No |
| BEATUSDT | 71 | RED | 18 | No |
| BERAUSDT | 35 | GREEN | 4 | No |
| BGBUSDT | 73 | GREEN | 5 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 38 | RED | 15 | No |
| BILLUSDT | 51 | RED | 13 | No |
| BIOUSDT | 34 | GREEN | 8 | No |
| BIRBUSDT | 52 | RED | 19 | No |
| BLESSUSDT | 73 | RED | 30 | No |
| BLURUSDT | 20 | RED | 10 | No |
| BNBUSDT | 73 | GREEN | 27 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 57 | RED | 11 | No |
| BSBUSDT | 51 | RED | 19 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 73 | RED | 32 | Yes |
| BTWUSDT | 73 | GREEN | 30 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 54 | GREEN | 16 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 67 | GREEN | 9 | No |
| CFXUSDT | 50 | GREEN | 8 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 71 | RED | 13 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 61 | RED | 27 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 39 | GREEN | 9 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 50 | GREEN | 6 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 64 | GREEN | 1 | No |
| CROSSUSDT | 17 | RED | 21 | No |
| CROUSDT | 38 | GREEN | 4 | No |
| CRVUSDT | 73 | GREEN | 8 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 73 | GREEN | 8 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 49 | GREEN | 32 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 68 | GREEN | 11 | No |
| DATAUSDT | 33 | GREEN | 3 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 25 | RED | 1 | No |
| DOGEUSDT | 73 | RED | 26 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 31 | GREEN | 29 | No |
| DOTUSDT | 73 | GREEN | 4 | No |
| DRIFTUSDT | 5 | RED | 28 | No |
| DYMUSDT | 27 | GREEN | 11 | No |
| EDGEUSDT | 46 | RED | 10 | No |
| EGLDUSDT | 46 | RED | 27 | No |
| EIGENUSDT | 56 | GREEN | 14 | No |
| ELICEUSDT | 34 | GREEN | 9 | No |
| ELSAUSDT | 67 | RED | 11 | Yes |
| ENAUSDT | 73 | GREEN | 30 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 68 | RED | 4 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 73 | RED | 18 | No |
| ETHFIUSDT | 73 | GREEN | 20 | No |
| ETHUSDT | 73 | RED | 32 | No |
| EULUSDT | 56 | RED | 3 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 73 | GREEN | 29 | No |
| FARTCOINUSDT | 73 | GREEN | 19 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 73 | RED | 17 | No |
| FFUSDT | 66 | RED | 12 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 61 | GREEN | 33 | No |
| FILUSDT | 73 | RED | 11 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 68 | RED | 19 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 7 | RED | 16 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 14 | GREEN | 1 | No |
| FRAXUSDT | 30 | GREEN | 27 | No |
| GALAUSDT | 73 | GREEN | 8 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 25 | RED | 14 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 39 | GREEN | 1 | No |
| GRAMUSDT | 73 | GREEN | 6 | No |
| GRASSUSDT | 73 | RED | 3 | No |
| GRIFFAINUSDT | 20 | RED | 23 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 64 | GREEN | 25 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 63 | GREEN | 9 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 73 | GREEN | 19 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 26 | GREEN | 14 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 73 | GREEN | 32 | No |
| ICNTUSDT | 73 | RED | 27 | No |
| ICPUSDT | 73 | GREEN | 9 | No |
| IDOLUSDT | 68 | GREEN | 13 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 15 | GREEN | 12 | No |
| INFYUSDT | 24 | GREEN | 3 | No |
| INITUSDT | 73 | RED | 35 | Yes |
| INJUSDT | 73 | GREEN | 22 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 42 | RED | 5 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 45 | GREEN | 13 | No |
| JASMYUSDT | 47 | RED | 9 | No |
| JCTUSDT | 68 | GREEN | 9 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 40 | GREEN | 6 | No |
| JTOUSDT | 72 | GREEN | 18 | No |
| JUPUSDT | 73 | RED | 11 | No |
| KAIAUSDT | 49 | RED | 5 | No |
| KAITOUSDT | 67 | RED | 3 | No |
| KASUSDT | 73 | GREEN | 6 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 52 | GREEN | 7 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 63 | GREEN | 0 | No |
| KMNOUSDT | 10 | GREEN | 7 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 73 | RED | 15 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 73 | GREEN | 7 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 73 | GREEN | 21 | No |
| LISTAUSDT | 44 | RED | 27 | No |
| LITUSDT | 73 | GREEN | 13 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 60 | RED | 8 | No |
| LTCUSDT | 73 | GREEN | 25 | No |
| LUMIAUSDT | 34 | RED | 5 | No |
| LUNAUSDT | 10 | GREEN | 27 | No |
| LUNCUSDT | 32 | RED | 20 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 62 | RED | 5 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 57 | GREEN | 11 | No |
| MARSCOINUSDT | 73 | GREEN | 16 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 57 | GREEN | 8 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 48 | RED | 15 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 60 | RED | 7 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 22 | GREEN | 9 | No |
| MIRAUSDT | 23 | RED | 9 | No |
| MMTUSDT | 73 | GREEN | 27 | No |
| MONUSDT | 73 | GREEN | 2 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 69 | RED | 8 | No |
| MOVEUSDT | 23 | RED | 4 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 69 | RED | 10 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 62 | RED | 6 | No |
| NEARUSDT | 73 | RED | 31 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 48 | GREEN | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 69 | RED | 11 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 29 | GREEN | 16 | No |
| NTSKUSDT | 23 | GREEN | 8 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 73 | RED | 31 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 67 | RED | 8 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 73 | GREEN | 10 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 63 | GREEN | 7 | No |
| OUSDT | 64 | GREEN | 29 | Yes |
| PARTIUSDT | 48 | RED | 14 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 70 | RED | 18 | No |
| PENGUUSDT | 73 | GREEN | 18 | No |
| PEOPLEUSDT | 56 | GREEN | 4 | No |
| PEPEUSDT | 73 | GREEN | 30 | Yes |
| PHAUSDT | 13 | GREEN | 27 | No |
| PIEVERSEUSDT | 73 | RED | 34 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 73 | RED | 14 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 55 | RED | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 70 | GREEN | 13 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 73 | GREEN | 32 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 71 | RED | 31 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 70 | RED | 20 | No |
| PROSUSDT | 59 | GREEN | 13 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 73 | RED | 27 | No |
| PYTHUSDT | 73 | RED | 8 | No |
| QNTUSDT | 73 | GREEN | 11 | No |
| QUSDT | 48 | RED | 6 | No |
| RAREUSDT | 32 | GREEN | 21 | No |
| RAVEUSDT | 59 | RED | 16 | No |
| RAYUSDT | 73 | GREEN | 3 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 73 | GREEN | 9 | No |
| RESOLVUSDT | 34 | GREEN | 30 | No |
| REUSDT | 43 | RED | 2 | No |
| REZUSDT | 15 | RED | 16 | No |
| RIVERUSDT | 73 | RED | 26 | No |
| ROBOUSDT | 15 | GREEN | 16 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 66 | GREEN | 7 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 73 | GREEN | 17 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 58 | GREEN | 6 | No |
| SEIUSDT | 73 | GREEN | 7 | No |
| SENTUSDT | 60 | RED | 6 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 73 | GREEN | 9 | No |
| SIRENUSDT | 48 | GREEN | 18 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 73 | RED | 32 | No |
| SKYUSDT | 63 | GREEN | 4 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 73 | GREEN | 31 | No |
| SOMIUSDT | 31 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 43 | GREEN | 10 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 51 | RED | 15 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 25 | GREEN | 7 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 61 | RED | 8 | No |
| STRKUSDT | 73 | GREEN | 39 | Yes |
| STXUSDT | 73 | GREEN | 3 | No |
| SUIUSDT | 73 | GREEN | 27 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 6 | GREEN | 4 | No |
| TAGUSDT | 55 | RED | 7 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 73 | GREEN | 24 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 73 | RED | 8 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 54 | GREEN | 6 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 73 | GREEN | 15 | No |
| TRUSTUSDT | 44 | RED | 19 | No |
| TRXUSDT | 73 | GREEN | 15 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 69 | RED | 13 | No |
| UBUSDT | 53 | RED | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 67 | GREEN | 7 | No |
| UNIUSDT | 73 | RED | 24 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 73 | RED | 31 | No |
| USUALUSDT | 22 | GREEN | 6 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 61 | RED | 2 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 30 | RED | 27 | No |
| VIRTUALUSDT | 73 | GREEN | 9 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 73 | GREEN | 36 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 13 | RED | 14 | No |
| WIFUSDT | 73 | GREEN | 15 | No |
| WLDUSDT | 73 | RED | 21 | No |
| WLFIUSDT | 73 | RED | 5 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 44 | RED | 6 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 73 | GREEN | 18 | No |
| XMRUSDT | 73 | GREEN | 29 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 73 | RED | 17 | No |
| XRPUSDT | 73 | RED | 26 | Yes |
| XTZUSDT | 16 | GREEN | 27 | No |
| XVGUSDT | 30 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 42 | GREEN | 22 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 73 | GREEN | 34 | No |
| ZENUSDT | 62 | RED | 10 | No |
| ZESTUSDT | 33 | GREEN | 6 | No |
| ZETAUSDT | 61 | GREEN | 17 | No |
| ZILUSDT | 20 | GREEN | 13 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 66 | GREEN | 3 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 73 | RED | 11 | No |
| 牛来USDT | 69 | GREEN | 20 | No |
| 龙虾USDT | 63 | GREEN | 8 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 5000 |
| $1m–$10m 24h futures turnover | 50 | 4882 |
| $10m–$100m 24h futures turnover | 20 | 2000 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6066; negative outcomes: 16747; flat: 0
- Win rate among scored outcomes: 26.6%
- Gross positive outcomes: 20179.133600 USDT
- Gross negative outcomes: 56105.562940 USDT
- Total estimated net after trading fees: -35926.429340 USDT
- Profit factor (gross gains / gross losses): 0.360
- Average winning outcome: 3.326596 USDT
- Average losing outcome: -3.350186 USDT
- Mean estimated net result: -27.95 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 4237 | 1266 | 2971 | -20.05 |
| breakout | 2532 | 498 | 2034 | -36.84 |
| ema_volume | 16044 | 4302 | 11742 | -28.63 |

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
