# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-19T18:40:35.087323+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 214
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2446
- Watch-only RSI conditions (no entry): 4757
- Two-snapshot order-book shadow outcomes: 22797
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 14333
- Checks meeting 40+ same-colour candles: 13

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 810
- Breakout-based trend starts found: 12681 (LONG: 6865; SHORT: 5816)
- Average direction-matching candle share in first hour: 27.3%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 810
- Complete trend events with early-window measurements: 12681

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12681 | 41.9% | 5950/12681 (46.9%) | -0.0151% |
| 10 | 12681 | 34.0% | 6041/12681 (47.6%) | -0.0098% |
| 15 | 12681 | 31.5% | 5993/12681 (47.3%) | -0.0120% |
| 20 | 12681 | 30.2% | 5955/12681 (47.0%) | -0.0151% |
| 30 | 12681 | 28.8% | 5990/12681 (47.2%) | -0.0145% |
| 60 | 12681 | 27.3% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 20
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ASTERUSDT | LONG | 8 / 7 | IGNITION_CANDIDATE | 0.2235% | 0.2734% | 0.3042% | 2.594x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 2.6227% | 2.9349% | 2.1384% | 1.549x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5267% | -0.7517% | -1.1156% | 3.234x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| MANTAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1589% | -0.6013% | -0.4339% | 2.062x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| METUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2335% | 0.175% | 0.4349% | 0.037x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DOGEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2223% | 0.3642% | 0.3543% | 3.484x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ONDOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1364% | 0.2276% | 0.2425% | 3.101x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| USELESSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 2.0036% | 3.1769% | 3.2279% | 1.069x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3031% | 0.3909% | 0.982% | 2.91x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -2.2994% | -2.6751% | 0.3771% | 0.38x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| CPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0212% | 0.3194% | -0.1548% | 2.903x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| COMPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0976% | 0.2933% | 0.2504% | 8.35x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZILUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7667% | -0.7667% | -1.7242% | 0.234x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| BARDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3722% | 0.4969% | 0.5947% | 19.69x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PYTHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4777% | 0.7757% | 2.7126% | 31.015x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1633% | 0.3222% | 0.5391% | 5.677x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4286% | 0.4126% | 0.0485% | 0.815x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| STRKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.36% | -0.1262% | -0.0492% | 2.181x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| POWERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2211% | 0.7438% | 0.7594% | 0.194x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VIRTUALUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4079% | -0.5951% | 0.0608% | 2.211x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| NIGHTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7309% | -0.6012% | -0.8357% | 3.766x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| ALLOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.8522% | -1.4942% | -0.7712% | 1.218x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| GENIUSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3738% | 0.3738% | -0.1627% | 7.325x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| UNITASUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9302% | -2.2936% | -2.0707% | 2.92x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| BIOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2252% | -0.2252% | 0.2763% | 0.044x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VETUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.0401% | 0.4041% | 1.8553% | 5.935x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| ARTYUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1038% | -0.3969% | 1.5878% | 1.902x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| JCTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6002% | -0.6002% | -1.5201% | 66.914x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| DASHUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1035% | 0.1727% | 0.0268% | 13.214x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RESOLVUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1115% | 0.1117% | 0.6155% | 24.566x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LSKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3226% | -0.4029% | -2.1808% | 4.844x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| MMTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.7923% | -0.7987% | -2.4776% | 1.681x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ZECUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3396% | 0.2814% | 0.4916% | 1.026x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.0318% | -1.2864% | -1.3179% | 1.013x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| BNBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1044% | 0.1867% | 0.1809% | 0.59x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BTWUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.223% | -1.2082% | -0.9716% | 4.936x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| FIGHTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4039% | -0.9535% | -0.943% | 0.487x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| FETUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3352% | -0.6682% | -0.7366% | 1.095x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| XMRUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.142% | 0.4704% | 0.0931% | 0.034x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1829% | -1.0201% | -1.0318% | 0.311x | 2/3 | NO_CLEAR_OI_CONFIRMATION |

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
| TAIKOUSDT | SHORT | 2026-12-16 08:57 | 24 | 35 | 1 | 35 / 60 | 58.33% | 1.3928%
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

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 65 | GREEN | 6 | No |
| 1000SATSUSDT | 48 | GREEN | 10 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 65 | GREEN | 23 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 65 | GREEN | 16 | No |
| AEONUSDT | 38 | GREEN | 6 | No |
| AEROUSDT | 65 | RED | 20 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 65 | GREEN | 32 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 65 | GREEN | 25 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 65 | GREEN | 24 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 57 | GREEN | 2 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 51 | GREEN | 35 | No |
| APTUSDT | 65 | RED | 23 | No |
| ARBUSDT | 65 | GREEN | 33 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 26 | RED | 6 | No |
| ARTYUSDT | 29 | RED | 11 | Yes |
| ARUSDT | 60 | GREEN | 19 | No |
| ARXUSDT | 55 | GREEN | 18 | No |
| ASTERUSDT | 65 | GREEN | 20 | No |
| ATOMUSDT | 65 | RED | 11 | No |
| ATUSDT | 43 | GREEN | 11 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 65 | GREEN | 22 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 13 | GREEN | 3 | No |
| AXISUSDT | 38 | RED | 17 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 29 | GREEN | 9 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 44 | RED | 14 | No |
| BANUSDT | 39 | RED | 19 | No |
| BARDUSDT | 42 | GREEN | 16 | No |
| BASEDUSDT | 29 | RED | 22 | No |
| BATUSDT | 38 | RED | 5 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 65 | GREEN | 25 | No |
| BEAMUSDT | 58 | RED | 2 | No |
| BEATUSDT | 63 | GREEN | 11 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 65 | GREEN | 9 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 43 | GREEN | 9 | No |
| BIOUSDT | 26 | GREEN | 10 | No |
| BIRBUSDT | 44 | RED | 33 | No |
| BLESSUSDT | 65 | RED | 27 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 65 | GREEN | 29 | No |
| BOMEUSDT | 39 | GREEN | 5 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 49 | GREEN | 16 | No |
| BSBUSDT | 51 | RED | 19 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 65 | RED | 32 | Yes |
| BTWUSDT | 65 | RED | 32 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 46 | RED | 17 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 59 | GREEN | 10 | No |
| CFXUSDT | 42 | RED | 7 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 63 | RED | 7 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 53 | RED | 7 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 34 | RED | 8 | No |
| COAIUSDT | 22 | GREEN | 8 | No |
| COMPUSDT | 42 | GREEN | 12 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 56 | GREEN | 11 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 28 | GREEN | 3 | No |
| CRVUSDT | 65 | RED | 14 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 65 | RED | 18 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 39 | GREEN | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 60 | GREEN | 8 | No |
| DATAUSDT | 25 | RED | 3 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 42 | GREEN | 7 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 65 | GREEN | 26 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 65 | RED | 5 | No |
| DYMUSDT | 27 | GREEN | 11 | No |
| EDGEUSDT | 38 | RED | 26 | No |
| EGLDUSDT | 38 | GREEN | 23 | No |
| EIGENUSDT | 48 | GREEN | 20 | No |
| ELICEUSDT | 29 | RED | 6 | No |
| ELSAUSDT | 64 | RED | 15 | Yes |
| ENAUSDT | 65 | GREEN | 34 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 60 | RED | 12 | No |
| ERAUSDT | 49 | RED | 24 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 65 | RED | 19 | No |
| ETHFIUSDT | 65 | RED | 23 | No |
| ETHUSDT | 65 | GREEN | 31 | No |
| EULUSDT | 48 | GREEN | 5 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 65 | RED | 33 | No |
| FARTCOINUSDT | 65 | GREEN | 26 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 65 | RED | 18 | No |
| FFUSDT | 58 | RED | 27 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 53 | RED | 31 | No |
| FILUSDT | 65 | RED | 22 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 60 | GREEN | 20 | No |
| FLUIDUSDT | 20 | GREEN | 2 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 4 | GREEN | 8 | No |
| FRAXUSDT | 22 | GREEN | 30 | No |
| GALAUSDT | 65 | GREEN | 19 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 17 | RED | 12 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 36 | GREEN | 1 | No |
| GRAMUSDT | 65 | GREEN | 14 | No |
| GRASSUSDT | 65 | GREEN | 22 | No |
| GRIFFAINUSDT | 12 | GREEN | 4 | No |
| GRTUSDT | 23 | GREEN | 3 | No |
| GRVTUSDT | 59 | GREEN | 5 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 58 | GREEN | 9 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 65 | RED | 25 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 65 | GREEN | 31 | No |
| ICNTUSDT | 65 | RED | 29 | No |
| ICPUSDT | 65 | GREEN | 12 | No |
| IDOLUSDT | 63 | GREEN | 19 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 15 | GREEN | 12 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 65 | GREEN | 32 | Yes |
| INJUSDT | 65 | GREEN | 20 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 32 | RED | 12 | No |
| IOUSDT | 10 | GREEN | 9 | No |
| IRYSUSDT | 37 | RED | 13 | No |
| JASMYUSDT | 39 | RED | 3 | No |
| JCTUSDT | 60 | RED | 11 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 32 | RED | 12 | No |
| JTOUSDT | 64 | GREEN | 15 | No |
| JUPUSDT | 65 | RED | 11 | No |
| KAIAUSDT | 41 | GREEN | 9 | No |
| KAITOUSDT | 62 | GREEN | 12 | No |
| KASUSDT | 65 | RED | 10 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 44 | RED | 4 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 55 | RED | 11 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 65 | GREEN | 18 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 65 | GREEN | 9 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 65 | RED | 27 | No |
| LISTAUSDT | 36 | RED | 32 | No |
| LITUSDT | 65 | RED | 10 | No |
| LPTUSDT | 26 | GREEN | 6 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 52 | GREEN | 13 | No |
| LTCUSDT | 65 | GREEN | 30 | No |
| LUMIAUSDT | 26 | GREEN | 12 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 38 | RED | 29 | No |
| MAGMAUSDT | 52 | RED | 13 | No |
| MANTAUSDT | 11 | RED | 11 | No |
| MANTRAUSDT | 49 | RED | 13 | No |
| MARSCOINUSDT | 65 | GREEN | 18 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 49 | RED | 5 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 45 | GREEN | 17 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 52 | GREEN | 20 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 19 | GREEN | 9 | No |
| MIRAUSDT | 23 | RED | 9 | No |
| MMTUSDT | 65 | GREEN | 30 | No |
| MONUSDT | 65 | GREEN | 5 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 61 | GREEN | 30 | No |
| MOVEUSDT | 20 | RED | 5 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 61 | GREEN | 20 | No |
| MUSDT | 48 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 54 | RED | 8 | No |
| NEARUSDT | 65 | GREEN | 33 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 48 | GREEN | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 61 | RED | 17 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 33 | RED | 10 | No |
| NOTUSDT | 21 | GREEN | 28 | No |
| NTSKUSDT | 18 | RED | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 13 | GREEN | 8 | No |
| ONDOUSDT | 65 | GREEN | 15 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 59 | GREEN | 2 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 65 | GREEN | 6 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 55 | GREEN | 5 | No |
| OUSDT | 56 | GREEN | 33 | Yes |
| PARTIUSDT | 40 | GREEN | 5 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 62 | GREEN | 24 | No |
| PENGUUSDT | 65 | GREEN | 15 | No |
| PEOPLEUSDT | 48 | RED | 14 | No |
| PEPEUSDT | 65 | GREEN | 32 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 65 | RED | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 65 | RED | 20 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 52 | GREEN | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 62 | RED | 10 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 65 | GREEN | 28 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 63 | GREEN | 31 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 62 | GREEN | 20 | No |
| PROSUSDT | 51 | GREEN | 12 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 65 | RED | 25 | No |
| PYTHUSDT | 65 | GREEN | 16 | No |
| QNTUSDT | 65 | GREEN | 16 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 49 | RED | 18 | No |
| RAYUSDT | 65 | RED | 11 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 22 | RED | 1 | No |
| RENDERUSDT | 65 | GREEN | 16 | No |
| RESOLVUSDT | 26 | GREEN | 19 | No |
| REUSDT | 35 | GREEN | 4 | No |
| REZUSDT | 10 | GREEN | 10 | No |
| RIVERUSDT | 65 | GREEN | 31 | No |
| ROBOUSDT | 15 | GREEN | 16 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 56 | RED | 12 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 65 | RED | 19 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 50 | GREEN | 6 | No |
| SEIUSDT | 65 | RED | 9 | No |
| SENTUSDT | 52 | GREEN | 6 | No |
| SHELLUSDT | 36 | GREEN | 20 | No |
| SHIBUSDT | 65 | RED | 17 | No |
| SIRENUSDT | 40 | GREEN | 19 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 12 | GREEN | 18 | No |
| SKYAIUSDT | 65 | RED | 31 | No |
| SKYUSDT | 55 | GREEN | 22 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 65 | GREEN | 32 | No |
| SOMIUSDT | 26 | RED | 5 | No |
| SONICUSDT | 9 | RED | 8 | No |
| SOONUSDT | 35 | RED | 15 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 46 | RED | 27 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 53 | RED | 14 | No |
| STRKUSDT | 65 | GREEN | 30 | No |
| STXUSDT | 65 | RED | 16 | No |
| SUIUSDT | 65 | GREEN | 30 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 49 | RED | 22 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 47 | RED | 13 | No |
| TAIKOUSDT | 24 | GREEN | 16 | No |
| TAOUSDT | 65 | GREEN | 33 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 65 | GREEN | 10 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 46 | RED | 5 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 65 | RED | 22 | No |
| TRUSTUSDT | 36 | RED | 20 | No |
| TRXUSDT | 65 | RED | 6 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 59 | GREEN | 23 | No |
| UBUSDT | 53 | RED | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 59 | GREEN | 20 | No |
| UNIUSDT | 65 | GREEN | 25 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 65 | GREEN | 31 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 51 | RED | 6 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 22 | RED | 15 | No |
| VIRTUALUSDT | 65 | GREEN | 24 | No |
| VTHOUSDT | 15 | GREEN | 24 | No |
| VVVUSDT | 65 | RED | 23 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 65 | RED | 15 | No |
| WLDUSDT | 65 | RED | 28 | No |
| WLFIUSDT | 65 | GREEN | 17 | No |
| WOOUSDT | 43 | GREEN | 17 | No |
| WUSDT | 36 | GREEN | 5 | No |
| XANUSDT | 40 | GREEN | 6 | No |
| XLMUSDT | 65 | GREEN | 21 | No |
| XMRUSDT | 65 | GREEN | 29 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 65 | GREEN | 14 | No |
| XRPUSDT | 65 | RED | 29 | Yes |
| XTZUSDT | 8 | GREEN | 6 | No |
| XVGUSDT | 22 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 42 | GREEN | 22 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 65 | GREEN | 30 | No |
| ZENUSDT | 54 | GREEN | 6 | No |
| ZESTUSDT | 30 | GREEN | 9 | No |
| ZETAUSDT | 53 | RED | 15 | No |
| ZILUSDT | 12 | GREEN | 17 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 58 | RED | 3 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 65 | RED | 21 | No |
| 牛来USDT | 61 | GREEN | 7 | No |
| 龙虾USDT | 63 | GREEN | 8 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4312 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 16 | 1698 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5623; negative outcomes: 17174; flat: 0
- Win rate among scored outcomes: 24.7%
- Gross positive outcomes: 16556.600706 USDT
- Gross negative outcomes: 56736.604084 USDT
- Total estimated net after trading fees: -40180.003378 USDT
- Profit factor (gross gains / gross losses): 0.292
- Average winning outcome: 2.944443 USDT
- Average losing outcome: -3.303634 USDT
- Mean estimated net result: -31.49 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3174 | 794 | 2380 | -30.67 |
| breakout | 2976 | 645 | 2331 | -37.30 |
| ema_volume | 16647 | 4184 | 12463 | -30.60 |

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
