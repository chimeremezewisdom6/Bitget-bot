# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-19T18:40:35.087323+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 214
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2448
- Watch-only RSI conditions (no entry): 4763
- Two-snapshot order-book shadow outcomes: 22789
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 14533
- Checks meeting 40+ same-colour candles: 13

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 810
- Breakout-based trend starts found: 12682 (LONG: 6860; SHORT: 5822)
- Average direction-matching candle share in first hour: 27.3%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 810
- Complete trend events with early-window measurements: 12682

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12682 | 41.8% | 5950/12682 (46.9%) | -0.0148% |
| 10 | 12682 | 34.0% | 6042/12682 (47.6%) | -0.0095% |
| 15 | 12682 | 31.5% | 5989/12682 (47.2%) | -0.0118% |
| 20 | 12682 | 30.2% | 5954/12682 (46.9%) | -0.0148% |
| 30 | 12682 | 28.7% | 5987/12682 (47.2%) | -0.0142% |
| 60 | 12682 | 27.3% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 203
- LONG/SHORT ignition candidates (score at least 4/7): 24
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| BGBUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1798% | 0.2535% | 0.2708% | 10.878x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LABUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.4938% | -1.1286% | -1.0049% | 5.816x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| PIEVERSEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.173% | -0.4061% | -0.414% | 0.778x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| BIRBUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -1.68% | -2.9975% | -2.4759% | 4.194x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ZETAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.485% | -0.6165% | -0.5548% | 13.32x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| LUMIAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3965% | 0.4249% | 0.5423% | 4.957x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| EDGEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7493% | 1.3059% | 1.0362% | 0.689x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XVGUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.0217% | 0.7002% | -0.1911% | 4.035x | 2/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| FIGHTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5186% | -1.7571% | -1.8785% | 1.366x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| FFUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3454% | -0.6503% | -0.9216% | 1.004x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| CAPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6559% | 0.557% | 0.2002% | 1.099x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AEONUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5544% | -0.4854% | 0.1885% | 24.16x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VETUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | 0.0447% | 0.0671% | 0.7499% | 0.798x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.0972% | -0.2265% | -0.1798% | 6.061x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| NAORISUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2322% | -0.29% | -0.2481% | 0.324x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| MMTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -2.2008% | -3.903% | -6.9016% | 1.623x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| LISTAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2084% | -0.1886% | 0.316% | 0.859x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1897% | 0.8913% | 0.6848% | 4.122x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2606% | -1.7964% | -1.4972% | 1.85x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| OUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0695% | 3.0618% | 2.0343% | 1.83x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| UNIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1802% | 0.1802% | -0.1481% | 2.502x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| STRKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6472% | -0.7748% | -1.6727% | 4.601x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| BTWUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.4753% | -2.095% | -1.6416% | 3.57x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SIRENUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6573% | -0.8435% | -0.8176% | 8.707x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| 1000BONKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1483% | 0.1978% | -0.0988% | 93.208x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| OPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1572% | 0.1572% | 0.5407% | 21.453x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BASEDUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1556% | -0.4654% | 0.2422% | 25.88x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ALLOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4326% | -1.3745% | -1.4581% | 2.081x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| SANDUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1005% | -0.3674% | -0.8088% | 0.871x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| SKYUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9275% | -0.6818% | 1.9293% | 159.542x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3016% | -0.4457% | 0.6737% | 2.505x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.1154% | 0.0288% | 2.3834% | 583.653x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PYTHUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2264% | 1.0269% | 2.579% | 0.709x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3231% | 0.1613% | 0.0871% | 62.807x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| DASHUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1724% | 0.2761% | 0.0686% | 47.449x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BATUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4166% | -0.4166% | -0.4288% | 3.13x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| METUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.233% | -0.1748% | -0.4857% | 4.611x | 2/1 | NO_CLEAR_OI_CONFIRMATION |
| JUPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2527% | 0.1514% | 0.1885% | 11.495x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BANKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.0735% | -1.2366% | -1.2548% | 10.789x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| STONKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 1.4823% | 1.3008% | -0.5147% | 24.222x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |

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
| 1000BONKUSDT | 66 | GREEN | 7 | No |
| 1000SATSUSDT | 48 | GREEN | 10 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 66 | GREEN | 24 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 66 | GREEN | 16 | No |
| AEONUSDT | 39 | GREEN | 7 | No |
| AEROUSDT | 66 | RED | 19 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 66 | GREEN | 32 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 66 | GREEN | 26 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 66 | GREEN | 24 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 58 | RED | 3 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 5 | GREEN | 2 | No |
| APRUSDT | 52 | GREEN | 35 | No |
| APTUSDT | 66 | GREEN | 21 | No |
| ARBUSDT | 66 | GREEN | 33 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 27 | GREEN | 5 | No |
| ARTYUSDT | 30 | RED | 13 | Yes |
| ARUSDT | 61 | GREEN | 17 | No |
| ARXUSDT | 56 | GREEN | 19 | No |
| ASTERUSDT | 66 | GREEN | 21 | No |
| ATOMUSDT | 66 | RED | 10 | No |
| ATUSDT | 44 | GREEN | 11 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 66 | GREEN | 21 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 14 | GREEN | 2 | No |
| AXISUSDT | 39 | RED | 16 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 29 | GREEN | 9 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 45 | RED | 15 | No |
| BANUSDT | 40 | RED | 18 | No |
| BARDUSDT | 43 | RED | 16 | No |
| BASEDUSDT | 30 | RED | 22 | No |
| BATUSDT | 39 | RED | 7 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 66 | GREEN | 25 | No |
| BEAMUSDT | 59 | RED | 2 | No |
| BEATUSDT | 64 | GREEN | 12 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 66 | GREEN | 9 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 44 | GREEN | 6 | No |
| BIOUSDT | 27 | GREEN | 9 | No |
| BIRBUSDT | 45 | RED | 33 | No |
| BLESSUSDT | 66 | RED | 27 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 66 | GREEN | 32 | No |
| BOMEUSDT | 40 | GREEN | 5 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 50 | GREEN | 14 | No |
| BSBUSDT | 51 | RED | 19 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 66 | RED | 31 | Yes |
| BTWUSDT | 66 | RED | 32 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 47 | RED | 16 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 60 | GREEN | 9 | No |
| CFXUSDT | 43 | RED | 8 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 64 | RED | 7 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 54 | GREEN | 7 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 34 | RED | 8 | No |
| COAIUSDT | 23 | RED | 10 | No |
| COMPUSDT | 43 | GREEN | 13 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 57 | GREEN | 12 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 28 | GREEN | 3 | No |
| CRVUSDT | 66 | RED | 14 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 66 | RED | 19 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 39 | GREEN | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 61 | GREEN | 8 | No |
| DATAUSDT | 26 | RED | 3 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 42 | GREEN | 7 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 66 | GREEN | 26 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 66 | GREEN | 6 | No |
| DYMUSDT | 27 | GREEN | 11 | No |
| EDGEUSDT | 39 | RED | 26 | No |
| EGLDUSDT | 39 | GREEN | 25 | No |
| EIGENUSDT | 49 | GREEN | 19 | No |
| ELICEUSDT | 29 | RED | 6 | No |
| ELSAUSDT | 65 | RED | 13 | Yes |
| ENAUSDT | 66 | GREEN | 33 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 61 | GREEN | 10 | No |
| ERAUSDT | 49 | RED | 24 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 66 | RED | 20 | No |
| ETHFIUSDT | 66 | RED | 24 | No |
| ETHUSDT | 66 | GREEN | 32 | No |
| EULUSDT | 49 | GREEN | 5 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 66 | RED | 33 | No |
| FARTCOINUSDT | 66 | GREEN | 27 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 66 | GREEN | 18 | No |
| FFUSDT | 59 | RED | 27 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 54 | RED | 34 | No |
| FILUSDT | 66 | RED | 22 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 61 | RED | 20 | No |
| FLUIDUSDT | 21 | GREEN | 3 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 4 | GREEN | 8 | No |
| FRAXUSDT | 23 | GREEN | 30 | No |
| GALAUSDT | 66 | GREEN | 18 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 18 | RED | 13 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 37 | GREEN | 1 | No |
| GRAMUSDT | 66 | GREEN | 13 | No |
| GRASSUSDT | 66 | GREEN | 22 | No |
| GRIFFAINUSDT | 13 | GREEN | 3 | No |
| GRTUSDT | 24 | GREEN | 3 | No |
| GRVTUSDT | 59 | GREEN | 5 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 58 | GREEN | 9 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 66 | GREEN | 24 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 66 | GREEN | 34 | No |
| ICNTUSDT | 66 | RED | 29 | No |
| ICPUSDT | 66 | GREEN | 11 | No |
| IDOLUSDT | 63 | GREEN | 19 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 15 | GREEN | 12 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 66 | GREEN | 31 | Yes |
| INJUSDT | 66 | GREEN | 20 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 32 | RED | 12 | No |
| IOUSDT | 10 | GREEN | 9 | No |
| IRYSUSDT | 38 | RED | 12 | No |
| JASMYUSDT | 40 | GREEN | 3 | No |
| JCTUSDT | 61 | RED | 9 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 33 | RED | 11 | No |
| JTOUSDT | 65 | RED | 17 | No |
| JUPUSDT | 66 | RED | 10 | No |
| KAIAUSDT | 42 | GREEN | 9 | No |
| KAITOUSDT | 62 | GREEN | 12 | No |
| KASUSDT | 66 | RED | 9 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 45 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 56 | RED | 12 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 66 | GREEN | 19 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 66 | GREEN | 9 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 66 | RED | 27 | No |
| LISTAUSDT | 37 | RED | 33 | No |
| LITUSDT | 66 | GREEN | 8 | No |
| LPTUSDT | 26 | GREEN | 6 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 53 | GREEN | 15 | No |
| LTCUSDT | 66 | GREEN | 32 | No |
| LUMIAUSDT | 27 | GREEN | 14 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 39 | RED | 28 | No |
| MAGMAUSDT | 52 | RED | 13 | No |
| MANTAUSDT | 12 | RED | 11 | No |
| MANTRAUSDT | 50 | GREEN | 13 | No |
| MARSCOINUSDT | 66 | GREEN | 18 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 50 | RED | 5 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 46 | GREEN | 17 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 53 | GREEN | 22 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 20 | GREEN | 9 | No |
| MIRAUSDT | 23 | RED | 9 | No |
| MMTUSDT | 66 | GREEN | 29 | No |
| MONUSDT | 66 | GREEN | 6 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 62 | GREEN | 31 | No |
| MOVEUSDT | 21 | RED | 4 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 62 | GREEN | 19 | No |
| MUSDT | 49 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 55 | GREEN | 8 | No |
| NEARUSDT | 66 | GREEN | 32 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 48 | GREEN | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 62 | GREEN | 18 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 34 | RED | 11 | No |
| NOTUSDT | 22 | GREEN | 27 | No |
| NTSKUSDT | 18 | RED | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 13 | GREEN | 8 | No |
| ONDOUSDT | 66 | GREEN | 16 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 60 | GREEN | 2 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 66 | GREEN | 7 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 56 | GREEN | 6 | No |
| OUSDT | 57 | GREEN | 32 | Yes |
| PARTIUSDT | 41 | GREEN | 6 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 63 | GREEN | 23 | No |
| PENGUUSDT | 66 | GREEN | 15 | No |
| PEOPLEUSDT | 49 | RED | 13 | No |
| PEPEUSDT | 66 | GREEN | 32 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 66 | RED | 31 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 66 | GREEN | 20 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 53 | GREEN | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 63 | RED | 9 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 66 | GREEN | 28 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 64 | GREEN | 30 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 63 | GREEN | 21 | No |
| PROSUSDT | 52 | GREEN | 12 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 66 | RED | 26 | No |
| PYTHUSDT | 66 | GREEN | 17 | No |
| QNTUSDT | 66 | GREEN | 17 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 49 | RED | 18 | No |
| RAYUSDT | 66 | RED | 8 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 23 | GREEN | 1 | No |
| RENDERUSDT | 66 | GREEN | 17 | No |
| RESOLVUSDT | 27 | GREEN | 17 | No |
| REUSDT | 36 | GREEN | 4 | No |
| REZUSDT | 10 | GREEN | 10 | No |
| RIVERUSDT | 66 | GREEN | 29 | No |
| ROBOUSDT | 15 | GREEN | 16 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 56 | RED | 12 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 66 | RED | 20 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 51 | GREEN | 6 | No |
| SEIUSDT | 66 | RED | 9 | No |
| SENTUSDT | 53 | GREEN | 6 | No |
| SHELLUSDT | 37 | GREEN | 20 | No |
| SHIBUSDT | 66 | RED | 16 | No |
| SIRENUSDT | 41 | GREEN | 19 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 13 | GREEN | 18 | No |
| SKYAIUSDT | 66 | RED | 31 | No |
| SKYUSDT | 56 | GREEN | 24 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 66 | GREEN | 33 | No |
| SOMIUSDT | 26 | RED | 5 | No |
| SONICUSDT | 9 | RED | 8 | No |
| SOONUSDT | 36 | RED | 15 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 46 | RED | 27 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 54 | RED | 12 | No |
| STRKUSDT | 66 | GREEN | 29 | No |
| STXUSDT | 66 | RED | 13 | No |
| SUIUSDT | 66 | GREEN | 30 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 50 | RED | 24 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 48 | RED | 13 | No |
| TAIKOUSDT | 24 | GREEN | 16 | No |
| TAOUSDT | 66 | GREEN | 34 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 66 | GREEN | 12 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 47 | RED | 6 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 66 | RED | 23 | No |
| TRUSTUSDT | 37 | RED | 22 | No |
| TRXUSDT | 66 | RED | 7 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 59 | GREEN | 23 | No |
| UBUSDT | 53 | RED | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 60 | GREEN | 19 | No |
| UNIUSDT | 66 | GREEN | 28 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 66 | GREEN | 30 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 51 | RED | 6 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 23 | RED | 17 | No |
| VIRTUALUSDT | 66 | GREEN | 25 | No |
| VTHOUSDT | 15 | GREEN | 24 | No |
| VVVUSDT | 66 | RED | 24 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 66 | RED | 14 | No |
| WLDUSDT | 66 | GREEN | 27 | No |
| WLFIUSDT | 66 | GREEN | 17 | No |
| WOOUSDT | 44 | RED | 19 | No |
| WUSDT | 37 | RED | 7 | No |
| XANUSDT | 41 | RED | 5 | No |
| XLMUSDT | 66 | GREEN | 20 | No |
| XMRUSDT | 66 | GREEN | 30 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 66 | GREEN | 13 | No |
| XRPUSDT | 66 | GREEN | 30 | Yes |
| XTZUSDT | 9 | GREEN | 6 | No |
| XVGUSDT | 23 | RED | 7 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 42 | GREEN | 22 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 66 | GREEN | 31 | No |
| ZENUSDT | 55 | GREEN | 7 | No |
| ZESTUSDT | 30 | GREEN | 9 | No |
| ZETAUSDT | 54 | RED | 15 | No |
| ZILUSDT | 13 | GREEN | 16 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 59 | GREEN | 3 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 66 | RED | 22 | No |
| 牛来USDT | 62 | GREEN | 7 | No |
| 龙虾USDT | 63 | GREEN | 8 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4318 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 16 | 1697 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5609; negative outcomes: 17180; flat: 0
- Win rate among scored outcomes: 24.6%
- Gross positive outcomes: 16468.368398 USDT
- Gross negative outcomes: 56695.086866 USDT
- Total estimated net after trading fees: -40226.718468 USDT
- Profit factor (gross gains / gross losses): 0.290
- Average winning outcome: 2.936061 USDT
- Average losing outcome: -3.300063 USDT
- Mean estimated net result: -31.53 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3183 | 794 | 2389 | -30.69 |
| breakout | 2985 | 645 | 2340 | -37.61 |
| ema_volume | 16621 | 4170 | 12451 | -30.60 |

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
