# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-06T23:40:30.792730+00:00
- Session ended UTC: not recorded
- Collector cycles: 149
- Distinct symbols observed: 222
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2609
- Watch-only RSI conditions (no entry): 3644
- Two-snapshot order-book shadow outcomes: 23747
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 6028
- Checks meeting 40+ same-colour candles: 7

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 803
- Breakout-based trend starts found: 12667 (LONG: 5792; SHORT: 6875)
- Average direction-matching candle share in first hour: 32.3%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 803
- Complete trend events with early-window measurements: 12667

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12667 | 45.6% | 6059/12667 (47.8%) | 0.0308% |
| 10 | 12667 | 38.2% | 6166/12667 (48.7%) | 0.0481% |
| 15 | 12667 | 35.8% | 6202/12667 (49.0%) | 0.0458% |
| 20 | 12667 | 34.7% | 6180/12667 (48.8%) | 0.0324% |
| 30 | 12667 | 33.4% | 6276/12667 (49.5%) | 0.0358% |
| 60 | 12667 | 32.3% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 10
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| JCTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.4616% | 1.8337% | 1.8869% | 2.098x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BERAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4732% | 0.6319% | 4.0089% | 19.908x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CKBUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.5341% | -4.4126% | -3.3904% | 1.51x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| PONSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6855% | 0.5312% | 0.6062% | 1.591x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| THEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6388% | 1.336% | 0.1997% | 3.18x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| USDBRLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.249% | -0.249% | -0.2319% | 1.032x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| MOODENGUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4435% | 0.7786% | 0.6256% | 0.048x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ESPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5546% | 1.7588% | 4.0248% | 0.211x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FFUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.8162% | -0.7978% | -0.4084% | 0.151x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| CRVUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3861% | 0.3861% | -0.8333% | 3.895x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ZKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1675% | -0.6667% | -1.0047% | 2.01x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| ARIAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.9518% | 0.8003% | -0.2585% | 4.391x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MYXUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5291% | -1.6075% | 0.1076% | 1.616x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GRVTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5381% | 0.5015% | 0.9207% | 0.038x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZKPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.264% | -1.7339% | -4.153% | 39.669x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| OPGUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.239% | 0.64% | 0.3575% | 0.057x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| IRYSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4195% | 0.3353% | -1.6789% | 69.061x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| PLUMEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.221% | -0.441% | 0.7469% | 0.034x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 2.191% | 3.0755% | 1.754% | 1.015x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XVGUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.7175% | 1.1133% | 0.9543% | 12.76x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| POWERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4535% | 1.9053% | 1.3597% | 1.026x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| NEARUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1739% | -0.3812% | 0.3625% | 0.901x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0751% | -0.4294% | -0.4895% | 1.895x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| GUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 1.6073% | 1.5296% | 1.304% | 1.336x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| TAOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1089% | -0.1662% | -0.2561% | 0.368x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| ERAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4804% | -0.7585% | -0.0395% | 2.524x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| XPLUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2993% | 0.4281% | 0.4339% | 0.678x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.3834% | 0.0% | 4.819% | 2.04x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| FARTCOINUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4011% | 0.2242% | -0.1151% | 1.096x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| SAPIENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.557% | -0.2924% | 5.6728% | 1.669x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| KASUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 2.3247% | 1.7145% | 2.2942% | 6.324x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2514% | 0.2708% | -1.586% | 1.25x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| AMDLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4385% | -0.3141% | 1.9669% | 0.538x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| MUBARAKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6939% | 1.2115% | 1.4302% | 5.009x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.2014% | 0.4221% | 4.4341% | 0.517x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| XANUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.1837% | -1.6293% | -4.2973% | 0.84x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| ACEUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.4225% | -0.8415% | -0.5313% | 2.866x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| IDOLUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | -0.0524% | -0.7487% | -0.6261% | 10.738x | 3/1 | NO_CLEAR_OI_CONFIRMATION |
| SOPHUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | -7.3834% | 3.3237% | 0.7484% | 2.99x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| PYTHUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.1434% | -0.0239% | -0.3446% | 0.739x | 2/1 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| EVAAUSDT | SHORT | 2026-12-04 17:09 | 18 | 41 | 1 | 41 / 60 | 68.33% | 42.2713%
| BEATUSDT | SHORT | 2026-12-04 14:27 | 18 | 41 | 1 | 41 / 60 | 68.33% | 4.7247%
| HBARUSDT | LONG | 2026-12-05 20:54 | 41 | 19 | 0 | 41 / 60 | 68.33% | 4.5269%
| PROMUSDT | LONG | 2026-12-05 07:08 | 41 | 17 | 2 | 41 / 60 | 68.33% | 6.2345%
| ETHUSDT | SHORT | 2026-12-03 23:58 | 19 | 40 | 1 | 40 / 60 | 66.67% | 0.2422%
| PARTIUSDT | SHORT | 2026-12-04 18:10 | 19 | 40 | 1 | 40 / 60 | 66.67% | 19.6536%
| IDOLUSDT | LONG | 2026-12-05 09:24 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.5528%
| EVAAUSDT | SHORT | 2026-12-04 19:39 | 21 | 39 | 0 | 39 / 60 | 65.0% | 30.4195%
| OUSDT | LONG | 2026-12-05 00:11 | 39 | 21 | 0 | 39 / 60 | 65.0% | 23.3917%
| XPLUSDT | SHORT | 2026-12-05 00:18 | 20 | 39 | 1 | 39 / 60 | 65.0% | 8.14%
| BIGTIMEUSDT | SHORT | 2026-12-05 09:57 | 20 | 39 | 1 | 39 / 60 | 65.0% | 3.5193%
| GRAMUSDT | LONG | 2026-12-05 16:47 | 39 | 21 | 0 | 39 / 60 | 65.0% | 4.4487%
| AKEUSDT | LONG | 2026-12-05 13:24 | 39 | 20 | 1 | 39 / 60 | 65.0% | 5.5655%
| PEPEUSDT | LONG | 2026-12-06 10:34 | 39 | 21 | 0 | 39 / 60 | 65.0% | 0.9236%
| EVAAUSDT | LONG | 2026-12-06 06:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 9.2697%
| BTWUSDT | SHORT | 2026-12-06 09:51 | 21 | 39 | 0 | 39 / 60 | 65.0% | 7.3559%
| XLMUSDT | SHORT | 2026-12-06 00:56 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.3362%
| ACTUSDT | LONG | 2026-12-06 02:30 | 39 | 18 | 3 | 39 / 60 | 65.0% | 6.5669%
| BTCUSDT | SHORT | 2026-12-04 14:15 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.9979%
| SOLUSDT | SHORT | 2026-12-04 14:36 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.3994%
| HYPEUSDT | SHORT | 2026-12-04 14:38 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.2274%
| HYPEUSDT | SHORT | 2026-12-05 00:32 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.2978%
| STRKUSDT | LONG | 2026-12-05 13:26 | 38 | 22 | 0 | 38 / 60 | 63.33% | 11.0299%
| ALGOUSDT | LONG | 2026-12-05 13:55 | 38 | 22 | 0 | 38 / 60 | 63.33% | 11.932%
| BTWUSDT | SHORT | 2026-12-05 05:22 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.662%
| BTWUSDT | SHORT | 2026-12-05 19:19 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.5666%
| COMPUSDT | LONG | 2026-12-05 03:26 | 38 | 20 | 2 | 38 / 60 | 63.33% | 9.5902%
| XMRUSDT | SHORT | 2026-12-05 12:19 | 22 | 38 | 0 | 38 / 60 | 63.33% | 5.0202%
| PONSUSDT | SHORT | 2026-12-05 11:49 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.6534%
| ZROUSDT | SHORT | 2026-12-05 15:12 | 19 | 38 | 3 | 38 / 60 | 63.33% | 2.3519%
| POWERUSDT | LONG | 2026-12-05 16:37 | 38 | 19 | 3 | 38 / 60 | 63.33% | 12.6981%
| PEPEUSDT | LONG | 2026-12-06 11:48 | 38 | 21 | 1 | 38 / 60 | 63.33% | 5.072%
| XLMUSDT | LONG | 2026-12-06 19:48 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.1377%
| MEMEUSDT | SHORT | 2026-12-06 08:19 | 19 | 38 | 3 | 38 / 60 | 63.33% | 4.4893%
| BLESSUSDT | LONG | 2026-12-06 07:27 | 38 | 18 | 4 | 38 / 60 | 63.33% | 6.3657%
| ZECUSDT | LONG | 2026-12-04 18:22 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.345%
| EVAAUSDT | LONG | 2026-12-03 23:49 | 37 | 23 | 0 | 37 / 60 | 61.67% | -1.8758%
| STRKUSDT | LONG | 2026-12-04 10:19 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.8037%
| ALGOUSDT | LONG | 2026-12-04 00:23 | 37 | 23 | 0 | 37 / 60 | 61.67% | 3.449%
| BIGTIMEUSDT | LONG | 2026-12-04 03:38 | 37 | 20 | 3 | 37 / 60 | 61.67% | 12.7545%
| FIGHTUSDT | SHORT | 2026-12-04 00:00 | 23 | 37 | 0 | 37 / 60 | 61.67% | 4.0039%
| BLESSUSDT | LONG | 2026-12-04 14:13 | 37 | 23 | 0 | 37 / 60 | 61.67% | 3.3837%
| XMRUSDT | SHORT | 2026-12-04 14:15 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.4089%
| FARTCOINUSDT | SHORT | 2026-12-04 17:35 | 21 | 37 | 2 | 37 / 60 | 61.67% | 3.1994%
| VANAUSDT | SHORT | 2026-12-04 06:57 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.5047%
| ZETAUSDT | LONG | 2026-12-05 07:10 | 37 | 21 | 2 | 37 / 60 | 61.67% | 4.4764%
| ETHUSDT | SHORT | 2026-12-05 11:49 | 23 | 37 | 0 | 37 / 60 | 61.67% | 4.1426%
| SOLUSDT | SHORT | 2026-12-05 12:10 | 23 | 37 | 0 | 37 / 60 | 61.67% | 4.8649%
| EVAAUSDT | LONG | 2026-12-05 00:15 | 37 | 23 | 0 | 37 / 60 | 61.67% | 38.1645%
| PEPEUSDT | LONG | 2026-12-05 13:45 | 37 | 22 | 1 | 37 / 60 | 61.67% | 2.4651%
| STRKUSDT | LONG | 2026-12-05 21:46 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.486%
| ALGOUSDT | LONG | 2026-12-05 15:17 | 37 | 23 | 0 | 37 / 60 | 61.67% | 4.9944%
| BNBUSDT | SHORT | 2026-12-05 11:50 | 23 | 37 | 0 | 37 / 60 | 61.67% | 2.8161%
| CKBUSDT | LONG | 2026-12-05 13:30 | 37 | 23 | 0 | 37 / 60 | 61.67% | 10.8775%
| UNIUSDT | SHORT | 2026-12-05 11:49 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.0562%
| UNIUSDT | LONG | 2026-12-05 16:40 | 37 | 21 | 2 | 37 / 60 | 61.67% | 4.6409%
| GRAMUSDT | SHORT | 2026-12-05 11:49 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.5047%
| PONSUSDT | LONG | 2026-12-05 16:39 | 37 | 21 | 2 | 37 / 60 | 61.67% | 8.8066%
| VANAUSDT | LONG | 2026-12-05 00:17 | 37 | 22 | 1 | 37 / 60 | 61.67% | 3.9147%
| ARXUSDT | LONG | 2026-12-05 18:57 | 37 | 22 | 1 | 37 / 60 | 61.67% | 17.3642%
| ZETAUSDT | LONG | 2026-12-05 07:10 | 37 | 21 | 2 | 37 / 60 | 61.67% | 4.4764%
| ARBUSDT | LONG | 2026-12-06 10:30 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.0972%
| PIEVERSEUSDT | LONG | 2026-12-06 15:15 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.4821%
| METUSDT | LONG | 2026-12-06 10:25 | 37 | 18 | 5 | 37 / 60 | 61.67% | 10.1501%
| PONSUSDT | SHORT | 2026-12-06 15:00 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.054%
| XANUSDT | LONG | 2026-12-06 17:45 | 37 | 21 | 2 | 37 / 60 | 61.67% | 0.1019%
| USUSDT | LONG | 2026-11-25 16:50 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.7262%
| SOLUSDT | SHORT | 2026-12-04 04:58 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.2394%
| ZECUSDT | SHORT | 2026-12-04 13:59 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.3224%
| XRPUSDT | SHORT | 2026-12-04 14:35 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.0075%
| PEPEUSDT | SHORT | 2026-12-04 07:53 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.1688%
| STABLEUSDT | SHORT | 2026-12-04 14:47 | 21 | 36 | 3 | 36 / 60 | 60.0% | 6.7052%
| INJUSDT | SHORT | 2026-12-04 07:37 | 20 | 36 | 4 | 36 / 60 | 60.0% | 0.7348%
| INJUSDT | SHORT | 2026-12-04 21:25 | 20 | 36 | 4 | 36 / 60 | 60.0% | 3.0858%
| XLMUSDT | SHORT | 2026-12-04 03:57 | 21 | 36 | 3 | 36 / 60 | 60.0% | 0.762%
| FILUSDT | SHORT | 2026-12-04 14:35 | 20 | 36 | 4 | 36 / 60 | 60.0% | 2.763%
| PIEVERSEUSDT | LONG | 2026-12-04 18:11 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.1847%
| SHIBUSDT | SHORT | 2026-12-04 14:35 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.7528%
| ARIAUSDT | LONG | 2026-12-04 01:00 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.3009%
| LABUSDT | SHORT | 2026-12-04 14:30 | 18 | 36 | 6 | 36 / 60 | 60.0% | 6.2199%
| SANDUSDT | SHORT | 2026-12-04 07:43 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.2909%
| ZETAUSDT | SHORT | 2026-12-05 09:53 | 22 | 36 | 2 | 36 / 60 | 60.0% | 4.4826%
| SOLUSDT | LONG | 2026-12-05 17:22 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.454%
| EVAAUSDT | LONG | 2026-12-05 17:48 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.535%
| PEPEUSDT | SHORT | 2026-12-05 01:43 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.3866%
| STRKUSDT | LONG | 2026-12-05 03:34 | 36 | 24 | 0 | 36 / 60 | 60.0% | 6.2018%
| ALGOUSDT | LONG | 2026-12-05 11:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.117%
| BNBUSDT | SHORT | 2026-12-05 15:12 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.8891%
| LINKUSDT | SHORT | 2026-12-05 11:50 | 22 | 36 | 2 | 36 / 60 | 60.0% | 3.3738%
| TAOUSDT | SHORT | 2026-12-05 11:50 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.6608%
| INJUSDT | SHORT | 2026-12-05 12:21 | 23 | 36 | 1 | 36 / 60 | 60.0% | 3.9538%
| FARTCOINUSDT | SHORT | 2026-12-05 10:27 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.6135%
| COMPUSDT | SHORT | 2026-12-05 14:45 | 23 | 36 | 1 | 36 / 60 | 60.0% | 4.9236%
| XMRUSDT | SHORT | 2026-12-05 05:56 | 20 | 36 | 4 | 36 / 60 | 60.0% | 3.6425%
| AAVEUSDT | SHORT | 2026-12-05 00:54 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.4377%
| AAVEUSDT | SHORT | 2026-12-05 11:50 | 21 | 36 | 3 | 36 / 60 | 60.0% | 2.7101%
| XPLUSDT | LONG | 2026-12-05 04:27 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.4983%
| ASTERUSDT | SHORT | 2026-12-05 12:13 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.183%
| BLESSUSDT | LONG | 2026-12-05 15:42 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.9628%
| AKEUSDT | LONG | 2026-12-05 17:23 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.8057%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 27 | GREEN | 13 | No |
| 1000SATSUSDT | 17 | GREEN | 7 | No |
| 1000XECUSDT | 10 | GREEN | 34 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 5 | GREEN | 29 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 27 | RED | 28 | No |
| ACEUSDT | 22 | GREEN | 28 | No |
| ACTUSDT | 15 | GREEN | 21 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 27 | GREEN | 25 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 27 | GREEN | 13 | No |
| AEVOUSDT | 10 | GREEN | 1 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 27 | RED | 29 | No |
| ALGOUSDT | 27 | RED | 36 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 27 | GREEN | 19 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 27 | GREEN | 25 | No |
| APEUSDT | 15 | RED | 5 | No |
| APRUSDT | 27 | GREEN | 19 | No |
| APTUSDT | 27 | GREEN | 26 | No |
| ARBUSDT | 27 | RED | 28 | No |
| ARCUSDT | 10 | GREEN | 10 | No |
| ARIAUSDT | 27 | GREEN | 26 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 27 | GREEN | 13 | No |
| ARXUSDT | 27 | GREEN | 16 | No |
| ASTERUSDT | 27 | GREEN | 19 | No |
| ATOMUSDT | 27 | GREEN | 14 | No |
| ATUSDT | 12 | RED | 21 | No |
| AUSDT | 5 | RED | 26 | No |
| AVAXUSDT | 27 | GREEN | 26 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 10 | RED | 2 | No |
| B2USDT | 5 | RED | 22 | No |
| BABYUSDT | 15 | RED | 19 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 5 | GREEN | 1 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 27 | RED | 26 | No |
| BEAMUSDT | 24 | GREEN | 16 | No |
| BEATUSDT | 27 | GREEN | 21 | No |
| BERAUSDT | 20 | RED | 9 | No |
| BGBUSDT | 27 | GREEN | 19 | No |
| BIGTIMEUSDT | 20 | RED | 25 | No |
| BILLUSDT | 15 | GREEN | 12 | No |
| BIRBUSDT | 10 | GREEN | 7 | No |
| BLESSUSDT | 27 | RED | 34 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 27 | GREEN | 33 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 21 | RED | 14 | No |
| BSBUSDT | 15 | RED | 20 | No |
| BSVUSDT | 10 | RED | 13 | No |
| BTCUSDT | 27 | GREEN | 34 | Yes |
| BTWUSDT | 27 | RED | 32 | No |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 19 | GREEN | 11 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 27 | GREEN | 15 | No |
| CFXUSDT | 10 | GREEN | 7 | No |
| CHIPUSDT | 27 | RED | 12 | No |
| CKBUSDT | 15 | RED | 31 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 5 | RED | 28 | No |
| COMPUSDT | 15 | GREEN | 18 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 25 | GREEN | 15 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 10 | GREEN | 8 | No |
| CRVUSDT | 27 | GREEN | 12 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 27 | GREEN | 17 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHUSDT | 22 | GREEN | 14 | No |
| DEEPUSDT | 10 | RED | 1 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 27 | GREEN | 28 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 6 | RED | 21 | No |
| DOSUSDT | 22 | GREEN | 26 | No |
| DOTUSDT | 27 | GREEN | 8 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 24 | GREEN | 4 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 27 | GREEN | 41 | Yes |
| ENAUSDT | 27 | RED | 30 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 25 | GREEN | 9 | No |
| ERAUSDT | 27 | GREEN | 30 | No |
| ESPUSDT | 10 | GREEN | 21 | No |
| ETCUSDT | 27 | GREEN | 13 | No |
| ETHFIUSDT | 27 | GREEN | 23 | No |
| ETHUSDT | 27 | GREEN | 31 | No |
| EULUSDT | 15 | GREEN | 9 | No |
| EURUSDUSDT | 16 | GREEN | 7 | No |
| EVAAUSDT | 27 | GREEN | 31 | No |
| FARTCOINUSDT | 27 | GREEN | 27 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 27 | RED | 17 | No |
| FFUSDT | 20 | RED | 28 | No |
| FIGHTUSDT | 15 | GREEN | 30 | No |
| FILUSDT | 27 | RED | 26 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 22 | GREEN | 17 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 20 | RED | 11 | No |
| GALAUSDT | 27 | GREEN | 18 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 14 | GREEN | 10 | No |
| GRAMUSDT | 27 | RED | 24 | No |
| GRASSUSDT | 27 | GREEN | 11 | No |
| GRTUSDT | 15 | RED | 10 | No |
| GRVTUSDT | 27 | GREEN | 15 | No |
| GUSDT | 15 | GREEN | 11 | No |
| GWEIUSDT | 27 | GREEN | 3 | No |
| HAEDALUSDT | 10 | GREEN | 23 | No |
| HBARUSDT | 27 | GREEN | 27 | No |
| HOMEUSDT | 15 | GREEN | 11 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 22 | RED | 11 | No |
| HUSDT | 25 | RED | 17 | No |
| HYPEUSDT | 27 | GREEN | 32 | No |
| ICNTUSDT | 27 | GREEN | 32 | No |
| ICPUSDT | 27 | GREEN | 16 | No |
| IDOLUSDT | 27 | RED | 27 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 27 | GREEN | 24 | No |
| INJUSDT | 27 | RED | 29 | No |
| INUSDT | 5 | GREEN | 26 | No |
| INXUSDT | 17 | GREEN | 9 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 11 | RED | 14 | No |
| IRYSUSDT | 27 | GREEN | 19 | No |
| JASMYUSDT | 15 | RED | 22 | No |
| JCTUSDT | 27 | GREEN | 36 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JSTUSDT | 4 | RED | 10 | No |
| JTOUSDT | 26 | GREEN | 11 | No |
| JUPUSDT | 27 | GREEN | 20 | No |
| KAIAUSDT | 11 | RED | 10 | No |
| KAITOUSDT | 27 | GREEN | 6 | No |
| KASUSDT | 27 | RED | 25 | No |
| KAVAUSDT | 24 | GREEN | 5 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 22 | GREEN | 20 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 27 | GREEN | 25 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 27 | RED | 5 | No |
| LINEAUSDT | 5 | GREEN | 12 | No |
| LINKUSDT | 27 | GREEN | 26 | No |
| LISTAUSDT | 22 | GREEN | 10 | No |
| LITUSDT | 27 | GREEN | 23 | No |
| LPTUSDT | 10 | GREEN | 0 | No |
| LSKUSDT | 27 | GREEN | 7 | No |
| LTCUSDT | 27 | GREEN | 29 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 10 | GREEN | 26 | No |
| MAGICUSDT | 26 | GREEN | 28 | No |
| MAGMAUSDT | 25 | RED | 18 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 16 | RED | 20 | No |
| MARSCOINUSDT | 27 | RED | 15 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 24 | GREEN | 8 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 15 | GREEN | 35 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METUSDT | 22 | GREEN | 17 | No |
| MEUSDT | 25 | GREEN | 21 | No |
| MINAUSDT | 10 | GREEN | 10 | No |
| MMTUSDT | 27 | GREEN | 12 | No |
| MONUSDT | 27 | GREEN | 11 | No |
| MOODENGUSDT | 19 | GREEN | 18 | No |
| MORPHOUSDT | 23 | RED | 13 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 13 | GREEN | 4 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 27 | GREEN | 10 | No |
| MUSDT | 17 | GREEN | 8 | No |
| MYXUSDT | 26 | GREEN | 8 | No |
| NAORISUSDT | 27 | GREEN | 9 | No |
| NEARUSDT | 27 | RED | 33 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 13 | GREEN | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 27 | GREEN | 16 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 27 | GREEN | 24 | No |
| ONEUSDT | 18 | GREEN | 22 | No |
| ONGUSDT | 21 | RED | 9 | No |
| OPGUSDT | 25 | GREEN | 5 | No |
| OPUSDT | 27 | GREEN | 12 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 27 | GREEN | 8 | No |
| OUSDT | 18 | GREEN | 22 | No |
| PARTIUSDT | 10 | RED | 11 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 27 | GREEN | 16 | No |
| PENGUUSDT | 27 | GREEN | 21 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 27 | RED | 31 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 27 | RED | 33 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 27 | GREEN | 11 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 27 | RED | 11 | No |
| PNUTUSDT | 12 | RED | 10 | No |
| POLUSDT | 27 | GREEN | 11 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 27 | RED | 27 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 25 | GREEN | 30 | No |
| PROMUSDT | 27 | GREEN | 14 | No |
| PROSUSDT | 18 | GREEN | 13 | No |
| PUMPUSDT | 27 | GREEN | 29 | No |
| PYTHUSDT | 27 | GREEN | 16 | No |
| QNTUSDT | 27 | GREEN | 26 | No |
| QUSDT | 24 | GREEN | 16 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 25 | GREEN | 19 | No |
| RAYUSDT | 27 | RED | 13 | No |
| RENDERUSDT | 27 | GREEN | 25 | No |
| RESOLVUSDT | 15 | RED | 12 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 27 | GREEN | 27 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 20 | GREEN | 14 | No |
| SAHARAUSDT | 27 | GREEN | 10 | No |
| SANDUSDT | 27 | GREEN | 24 | No |
| SAPIENUSDT | 14 | GREEN | 12 | No |
| SEIUSDT | 27 | GREEN | 18 | No |
| SENTUSDT | 15 | RED | 18 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 27 | GREEN | 27 | No |
| SIRENUSDT | 19 | GREEN | 12 | No |
| SKYAIUSDT | 27 | GREEN | 24 | No |
| SKYUSDT | 27 | GREEN | 7 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 27 | GREEN | 33 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 7 | GREEN | 15 | No |
| SPACEUSDT | 24 | RED | 14 | No |
| SPKUSDT | 24 | RED | 12 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 17 | RED | 12 | No |
| STABLEUSDT | 15 | GREEN | 9 | No |
| STONKUSDT | 18 | GREEN | 31 | No |
| STRKUSDT | 27 | RED | 34 | No |
| STXUSDT | 27 | RED | 14 | No |
| SUIUSDT | 27 | GREEN | 31 | No |
| SUSDT | 15 | GREEN | 9 | No |
| SUSHIUSDT | 15 | GREEN | 8 | No |
| SYNUSDT | 17 | RED | 17 | No |
| TAGUSDT | 15 | GREEN | 2 | No |
| TAOUSDT | 27 | GREEN | 27 | No |
| THETAUSDT | 15 | GREEN | 6 | No |
| THEUSDT | 5 | GREEN | 18 | No |
| TIAUSDT | 27 | GREEN | 28 | No |
| TLMUSDT | 5 | RED | 5 | No |
| TRBUSDT | 21 | RED | 5 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 27 | GREEN | 30 | No |
| TRXUSDT | 27 | GREEN | 23 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 27 | GREEN | 27 | No |
| UBUSDT | 19 | GREEN | 19 | No |
| UNITASUSDT | 22 | RED | 14 | No |
| UNIUSDT | 27 | RED | 27 | No |
| USDBRLUSDT | 27 | GREEN | 26 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 27 | GREEN | 6 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 15 | GREEN | 25 | No |
| VELVETUSDT | 27 | RED | 24 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 27 | RED | 11 | No |
| VVVUSDT | 27 | RED | 20 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 27 | GREEN | 20 | No |
| WLDUSDT | 27 | GREEN | 23 | No |
| WLFIUSDT | 27 | GREEN | 18 | No |
| WOOUSDT | 10 | RED | 21 | No |
| WUSDT | 10 | RED | 19 | No |
| XANUSDT | 15 | RED | 20 | No |
| XLMUSDT | 27 | RED | 28 | No |
| XMRUSDT | 27 | GREEN | 31 | No |
| XPINUSDT | 5 | RED | 17 | No |
| XPLUSDT | 27 | GREEN | 33 | No |
| XRPUSDT | 27 | GREEN | 31 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 10 | RED | 6 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 27 | RED | 32 | No |
| ZENUSDT | 23 | RED | 9 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZETAUSDT | 15 | RED | 25 | No |
| ZKPUSDT | 5 | GREEN | 30 | No |
| ZKUSDT | 20 | GREEN | 9 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 27 | GREEN | 22 | No |
| 牛来USDT | 27 | GREEN | 5 | No |
| 龙虾USDT | 27 | GREEN | 14 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4925 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 12 | 1200 |
| $100m+ 24h futures turnover | 6 | 600 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6780; negative outcomes: 16967; flat: 0
- Win rate among scored outcomes: 28.6%
- Gross positive outcomes: 31855.114225 USDT
- Gross negative outcomes: 68589.522157 USDT
- Total estimated net after trading fees: -36734.407932 USDT
- Profit factor (gross gains / gross losses): 0.464
- Average winning outcome: 4.698394 USDT
- Average losing outcome: -4.042525 USDT
- Mean estimated net result: -26.72 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3075 | 769 | 2306 | -38.47 |
| breakout | 2756 | 752 | 2004 | -25.09 |
| ema_volume | 17916 | 5259 | 12657 | -24.95 |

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
