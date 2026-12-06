# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-06T23:40:30.792730+00:00
- Session ended UTC: not recorded
- Collector cycles: 4
- Distinct symbols observed: 220
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2532
- Watch-only RSI conditions (no entry): 4374
- Two-snapshot order-book shadow outcomes: 23094
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 5705
- Checks meeting 40+ same-colour candles: 6

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 802
- Breakout-based trend starts found: 12658 (LONG: 5738; SHORT: 6920)
- Average direction-matching candle share in first hour: 32.6%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 802
- Complete trend events with early-window measurements: 12658

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12658 | 45.9% | 6074/12658 (48.0%) | 0.0310% |
| 10 | 12658 | 38.5% | 6170/12658 (48.7%) | 0.0488% |
| 15 | 12658 | 36.1% | 6221/12658 (49.1%) | 0.0481% |
| 20 | 12658 | 35.0% | 6213/12658 (49.1%) | 0.0366% |
| 30 | 12658 | 33.7% | 6318/12658 (49.9%) | 0.0420% |
| 60 | 12658 | 32.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 21
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| INITUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.483% | 0.6114% | 0.6639% | 6.348x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GMXUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3629% | 0.9638% | 0.2779% | 4.626x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HOMEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1177% | 1.0092% | 1.4544% | 6.129x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4511% | 1.059% | 0.8671% | 0.639x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AMDLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1006% | 0.5254% | 1.6128% | 4.29x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MUBARAKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.543% | 0.9648% | 0.9675% | 37.785x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AEVOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4965% | 0.4965% | 0.5706% | Nonex | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XMRUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6599% | 0.899% | 0.1236% | 1.401x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EULUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5063% | 0.6337% | 0.6093% | 1.659x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARIAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2007% | 0.7109% | 0.7329% | 0.223x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ACTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.466% | 0.8785% | 0.4404% | 3.709x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GRASSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3298% | 0.5158% | 0.5777% | 0.209x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LDOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5033% | 0.5033% | 0.5033% | 0.027x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ATOMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3166% | 0.6644% | 0.418% | 5.591x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CKBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7746% | -0.7746% | -0.5587% | 0.771x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| XPLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.1291% | 0.1295% | 0.642% | 3.95x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.0734% | 0.5419% | 0.3478% | 1.517x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.1284% | -0.0234% | 0.2681% | 4.166x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| UAIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1008% | 0.4723% | 0.5229% | 0.867x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ICNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.182% | 1.0275% | 2.2106% | 1.363x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BIGTIMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5721% | 0.5002% | -1.0147% | 1.437x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| STXUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3883% | -0.1946% | 0.1032% | 8.925x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| TRXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.129% | 0.2738% | 1.654x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VANAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1644% | 0.1974% | -0.1646% | 2.26x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ALLOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2163% | 0.3507% | 0.0995% | 0.47x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ESPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.512% | 1.6497% | 1.4468% | 0.262x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SANDUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1039% | 0.5217% | 0.4816% | 2.063x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LABUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2026% | -0.2521% | -0.66% | 1.011x | 4/1 | NO_CLEAR_OI_CONFIRMATION |
| XVGUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.7743% | -5.7862% | -14.6116% | 0.853x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ENSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.2468% | 0.3791% | 1.943x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| STABLEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1259% | 1.0159% | 0.6953% | 2.933x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| STONKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1982% | 1.3026% | -0.4773% | 1.004x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| LITUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4836% | -0.194% | -0.0786% | 13.572x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| USDBRLUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0069% | 0.0104% | -0.2842% | 0.232x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MINAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3013% | 0.3517% | 0.216% | 3.955x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ARCUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6847% | 0.8381% | 0.1178% | 95.63x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SAHARAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0841% | 0.5927% | 0.3078% | 1.516x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RESOLVUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2014% | 0.2014% | -0.3178% | 7.439x | 1/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BILLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.1697% | -0.8121% | 2.8977% | 21.543x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ORDIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.089% | 0.5811% | 0.5476% | 0.124x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |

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

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 26 | GREEN | 13 | No |
| 1000SATSUSDT | 16 | GREEN | 7 | No |
| 1000XECUSDT | 9 | GREEN | 32 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 26 | RED | 27 | No |
| ACEUSDT | 21 | GREEN | 30 | No |
| ACTUSDT | 14 | GREEN | 21 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 26 | GREEN | 25 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 26 | GREEN | 13 | No |
| AEVOUSDT | 9 | GREEN | 0 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 26 | GREEN | 28 | No |
| ALGOUSDT | 26 | RED | 38 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 26 | GREEN | 17 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 26 | GREEN | 24 | No |
| APEUSDT | 14 | GREEN | 6 | No |
| APRUSDT | 26 | GREEN | 18 | No |
| APTUSDT | 26 | GREEN | 28 | No |
| ARBUSDT | 26 | GREEN | 27 | No |
| ARCUSDT | 9 | GREEN | 6 | No |
| ARIAUSDT | 26 | GREEN | 27 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 26 | GREEN | 12 | No |
| ARXUSDT | 26 | GREEN | 17 | No |
| ASTERUSDT | 26 | GREEN | 18 | No |
| ATOMUSDT | 26 | GREEN | 14 | No |
| ATUSDT | 12 | RED | 21 | No |
| AVAXUSDT | 26 | GREEN | 27 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 9 | GREEN | 1 | No |
| BABYUSDT | 15 | RED | 19 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 5 | GREEN | 1 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 26 | RED | 26 | No |
| BEAMUSDT | 23 | GREEN | 16 | No |
| BEATUSDT | 26 | GREEN | 23 | No |
| BERAUSDT | 19 | RED | 9 | No |
| BGBUSDT | 26 | GREEN | 18 | No |
| BIGTIMEUSDT | 19 | GREEN | 24 | No |
| BILLUSDT | 14 | GREEN | 12 | No |
| BIRBUSDT | 10 | GREEN | 7 | No |
| BLESSUSDT | 26 | RED | 31 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 26 | GREEN | 33 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 20 | RED | 14 | No |
| BSBUSDT | 14 | RED | 19 | No |
| BSVUSDT | 9 | RED | 12 | No |
| BTCUSDT | 26 | GREEN | 34 | Yes |
| BTWUSDT | 26 | RED | 31 | No |
| BUSDT | 20 | GREEN | 6 | No |
| CAKEUSDT | 18 | GREEN | 10 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 26 | GREEN | 14 | No |
| CFXUSDT | 10 | GREEN | 7 | No |
| CHIPUSDT | 24 | GREEN | 8 | No |
| CKBUSDT | 14 | RED | 29 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 5 | RED | 28 | No |
| COMPUSDT | 14 | GREEN | 17 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 25 | GREEN | 15 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 5 | RED | 16 | No |
| CRVUSDT | 26 | GREEN | 13 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 26 | GREEN | 17 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHUSDT | 21 | GREEN | 12 | No |
| DEEPUSDT | 9 | RED | 1 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 26 | GREEN | 28 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 5 | RED | 8 | No |
| DOSUSDT | 22 | GREEN | 26 | No |
| DOTUSDT | 26 | GREEN | 9 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 20 | GREEN | 19 | No |
| EIGENUSDT | 23 | RED | 4 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 26 | GREEN | 41 | Yes |
| ENAUSDT | 26 | GREEN | 29 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 24 | GREEN | 10 | No |
| ERAUSDT | 26 | GREEN | 30 | No |
| ESPUSDT | 9 | GREEN | 17 | No |
| ETCUSDT | 26 | GREEN | 13 | No |
| ETHFIUSDT | 26 | GREEN | 25 | No |
| ETHUSDT | 26 | GREEN | 31 | No |
| EULUSDT | 14 | GREEN | 9 | No |
| EURUSDUSDT | 15 | GREEN | 7 | No |
| EVAAUSDT | 26 | GREEN | 30 | No |
| FARTCOINUSDT | 26 | GREEN | 27 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 26 | GREEN | 16 | No |
| FFUSDT | 19 | GREEN | 29 | No |
| FIGHTUSDT | 14 | GREEN | 30 | No |
| FILUSDT | 26 | RED | 25 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 22 | GREEN | 17 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 19 | RED | 11 | No |
| GALAUSDT | 26 | GREEN | 18 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GMXUSDT | 9 | GREEN | 3 | No |
| GPSUSDT | 9 | GREEN | 5 | No |
| GRAMUSDT | 26 | RED | 25 | No |
| GRASSUSDT | 26 | GREEN | 12 | No |
| GRTUSDT | 15 | RED | 10 | No |
| GRVTUSDT | 26 | GREEN | 16 | No |
| GUSDT | 14 | GREEN | 11 | No |
| GWEIUSDT | 26 | GREEN | 3 | No |
| HAEDALUSDT | 5 | RED | 25 | No |
| HBARUSDT | 26 | RED | 27 | No |
| HOMEUSDT | 14 | GREEN | 10 | No |
| HOTUSDT | 9 | GREEN | 5 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 22 | RED | 11 | No |
| HUSDT | 20 | GREEN | 9 | No |
| HYPEUSDT | 26 | GREEN | 31 | No |
| ICNTUSDT | 26 | GREEN | 33 | No |
| ICPUSDT | 26 | GREEN | 17 | No |
| IDOLUSDT | 26 | RED | 28 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 26 | GREEN | 23 | No |
| INJUSDT | 26 | RED | 28 | No |
| INXUSDT | 17 | GREEN | 9 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 10 | RED | 13 | No |
| IRYSUSDT | 26 | GREEN | 18 | No |
| JASMYUSDT | 14 | RED | 24 | No |
| JCTUSDT | 26 | GREEN | 36 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JSTUSDT | 4 | RED | 10 | No |
| JTOUSDT | 25 | GREEN | 13 | No |
| JUPUSDT | 26 | GREEN | 20 | No |
| KAIAUSDT | 11 | RED | 10 | No |
| KAITOUSDT | 26 | GREEN | 6 | No |
| KASUSDT | 26 | RED | 23 | No |
| KAVAUSDT | 23 | GREEN | 8 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 22 | GREEN | 20 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 26 | GREEN | 26 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 26 | RED | 4 | No |
| LINEAUSDT | 5 | GREEN | 12 | No |
| LINKUSDT | 26 | GREEN | 27 | No |
| LISTAUSDT | 21 | GREEN | 10 | No |
| LITUSDT | 26 | GREEN | 23 | No |
| LPTUSDT | 9 | GREEN | 0 | No |
| LSKUSDT | 26 | GREEN | 7 | No |
| LTCUSDT | 26 | GREEN | 30 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 5 | GREEN | 30 | No |
| MAGICUSDT | 21 | GREEN | 22 | No |
| MAGMAUSDT | 24 | RED | 17 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 16 | RED | 20 | No |
| MARSCOINUSDT | 26 | RED | 16 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 24 | GREEN | 8 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 14 | GREEN | 33 | No |
| MERLUSDT | 14 | GREEN | 10 | No |
| METUSDT | 21 | GREEN | 17 | No |
| MEUSDT | 20 | RED | 4 | No |
| MINAUSDT | 9 | GREEN | 9 | No |
| MMTUSDT | 26 | GREEN | 12 | No |
| MONUSDT | 26 | GREEN | 13 | No |
| MOODENGUSDT | 14 | RED | 11 | No |
| MORPHOUSDT | 22 | RED | 12 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 13 | GREEN | 4 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 26 | GREEN | 11 | No |
| MUSDT | 16 | GREEN | 8 | No |
| MYXUSDT | 25 | RED | 8 | No |
| NAORISUSDT | 26 | GREEN | 9 | No |
| NEARUSDT | 26 | RED | 33 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 13 | GREEN | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 26 | GREEN | 14 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 26 | GREEN | 23 | No |
| ONEUSDT | 13 | RED | 30 | No |
| ONGUSDT | 21 | RED | 9 | No |
| OPGUSDT | 24 | GREEN | 4 | No |
| OPUSDT | 26 | GREEN | 12 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 26 | GREEN | 8 | No |
| OUSDT | 17 | GREEN | 21 | No |
| PARTIUSDT | 10 | RED | 11 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 26 | GREEN | 14 | No |
| PENGUUSDT | 26 | GREEN | 20 | No |
| PEOPLEUSDT | 25 | GREEN | 14 | No |
| PEPEUSDT | 26 | RED | 31 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 26 | RED | 35 | No |
| PIPPINUSDT | 26 | RED | 13 | No |
| PIUSDT | 26 | GREEN | 12 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 22 | GREEN | 4 | No |
| PNUTUSDT | 12 | RED | 10 | No |
| POLUSDT | 26 | GREEN | 12 | No |
| POLYXUSDT | 9 | GREEN | 5 | No |
| PONSUSDT | 26 | GREEN | 26 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 24 | RED | 32 | No |
| PROMUSDT | 26 | GREEN | 14 | No |
| PROSUSDT | 18 | GREEN | 13 | No |
| PUMPUSDT | 26 | GREEN | 30 | No |
| PYTHUSDT | 26 | GREEN | 16 | No |
| QNTUSDT | 26 | GREEN | 26 | No |
| QUSDT | 19 | RED | 21 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 24 | GREEN | 18 | No |
| RAYUSDT | 26 | RED | 12 | No |
| RENDERUSDT | 26 | GREEN | 26 | No |
| RESOLVUSDT | 14 | RED | 12 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 26 | GREEN | 26 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 19 | GREEN | 15 | No |
| SAHARAUSDT | 26 | GREEN | 12 | No |
| SANDUSDT | 26 | GREEN | 25 | No |
| SAPIENUSDT | 9 | RED | 12 | No |
| SEIUSDT | 26 | GREEN | 17 | No |
| SENTUSDT | 14 | GREEN | 18 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 26 | GREEN | 27 | No |
| SIRENUSDT | 18 | RED | 14 | No |
| SKYAIUSDT | 26 | GREEN | 26 | No |
| SKYUSDT | 26 | GREEN | 7 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 26 | GREEN | 33 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 2 | GREEN | 9 | No |
| SPACEUSDT | 23 | GREEN | 15 | No |
| SPKUSDT | 23 | GREEN | 12 | No |
| SPXUSDT | 19 | GREEN | 3 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 16 | RED | 12 | No |
| STABLEUSDT | 14 | GREEN | 13 | No |
| STONKUSDT | 17 | GREEN | 29 | No |
| STRKUSDT | 26 | RED | 34 | No |
| STXUSDT | 26 | RED | 13 | No |
| SUIUSDT | 26 | GREEN | 30 | No |
| SUSDT | 14 | GREEN | 10 | No |
| SUSHIUSDT | 14 | GREEN | 6 | No |
| SYNUSDT | 12 | RED | 14 | No |
| TAGUSDT | 14 | RED | 3 | No |
| TAOUSDT | 26 | RED | 28 | No |
| THETAUSDT | 10 | RED | 4 | No |
| TIAUSDT | 26 | GREEN | 26 | No |
| TLMUSDT | 5 | RED | 5 | No |
| TRBUSDT | 20 | GREEN | 5 | No |
| TRIAUSDT | 9 | RED | 14 | No |
| TRUMPUSDT | 26 | GREEN | 29 | No |
| TRXUSDT | 26 | GREEN | 23 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 26 | GREEN | 28 | No |
| UBUSDT | 14 | RED | 8 | No |
| UNITASUSDT | 21 | RED | 14 | No |
| UNIUSDT | 26 | RED | 29 | No |
| USDBRLUSDT | 26 | GREEN | 25 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 26 | GREEN | 6 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 14 | GREEN | 25 | No |
| VELVETUSDT | 26 | RED | 24 | No |
| VETUSDT | 14 | RED | 7 | No |
| VIRTUALUSDT | 26 | RED | 11 | No |
| VVVUSDT | 26 | GREEN | 19 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 26 | GREEN | 20 | No |
| WLDUSDT | 26 | GREEN | 25 | No |
| WLFIUSDT | 26 | GREEN | 17 | No |
| WOOUSDT | 9 | RED | 21 | No |
| WUSDT | 10 | RED | 19 | No |
| XANUSDT | 14 | RED | 18 | No |
| XLMUSDT | 26 | RED | 28 | No |
| XMRUSDT | 26 | GREEN | 30 | No |
| XPLUSDT | 26 | GREEN | 33 | No |
| XRPUSDT | 26 | GREEN | 29 | Yes |
| XVGUSDT | 14 | RED | 18 | No |
| ZAMAUSDT | 9 | GREEN | 5 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 26 | RED | 32 | No |
| ZENUSDT | 22 | RED | 9 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZETAUSDT | 14 | GREEN | 25 | No |
| ZKUSDT | 19 | GREEN | 9 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 26 | GREEN | 20 | No |
| 牛来USDT | 26 | GREEN | 5 | No |
| 龙虾USDT | 26 | GREEN | 14 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 3423 |
| $1m–$10m 24h futures turnover | 50 | 4874 |
| $10m–$100m 24h futures turnover | 12 | 2832 |
| $100m+ 24h futures turnover | 6 | 600 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5915; negative outcomes: 17179; flat: 0
- Win rate among scored outcomes: 25.6%
- Gross positive outcomes: 18304.609532 USDT
- Gross negative outcomes: 61513.106192 USDT
- Total estimated net after trading fees: -43208.496661 USDT
- Profit factor (gross gains / gross losses): 0.298
- Average winning outcome: 3.094609 USDT
- Average losing outcome: -3.580715 USDT
- Mean estimated net result: -32.90 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3639 | 840 | 2799 | -34.57 |
| breakout | 2433 | 545 | 1888 | -43.25 |
| ema_volume | 17022 | 4530 | 12492 | -31.07 |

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
