# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-09T07:03:23.095522+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 274
- Current Bitget turnover-watchlist contracts: 116
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2593
- Watch-only RSI conditions (no entry): 4016
- Two-snapshot order-book shadow outcomes: 23391
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 7098
- Checks meeting 40+ same-colour candles: 8

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 795
- Breakout-based trend starts found: 12668 (LONG: 6365; SHORT: 6303)
- Average direction-matching candle share in first hour: 29.1%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 795
- Complete trend events with early-window measurements: 12668

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12668 | 42.9% | 6057/12668 (47.8%) | -0.0020% |
| 10 | 12668 | 35.3% | 6077/12668 (48.0%) | 0.0020% |
| 15 | 12668 | 33.0% | 6036/12668 (47.6%) | -0.0099% |
| 20 | 12668 | 31.8% | 5999/12668 (47.4%) | -0.0190% |
| 30 | 12668 | 30.5% | 6062/12668 (47.9%) | -0.0087% |
| 60 | 12668 | 29.1% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 260
- LONG/SHORT ignition candidates (score at least 4/7): 24
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| STRKUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.9699% | 1.4135% | 1.3488% | 5.061x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WETUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.2308% | 1.8863% | 1.4845% | 0.452x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| COAIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8827% | 1.2658% | 0.7279% | 53.51x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000XECUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2561% | -0.8697% | -1.1406% | 26.249x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| KAVAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2699% | 0.4054% | 0.1227% | 109.765x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HAEDALUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5861% | -0.9489% | -1.412% | 5.705x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| ZECUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6128% | 0.8361% | 1.0905% | 1.706x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LABUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6298% | 0.9021% | -0.2593% | 1.147x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MEMEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4131% | 0.8854% | 0.373% | 0.17x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AWEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9243% | 1.1664% | 0.7444% | 0.481x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KATUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 2.7849% | 4.8598% | 4.1157% | 0.945x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AUCTIONUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4174% | 1.2155% | 2.4312% | 0.138x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| JOEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1764% | -0.2936% | -0.3029% | 12.0x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| IDOLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4855% | -1.6769% | -1.468% | 0.238x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| CAKEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1829% | -0.7124% | -0.6953% | 1.159x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| HYPEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2405% | 0.5875% | 0.4746% | 0.887x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2993% | -0.2472% | -0.1743% | 0.113x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ALGOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1056% | 0.7971% | 0.9741% | 1.382x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ICNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3659% | 0.2925% | 0.7753% | 1.735x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.1957% | 0.4035% | 0.4984% | 2.053x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| PROMUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2483% | -0.2238% | -0.2679% | 0.912x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| ZESTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7073% | 1.1698% | 0.8309% | 0.219x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUSTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1288% | 0.3486% | 0.1867% | 1.786x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BIOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8627% | 0.7048% | -0.3852% | 5.424x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| RAVEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3825% | 0.3441% | 0.059% | 7.626x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6792% | 0.6792% | 0.6396% | 1.247x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MONUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4132% | 0.8299% | 0.2267% | 0.911x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1627% | 0.1428% | 0.7252% | 3.569x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| APEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.8639% | 1.0823% | 1.4766% | 0.59x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5242% | 0.9343% | 1.2405% | 0.134x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NEMUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2001% | -0.2001% | 0.1139% | 19.95x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| UNITASUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0789% | -0.0789% | 2.1706% | 9.793x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XPINUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2711% | 0.2711% | 0.1557% | 2.357x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MAGMAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1373% | 0.2305% | 0.2612% | 6.833x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| PLUMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1124% | 0.225% | 0.0% | 2.423x | 1/0 | NO_CLEAR_OI_CONFIRMATION |
| EIGENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1462% | -0.7267% | -0.4057% | 1.998x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| LDOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1035% | 0.6764% | 0.4431% | 0.51x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.4796% | 0.7073% | 46.734x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SOONUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2694% | -0.5819% | -0.594% | 1.483x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| TAGUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7243% | -1.3253% | -0.5939% | 0.015x | 0/2 | NO_CLEAR_OI_CONFIRMATION |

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
| SPACEUSDT | SHORT | 2026-12-05 00:06 | 22 | 35 | 3 | 35 / 60 | 58.33% | 0.8742%
| MERLUSDT | LONG | 2026-12-05 15:43 | 35 | 20 | 5 | 35 / 60 | 58.33% | 14.9646%
| BTCUSDT | SHORT | 2026-12-06 13:36 | 25 | 35 | 0 | 35 / 60 | 58.33% | -0.6983%
| BTCUSDT | SHORT | 2026-12-06 17:45 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.4322%
| ETHUSDT | SHORT | 2026-12-06 21:03 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.8993%
| SOLUSDT | LONG | 2026-12-06 16:06 | 35 | 24 | 1 | 35 / 60 | 58.33% | 0.5008%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 32 | GREEN | 14 | No |
| 1000SATSUSDT | 22 | GREEN | 10 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 9 | RED | 17 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 32 | RED | 28 | No |
| ACEUSDT | 27 | GREEN | 13 | No |
| ACTUSDT | 20 | GREEN | 14 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 32 | RED | 21 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 32 | RED | 20 | No |
| AEVOUSDT | 10 | GREEN | 1 | No |
| AGLDUSDT | 2 | GREEN | 3 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 32 | GREEN | 26 | No |
| ALGOUSDT | 32 | GREEN | 28 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 32 | RED | 33 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 32 | GREEN | 29 | No |
| APEUSDT | 20 | GREEN | 21 | No |
| APRUSDT | 32 | GREEN | 23 | No |
| APTUSDT | 32 | RED | 27 | No |
| ARBUSDT | 32 | RED | 30 | No |
| ARCUSDT | 15 | GREEN | 12 | No |
| ARIAUSDT | 32 | RED | 19 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 9 | RED | 3 | No |
| ARUSDT | 32 | GREEN | 16 | No |
| ARXUSDT | 32 | RED | 11 | No |
| ASTERUSDT | 32 | RED | 16 | No |
| ATOMUSDT | 32 | RED | 23 | No |
| ATUSDT | 12 | RED | 21 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 7 | GREEN | 10 | No |
| AVAXUSDT | 32 | RED | 30 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 16 | GREEN | 14 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 15 | GREEN | 7 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 23 | GREEN | 15 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 8 | GREEN | 30 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 7 | GREEN | 8 | No |
| BBUSDT | 9 | RED | 9 | No |
| BCHUSDT | 32 | RED | 30 | No |
| BEAMUSDT | 27 | RED | 17 | No |
| BEATUSDT | 32 | GREEN | 23 | No |
| BERAUSDT | 22 | GREEN | 10 | No |
| BGBUSDT | 32 | RED | 12 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 25 | GREEN | 18 | No |
| BILLUSDT | 20 | GREEN | 17 | No |
| BIOUSDT | 1 | GREEN | 20 | No |
| BIRBUSDT | 15 | RED | 11 | No |
| BLESSUSDT | 32 | RED | 32 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 32 | RED | 35 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 24 | RED | 7 | No |
| BSBUSDT | 20 | RED | 16 | No |
| BSVUSDT | 13 | GREEN | 8 | No |
| BTCUSDT | 32 | GREEN | 30 | Yes |
| BTWUSDT | 32 | GREEN | 33 | No |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 13 | RED | 14 | No |
| CFGUSDT | 32 | GREEN | 8 | No |
| CFXUSDT | 13 | RED | 7 | No |
| CHILLGUYUSDT | 1 | RED | 4 | No |
| CHIPUSDT | 32 | RED | 17 | No |
| CKBUSDT | 20 | GREEN | 25 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 11 | GREEN | 11 | No |
| COMPUSDT | 20 | GREEN | 9 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 31 | GREEN | 25 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 11 | RED | 3 | No |
| CRVUSDT | 32 | GREEN | 19 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 32 | RED | 17 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 27 | RED | 10 | No |
| DEEPUSDT | 12 | RED | 3 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 32 | RED | 30 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 8 | GREEN | 8 | No |
| DOSUSDT | 25 | RED | 12 | No |
| DOTUSDT | 32 | GREEN | 13 | No |
| EDGEUSDT | 11 | GREEN | 19 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 27 | RED | 8 | No |
| ELICEUSDT | 14 | GREEN | 6 | No |
| ELSAUSDT | 32 | RED | 15 | Yes |
| ENAUSDT | 32 | GREEN | 34 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 30 | RED | 15 | No |
| ERAUSDT | 32 | GREEN | 23 | No |
| ESPUSDT | 15 | GREEN | 20 | No |
| ETCUSDT | 32 | RED | 18 | No |
| ETHFIUSDT | 32 | GREEN | 18 | No |
| ETHUSDT | 32 | RED | 34 | No |
| EULUSDT | 20 | GREEN | 8 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 32 | RED | 28 | No |
| FARTCOINUSDT | 32 | RED | 32 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 32 | RED | 25 | No |
| FFUSDT | 25 | RED | 21 | No |
| FIDAUSDT | 1 | GREEN | 4 | No |
| FIGHTUSDT | 20 | RED | 36 | No |
| FILUSDT | 32 | RED | 30 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 31 | GREEN | 16 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 21 | RED | 5 | No |
| GALAUSDT | 32 | RED | 21 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 16 | GREEN | 7 | No |
| GRAMUSDT | 32 | GREEN | 27 | No |
| GRASSUSDT | 32 | GREEN | 18 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 32 | GREEN | 14 | No |
| GUSDT | 20 | GREEN | 12 | No |
| GWEIUSDT | 29 | RED | 6 | No |
| HAEDALUSDT | 11 | RED | 11 | No |
| HBARUSDT | 32 | GREEN | 26 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 19 | RED | 23 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 22 | RED | 11 | No |
| HUSDT | 30 | GREEN | 10 | No |
| HYPEUSDT | 32 | GREEN | 33 | No |
| ICNTUSDT | 32 | RED | 23 | No |
| ICPUSDT | 32 | RED | 24 | No |
| IDOLUSDT | 32 | RED | 37 | No |
| INFYUSDT | 13 | RED | 5 | No |
| INITUSDT | 32 | GREEN | 29 | No |
| INJUSDT | 32 | GREEN | 29 | No |
| INUSDT | 8 | RED | 9 | No |
| INXUSDT | 18 | RED | 3 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 12 | GREEN | 10 | No |
| IOTXUSDT | 1 | GREEN | 35 | No |
| IRYSUSDT | 29 | RED | 11 | No |
| JASMYUSDT | 18 | GREEN | 16 | No |
| JCTUSDT | 32 | RED | 23 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 1 | RED | 9 | No |
| JSTUSDT | 9 | RED | 12 | No |
| JTOUSDT | 31 | RED | 11 | No |
| JUPUSDT | 32 | RED | 24 | No |
| KAIAUSDT | 11 | RED | 10 | No |
| KAITOUSDT | 32 | GREEN | 10 | No |
| KASUSDT | 32 | GREEN | 20 | No |
| KATUSDT | 2 | GREEN | 35 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 22 | GREEN | 20 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 32 | GREEN | 25 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 32 | GREEN | 11 | No |
| LINEAUSDT | 15 | GREEN | 6 | No |
| LINKUSDT | 32 | GREEN | 29 | No |
| LISTAUSDT | 22 | GREEN | 10 | No |
| LITUSDT | 32 | GREEN | 20 | No |
| LPTUSDT | 14 | GREEN | 11 | No |
| LSKUSDT | 27 | GREEN | 7 | No |
| LTCUSDT | 32 | RED | 26 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 15 | RED | 24 | No |
| MAGICUSDT | 26 | GREEN | 28 | No |
| MAGMAUSDT | 29 | GREEN | 10 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 18 | GREEN | 19 | No |
| MARSCOINUSDT | 32 | RED | 15 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 27 | GREEN | 9 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 20 | GREEN | 23 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 25 | GREEN | 11 | No |
| MEUSDT | 25 | GREEN | 21 | No |
| MINAUSDT | 11 | RED | 10 | No |
| MMTUSDT | 32 | RED | 16 | No |
| MONUSDT | 32 | RED | 17 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 28 | GREEN | 13 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 17 | GREEN | 36 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 32 | RED | 9 | No |
| MUSDT | 22 | RED | 12 | No |
| MYXUSDT | 28 | GREEN | 9 | No |
| NAORISUSDT | 32 | GREEN | 16 | No |
| NEARUSDT | 32 | RED | 34 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 23 | GREEN | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 31 | RED | 10 | No |
| NILUSDT | 11 | GREEN | 23 | No |
| NMRUSDT | 4 | RED | 28 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 32 | GREEN | 25 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 21 | RED | 9 | No |
| OPGUSDT | 30 | RED | 9 | No |
| OPUSDT | 32 | GREEN | 18 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 27 | GREEN | 8 | No |
| OUSDT | 23 | GREEN | 22 | No |
| PARTIUSDT | 10 | RED | 11 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 32 | GREEN | 19 | No |
| PENGUUSDT | 32 | GREEN | 22 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 32 | RED | 31 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 32 | GREEN | 27 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 32 | RED | 17 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 29 | GREEN | 2 | No |
| PNUTUSDT | 14 | GREEN | 15 | No |
| POLUSDT | 32 | GREEN | 16 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 32 | GREEN | 36 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 30 | GREEN | 33 | No |
| PROMUSDT | 30 | RED | 10 | No |
| PROSUSDT | 19 | GREEN | 11 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 32 | RED | 28 | No |
| PYTHUSDT | 32 | GREEN | 17 | No |
| QNTUSDT | 32 | GREEN | 27 | No |
| QUSDT | 29 | GREEN | 11 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 29 | GREEN | 19 | No |
| RAYUSDT | 32 | GREEN | 14 | No |
| RENDERUSDT | 32 | RED | 31 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 12 | GREEN | 6 | No |
| REZUSDT | 4 | GREEN | 13 | No |
| RIVERUSDT | 32 | GREEN | 21 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 25 | RED | 15 | No |
| SAHARAUSDT | 27 | GREEN | 10 | No |
| SANDUSDT | 32 | RED | 26 | No |
| SAPIENUSDT | 19 | RED | 18 | No |
| SEIUSDT | 32 | GREEN | 17 | No |
| SENTUSDT | 20 | RED | 20 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 32 | RED | 26 | No |
| SIRENUSDT | 21 | GREEN | 7 | No |
| SKYAIUSDT | 32 | RED | 29 | No |
| SKYUSDT | 28 | RED | 12 | No |
| SLXUSDT | 9 | GREEN | 9 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 32 | RED | 32 | No |
| SOMIUSDT | 4 | RED | 26 | No |
| SOONUSDT | 16 | RED | 19 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 27 | RED | 4 | No |
| SPKUSDT | 27 | RED | 7 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 17 | RED | 12 | No |
| STABLEUSDT | 17 | RED | 5 | No |
| STONKUSDT | 23 | RED | 12 | No |
| STRKUSDT | 32 | GREEN | 36 | No |
| STXUSDT | 32 | RED | 20 | No |
| SUIUSDT | 32 | GREEN | 30 | No |
| SUSDT | 17 | GREEN | 9 | No |
| SUSHIUSDT | 15 | GREEN | 8 | No |
| SYNUSDT | 17 | RED | 17 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 15 | GREEN | 2 | No |
| TAOUSDT | 32 | RED | 30 | No |
| THETAUSDT | 16 | GREEN | 10 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 32 | RED | 16 | No |
| TLMUSDT | 7 | RED | 6 | No |
| TRBUSDT | 25 | GREEN | 14 | No |
| TREEUSDT | 1 | GREEN | 13 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 32 | RED | 31 | No |
| TRUSTUSDT | 3 | GREEN | 29 | No |
| TRXUSDT | 32 | RED | 12 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 32 | GREEN | 21 | No |
| UBUSDT | 23 | GREEN | 11 | No |
| UNITASUSDT | 26 | GREEN | 5 | No |
| UNIUSDT | 32 | RED | 26 | No |
| USDBRLUSDT | 31 | GREEN | 6 | No |
| USDJPYUSDT | 12 | RED | 3 | No |
| USELESSUSDT | 32 | RED | 24 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 4 | GREEN | 8 | No |
| VANAUSDT | 20 | GREEN | 12 | No |
| VELVETUSDT | 31 | RED | 10 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 32 | RED | 18 | No |
| VVVUSDT | 32 | GREEN | 28 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WETUSDT | 1 | GREEN | 23 | No |
| WIFUSDT | 32 | RED | 25 | No |
| WLDUSDT | 32 | RED | 25 | No |
| WLFIUSDT | 32 | GREEN | 20 | No |
| WOOUSDT | 10 | RED | 21 | No |
| WUSDT | 12 | GREEN | 11 | No |
| XANUSDT | 20 | GREEN | 11 | No |
| XLMUSDT | 32 | RED | 29 | No |
| XMRUSDT | 32 | GREEN | 35 | No |
| XPINUSDT | 8 | GREEN | 5 | No |
| XPLUSDT | 32 | GREEN | 19 | No |
| XRPUSDT | 32 | RED | 32 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 11 | RED | 12 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 32 | GREEN | 36 | No |
| ZENUSDT | 27 | GREEN | 8 | No |
| ZESTUSDT | 9 | GREEN | 14 | No |
| ZETAUSDT | 20 | GREEN | 30 | No |
| ZKPUSDT | 6 | GREEN | 8 | No |
| ZKUSDT | 25 | GREEN | 10 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 32 | RED | 27 | No |
| 牛来USDT | 32 | RED | 8 | No |
| 龙虾USDT | 32 | RED | 13 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4686 |
| $1m–$10m 24h futures turnover | 50 | 4999 |
| $10m–$100m 24h futures turnover | 12 | 1206 |
| $100m+ 24h futures turnover | 4 | 593 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7720; negative outcomes: 15671; flat: 0
- Win rate among scored outcomes: 33.0%
- Gross positive outcomes: 44328.447010 USDT
- Gross negative outcomes: 89138.406420 USDT
- Total estimated net after trading fees: -44809.959410 USDT
- Profit factor (gross gains / gross losses): 0.497
- Average winning outcome: 5.742027 USDT
- Average losing outcome: -5.688112 USDT
- Mean estimated net result: -33.74 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2766 | 928 | 1838 | -39.69 |
| breakout | 3342 | 1031 | 2311 | -28.67 |
| ema_volume | 17283 | 5761 | 11522 | -33.76 |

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
