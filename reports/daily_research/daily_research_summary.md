# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-06T23:40:30.792730+00:00
- Session ended UTC: not recorded
- Collector cycles: 218
- Distinct symbols observed: 221
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2621
- Watch-only RSI conditions (no entry): 3398
- Two-snapshot order-book shadow outcomes: 23981
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 6084
- Checks meeting 40+ same-colour candles: 7

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 803
- Breakout-based trend starts found: 12672 (LONG: 5801; SHORT: 6871)
- Average direction-matching candle share in first hour: 32.1%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 803
- Complete trend events with early-window measurements: 12672

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12672 | 45.5% | 6076/12672 (47.9%) | 0.0335% |
| 10 | 12672 | 38.0% | 6176/12672 (48.7%) | 0.0499% |
| 15 | 12672 | 35.6% | 6223/12672 (49.1%) | 0.0480% |
| 20 | 12672 | 34.5% | 6196/12672 (48.9%) | 0.0334% |
| 30 | 12672 | 33.2% | 6288/12672 (49.6%) | 0.0363% |
| 60 | 12672 | 32.1% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 62
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| GUSDT | LONG | 8 / 7 | IGNITION_CANDIDATE | 1.0057% | 0.8734% | 0.6984% | 4.432x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SUIUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.7414% | 0.9328% | 0.793% | 1.857x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.5178% | 0.4312% | 0.4325% | 1.191x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| INJUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.573% | 0.9586% | 0.4143% | 0.853x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SAPIENUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.7486% | 1.4736% | 3.7742% | 0.462x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| APTUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.656% | 1.1175% | 1.2865% | 3.053x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.6144% | 0.4663% | 0.8149% | 0.977x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MORPHOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8339% | 1.5046% | 2.2233% | 1.878x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SANDUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4618% | 0.4261% | 0.4229% | 0.721x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VANAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4707% | 0.8575% | 0.9829% | 5.822x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARCUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6875% | 1.9943% | 2.56% | 3.891x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TAGUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4706% | 1.1848% | 1.0916% | 0.607x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7899% | 0.7129% | 0.827% | 1.502x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| NEARUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7852% | 1.0386% | 1.0137% | 0.58x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6914% | 0.6417% | -0.2453% | 1.457x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| TRUMPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6806% | 1.1531% | 0.7503% | 1.019x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HBARUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1803% | 0.4216% | 0.4083% | 2.831x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LINKUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.524% | 0.524% | 0.6419% | 0.902x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XLMUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.893% | 1.1416% | 1.1616% | 2.856x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AVAXUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5527% | 0.5348% | 0.697% | 1.299x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ONDOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6625% | 0.5293% | 0.4625% | 0.721x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| QNTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8801% | 0.6456% | 0.4776% | 5.483x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETCUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4911% | 0.4482% | 0.4286% | 0.085x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3052% | 0.9987% | 1.9333% | 0.621x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.678% | 0.2045% | 0.1385% | 3.043x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6034% | 1.9638% | 1.4808% | 0.327x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| KAVAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.0874% | 0.6769% | 0.5048% | 0.515x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5463% | 0.5283% | 0.7065% | 4.001x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7585% | 0.7369% | 0.0021% | 4.742x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7224% | 0.9011% | 0.6259% | 1.794x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5146% | 0.5504% | 0.4076% | 1.114x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| UNIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4848% | 0.2801% | 0.2431% | 2.423x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2781% | 0.6255% | 0.048% | 0.086x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5096% | 0.7125% | 0.0624% | 1.355x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.1673% | 2.3622% | 3.0351% | 1.428x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5579% | 0.6876% | 0.6149% | 1.169x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.407% | 0.6692% | 0.6528% | 0.162x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SHIBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5196% | 0.6118% | 0.5667% | 0.581x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MARSCOINUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8877% | 1.5404% | 1.4402% | 0.281x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.149% | 0.5484% | 0.5479% | 0.665x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |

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
| BABYUSDT | 20 | GREEN | 15 | No |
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
| BIRBUSDT | 15 | RED | 11 | No |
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
| CLSUSDT | 17 | RED | 13 | No |
| COAIUSDT | 10 | GREEN | 18 | No |
| COMPUSDT | 15 | GREEN | 18 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 26 | RED | 24 | No |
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
| FLOKIUSDT | 27 | RED | 26 | No |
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
| INFYUSDT | 8 | RED | 18 | No |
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
| JSTUSDT | 9 | RED | 12 | No |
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
| LINEAUSDT | 10 | GREEN | 23 | No |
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
| NEMUSDT | 18 | RED | 17 | No |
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
| PROVEUSDT | 5 | GREEN | 10 | No |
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
| SOONUSDT | 15 | RED | 21 | No |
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
| Under $1m 24h futures turnover | 50 | 4739 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 12 | 1200 |
| $100m+ 24h futures turnover | 6 | 600 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7992; negative outcomes: 15989; flat: 0
- Win rate among scored outcomes: 33.3%
- Gross positive outcomes: 35068.922146 USDT
- Gross negative outcomes: 76182.366316 USDT
- Total estimated net after trading fees: -41113.444170 USDT
- Profit factor (gross gains / gross losses): 0.460
- Average winning outcome: 4.388003 USDT
- Average losing outcome: -4.764674 USDT
- Mean estimated net result: -29.85 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3324 | 1218 | 2106 | -24.15 |
| breakout | 2496 | 665 | 1831 | -44.98 |
| ema_volume | 18161 | 6109 | 12052 | -28.81 |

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
