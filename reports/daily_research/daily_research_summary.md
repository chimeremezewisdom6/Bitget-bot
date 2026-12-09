# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-09T07:03:23.095522+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 262
- Current Bitget turnover-watchlist contracts: 116
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2648
- Watch-only RSI conditions (no entry): 4043
- Two-snapshot order-book shadow outcomes: 23309
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 6898
- Checks meeting 40+ same-colour candles: 8

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 795
- Breakout-based trend starts found: 12680 (LONG: 6357; SHORT: 6323)
- Average direction-matching candle share in first hour: 29.5%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 795
- Complete trend events with early-window measurements: 12680

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12680 | 43.3% | 6074/12680 (47.9%) | -0.0021% |
| 10 | 12680 | 35.8% | 6109/12680 (48.2%) | 0.0037% |
| 15 | 12680 | 33.4% | 6058/12680 (47.8%) | -0.0100% |
| 20 | 12680 | 32.2% | 6024/12680 (47.5%) | -0.0206% |
| 30 | 12680 | 30.9% | 6076/12680 (47.9%) | -0.0102% |
| 60 | 12680 | 29.5% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 246
- LONG/SHORT ignition candidates (score at least 4/7): 39
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| PIEVERSEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.1194% | 1.7656% | 1.0378% | 3.436x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARXUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.0029% | 1.7309% | -0.083% | 1.559x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| COAIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8827% | 1.2658% | 0.7279% | 53.51x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.396% | 0.6269% | 0.6872% | 1.581x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.6444% | -0.3801% | 8.0227% | 5.915x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1598% | 0.504% | 0.2587% | 2.538x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FFUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 2.3476% | 2.8513% | 0.8006% | 1.376x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000XECUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2561% | -0.8697% | -1.1406% | 26.249x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| ETCUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1972% | 0.3072% | 0.1323% | 3.717x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MORPHOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4136% | 0.3472% | -0.1429% | 7.083x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| KAVAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2699% | 0.4054% | 0.1227% | 109.765x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HAEDALUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5861% | -0.9489% | -1.412% | 5.705x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| INJUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4928% | 1.0105% | 0.669% | 1.52x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BGBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.0465% | 0.1319% | -0.0207% | 7.41x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| GRASSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1038% | 0.3372% | 0.4162% | 1.484x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.0837% | 0.5324% | 0.3656% | 1.661x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AWEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9243% | 1.1664% | 0.7444% | 0.481x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RAYUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.283% | 0.283% | -0.3837% | 4.019x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| GALAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1745% | 0.262% | -0.1484% | 53.78x | 2/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| POLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1327% | 0.3324% | 0.3311% | 0.702x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BILLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7818% | -1.0065% | -0.7786% | 0.172x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| CAKEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1829% | -0.7124% | -0.6953% | 1.159x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| STONKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3634% | 1.1909% | 0.6055% | 0.355x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1401% | 0.3573% | 0.2602% | 0.119x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -4.7516% | -4.4938% | 2.3935% | 5.341x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| LINKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2795% | 0.3216% | 0.3672% | 0.077x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7272% | -3.4066% | -1.6403% | 0.101x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| XMRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4482% | 0.9679% | 0.3796% | 1.465x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BSBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5096% | 0.6157% | -0.1887% | 0.087x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| FARTCOINUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1907% | 0.5043% | 0.5115% | 2.426x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SHIBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3364% | 0.3364% | 0.0389% | 4.296x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| QNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2906% | 0.6519% | 0.4313% | 2.659x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PROMUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2483% | -0.2238% | -0.2679% | 0.912x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| GRAMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2275% | 0.2677% | 0.3658% | 1.884x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AMDLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6294% | 0.9363% | 1.1701% | 0.439x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ELICEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4559% | 0.7274% | -0.7005% | 0.183x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| EDGEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3797% | 0.4433% | -0.1289% | 1.904x | 1/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5834% | 0.5834% | -0.1259% | 0.357x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| USUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7277% | 1.5052% | 2.2605% | 1.605x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MMTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.5808% | 0.3583% | 2.491x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ENAUSDT | LONG | 2026-12-08 17:14 | 44 | 14 | 2 | 44 / 60 | 73.33% | 10.3888%
| PROMUSDT | LONG | 2026-12-05 07:08 | 41 | 17 | 2 | 41 / 60 | 68.33% | 6.2345%
| POWERUSDT | SHORT | 2026-12-07 10:22 | 19 | 40 | 1 | 40 / 60 | 66.67% | 4.8176%
| HYPEUSDT | SHORT | 2026-12-07 12:44 | 20 | 40 | 0 | 40 / 60 | 66.67% | 2.7784%
| INITUSDT | LONG | 2026-12-08 11:33 | 40 | 20 | 0 | 40 / 60 | 66.67% | 8.0029%
| PEPEUSDT | LONG | 2026-12-06 10:34 | 39 | 21 | 0 | 39 / 60 | 65.0% | 0.9236%
| EVAAUSDT | LONG | 2026-12-06 06:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 9.2697%
| BTWUSDT | SHORT | 2026-12-06 09:51 | 21 | 39 | 0 | 39 / 60 | 65.0% | 7.3559%
| XLMUSDT | SHORT | 2026-12-06 00:56 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.3362%
| ACTUSDT | LONG | 2026-12-06 02:30 | 39 | 18 | 3 | 39 / 60 | 65.0% | 6.5669%
| ELSAUSDT | LONG | 2026-12-07 15:54 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.7511%
| ZETAUSDT | LONG | 2026-12-09 00:55 | 39 | 21 | 0 | 39 / 60 | 65.0% | 19.3424%
| POWERUSDT | LONG | 2026-12-05 16:37 | 38 | 19 | 3 | 38 / 60 | 63.33% | 12.6981%
| PEPEUSDT | LONG | 2026-12-06 11:48 | 38 | 21 | 1 | 38 / 60 | 63.33% | 5.072%
| XLMUSDT | LONG | 2026-12-06 19:48 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.1377%
| MEMEUSDT | SHORT | 2026-12-06 08:19 | 19 | 38 | 3 | 38 / 60 | 63.33% | 4.4893%
| BLESSUSDT | LONG | 2026-12-06 07:27 | 38 | 18 | 4 | 38 / 60 | 63.33% | 6.3657%
| HYPEUSDT | SHORT | 2026-12-07 09:36 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.425%
| ALGOUSDT | SHORT | 2026-12-07 11:55 | 20 | 38 | 2 | 38 / 60 | 63.33% | 3.8599%
| ENAUSDT | SHORT | 2026-12-07 22:49 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.4169%
| XLMUSDT | SHORT | 2026-12-07 23:33 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.5341%
| NMRUSDT | LONG | 2026-12-08 05:55 | 38 | 19 | 3 | 38 / 60 | 63.33% | 13.5729%
| PEPEUSDT | SHORT | 2026-12-09 02:32 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.2072%
| ZETAUSDT | LONG | 2026-12-05 07:10 | 37 | 21 | 2 | 37 / 60 | 61.67% | 4.4764%
| ARBUSDT | LONG | 2026-12-06 10:30 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.0972%
| PIEVERSEUSDT | LONG | 2026-12-06 15:15 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.4821%
| METUSDT | LONG | 2026-12-06 10:25 | 37 | 18 | 5 | 37 / 60 | 61.67% | 10.1501%
| PONSUSDT | SHORT | 2026-12-06 15:00 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.054%
| XANUSDT | LONG | 2026-12-06 17:45 | 37 | 21 | 2 | 37 / 60 | 61.67% | 0.1019%
| ZECUSDT | SHORT | 2026-12-07 13:03 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.1323%
| STRKUSDT | SHORT | 2026-12-07 08:29 | 23 | 37 | 0 | 37 / 60 | 61.67% | 7.2518%
| ZETAUSDT | LONG | 2026-12-07 10:37 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.0051%
| NEARUSDT | SHORT | 2026-12-07 12:03 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.5767%
| NEARUSDT | LONG | 2026-12-07 19:27 | 37 | 23 | 0 | 37 / 60 | 61.67% | 0.7865%
| PIEVERSEUSDT | LONG | 2026-12-07 10:03 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.2481%
| PIEVERSEUSDT | LONG | 2026-12-07 11:04 | 37 | 23 | 0 | 37 / 60 | 61.67% | 8.5258%
| BTWUSDT | SHORT | 2026-12-07 07:33 | 23 | 37 | 0 | 37 / 60 | 61.67% | 5.5794%
| BTWUSDT | SHORT | 2026-12-07 18:40 | 22 | 37 | 1 | 37 / 60 | 61.67% | 4.2379%
| CKBUSDT | LONG | 2026-12-07 09:25 | 37 | 19 | 4 | 37 / 60 | 61.67% | 10.0297%
| BLESSUSDT | LONG | 2026-12-07 08:37 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.5313%
| SKYAIUSDT | LONG | 2026-12-07 07:38 | 37 | 22 | 1 | 37 / 60 | 61.67% | 18.7581%
| SAPIENUSDT | SHORT | 2026-12-07 09:50 | 23 | 37 | 0 | 37 / 60 | 61.67% | 7.9497%
| MEMEUSDT | SHORT | 2026-12-07 12:27 | 18 | 37 | 5 | 37 / 60 | 61.67% | 2.2507%
| TRUSTUSDT | LONG | 2026-12-08 12:04 | 37 | 23 | 0 | 37 / 60 | 61.67% | 17.1638%
| TRUSTUSDT | LONG | 2026-12-08 12:04 | 37 | 23 | 0 | 37 / 60 | 61.67% | 17.1638%
| POWERUSDT | SHORT | 2026-12-08 08:09 | 23 | 37 | 0 | 37 / 60 | 61.67% | -4.9974%
| INITUSDT | LONG | 2026-12-08 10:31 | 37 | 20 | 3 | 37 / 60 | 61.67% | 10.7529%
| FIGHTUSDT | LONG | 2026-12-08 10:39 | 37 | 21 | 2 | 37 / 60 | 61.67% | 3.1815%
| TAOUSDT | SHORT | 2026-12-08 19:06 | 19 | 37 | 4 | 37 / 60 | 61.67% | 0.5674%
| FFUSDT | LONG | 2026-12-09 00:39 | 37 | 20 | 3 | 37 / 60 | 61.67% | 4.216%
| PIEVERSEUSDT | SHORT | 2026-12-08 20:00 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.3426%
| MOVRUSDT | SHORT | 2026-12-08 13:08 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.9723%
| CKBUSDT | SHORT | 2026-12-09 03:05 | 21 | 37 | 2 | 37 / 60 | 61.67% | 3.0928%
| CYSUSDT | SHORT | 2026-12-05 00:42 | 23 | 36 | 1 | 36 / 60 | 60.0% | -1.4516%
| ZETAUSDT | SHORT | 2026-12-05 09:53 | 22 | 36 | 2 | 36 / 60 | 60.0% | 4.4826%
| MEGAUSDT | LONG | 2026-12-05 21:11 | 36 | 18 | 6 | 36 / 60 | 60.0% | 4.865%
| ZECUSDT | SHORT | 2026-12-06 09:23 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.47%
| STRKUSDT | LONG | 2026-12-06 09:25 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.5025%
| POWERUSDT | LONG | 2026-12-06 14:25 | 36 | 24 | 0 | 36 / 60 | 60.0% | 15.7848%
| HYPEUSDT | LONG | 2026-12-06 09:12 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.3552%
| BTWUSDT | SHORT | 2026-12-06 19:33 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.9383%
| XLMUSDT | LONG | 2026-12-06 11:41 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.0933%
| AKEUSDT | LONG | 2026-12-06 02:22 | 36 | 23 | 1 | 36 / 60 | 60.0% | -0.3998%
| TAOUSDT | LONG | 2026-12-06 15:14 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.019%
| XPLUSDT | LONG | 2026-12-06 10:28 | 36 | 19 | 5 | 36 / 60 | 60.0% | 3.7007%
| FIGHTUSDT | LONG | 2026-12-06 18:03 | 36 | 24 | 0 | 36 / 60 | 60.0% | 7.4487%
| SOLUSDT | SHORT | 2026-12-07 12:45 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.7359%
| ZETAUSDT | LONG | 2026-12-07 01:51 | 36 | 22 | 2 | 36 / 60 | 60.0% | 6.7524%
| ZETAUSDT | LONG | 2026-12-07 08:56 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.4858%
| ZETAUSDT | LONG | 2026-12-07 16:55 | 36 | 24 | 0 | 36 / 60 | 60.0% | 12.0169%
| ZETAUSDT | LONG | 2026-12-07 18:00 | 36 | 24 | 0 | 36 / 60 | 60.0% | 6.8422%
| PEPEUSDT | LONG | 2026-12-07 07:32 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.1482%
| DOGEUSDT | SHORT | 2026-12-07 12:23 | 22 | 36 | 2 | 36 / 60 | 60.0% | 0.9788%
| PIEVERSEUSDT | LONG | 2026-12-07 09:03 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.4864%
| CKBUSDT | SHORT | 2026-12-07 11:55 | 21 | 36 | 3 | 36 / 60 | 60.0% | 4.2959%
| BLESSUSDT | LONG | 2026-12-07 16:16 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.5095%
| SKYAIUSDT | LONG | 2026-12-07 14:51 | 36 | 24 | 0 | 36 / 60 | 60.0% | -2.1514%
| EVAAUSDT | LONG | 2026-12-07 02:53 | 36 | 22 | 2 | 36 / 60 | 60.0% | 2.6801%
| ESPUSDT | LONG | 2026-12-07 08:59 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.1578%
| ELSAUSDT | SHORT | 2026-12-07 12:57 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.9979%
| ELSAUSDT | LONG | 2026-12-07 14:54 | 36 | 23 | 1 | 36 / 60 | 60.0% | 10.6418%
| XPLUSDT | LONG | 2026-12-07 08:28 | 36 | 21 | 3 | 36 / 60 | 60.0% | 1.0491%
| VVVUSDT | LONG | 2026-12-07 06:14 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.361%
| PONSUSDT | LONG | 2026-12-07 17:45 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.4796%
| LABUSDT | LONG | 2026-12-07 02:01 | 36 | 22 | 2 | 36 / 60 | 60.0% | 2.9499%
| TRUSTUSDT | SHORT | 2026-12-08 19:33 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.7263%
| BANUSDT | SHORT | 2026-12-08 16:22 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.1117%
| BTCUSDT | SHORT | 2026-12-08 14:33 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.8964%
| TRUSTUSDT | SHORT | 2026-12-08 19:33 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.7263%
| POWERUSDT | LONG | 2026-12-08 23:17 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.1026%
| INITUSDT | LONG | 2026-12-08 12:50 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.1661%
| BTWUSDT | SHORT | 2026-12-08 08:06 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.3361%
| AAVEUSDT | LONG | 2026-12-08 12:03 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.4204%
| EVAAUSDT | LONG | 2026-12-08 12:28 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.2056%
| BANUSDT | SHORT | 2026-12-08 16:22 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.1117%
| BCHUSDT | SHORT | 2026-12-08 12:39 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.5312%
| BBUSDT | SHORT | 2026-12-08 08:24 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.0014%
| VVVUSDT | SHORT | 2026-12-08 09:52 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.7043%
| ZESTUSDT | SHORT | 2026-12-09 05:39 | 22 | 36 | 2 | 36 / 60 | 60.0% | 6.4794%
| ZETAUSDT | LONG | 2026-12-05 03:19 | 35 | 19 | 6 | 35 / 60 | 58.33% | 2.9605%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 31 | RED | 6 | No |
| 1000SATSUSDT | 21 | GREEN | 6 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 8 | GREEN | 19 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 31 | RED | 28 | No |
| ACEUSDT | 26 | GREEN | 27 | No |
| ACTUSDT | 19 | GREEN | 18 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 31 | RED | 16 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 31 | GREEN | 8 | No |
| AEVOUSDT | 10 | GREEN | 1 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 31 | RED | 31 | No |
| ALGOUSDT | 31 | GREEN | 33 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 31 | RED | 19 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 31 | GREEN | 23 | No |
| APEUSDT | 19 | RED | 19 | No |
| APRUSDT | 31 | GREEN | 29 | No |
| APTUSDT | 31 | GREEN | 23 | No |
| ARBUSDT | 31 | RED | 26 | No |
| ARCUSDT | 14 | GREEN | 21 | No |
| ARIAUSDT | 31 | RED | 21 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 9 | RED | 3 | No |
| ARUSDT | 31 | GREEN | 7 | No |
| ARXUSDT | 31 | GREEN | 26 | No |
| ASTERUSDT | 31 | GREEN | 12 | No |
| ATOMUSDT | 31 | RED | 17 | No |
| ATUSDT | 12 | RED | 21 | No |
| AUCTIONUSDT | 1 | GREEN | 26 | No |
| AUSDT | 7 | GREEN | 10 | No |
| AVAXUSDT | 31 | RED | 22 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 15 | GREEN | 31 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 14 | RED | 25 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 22 | GREEN | 4 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 7 | GREEN | 32 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 6 | RED | 14 | No |
| BBUSDT | 8 | GREEN | 22 | No |
| BCHUSDT | 31 | RED | 28 | No |
| BEAMUSDT | 26 | RED | 7 | No |
| BEATUSDT | 31 | RED | 20 | No |
| BERAUSDT | 22 | GREEN | 10 | No |
| BGBUSDT | 31 | GREEN | 9 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 24 | RED | 16 | No |
| BILLUSDT | 19 | GREEN | 16 | No |
| BIRBUSDT | 15 | RED | 11 | No |
| BLESSUSDT | 31 | GREEN | 33 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 31 | GREEN | 28 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 23 | GREEN | 8 | No |
| BSBUSDT | 19 | GREEN | 18 | No |
| BSVUSDT | 12 | GREEN | 18 | No |
| BTCUSDT | 31 | GREEN | 32 | Yes |
| BTWUSDT | 31 | GREEN | 31 | No |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 12 | RED | 14 | No |
| CFGUSDT | 31 | RED | 15 | No |
| CFXUSDT | 13 | RED | 7 | No |
| CHILLGUYUSDT | 1 | RED | 4 | No |
| CHIPUSDT | 31 | RED | 6 | No |
| CKBUSDT | 19 | GREEN | 27 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 11 | GREEN | 11 | No |
| COMPUSDT | 19 | GREEN | 4 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 30 | RED | 25 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 11 | RED | 3 | No |
| CRVUSDT | 31 | GREEN | 8 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 31 | RED | 16 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 26 | GREEN | 11 | No |
| DEEPUSDT | 12 | RED | 3 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 31 | GREEN | 25 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 7 | GREEN | 14 | No |
| DOSUSDT | 25 | RED | 12 | No |
| DOTUSDT | 31 | RED | 7 | No |
| EDGEUSDT | 10 | RED | 14 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 27 | RED | 8 | No |
| ELICEUSDT | 13 | GREEN | 5 | No |
| ELSAUSDT | 31 | GREEN | 25 | Yes |
| ENAUSDT | 31 | RED | 31 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 29 | RED | 4 | No |
| ERAUSDT | 31 | GREEN | 21 | No |
| ESPUSDT | 14 | RED | 30 | No |
| ETCUSDT | 31 | GREEN | 15 | No |
| ETHFIUSDT | 31 | GREEN | 12 | No |
| ETHUSDT | 31 | GREEN | 31 | No |
| EULUSDT | 19 | GREEN | 9 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 31 | GREEN | 31 | No |
| FARTCOINUSDT | 31 | GREEN | 24 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 31 | RED | 24 | No |
| FFUSDT | 24 | GREEN | 34 | No |
| FIGHTUSDT | 19 | RED | 30 | No |
| FILUSDT | 31 | GREEN | 26 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 30 | GREEN | 6 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 20 | RED | 11 | No |
| GALAUSDT | 31 | RED | 9 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 16 | GREEN | 7 | No |
| GRAMUSDT | 31 | GREEN | 19 | No |
| GRASSUSDT | 31 | GREEN | 14 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 31 | GREEN | 17 | No |
| GUSDT | 19 | GREEN | 13 | No |
| GWEIUSDT | 29 | RED | 6 | No |
| HAEDALUSDT | 11 | RED | 11 | No |
| HBARUSDT | 31 | RED | 15 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 18 | GREEN | 18 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 22 | RED | 11 | No |
| HUSDT | 29 | GREEN | 15 | No |
| HYPEUSDT | 31 | GREEN | 32 | No |
| ICNTUSDT | 31 | RED | 29 | No |
| ICPUSDT | 31 | GREEN | 14 | No |
| IDOLUSDT | 31 | GREEN | 30 | No |
| INFYUSDT | 12 | GREEN | 5 | No |
| INITUSDT | 31 | RED | 33 | No |
| INJUSDT | 31 | GREEN | 34 | No |
| INUSDT | 7 | GREEN | 11 | No |
| INXUSDT | 18 | RED | 3 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 11 | RED | 14 | No |
| IRYSUSDT | 29 | RED | 11 | No |
| JASMYUSDT | 17 | GREEN | 12 | No |
| JCTUSDT | 31 | GREEN | 20 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JSTUSDT | 9 | RED | 12 | No |
| JTOUSDT | 30 | RED | 9 | No |
| JUPUSDT | 31 | GREEN | 13 | No |
| KAIAUSDT | 11 | RED | 10 | No |
| KAITOUSDT | 31 | RED | 8 | No |
| KASUSDT | 31 | GREEN | 14 | No |
| KATUSDT | 1 | GREEN | 37 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 22 | GREEN | 20 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 31 | RED | 25 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 31 | RED | 9 | No |
| LINEAUSDT | 14 | RED | 12 | No |
| LINKUSDT | 31 | RED | 28 | No |
| LISTAUSDT | 22 | GREEN | 10 | No |
| LITUSDT | 31 | GREEN | 12 | No |
| LPTUSDT | 13 | GREEN | 8 | No |
| LSKUSDT | 27 | GREEN | 7 | No |
| LTCUSDT | 31 | GREEN | 20 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 14 | GREEN | 28 | No |
| MAGICUSDT | 26 | GREEN | 28 | No |
| MAGMAUSDT | 29 | GREEN | 10 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 17 | GREEN | 20 | No |
| MARSCOINUSDT | 31 | RED | 24 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 26 | GREEN | 3 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 19 | GREEN | 31 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 25 | GREEN | 11 | No |
| MEUSDT | 25 | GREEN | 21 | No |
| MINAUSDT | 11 | RED | 10 | No |
| MMTUSDT | 31 | RED | 11 | No |
| MONUSDT | 31 | RED | 12 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 27 | GREEN | 11 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 16 | RED | 28 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 31 | GREEN | 12 | No |
| MUSDT | 21 | RED | 4 | No |
| MYXUSDT | 28 | GREEN | 9 | No |
| NAORISUSDT | 31 | RED | 21 | No |
| NEARUSDT | 31 | GREEN | 30 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 22 | GREEN | 5 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 31 | RED | 10 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NMRUSDT | 3 | GREEN | 31 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 31 | GREEN | 18 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 21 | RED | 9 | No |
| OPGUSDT | 29 | GREEN | 26 | No |
| OPUSDT | 31 | RED | 9 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 27 | GREEN | 8 | No |
| OUSDT | 22 | GREEN | 18 | No |
| PARTIUSDT | 10 | RED | 11 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 31 | GREEN | 12 | No |
| PENGUUSDT | 31 | RED | 11 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 31 | RED | 31 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 31 | GREEN | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 31 | GREEN | 12 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 29 | GREEN | 2 | No |
| PNUTUSDT | 13 | GREEN | 7 | No |
| POLUSDT | 31 | GREEN | 8 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 31 | GREEN | 35 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 29 | GREEN | 31 | No |
| PROMUSDT | 30 | RED | 10 | No |
| PROSUSDT | 18 | GREEN | 13 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 31 | GREEN | 24 | No |
| PYTHUSDT | 31 | RED | 11 | No |
| QNTUSDT | 31 | GREEN | 14 | No |
| QUSDT | 28 | RED | 26 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 29 | GREEN | 19 | No |
| RAYUSDT | 31 | GREEN | 9 | No |
| RENDERUSDT | 31 | RED | 21 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 12 | GREEN | 6 | No |
| REZUSDT | 3 | GREEN | 13 | No |
| RIVERUSDT | 31 | GREEN | 22 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 24 | GREEN | 15 | No |
| SAHARAUSDT | 27 | GREEN | 10 | No |
| SANDUSDT | 31 | RED | 21 | No |
| SAPIENUSDT | 18 | RED | 21 | No |
| SEIUSDT | 31 | RED | 20 | No |
| SENTUSDT | 19 | GREEN | 21 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 31 | GREEN | 22 | No |
| SIRENUSDT | 21 | GREEN | 7 | No |
| SKYAIUSDT | 31 | RED | 34 | No |
| SKYUSDT | 27 | GREEN | 7 | No |
| SLXUSDT | 8 | GREEN | 22 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 31 | RED | 32 | No |
| SOMIUSDT | 3 | GREEN | 24 | No |
| SOONUSDT | 16 | RED | 19 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 27 | RED | 4 | No |
| SPKUSDT | 27 | RED | 7 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 17 | RED | 12 | No |
| STABLEUSDT | 17 | RED | 5 | No |
| STONKUSDT | 22 | GREEN | 14 | No |
| STRKUSDT | 31 | RED | 31 | No |
| STXUSDT | 31 | GREEN | 10 | No |
| SUIUSDT | 31 | GREEN | 24 | No |
| SUSDT | 16 | RED | 6 | No |
| SUSHIUSDT | 15 | GREEN | 8 | No |
| SYNUSDT | 17 | RED | 17 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 15 | GREEN | 2 | No |
| TAOUSDT | 31 | RED | 32 | No |
| THETAUSDT | 16 | GREEN | 10 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 31 | GREEN | 10 | No |
| TLMUSDT | 7 | RED | 6 | No |
| TRBUSDT | 24 | GREEN | 18 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 31 | RED | 27 | No |
| TRUSTUSDT | 2 | GREEN | 37 | No |
| TRXUSDT | 31 | RED | 11 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 31 | GREEN | 16 | No |
| UBUSDT | 22 | RED | 4 | No |
| UNITASUSDT | 25 | GREEN | 11 | No |
| UNIUSDT | 31 | RED | 22 | No |
| USDBRLUSDT | 30 | GREEN | 8 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 31 | GREEN | 30 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 3 | GREEN | 27 | No |
| VANAUSDT | 19 | GREEN | 13 | No |
| VELVETUSDT | 31 | RED | 10 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 31 | RED | 8 | No |
| VVVUSDT | 31 | GREEN | 19 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 31 | GREEN | 13 | No |
| WLDUSDT | 31 | RED | 19 | No |
| WLFIUSDT | 31 | RED | 7 | No |
| WOOUSDT | 10 | RED | 21 | No |
| WUSDT | 12 | GREEN | 11 | No |
| XANUSDT | 19 | RED | 17 | No |
| XLMUSDT | 31 | RED | 35 | No |
| XMRUSDT | 31 | GREEN | 28 | No |
| XPINUSDT | 8 | GREEN | 5 | No |
| XPLUSDT | 31 | GREEN | 25 | No |
| XRPUSDT | 31 | RED | 30 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 10 | RED | 6 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 31 | GREEN | 31 | No |
| ZENUSDT | 26 | GREEN | 7 | No |
| ZESTUSDT | 8 | RED | 34 | No |
| ZETAUSDT | 19 | RED | 34 | No |
| ZKPUSDT | 6 | GREEN | 8 | No |
| ZKUSDT | 24 | GREEN | 12 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 31 | RED | 27 | No |
| 牛来USDT | 31 | GREEN | 19 | No |
| 龙虾USDT | 31 | RED | 2 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4685 |
| $1m–$10m 24h futures turnover | 50 | 4999 |
| $10m–$100m 24h futures turnover | 12 | 1206 |
| $100m+ 24h futures turnover | 4 | 595 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7496; negative outcomes: 15813; flat: 0
- Win rate among scored outcomes: 32.2%
- Gross positive outcomes: 36092.809433 USDT
- Gross negative outcomes: 86400.485013 USDT
- Total estimated net after trading fees: -50307.675581 USDT
- Profit factor (gross gains / gross losses): 0.418
- Average winning outcome: 4.814943 USDT
- Average losing outcome: -5.463890 USDT
- Mean estimated net result: -38.28 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2814 | 955 | 1859 | -37.49 |
| breakout | 3303 | 950 | 2353 | -39.73 |
| ema_volume | 17192 | 5591 | 11601 | -38.13 |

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
