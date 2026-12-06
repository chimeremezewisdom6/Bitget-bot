# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-06T23:40:30.792730+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 220
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2523
- Watch-only RSI conditions (no entry): 4329
- Two-snapshot order-book shadow outcomes: 23148
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 5505
- Checks meeting 40+ same-colour candles: 5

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
- LONG/SHORT ignition candidates (score at least 4/7): 60
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| WOOUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -1.3095% | -1.5439% | 0.4519% | 2.965x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| BTCUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.422% | 0.6169% | 0.565% | 1.564x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XLMUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.6565% | 0.7837% | 0.7428% | 0.744x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.4357% | 0.5525% | 0.5201% | 0.743x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AVAXUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.3709% | 0.5307% | 0.4319% | 3.205x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.7342% | 1.0715% | 1.3428% | 1.352x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9857% | 0.3562% | 1.2635% | 1.904x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.724% | 0.868% | 0.8298% | 4.158x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FOLKSUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.5811% | -1.0066% | -1.0708% | 35.79x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| HOMEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6217% | 0.9204% | 0.8179% | 2.305x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SOLUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5532% | 0.6672% | -0.2807% | 8.856x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| UNIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4748% | 0.5753% | 0.5767% | 1.134x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| TAOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3224% | 0.4195% | 0.4176% | 1.623x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5077% | 0.7758% | 0.7204% | 4.443x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GRAMUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4433% | 0.609% | 0.5817% | 0.719x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4469% | 0.4733% | 0.4477% | 0.394x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AMDLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.555% | 0.4911% | -0.2212% | 4.132x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| 1000BONKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4826% | 0.6985% | -0.0818% | 1.06x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| RAVEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8186% | 0.8321% | 0.6936% | 0.53x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PYTHUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4053% | 0.5492% | 0.4129% | 33.954x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| STONKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.478% | 0.8395% | 1.438% | 1.527x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SPXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5875% | 0.9831% | unavailable | 26.34x | 1/0 | OI_HISTORY_UNAVAILABLE |
| XRPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2475% | 0.4306% | 0.4269% | 1.363x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LINKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1989% | 0.4654% | 0.4631% | 1.899x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BCHUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5674% | 0.6401% | 0.5555% | 1.022x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2542% | 0.4671% | 0.4245% | 0.701x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5306% | 0.6756% | 0.952% | 2.453x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ONDOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.348% | 0.5667% | 0.507% | 1.025x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RENDERUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3133% | 0.38% | 0.5713% | 44.807x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| QNTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6197% | 0.6281% | -0.4359% | 0.028x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| PENGUUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4594% | 0.4017% | 0.4709% | 0.733x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3908% | 0.5873% | 0.4786% | 0.254x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5166% | 0.5166% | -0.4764% | 1.99x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MMTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5946% | 0.6944% | 0.5826% | 1.406x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TRXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0758% | 0.2203% | 0.1137% | 1.134x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ELSAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8496% | 1.7911% | 1.249% | 1.858x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SANDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2779% | 0.3476% | 0.3582% | 0.934x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETCUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6076% | 0.4986% | 0.4132% | 0.124x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RUNEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5148% | 0.6048% | -0.206% | 1.775x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| JTOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6196% | 0.3708% | 0.4776% | 0.202x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000BONKUSDT | 25 | GREEN | 13 | No |
| 1000SATSUSDT | 15 | GREEN | 7 | No |
| 1000XECUSDT | 8 | GREEN | 28 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 25 | GREEN | 25 | No |
| ACEUSDT | 20 | GREEN | 30 | No |
| ACTUSDT | 13 | GREEN | 22 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 25 | GREEN | 26 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 25 | GREEN | 13 | No |
| AEVOUSDT | 8 | GREEN | 0 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 25 | RED | 29 | No |
| ALGOUSDT | 25 | RED | 37 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 25 | GREEN | 15 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 25 | GREEN | 22 | No |
| APEUSDT | 13 | GREEN | 8 | No |
| APRUSDT | 25 | GREEN | 18 | No |
| APTUSDT | 25 | GREEN | 29 | No |
| ARBUSDT | 25 | GREEN | 28 | No |
| ARCUSDT | 8 | GREEN | 4 | No |
| ARIAUSDT | 25 | GREEN | 25 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 25 | GREEN | 11 | No |
| ARXUSDT | 25 | GREEN | 17 | No |
| ASTERUSDT | 25 | GREEN | 17 | No |
| ATOMUSDT | 25 | GREEN | 13 | No |
| ATUSDT | 12 | RED | 21 | No |
| AVAXUSDT | 25 | GREEN | 28 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 8 | GREEN | 1 | No |
| BABYUSDT | 15 | RED | 19 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 5 | GREEN | 1 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 25 | RED | 27 | No |
| BEAMUSDT | 22 | GREEN | 15 | No |
| BEATUSDT | 25 | GREEN | 25 | No |
| BERAUSDT | 18 | RED | 9 | No |
| BGBUSDT | 25 | GREEN | 17 | No |
| BIGTIMEUSDT | 18 | RED | 26 | No |
| BILLUSDT | 13 | GREEN | 13 | No |
| BIRBUSDT | 10 | GREEN | 7 | No |
| BLESSUSDT | 25 | RED | 31 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 25 | GREEN | 33 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 19 | RED | 14 | No |
| BSBUSDT | 13 | RED | 20 | No |
| BSVUSDT | 8 | RED | 12 | No |
| BTCUSDT | 25 | GREEN | 35 | Yes |
| BTWUSDT | 25 | GREEN | 31 | No |
| BUSDT | 19 | GREEN | 5 | No |
| CAKEUSDT | 17 | GREEN | 11 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 25 | GREEN | 14 | No |
| CFXUSDT | 10 | GREEN | 7 | No |
| CHIPUSDT | 23 | GREEN | 8 | No |
| CKBUSDT | 13 | RED | 29 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 5 | RED | 28 | No |
| COMPUSDT | 13 | GREEN | 18 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 24 | GREEN | 16 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 5 | RED | 16 | No |
| CRVUSDT | 25 | GREEN | 14 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 25 | GREEN | 18 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHUSDT | 20 | GREEN | 11 | No |
| DEEPUSDT | 8 | RED | 1 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 25 | GREEN | 27 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 5 | RED | 8 | No |
| DOSUSDT | 22 | GREEN | 26 | No |
| DOTUSDT | 25 | GREEN | 10 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 19 | GREEN | 21 | No |
| EIGENUSDT | 22 | RED | 6 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 25 | GREEN | 40 | Yes |
| ENAUSDT | 25 | RED | 30 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 23 | RED | 10 | No |
| ERAUSDT | 25 | GREEN | 31 | No |
| ESPUSDT | 8 | GREEN | 16 | No |
| ETCUSDT | 25 | GREEN | 11 | No |
| ETHFIUSDT | 25 | GREEN | 27 | No |
| ETHUSDT | 25 | GREEN | 30 | No |
| EULUSDT | 13 | GREEN | 8 | No |
| EURUSDUSDT | 14 | GREEN | 8 | No |
| EVAAUSDT | 25 | RED | 31 | No |
| FARTCOINUSDT | 25 | GREEN | 29 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 25 | GREEN | 17 | No |
| FFUSDT | 18 | RED | 29 | No |
| FIGHTUSDT | 13 | GREEN | 31 | No |
| FILUSDT | 25 | GREEN | 24 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 22 | GREEN | 17 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 18 | RED | 11 | No |
| GALAUSDT | 25 | GREEN | 20 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GMXUSDT | 8 | GREEN | 3 | No |
| GPSUSDT | 9 | GREEN | 5 | No |
| GRAMUSDT | 25 | RED | 23 | No |
| GRASSUSDT | 25 | GREEN | 12 | No |
| GRTUSDT | 15 | RED | 10 | No |
| GRVTUSDT | 25 | GREEN | 15 | No |
| GUSDT | 13 | GREEN | 11 | No |
| GWEIUSDT | 25 | GREEN | 3 | No |
| HAEDALUSDT | 5 | RED | 25 | No |
| HBARUSDT | 25 | GREEN | 28 | No |
| HOMEUSDT | 13 | GREEN | 9 | No |
| HOTUSDT | 8 | GREEN | 5 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 22 | RED | 11 | No |
| HUSDT | 20 | GREEN | 9 | No |
| HYPEUSDT | 25 | GREEN | 31 | No |
| ICNTUSDT | 25 | GREEN | 30 | No |
| ICPUSDT | 25 | GREEN | 17 | No |
| IDOLUSDT | 25 | RED | 30 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 25 | RED | 23 | No |
| INJUSDT | 25 | GREEN | 26 | No |
| INXUSDT | 17 | GREEN | 9 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 9 | RED | 14 | No |
| IRYSUSDT | 25 | GREEN | 17 | No |
| JASMYUSDT | 13 | RED | 25 | No |
| JCTUSDT | 25 | GREEN | 37 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JSTUSDT | 4 | RED | 10 | No |
| JTOUSDT | 24 | GREEN | 12 | No |
| JUPUSDT | 25 | GREEN | 20 | No |
| KAIAUSDT | 11 | RED | 10 | No |
| KAITOUSDT | 25 | GREEN | 6 | No |
| KASUSDT | 25 | RED | 22 | No |
| KAVAUSDT | 22 | GREEN | 9 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 22 | GREEN | 20 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 25 | RED | 25 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 25 | RED | 5 | No |
| LINEAUSDT | 5 | GREEN | 12 | No |
| LINKUSDT | 25 | GREEN | 28 | No |
| LISTAUSDT | 20 | GREEN | 10 | No |
| LITUSDT | 25 | GREEN | 24 | No |
| LPTUSDT | 8 | GREEN | 0 | No |
| LSKUSDT | 25 | GREEN | 7 | No |
| LTCUSDT | 25 | GREEN | 32 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 5 | GREEN | 30 | No |
| MAGICUSDT | 21 | GREEN | 22 | No |
| MAGMAUSDT | 23 | RED | 18 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 16 | RED | 20 | No |
| MARSCOINUSDT | 25 | RED | 16 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 24 | GREEN | 8 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 13 | GREEN | 34 | No |
| MERLUSDT | 13 | GREEN | 10 | No |
| METUSDT | 20 | GREEN | 17 | No |
| MEUSDT | 20 | RED | 4 | No |
| MINAUSDT | 8 | GREEN | 7 | No |
| MMTUSDT | 25 | GREEN | 12 | No |
| MONUSDT | 25 | GREEN | 13 | No |
| MOODENGUSDT | 14 | RED | 11 | No |
| MORPHOUSDT | 21 | RED | 14 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 13 | GREEN | 4 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 25 | RED | 10 | No |
| MUSDT | 15 | GREEN | 7 | No |
| MYXUSDT | 24 | RED | 8 | No |
| NAORISUSDT | 25 | GREEN | 9 | No |
| NEARUSDT | 25 | RED | 32 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 13 | GREEN | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 25 | GREEN | 14 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 25 | GREEN | 25 | No |
| ONEUSDT | 13 | RED | 30 | No |
| ONGUSDT | 21 | RED | 9 | No |
| OPGUSDT | 23 | RED | 5 | No |
| OPUSDT | 25 | GREEN | 13 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 25 | GREEN | 9 | No |
| OUSDT | 16 | GREEN | 22 | No |
| PARTIUSDT | 10 | RED | 11 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 25 | GREEN | 14 | No |
| PENGUUSDT | 25 | GREEN | 21 | No |
| PEOPLEUSDT | 24 | GREEN | 16 | No |
| PEPEUSDT | 25 | RED | 30 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 25 | RED | 36 | No |
| PIPPINUSDT | 25 | RED | 16 | No |
| PIUSDT | 25 | GREEN | 13 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 22 | GREEN | 4 | No |
| PNUTUSDT | 12 | RED | 10 | No |
| POLUSDT | 25 | GREEN | 13 | No |
| POLYXUSDT | 8 | GREEN | 4 | No |
| PONSUSDT | 25 | GREEN | 27 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 23 | RED | 32 | No |
| PROMUSDT | 25 | GREEN | 14 | No |
| PROSUSDT | 18 | GREEN | 13 | No |
| PUMPUSDT | 25 | GREEN | 31 | No |
| PYTHUSDT | 25 | GREEN | 15 | No |
| QNTUSDT | 25 | GREEN | 23 | No |
| QUSDT | 19 | RED | 21 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 23 | GREEN | 18 | No |
| RAYUSDT | 25 | GREEN | 12 | No |
| RENDERUSDT | 25 | GREEN | 26 | No |
| RESOLVUSDT | 13 | RED | 11 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 25 | GREEN | 25 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 18 | GREEN | 15 | No |
| SAHARAUSDT | 25 | GREEN | 13 | No |
| SANDUSDT | 25 | GREEN | 26 | No |
| SAPIENUSDT | 9 | RED | 12 | No |
| SEIUSDT | 25 | GREEN | 17 | No |
| SENTUSDT | 13 | GREEN | 20 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 25 | GREEN | 29 | No |
| SIRENUSDT | 17 | RED | 16 | No |
| SKYAIUSDT | 25 | GREEN | 27 | No |
| SKYUSDT | 25 | GREEN | 8 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 25 | GREEN | 32 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 2 | GREEN | 9 | No |
| SPACEUSDT | 22 | GREEN | 17 | No |
| SPKUSDT | 22 | GREEN | 12 | No |
| SPXUSDT | 18 | GREEN | 3 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 15 | GREEN | 11 | No |
| STABLEUSDT | 13 | GREEN | 11 | No |
| STONKUSDT | 16 | GREEN | 27 | No |
| STRKUSDT | 25 | RED | 32 | No |
| STXUSDT | 25 | RED | 13 | No |
| SUIUSDT | 25 | GREEN | 31 | No |
| SUSDT | 13 | GREEN | 10 | No |
| SUSHIUSDT | 13 | GREEN | 6 | No |
| SYNUSDT | 12 | RED | 14 | No |
| TAGUSDT | 13 | RED | 4 | No |
| TAOUSDT | 25 | RED | 28 | No |
| THETAUSDT | 10 | RED | 4 | No |
| TIAUSDT | 25 | GREEN | 25 | No |
| TLMUSDT | 5 | RED | 5 | No |
| TRBUSDT | 19 | GREEN | 5 | No |
| TRIAUSDT | 8 | RED | 15 | No |
| TRUMPUSDT | 25 | GREEN | 28 | No |
| TRXUSDT | 25 | GREEN | 21 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 25 | GREEN | 27 | No |
| UBUSDT | 14 | RED | 8 | No |
| UNITASUSDT | 20 | GREEN | 14 | No |
| UNIUSDT | 25 | RED | 29 | No |
| USDBRLUSDT | 25 | GREEN | 23 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 25 | GREEN | 7 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 13 | GREEN | 25 | No |
| VELVETUSDT | 25 | RED | 24 | No |
| VETUSDT | 13 | RED | 8 | No |
| VIRTUALUSDT | 25 | RED | 12 | No |
| VVVUSDT | 25 | RED | 22 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 25 | GREEN | 23 | No |
| WLDUSDT | 25 | GREEN | 26 | No |
| WLFIUSDT | 25 | GREEN | 17 | No |
| WOOUSDT | 8 | RED | 19 | No |
| WUSDT | 10 | RED | 19 | No |
| XANUSDT | 13 | RED | 17 | No |
| XLMUSDT | 25 | GREEN | 27 | No |
| XMRUSDT | 25 | GREEN | 29 | No |
| XPLUSDT | 25 | GREEN | 32 | No |
| XRPUSDT | 25 | GREEN | 29 | Yes |
| XVGUSDT | 13 | RED | 15 | No |
| ZAMAUSDT | 8 | GREEN | 5 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 25 | GREEN | 30 | No |
| ZENUSDT | 21 | RED | 9 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZETAUSDT | 13 | RED | 25 | No |
| ZKUSDT | 18 | GREEN | 12 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 25 | GREEN | 20 | No |
| 牛来USDT | 25 | GREEN | 4 | No |
| 龙虾USDT | 25 | GREEN | 13 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 3411 |
| $1m–$10m 24h futures turnover | 50 | 4873 |
| $10m–$100m 24h futures turnover | 12 | 2849 |
| $100m+ 24h futures turnover | 6 | 600 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5969; negative outcomes: 17179; flat: 0
- Win rate among scored outcomes: 25.8%
- Gross positive outcomes: 18483.806150 USDT
- Gross negative outcomes: 61700.040909 USDT
- Total estimated net after trading fees: -43216.234759 USDT
- Profit factor (gross gains / gross losses): 0.300
- Average winning outcome: 3.096634 USDT
- Average losing outcome: -3.591597 USDT
- Mean estimated net result: -32.82 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3675 | 846 | 2829 | -34.55 |
| breakout | 2406 | 557 | 1849 | -42.99 |
| ema_volume | 17067 | 4566 | 12501 | -31.02 |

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
