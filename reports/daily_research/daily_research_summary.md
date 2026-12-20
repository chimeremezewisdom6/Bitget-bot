# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-19T18:40:35.087323+00:00
- Session ended UTC: not recorded
- Collector cycles: 192
- Distinct symbols observed: 218
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2497
- Watch-only RSI conditions (no entry): 5387
- Two-snapshot order-book shadow outcomes: 22116
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 15059
- Checks meeting 40+ same-colour candles: 13

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 810
- Breakout-based trend starts found: 12674 (LONG: 6854; SHORT: 5820)
- Average direction-matching candle share in first hour: 26.8%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 810
- Complete trend events with early-window measurements: 12674

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12674 | 41.4% | 5934/12674 (46.8%) | -0.0176% |
| 10 | 12674 | 33.4% | 6035/12674 (47.6%) | -0.0114% |
| 15 | 12674 | 30.9% | 5976/12674 (47.2%) | -0.0145% |
| 20 | 12674 | 29.6% | 5942/12674 (46.9%) | -0.0172% |
| 30 | 12674 | 28.2% | 5977/12674 (47.2%) | -0.0156% |
| 60 | 12674 | 26.8% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 203
- LONG/SHORT ignition candidates (score at least 4/7): 15
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| VVVUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1795% | 0.5131% | 0.7722% | 2.961x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ALLOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8803% | 0.6883% | -0.1386% | 11.641x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| RUNEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2365% | 0.474% | 0.313% | 138.776x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CFGUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.6291% | -0.4583% | -2.3615% | 4.946x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| SKYAIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 3.2984% | 5.2414% | 4.2873% | 2.653x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2952% | -0.1921% | -0.4623% | 3.708x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| EIGENUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7946% | 1.2543% | 1.2328% | 2.35x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARXUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.7941% | -0.5649% | -0.2787% | 2.228x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ETHFIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2088% | -0.3128% | -0.2978% | 0.159x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| BEAMUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6657% | -0.8033% | -0.8024% | 2.286x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| ENAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.0479% | -0.437% | -0.5316% | 1.658x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| TAOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5736% | -0.7159% | -0.1347% | 23.371x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| ICNTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.958% | -1.478% | -1.2865% | 1.654x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| WLFIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.8658% | -0.8658% | -1.0048% | 1.004x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| ETCUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3389% | 0.3189% | 0.2677% | 7.721x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3199% | 3.0368% | 2.7665% | 0.084x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.207% | 0.3109% | 0.5025% | 0.25x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1978% | -0.5038% | -0.821% | 1.682x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| AXISUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.1378% | -0.1069% | 0.9306% | 4.133x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| COMPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.295% | -0.295% | 0.1128% | 40.678x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PROSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.8787% | -0.2091% | -0.2579% | 0.421x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| UNITASUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2392% | 0.2392% | 0.687% | 0.076x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| WUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1527% | 0.4594% | 0.4386% | 0.01x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0295% | -1.2798% | 3.1468% | 30.461x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BRUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.131% | 0.2745% | 0.2821% | 0.883x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GRIFFAINUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1129% | -1.2277% | -7.9561% | 2.456x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| OPGUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2626% | 0.6592% | 0.225% | 71.645x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BTWUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 2.4944% | 6.0573% | 5.8948% | 0.56x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| USELESSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.8226% | 0.2385% | -0.1232% | 2.032x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| POWERUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2597% | -0.3719% | -0.5182% | 2.012x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| ARBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3617% | -0.212% | -0.0873% | 0.545x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| XLMUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.1022% | -0.0255% | -0.1758% | 4.643x | 3/1 | NO_CLEAR_OI_CONFIRMATION |
| FIGHTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9635% | -2.1618% | -2.1068% | 0.705x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| HBARUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0419% | -0.1046% | 0.5154% | 21.179x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.591% | 1.0249% | 1.2239% | 2.112x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.257% | -1.3762% | -3.61% | 0.619x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| FLOKIUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | 0.1259% | -0.1256% | -0.0403% | 0.177x | 3/1 | NO_CLEAR_OI_CONFIRMATION |
| BASEDUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.5422% | 0.1519% | -0.3261% | 2.535x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MARSCOINUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.142% | -0.0474% | 0.2438% | 1.843x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AEONUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | -0.6118% | 1.2465% | 3.9035% | 0.181x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| BLESSUSDT | LONG | 2026-12-18 00:10 | 42 | 18 | 0 | 42 / 60 | 70.0% | 33.7396%
| AKEUSDT | LONG | 2026-12-17 14:54 | 41 | 17 | 2 | 41 / 60 | 68.33% | 4.5082%
| PIEVERSEUSDT | SHORT | 2026-12-17 01:29 | 20 | 40 | 0 | 40 / 60 | 66.67% | 3.8974%
| ARXUSDT | LONG | 2026-12-17 11:08 | 40 | 20 | 0 | 40 / 60 | 66.67% | 3.9338%
| ALGOUSDT | SHORT | 2026-12-18 13:24 | 19 | 40 | 1 | 40 / 60 | 66.67% | 2.8922%
| PIEVERSEUSDT | LONG | 2026-12-17 19:16 | 40 | 20 | 0 | 40 / 60 | 66.67% | 3.5166%
| BANUSDT | SHORT | 2026-12-18 09:37 | 19 | 40 | 1 | 40 / 60 | 66.67% | 12.1867%
| LISTAUSDT | LONG | 2026-12-18 07:03 | 39 | 20 | 1 | 39 / 60 | 65.0% | 0.741%
| FRAXUSDT | LONG | 2026-12-17 21:34 | 39 | 21 | 0 | 39 / 60 | 65.0% | 5.254%
| PEPEUSDT | LONG | 2026-12-18 21:50 | 39 | 20 | 1 | 39 / 60 | 65.0% | 1.7958%
| LISTAUSDT | SHORT | 2026-12-19 02:15 | 21 | 39 | 0 | 39 / 60 | 65.0% | 10.0715%
| RIVERUSDT | LONG | 2026-12-19 01:50 | 39 | 17 | 4 | 39 / 60 | 65.0% | 13.4293%
| TAOUSDT | LONG | 2026-12-19 06:49 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.5144%
| STRKUSDT | SHORT | 2026-12-17 00:21 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.4503%
| GRVTUSDT | SHORT | 2026-12-17 00:08 | 22 | 38 | 0 | 38 / 60 | 63.33% | 11.1465%
| BTCUSDT | SHORT | 2026-12-17 23:07 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.7722%
| ETHUSDT | SHORT | 2026-12-18 12:06 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3533%
| STRKUSDT | LONG | 2026-12-18 17:01 | 38 | 22 | 0 | 38 / 60 | 63.33% | 0.3827%
| BANUSDT | LONG | 2026-12-18 05:05 | 38 | 21 | 1 | 38 / 60 | 63.33% | 2.3363%
| LISTAUSDT | LONG | 2026-12-19 04:10 | 38 | 21 | 1 | 38 / 60 | 63.33% | 11.1248%
| FILUSDT | LONG | 2026-12-18 21:30 | 38 | 22 | 0 | 38 / 60 | 63.33% | 2.3736%
| ZECUSDT | SHORT | 2026-12-17 08:01 | 23 | 37 | 0 | 37 / 60 | 61.67% | -0.147%
| OUSDT | SHORT | 2026-12-17 03:40 | 23 | 37 | 0 | 37 / 60 | 61.67% | 10.6024%
| OUSDT | SHORT | 2026-12-17 14:58 | 23 | 37 | 0 | 37 / 60 | 61.67% | 6.7571%
| INITUSDT | LONG | 2026-12-17 04:06 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.6275%
| CAPUSDT | SHORT | 2026-12-17 11:41 | 23 | 37 | 0 | 37 / 60 | 61.67% | 7.2283%
| STRKUSDT | LONG | 2026-12-17 05:39 | 37 | 22 | 1 | 37 / 60 | 61.67% | 1.0601%
| VVVUSDT | LONG | 2026-12-16 18:36 | 37 | 20 | 3 | 37 / 60 | 61.67% | 3.4368%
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
| BTCUSDT | LONG | 2026-12-16 19:48 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.1915%
| BTCUSDT | LONG | 2026-12-17 04:06 | 35 | 25 | 0 | 35 / 60 | 58.33% | -0.2943%
| ZECUSDT | LONG | 2026-12-16 22:24 | 35 | 24 | 1 | 35 / 60 | 58.33% | 2.0202%
| ZECUSDT | LONG | 2026-12-17 01:39 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.9012%
| ZECUSDT | SHORT | 2026-12-17 03:22 | 24 | 35 | 1 | 35 / 60 | 58.33% | 0.2974%
| HYPEUSDT | LONG | 2026-12-16 23:04 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.3897%
| HYPEUSDT | LONG | 2026-12-17 00:13 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.7122%
| HYPEUSDT | SHORT | 2026-12-17 11:53 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.8114%
| FRAXUSDT | SHORT | 2026-12-17 16:11 | 25 | 35 | 0 | 35 / 60 | 58.33% | 3.0305%
| POWERUSDT | LONG | 2026-12-17 12:44 | 35 | 25 | 0 | 35 / 60 | 58.33% | 4.7011%
| POWERUSDT | SHORT | 2026-12-17 16:24 | 25 | 35 | 0 | 35 / 60 | 58.33% | 3.7617%
| OUSDT | SHORT | 2026-12-17 04:48 | 24 | 35 | 1 | 35 / 60 | 58.33% | -0.9024%
| ENAUSDT | LONG | 2026-12-17 01:59 | 35 | 24 | 1 | 35 / 60 | 58.33% | 0.2963%
| PEPEUSDT | LONG | 2026-12-16 23:17 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.9277%
| PEPEUSDT | SHORT | 2026-12-17 13:11 | 24 | 35 | 1 | 35 / 60 | 58.33% | 0.0706%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 18 | GREEN | 17 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 68 | GREEN | 6 | No |
| 1000SATSUSDT | 53 | RED | 11 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 68 | GREEN | 24 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 68 | GREEN | 16 | No |
| AEONUSDT | 41 | RED | 11 | No |
| AEROUSDT | 68 | RED | 17 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 68 | RED | 31 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 68 | RED | 22 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 68 | RED | 25 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 60 | RED | 4 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 54 | GREEN | 34 | No |
| APTUSDT | 68 | GREEN | 20 | No |
| ARBUSDT | 68 | GREEN | 32 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 32 | RED | 16 | Yes |
| ARUSDT | 63 | RED | 15 | No |
| ARXUSDT | 58 | GREEN | 16 | No |
| ASTERUSDT | 68 | GREEN | 18 | No |
| ATOMUSDT | 68 | RED | 11 | No |
| ATUSDT | 46 | GREEN | 14 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 68 | GREEN | 24 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 16 | GREEN | 2 | No |
| AXISUSDT | 41 | GREEN | 14 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 29 | GREEN | 9 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 47 | RED | 18 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 45 | GREEN | 14 | No |
| BASEDUSDT | 32 | RED | 23 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 68 | GREEN | 24 | No |
| BEAMUSDT | 61 | RED | 2 | No |
| BEATUSDT | 66 | GREEN | 12 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 68 | GREEN | 10 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 46 | GREEN | 8 | No |
| BIOUSDT | 29 | RED | 12 | No |
| BIRBUSDT | 47 | RED | 31 | No |
| BLESSUSDT | 68 | RED | 25 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 68 | GREEN | 29 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 52 | RED | 17 | No |
| BSBUSDT | 51 | RED | 19 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 68 | RED | 32 | Yes |
| BTWUSDT | 68 | RED | 33 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 49 | RED | 20 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 62 | GREEN | 8 | No |
| CFXUSDT | 45 | RED | 9 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 66 | RED | 7 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 56 | GREEN | 7 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 34 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 45 | GREEN | 11 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 59 | GREEN | 12 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 28 | GREEN | 3 | No |
| CRVUSDT | 68 | RED | 16 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 68 | RED | 18 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 44 | GREEN | 35 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 63 | GREEN | 8 | No |
| DATAUSDT | 28 | RED | 4 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 20 | RED | 6 | No |
| DOGEUSDT | 68 | GREEN | 26 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 68 | GREEN | 6 | No |
| DYMUSDT | 27 | GREEN | 11 | No |
| EDGEUSDT | 41 | RED | 24 | No |
| EGLDUSDT | 41 | GREEN | 24 | No |
| EIGENUSDT | 51 | RED | 16 | No |
| ELICEUSDT | 29 | RED | 6 | No |
| ELSAUSDT | 67 | RED | 11 | Yes |
| ENAUSDT | 68 | GREEN | 34 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 63 | RED | 12 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 68 | RED | 22 | No |
| ETHFIUSDT | 68 | RED | 23 | No |
| ETHUSDT | 68 | GREEN | 30 | No |
| EULUSDT | 51 | GREEN | 6 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 68 | RED | 34 | No |
| FARTCOINUSDT | 68 | GREEN | 25 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 68 | RED | 18 | No |
| FFUSDT | 61 | RED | 26 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 56 | RED | 33 | No |
| FILUSDT | 68 | RED | 23 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 63 | GREEN | 19 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 9 | GREEN | 17 | No |
| FRAXUSDT | 25 | GREEN | 31 | No |
| GALAUSDT | 68 | GREEN | 20 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 20 | GREEN | 12 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 39 | GREEN | 1 | No |
| GRAMUSDT | 68 | GREEN | 14 | No |
| GRASSUSDT | 68 | GREEN | 20 | No |
| GRIFFAINUSDT | 15 | RED | 3 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 59 | GREEN | 5 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 58 | GREEN | 9 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 68 | GREEN | 24 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 68 | GREEN | 31 | No |
| ICNTUSDT | 68 | RED | 28 | No |
| ICPUSDT | 68 | GREEN | 10 | No |
| IDOLUSDT | 68 | GREEN | 13 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 15 | GREEN | 12 | No |
| INFYUSDT | 19 | GREEN | 8 | No |
| INITUSDT | 68 | GREEN | 33 | Yes |
| INJUSDT | 68 | RED | 25 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 37 | GREEN | 11 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 40 | RED | 11 | No |
| JASMYUSDT | 42 | RED | 4 | No |
| JCTUSDT | 63 | RED | 9 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 35 | RED | 9 | No |
| JTOUSDT | 67 | RED | 17 | No |
| JUPUSDT | 68 | RED | 10 | No |
| KAIAUSDT | 44 | GREEN | 8 | No |
| KAITOUSDT | 67 | RED | 3 | No |
| KASUSDT | 68 | RED | 12 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 47 | RED | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 58 | RED | 15 | No |
| KMNOUSDT | 3 | GREEN | 7 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 68 | GREEN | 20 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 68 | GREEN | 8 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 68 | GREEN | 27 | No |
| LISTAUSDT | 39 | RED | 34 | No |
| LITUSDT | 68 | RED | 8 | No |
| LPTUSDT | 26 | GREEN | 6 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 55 | GREEN | 14 | No |
| LTCUSDT | 68 | GREEN | 33 | No |
| LUMIAUSDT | 29 | GREEN | 15 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 41 | RED | 26 | No |
| MAGMAUSDT | 57 | GREEN | 5 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 52 | RED | 14 | No |
| MARSCOINUSDT | 68 | RED | 19 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 52 | RED | 3 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 48 | RED | 15 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 55 | GREEN | 17 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 22 | GREEN | 9 | No |
| MIRAUSDT | 23 | RED | 9 | No |
| MMTUSDT | 68 | GREEN | 30 | No |
| MONUSDT | 68 | RED | 9 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 64 | RED | 32 | No |
| MOVEUSDT | 23 | RED | 4 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 64 | GREEN | 15 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 57 | RED | 9 | No |
| NEARUSDT | 68 | GREEN | 31 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 48 | GREEN | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 64 | RED | 18 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 24 | GREEN | 25 | No |
| NTSKUSDT | 18 | RED | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 13 | GREEN | 8 | No |
| ONDOUSDT | 68 | GREEN | 15 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 62 | GREEN | 1 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 68 | GREEN | 9 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 58 | GREEN | 7 | No |
| OUSDT | 59 | RED | 31 | Yes |
| PARTIUSDT | 43 | RED | 7 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 65 | GREEN | 21 | No |
| PENGUUSDT | 68 | GREEN | 13 | No |
| PEOPLEUSDT | 51 | RED | 11 | No |
| PEPEUSDT | 68 | GREEN | 36 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 68 | RED | 33 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 68 | RED | 24 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 55 | RED | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 65 | RED | 9 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 68 | RED | 28 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 66 | GREEN | 31 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 65 | GREEN | 24 | No |
| PROSUSDT | 54 | GREEN | 13 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 68 | RED | 27 | No |
| PYTHUSDT | 68 | GREEN | 19 | No |
| QNTUSDT | 68 | GREEN | 17 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 54 | RED | 17 | No |
| RAYUSDT | 68 | RED | 9 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 68 | GREEN | 17 | No |
| RESOLVUSDT | 29 | RED | 15 | No |
| REUSDT | 38 | GREEN | 4 | No |
| REZUSDT | 10 | GREEN | 10 | No |
| RIVERUSDT | 68 | GREEN | 27 | No |
| ROBOUSDT | 15 | GREEN | 16 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 61 | RED | 17 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 68 | GREEN | 17 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 53 | GREEN | 5 | No |
| SEIUSDT | 68 | RED | 11 | No |
| SENTUSDT | 55 | GREEN | 7 | No |
| SHELLUSDT | 39 | GREEN | 21 | No |
| SHIBUSDT | 68 | RED | 16 | No |
| SIRENUSDT | 43 | RED | 18 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 68 | RED | 32 | No |
| SKYUSDT | 58 | GREEN | 23 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 68 | GREEN | 31 | No |
| SOMIUSDT | 31 | RED | 10 | No |
| SONICUSDT | 14 | RED | 11 | No |
| SOONUSDT | 38 | RED | 16 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 46 | RED | 27 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 56 | RED | 10 | No |
| STRKUSDT | 68 | GREEN | 30 | No |
| STXUSDT | 68 | RED | 15 | No |
| SUIUSDT | 68 | GREEN | 29 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 52 | RED | 25 | No |
| SYRUPUSDT | 6 | GREEN | 4 | No |
| TAGUSDT | 50 | RED | 13 | No |
| TAIKOUSDT | 29 | RED | 19 | No |
| TAOUSDT | 68 | GREEN | 32 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 68 | GREEN | 9 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 49 | RED | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 68 | RED | 25 | No |
| TRUSTUSDT | 39 | RED | 21 | No |
| TRXUSDT | 68 | RED | 8 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 59 | GREEN | 23 | No |
| UBUSDT | 53 | RED | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 62 | RED | 20 | No |
| UNIUSDT | 68 | GREEN | 29 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 68 | GREEN | 31 | No |
| USUALUSDT | 17 | GREEN | 1 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 51 | RED | 6 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 25 | GREEN | 17 | No |
| VIRTUALUSDT | 68 | GREEN | 25 | No |
| VTHOUSDT | 20 | GREEN | 18 | No |
| VVVUSDT | 68 | RED | 23 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 13 | RED | 14 | No |
| WIFUSDT | 68 | RED | 15 | No |
| WLDUSDT | 68 | GREEN | 28 | No |
| WLFIUSDT | 68 | RED | 17 | No |
| WOOUSDT | 46 | RED | 22 | No |
| WUSDT | 39 | RED | 9 | No |
| XANUSDT | 43 | RED | 5 | No |
| XLMUSDT | 68 | GREEN | 19 | No |
| XMRUSDT | 68 | GREEN | 28 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 68 | GREEN | 10 | No |
| XRPUSDT | 68 | GREEN | 28 | Yes |
| XTZUSDT | 11 | RED | 6 | No |
| XVGUSDT | 25 | RED | 9 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 42 | GREEN | 22 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 68 | RED | 33 | No |
| ZENUSDT | 57 | GREEN | 6 | No |
| ZESTUSDT | 33 | GREEN | 6 | No |
| ZETAUSDT | 56 | RED | 14 | No |
| ZILUSDT | 15 | GREEN | 15 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 61 | GREEN | 3 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 68 | RED | 20 | No |
| 牛来USDT | 64 | GREEN | 7 | No |
| 龙虾USDT | 63 | GREEN | 8 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4938 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 16 | 1600 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 4974; negative outcomes: 17142; flat: 0
- Win rate among scored outcomes: 22.5%
- Gross positive outcomes: 19836.661810 USDT
- Gross negative outcomes: 53059.088351 USDT
- Total estimated net after trading fees: -33222.426541 USDT
- Profit factor (gross gains / gross losses): 0.374
- Average winning outcome: 3.988070 USDT
- Average losing outcome: -3.095268 USDT
- Mean estimated net result: -26.65 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3333 | 625 | 2708 | -29.37 |
| breakout | 2994 | 671 | 2323 | -27.46 |
| ema_volume | 15789 | 3678 | 12111 | -25.92 |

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
