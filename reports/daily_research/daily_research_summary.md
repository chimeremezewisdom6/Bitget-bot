# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-05T23:05:35.041891+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 219
- Current Bitget turnover-watchlist contracts: 135
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2528
- Watch-only RSI conditions (no entry): 3664
- Two-snapshot order-book shadow outcomes: 23808
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 4077
- Checks meeting 40+ same-colour candles: 2

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 803
- Breakout-based trend starts found: 12672 (LONG: 5370; SHORT: 7302)
- Average direction-matching candle share in first hour: 33.2%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 803
- Complete trend events with early-window measurements: 12672

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12672 | 46.6% | 6355/12672 (50.1%) | 0.0754% |
| 10 | 12672 | 39.1% | 6452/12672 (50.9%) | 0.0934% |
| 15 | 12672 | 36.6% | 6542/12672 (51.6%) | 0.1003% |
| 20 | 12672 | 35.5% | 6475/12672 (51.1%) | 0.0748% |
| 30 | 12672 | 34.3% | 6471/12672 (51.1%) | 0.0638% |
| 60 | 12672 | 33.2% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 211
- LONG/SHORT ignition candidates (score at least 4/7): 16
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| RESOLVUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4215% | 0.6336% | 0.4267% | 0.249x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DOSUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.828% | -0.7437% | -0.6614% | 2.034x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| MEMEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 2.1271% | 3.3542% | 0.5842% | 1.065x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| STABLEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5515% | 0.2443% | 1.945% | 0.256x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.5157% | 1.5157% | 1.6586% | 5.075x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SPACEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5181% | 1.9589% | 1.5489% | 1.225x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6781% | 0.9949% | 0.4627% | 1.14x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SPXUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.9001% | -1.2556% | -1.169% | 17.095x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| XLMUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.0518% | 0.69% | 1.3563% | 1.45x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1734% | 0.8069% | 0.5857% | 1.451x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6776% | 1.3567% | 1.274% | 7.305x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AMDLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1477% | -0.8054% | -11.1325% | 1.417x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| EURUSDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1573% | 0.1573% | -5.2417% | 156.449x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| TUTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3375% | -1.1161% | -1.0045% | 2.409x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| BTWUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2134% | 0.7788% | 0.3573% | 0.628x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ACTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4272% | 0.0638% | 0.1659% | 7.708x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ARIAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5376% | 0.0963% | 0.3504% | 1.857x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| SIRENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1107% | -0.7697% | -0.3142% | 0.168x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| KAITOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4525% | -0.4484% | unavailable | 32.076x | 4/0 | OI_HISTORY_UNAVAILABLE |
| POWERUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0594% | 1.3231% | 1.3441% | 1.925x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| 1MBABYDOGEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1015% | -0.5556% | 1.2026% | 0.13x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PROSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1993% | 0.3084% | 0.4084% | 0.106x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SAHARAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9395% | -1.3162% | -1.6057% | 32.498x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| BIRBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0194% | 0.0% | 0.5661% | 8.058x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| ADAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.332% | 0.1657% | 0.1396% | 0.529x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CKBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 2.6688% | 3.6854% | 0.1899% | 2.195x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HBARUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1164% | -0.3291% | 1.4151% | 1.594x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MMTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2092% | 0.4193% | 0.6796% | 0.128x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KASUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.912% | 0.4995% | 0.0882% | 15.67x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5505% | -1.7748% | -1.6358% | 3.147x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| LITUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4843% | -0.8683% | -0.3892% | 2.217x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| IDOLUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.3668% | 1.2183% | 0.4283% | 0.295x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| PIUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.2535% | -0.2103% | -0.0764% | 3.518x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| PYTHUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.518% | -0.5891% | -0.4242% | 4.555x | 3/1 | NO_CLEAR_OI_CONFIRMATION |
| DEXEUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | 0.1193% | -0.8274% | -1.0969% | 3.77x | 1/0 | NO_CLEAR_OI_CONFIRMATION |
| HUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.271% | 0.5435% | 0.1791% | 0.223x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.0938% | 0.2165% | 0.4244% | 0.113x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.1081% | -0.4837% | 0.319% | 0.207x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CYSUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.8931% | 0.3808% | -0.479% | 8.467x | 2/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| NAORISUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | 0.0% | -0.042% | 0.7698% | 0.0x | 0/0 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| EVAAUSDT | SHORT | 2026-12-04 17:09 | 18 | 41 | 1 | 41 / 60 | 68.33% | 42.2713%
| BEATUSDT | SHORT | 2026-12-04 14:27 | 18 | 41 | 1 | 41 / 60 | 68.33% | 4.7247%
| HBARUSDT | LONG | 2026-12-05 20:54 | 41 | 19 | 0 | 41 / 60 | 68.33% | 4.5269%
| PROMUSDT | LONG | 2026-12-05 07:08 | 41 | 17 | 2 | 41 / 60 | 68.33% | 6.2345%
| SOLUSDT | LONG | 2026-11-24 22:04 | 40 | 20 | 0 | 40 / 60 | 66.67% | 0.3963%
| PROSUSDT | LONG | 2026-11-25 06:48 | 40 | 20 | 0 | 40 / 60 | 66.67% | 11.0494%
| ETHUSDT | SHORT | 2026-12-03 23:58 | 19 | 40 | 1 | 40 / 60 | 66.67% | 0.2422%
| PARTIUSDT | SHORT | 2026-12-04 18:10 | 19 | 40 | 1 | 40 / 60 | 66.67% | 19.6536%
| IDOLUSDT | LONG | 2026-12-05 09:24 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.5528%
| EVAAUSDT | SHORT | 2026-11-25 01:53 | 20 | 39 | 1 | 39 / 60 | 65.0% | 3.5352%
| PONSUSDT | LONG | 2026-11-25 16:54 | 39 | 21 | 0 | 39 / 60 | 65.0% | 5.3471%
| EVAAUSDT | SHORT | 2026-12-04 19:39 | 21 | 39 | 0 | 39 / 60 | 65.0% | 30.4195%
| OUSDT | LONG | 2026-12-05 00:11 | 39 | 21 | 0 | 39 / 60 | 65.0% | 23.3917%
| XPLUSDT | SHORT | 2026-12-05 00:18 | 20 | 39 | 1 | 39 / 60 | 65.0% | 8.14%
| BIGTIMEUSDT | SHORT | 2026-12-05 09:57 | 20 | 39 | 1 | 39 / 60 | 65.0% | 3.5193%
| GRAMUSDT | LONG | 2026-12-05 16:47 | 39 | 21 | 0 | 39 / 60 | 65.0% | 4.4487%
| AKEUSDT | LONG | 2026-12-05 13:24 | 39 | 20 | 1 | 39 / 60 | 65.0% | 5.5655%
| LABUSDT | LONG | 2026-11-23 13:56 | 38 | 22 | 0 | 38 / 60 | 63.33% | 4.0981%
| UAIUSDT | LONG | 2026-11-23 13:57 | 38 | 22 | 0 | 38 / 60 | 63.33% | 3.1938%
| INITUSDT | SHORT | 2026-11-25 18:23 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.2657%
| CYSUSDT | LONG | 2026-11-25 01:58 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.6903%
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
| HYPEUSDT | LONG | 2026-11-25 16:25 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.3505%
| EVAAUSDT | LONG | 2026-11-25 09:38 | 37 | 23 | 0 | 37 / 60 | 61.67% | 8.8695%
| BLESSUSDT | SHORT | 2026-11-25 16:12 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.6164%
| PIEVERSEUSDT | SHORT | 2026-11-25 07:39 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.4411%
| OPGUSDT | LONG | 2026-11-25 15:33 | 37 | 20 | 3 | 37 / 60 | 61.67% | 2.6731%
| TAOUSDT | LONG | 2026-11-25 16:56 | 37 | 22 | 1 | 37 / 60 | 61.67% | 3.3353%
| BCHUSDT | LONG | 2026-11-25 16:57 | 37 | 22 | 1 | 37 / 60 | 61.67% | 2.486%
| FILUSDT | LONG | 2026-11-25 16:25 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.6985%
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
| USELESSUSDT | LONG | 2026-11-24 00:15 | 36 | 21 | 3 | 36 / 60 | 60.0% | 1.7788%
| TRXUSDT | LONG | 2026-11-23 13:55 | 36 | 22 | 2 | 36 / 60 | 60.0% | 0.9622%
| INITUSDT | SHORT | 2026-11-23 19:57 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.2959%
| MAGMAUSDT | SHORT | 2026-11-24 01:06 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.2651%
| MYXUSDT | LONG | 2026-11-23 13:55 | 36 | 23 | 1 | 36 / 60 | 60.0% | 6.5704%
| MANTAUSDT | LONG | 2026-11-25 07:53 | 36 | 13 | 11 | 36 / 60 | 60.0% | 9.0723%
| ETHUSDT | SHORT | 2026-11-24 23:11 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4291%
| ZECUSDT | LONG | 2026-11-25 03:20 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.2881%
| HYPEUSDT | SHORT | 2026-11-25 00:00 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.238%
| HYPEUSDT | SHORT | 2026-11-25 13:45 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.6024%
| PEPEUSDT | SHORT | 2026-11-25 12:37 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.2481%
| LISTAUSDT | LONG | 2026-11-25 06:54 | 36 | 24 | 0 | 36 / 60 | 60.0% | 8.6771%
| PIEVERSEUSDT | SHORT | 2026-11-25 00:42 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.3168%
| BNBUSDT | LONG | 2026-11-25 16:21 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.7472%
| SKYAIUSDT | LONG | 2026-11-25 03:49 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.4003%
| SKYAIUSDT | LONG | 2026-11-25 05:04 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.2892%
| BTWUSDT | LONG | 2026-11-25 05:46 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.0053%
| BTWUSDT | LONG | 2026-11-25 06:49 | 36 | 24 | 0 | 36 / 60 | 60.0% | 5.9231%
| XPLUSDT | LONG | 2026-11-25 16:55 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.4929%
| MONUSDT | LONG | 2026-11-25 02:34 | 36 | 18 | 6 | 36 / 60 | 60.0% | 3.8257%
| PENGUUSDT | SHORT | 2026-11-25 14:34 | 22 | 36 | 2 | 36 / 60 | 60.0% | -0.7404%
| MANTAUSDT | LONG | 2026-11-25 07:53 | 36 | 13 | 11 | 36 / 60 | 60.0% | 9.0723%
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

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 19 | RED | 11 | No |
| 1000SATSUSDT | 9 | RED | 11 | No |
| 1MBABYDOGEUSDT | 7 | RED | 11 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 19 | RED | 24 | No |
| ACEUSDT | 12 | RED | 33 | No |
| ACTUSDT | 7 | RED | 23 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 19 | RED | 26 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 19 | RED | 12 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 19 | RED | 32 | No |
| ALGOUSDT | 19 | RED | 33 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 19 | RED | 15 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 19 | RED | 17 | No |
| APEUSDT | 7 | RED | 10 | No |
| APRUSDT | 19 | RED | 21 | No |
| APTUSDT | 19 | RED | 29 | No |
| ARBUSDT | 19 | RED | 34 | No |
| ARIAUSDT | 19 | GREEN | 30 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 19 | RED | 15 | No |
| ARXUSDT | 19 | RED | 26 | No |
| ASTERUSDT | 19 | RED | 17 | No |
| ATOMUSDT | 19 | RED | 15 | No |
| ATUSDT | 12 | RED | 21 | No |
| AVAXUSDT | 19 | RED | 33 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 7 | RED | 12 | No |
| BABYUSDT | 15 | RED | 19 | No |
| BANKUSDT | 19 | RED | 13 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 19 | GREEN | 28 | No |
| BEAMUSDT | 14 | RED | 11 | No |
| BEATUSDT | 19 | RED | 16 | No |
| BERAUSDT | 12 | RED | 7 | No |
| BGBUSDT | 19 | RED | 18 | No |
| BIGTIMEUSDT | 12 | RED | 16 | No |
| BILLUSDT | 7 | RED | 18 | No |
| BIRBUSDT | 7 | GREEN | 7 | No |
| BLESSUSDT | 19 | GREEN | 26 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 19 | RED | 33 | No |
| BOMEUSDT | 19 | RED | 17 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 11 | RED | 32 | No |
| BSBUSDT | 7 | RED | 7 | No |
| BTCUSDT | 19 | RED | 35 | Yes |
| BTWUSDT | 19 | GREEN | 34 | No |
| BUSDT | 13 | RED | 7 | No |
| CAKEUSDT | 9 | GREEN | 30 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 19 | GREEN | 3 | No |
| CFXUSDT | 5 | RED | 24 | No |
| CHIPUSDT | 17 | RED | 24 | No |
| CKBUSDT | 7 | GREEN | 35 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 5 | RED | 28 | No |
| COMPUSDT | 7 | GREEN | 24 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 18 | RED | 8 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 5 | RED | 16 | No |
| CRVUSDT | 19 | RED | 16 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 19 | GREEN | 18 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 19 | RED | 15 | No |
| DASHUSDT | 14 | RED | 17 | No |
| DEXEUSDT | 19 | GREEN | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 19 | RED | 32 | No |
| DOGSUSDT | 7 | RED | 10 | No |
| DOODUSDT | 5 | RED | 8 | No |
| DOSUSDT | 18 | RED | 16 | No |
| DOTUSDT | 19 | RED | 10 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 13 | RED | 21 | No |
| EIGENUSDT | 16 | RED | 11 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 19 | RED | 11 | No |
| ENAUSDT | 19 | RED | 31 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 17 | RED | 11 | No |
| ERAUSDT | 17 | RED | 29 | No |
| ETCUSDT | 19 | RED | 23 | No |
| ETHFIUSDT | 19 | RED | 22 | No |
| ETHUSDT | 19 | RED | 33 | No |
| EULUSDT | 7 | RED | 24 | No |
| EURUSDUSDT | 8 | RED | 11 | No |
| EVAAUSDT | 19 | RED | 34 | No |
| FARTCOINUSDT | 19 | GREEN | 28 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 19 | RED | 15 | No |
| FFUSDT | 12 | RED | 19 | No |
| FIGHTUSDT | 7 | GREEN | 30 | No |
| FILUSDT | 19 | RED | 33 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 19 | GREEN | 14 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 11 | GREEN | 11 | No |
| GALAUSDT | 19 | RED | 22 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GPSUSDT | 9 | GREEN | 5 | No |
| GRAMUSDT | 19 | RED | 23 | No |
| GRASSUSDT | 19 | RED | 13 | No |
| GRTUSDT | 10 | RED | 12 | No |
| GRVTUSDT | 19 | RED | 13 | No |
| GUSDT | 7 | GREEN | 9 | No |
| GWEIUSDT | 19 | GREEN | 6 | No |
| HAEDALUSDT | 5 | RED | 25 | No |
| HBARUSDT | 19 | GREEN | 31 | No |
| HOMEUSDT | 7 | RED | 14 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 19 | RED | 9 | No |
| HUSDT | 17 | GREEN | 7 | No |
| HYPEUSDT | 19 | RED | 31 | No |
| ICNTUSDT | 19 | GREEN | 15 | No |
| ICPUSDT | 19 | GREEN | 20 | No |
| IDOLUSDT | 19 | RED | 35 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 19 | GREEN | 28 | No |
| INJUSDT | 19 | RED | 29 | No |
| INXUSDT | 12 | GREEN | 15 | No |
| IOSTUSDT | 17 | GREEN | 17 | No |
| IOTAUSDT | 2 | RED | 17 | No |
| IRYSUSDT | 19 | GREEN | 31 | No |
| JASMYUSDT | 7 | RED | 1 | No |
| JCTUSDT | 19 | RED | 27 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JSTUSDT | 1 | RED | 8 | No |
| JTOUSDT | 18 | RED | 16 | No |
| JUPUSDT | 19 | GREEN | 18 | No |
| KAIAUSDT | 8 | RED | 7 | No |
| KAITOUSDT | 19 | RED | 9 | No |
| KASUSDT | 19 | GREEN | 13 | No |
| KAVAUSDT | 16 | GREEN | 20 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 19 | GREEN | 19 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 19 | GREEN | 19 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 19 | RED | 9 | No |
| LINKUSDT | 19 | RED | 31 | No |
| LISTAUSDT | 12 | GREEN | 35 | No |
| LITUSDT | 19 | RED | 16 | No |
| LSKUSDT | 19 | RED | 12 | No |
| LTCUSDT | 19 | RED | 33 | No |
| LUNCUSDT | 19 | RED | 5 | No |
| LYNUSDT | 5 | GREEN | 30 | No |
| MAGICUSDT | 16 | GREEN | 22 | No |
| MAGMAUSDT | 17 | RED | 12 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 13 | RED | 17 | No |
| MARSCOINUSDT | 19 | RED | 17 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 19 | RED | 18 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 7 | GREEN | 31 | No |
| MERLUSDT | 7 | GREEN | 8 | No |
| METUSDT | 14 | RED | 9 | No |
| MEUSDT | 17 | GREEN | 6 | No |
| MMTUSDT | 19 | RED | 21 | No |
| MONUSDT | 19 | RED | 11 | No |
| MOODENGUSDT | 11 | RED | 11 | No |
| MORPHOUSDT | 15 | RED | 8 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 10 | RED | 9 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 19 | RED | 11 | No |
| MUSDT | 9 | RED | 11 | No |
| MYXUSDT | 18 | RED | 14 | No |
| NAORISUSDT | 19 | RED | 20 | No |
| NEARUSDT | 19 | RED | 33 | No |
| NEIROCTOUSDT | 7 | RED | 14 | No |
| NEMUSDT | 13 | GREEN | 4 | No |
| NEOUSDT | 5 | GREEN | 29 | No |
| NIGHTUSDT | 19 | RED | 25 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 19 | RED | 28 | No |
| ONEUSDT | 13 | RED | 30 | No |
| ONGUSDT | 18 | RED | 11 | No |
| OPGUSDT | 15 | RED | 21 | No |
| OPUSDT | 19 | RED | 24 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 19 | RED | 11 | No |
| OUSDT | 10 | RED | 30 | No |
| PARTIUSDT | 7 | RED | 11 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 19 | RED | 21 | No |
| PENGUUSDT | 19 | RED | 23 | No |
| PEOPLEUSDT | 18 | RED | 20 | No |
| PEPEUSDT | 19 | RED | 31 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 19 | RED | 32 | No |
| PIPPINUSDT | 17 | RED | 24 | No |
| PIUSDT | 19 | RED | 18 | No |
| PIXELUSDT | 7 | RED | 9 | No |
| PLUMEUSDT | 19 | RED | 5 | No |
| PNUTUSDT | 10 | RED | 9 | No |
| POLUSDT | 19 | RED | 19 | No |
| PONSUSDT | 19 | RED | 32 | No |
| POPCATUSDT | 9 | RED | 28 | No |
| POWERUSDT | 17 | GREEN | 26 | No |
| PROMUSDT | 19 | RED | 9 | No |
| PROSUSDT | 15 | RED | 11 | No |
| PUMPUSDT | 19 | RED | 33 | No |
| PYTHUSDT | 19 | RED | 18 | No |
| QNTUSDT | 19 | RED | 23 | No |
| QUSDT | 16 | RED | 20 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 17 | RED | 17 | No |
| RAYUSDT | 19 | RED | 14 | No |
| RENDERUSDT | 19 | RED | 26 | No |
| RESOLVUSDT | 7 | RED | 26 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 19 | GREEN | 26 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 12 | RED | 17 | No |
| SAHARAUSDT | 17 | RED | 29 | No |
| SANDUSDT | 19 | RED | 28 | No |
| SAPIENUSDT | 9 | RED | 12 | No |
| SEIUSDT | 19 | GREEN | 18 | No |
| SENTUSDT | 5 | GREEN | 13 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 19 | RED | 34 | No |
| SIRENUSDT | 11 | RED | 17 | No |
| SKYAIUSDT | 19 | RED | 15 | No |
| SKYUSDT | 19 | RED | 20 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SOLUSDT | 19 | RED | 33 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 2 | GREEN | 9 | No |
| SPACEUSDT | 16 | GREEN | 26 | No |
| SPKUSDT | 14 | RED | 31 | No |
| SPXUSDT | 10 | RED | 19 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 7 | RED | 32 | No |
| STABLEUSDT | 7 | GREEN | 14 | No |
| STONKUSDT | 10 | RED | 16 | No |
| STRKUSDT | 19 | GREEN | 35 | No |
| STXUSDT | 19 | GREEN | 6 | No |
| SUIUSDT | 19 | RED | 31 | No |
| SUSDT | 7 | GREEN | 24 | No |
| SUSHIUSDT | 7 | RED | 11 | No |
| SYNUSDT | 9 | RED | 16 | No |
| TAGUSDT | 5 | RED | 27 | No |
| TAOUSDT | 19 | RED | 33 | No |
| THETAUSDT | 7 | RED | 4 | No |
| TIAUSDT | 19 | RED | 20 | No |
| TRBUSDT | 13 | GREEN | 18 | No |
| TRUMPUSDT | 19 | RED | 34 | No |
| TRXUSDT | 19 | RED | 19 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 18 | RED | 5 | No |
| UAIUSDT | 19 | GREEN | 29 | No |
| UBUSDT | 12 | RED | 8 | No |
| UNITASUSDT | 12 | RED | 18 | No |
| UNIUSDT | 19 | RED | 33 | No |
| USDBRLUSDT | 19 | GREEN | 3 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 19 | RED | 24 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 7 | RED | 31 | No |
| VELVETUSDT | 17 | RED | 29 | No |
| VETUSDT | 5 | GREEN | 22 | No |
| VIRTUALUSDT | 19 | RED | 23 | No |
| VVVUSDT | 19 | RED | 26 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 19 | RED | 26 | No |
| WLDUSDT | 19 | RED | 32 | No |
| WLFIUSDT | 19 | RED | 24 | No |
| WUSDT | 7 | RED | 16 | No |
| XANUSDT | 5 | RED | 36 | No |
| XLMUSDT | 19 | GREEN | 35 | No |
| XMRUSDT | 19 | RED | 32 | No |
| XPLUSDT | 19 | RED | 28 | No |
| XRPUSDT | 19 | RED | 30 | Yes |
| XVGUSDT | 5 | GREEN | 14 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 19 | RED | 33 | No |
| ZENUSDT | 15 | RED | 17 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZETAUSDT | 7 | RED | 26 | No |
| ZKUSDT | 12 | RED | 24 | No |
| ZORAUSDT | 1 | RED | 3 | No |
| ZROUSDT | 19 | RED | 22 | No |
| 牛来USDT | 19 | RED | 6 | No |
| 龙虾USDT | 19 | RED | 21 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4063 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 29 | 2018 |
| $100m+ 24h futures turnover | 6 | 600 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 9963; negative outcomes: 13845; flat: 0
- Win rate among scored outcomes: 41.8%
- Gross positive outcomes: 57207.797650 USDT
- Gross negative outcomes: 66977.916137 USDT
- Total estimated net after trading fees: -9770.118488 USDT
- Profit factor (gross gains / gross losses): 0.854
- Average winning outcome: 5.742025 USDT
- Average losing outcome: -4.837697 USDT
- Mean estimated net result: -5.45 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2211 | 832 | 1379 | -19.14 |
| breakout | 3105 | 1396 | 1709 | 8.75 |
| ema_volume | 18492 | 7735 | 10757 | -6.20 |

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
