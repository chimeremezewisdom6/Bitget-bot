# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-06T23:40:30.792730+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 220
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2473
- Watch-only RSI conditions (no entry): 4253
- Two-snapshot order-book shadow outcomes: 23274
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 5305
- Checks meeting 40+ same-colour candles: 4

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 802
- Breakout-based trend starts found: 12660 (LONG: 5740; SHORT: 6920)
- Average direction-matching candle share in first hour: 32.7%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 802
- Complete trend events with early-window measurements: 12660

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12660 | 45.9% | 6075/12660 (48.0%) | 0.0313% |
| 10 | 12660 | 38.5% | 6169/12660 (48.7%) | 0.0491% |
| 15 | 12660 | 36.1% | 6224/12660 (49.2%) | 0.0485% |
| 20 | 12660 | 35.0% | 6215/12660 (49.1%) | 0.0369% |
| 30 | 12660 | 33.8% | 6316/12660 (49.9%) | 0.0419% |
| 60 | 12660 | 32.7% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 7
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| XVGUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -4.2886% | -5.0% | -5.3609% | 3.125x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| TRXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.0531% | 0.0911% | 0.1033% | 3.53x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ELSAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7367% | 0.8351% | 1.2327% | 3.756x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| BEATUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4143% | -0.2593% | 0.6403% | 8.601x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| JASMYUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7073% | -0.7742% | -1.6123% | 0.014x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| NIGHTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2875% | 0.4875% | 0.4535% | 0.056x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| POWERUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -3.1382% | -10.1748% | -11.6906% | 1.808x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| MORPHOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.734% | -1.6621% | -1.3895% | 0.505x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| WOOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1189% | -2.0979% | 0.5072% | 0.808x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| EIGENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4511% | -0.7496% | -0.3496% | 2.56x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| RESOLVUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3021% | -0.6024% | -1.0639% | 2.006x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| IRYSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3292% | -0.9002% | 0.7527% | 0.2x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VELVETUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0585% | -0.2628% | -0.4838% | 0.333x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ADAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3897% | 0.1555% | 0.1582% | 1.039x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.3537% | -3.1435% | -3.2602% | 3.124x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| BTWUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1044% | -0.4718% | -0.556% | 1.639x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| UAIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4386% | -1.3043% | -1.1097% | 0.461x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| BLESSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1225% | -1.1119% | -1.9483% | 0.099x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| VVVUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3519% | -1.1982% | -0.5619% | 0.656x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| RAYUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3239% | -0.3965% | -1.6348% | 4.276x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| STXUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.1946% | -0.34% | -0.2279% | 0.007x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ACTUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.2483% | 0.277% | 0.103% | 0.523x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VANAUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | -0.1645% | -0.0987% | -0.4871% | 0.768x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| 1000BONKUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.1074% | 0.0536% | 0.1652% | 3.552x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MARSCOINUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.1828% | -1.355% | -1.3766% | 1.442x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| AMDLUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.1299% | -0.1645% | 1.7975% | 0.005x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| OPUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.1527% | -0.1522% | -0.1565% | 2.37x | 1/0 | NO_CLEAR_OI_CONFIRMATION |
| SKYAIUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.104% | -1.4706% | -1.5148% | 0.672x | 3/1 | NO_CLEAR_OI_CONFIRMATION |
| ESPUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.4318% | -0.6727% | 3.9052% | 1.484x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| 龙虾USDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.1015% | -1.5879% | -1.2909% | 0.003x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| LABUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.8069% | -1.5023% | -1.3673% | 0.847x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ETCUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | 0.0% | -0.2165% | -0.3687% | 9.859x | 2/1 | NO_CLEAR_OI_CONFIRMATION |
| ACEUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.1387% | -0.1383% | 0.3374% | 0.691x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ENSUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.141% | -0.3519% | -0.4203% | 0.028x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| ARUSDT | SHORT | 2 / 7 | NO_STRONG_IGNITION | -0.1066% | -0.3721% | -0.4291% | 0.45x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| APRUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.2917% | -0.1935% | -0.0135% | 4.534x | 2/1 | NO_CLEAR_OI_CONFIRMATION |
| MONUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.6766% | 0.0% | 0.4046% | 0.04x | 2/0 | NO_CLEAR_OI_CONFIRMATION |
| STONKUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.6212% | 0.0398% | 1.2835% | 0.952x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | -0.1734% | -0.4096% | -0.1925% | 2.836x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| MAGMAUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.2462% | 0.3589% | 0.2144% | 0.011x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000BONKUSDT | 24 | GREEN | 11 | No |
| 1000SATSUSDT | 14 | GREEN | 5 | No |
| 1000XECUSDT | 7 | GREEN | 28 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 24 | RED | 26 | No |
| ACEUSDT | 19 | GREEN | 29 | No |
| ACTUSDT | 12 | GREEN | 20 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 24 | GREEN | 25 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 24 | GREEN | 13 | No |
| AEVOUSDT | 7 | GREEN | 1 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 24 | GREEN | 30 | No |
| ALGOUSDT | 24 | RED | 39 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 24 | GREEN | 13 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 24 | GREEN | 20 | No |
| APEUSDT | 12 | RED | 8 | No |
| APRUSDT | 24 | GREEN | 17 | No |
| APTUSDT | 24 | GREEN | 27 | No |
| ARBUSDT | 24 | RED | 27 | No |
| ARCUSDT | 7 | GREEN | 4 | No |
| ARIAUSDT | 24 | RED | 23 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 24 | GREEN | 10 | No |
| ARXUSDT | 24 | GREEN | 18 | No |
| ASTERUSDT | 24 | GREEN | 17 | No |
| ATOMUSDT | 24 | GREEN | 12 | No |
| ATUSDT | 12 | RED | 21 | No |
| AVAXUSDT | 24 | RED | 26 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 7 | GREEN | 1 | No |
| BABYUSDT | 15 | RED | 19 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 5 | GREEN | 1 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 24 | RED | 31 | No |
| BEAMUSDT | 21 | GREEN | 15 | No |
| BEATUSDT | 24 | GREEN | 21 | No |
| BERAUSDT | 17 | RED | 9 | No |
| BGBUSDT | 24 | GREEN | 15 | No |
| BIGTIMEUSDT | 17 | RED | 25 | No |
| BILLUSDT | 12 | GREEN | 13 | No |
| BIRBUSDT | 10 | GREEN | 7 | No |
| BLESSUSDT | 24 | RED | 28 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 24 | GREEN | 31 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 18 | RED | 13 | No |
| BSBUSDT | 12 | RED | 21 | No |
| BSVUSDT | 7 | RED | 12 | No |
| BTCUSDT | 24 | GREEN | 33 | Yes |
| BTWUSDT | 24 | RED | 31 | No |
| BUSDT | 18 | RED | 6 | No |
| CAKEUSDT | 16 | GREEN | 11 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 24 | GREEN | 14 | No |
| CFXUSDT | 10 | GREEN | 7 | No |
| CHIPUSDT | 22 | RED | 10 | No |
| CKBUSDT | 12 | RED | 29 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 5 | RED | 28 | No |
| COMPUSDT | 12 | GREEN | 17 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 23 | GREEN | 16 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 5 | RED | 16 | No |
| CRVUSDT | 24 | GREEN | 13 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 24 | GREEN | 20 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHUSDT | 19 | GREEN | 10 | No |
| DEEPUSDT | 7 | GREEN | 0 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 24 | GREEN | 27 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 5 | RED | 8 | No |
| DOSUSDT | 22 | GREEN | 26 | No |
| DOTUSDT | 24 | GREEN | 9 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 18 | GREEN | 19 | No |
| EIGENUSDT | 21 | RED | 6 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 24 | GREEN | 42 | Yes |
| ENAUSDT | 24 | GREEN | 29 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 22 | RED | 10 | No |
| ERAUSDT | 24 | GREEN | 32 | No |
| ESPUSDT | 7 | GREEN | 14 | No |
| ETCUSDT | 24 | GREEN | 10 | No |
| ETHFIUSDT | 24 | GREEN | 25 | No |
| ETHUSDT | 24 | RED | 32 | No |
| EULUSDT | 12 | RED | 8 | No |
| EURUSDUSDT | 13 | GREEN | 8 | No |
| EVAAUSDT | 24 | RED | 32 | No |
| FARTCOINUSDT | 24 | GREEN | 29 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 24 | GREEN | 17 | No |
| FFUSDT | 17 | RED | 30 | No |
| FIGHTUSDT | 12 | GREEN | 30 | No |
| FILUSDT | 24 | GREEN | 23 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 22 | GREEN | 17 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 17 | RED | 10 | No |
| GALAUSDT | 24 | GREEN | 19 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GMXUSDT | 7 | GREEN | 3 | No |
| GPSUSDT | 9 | GREEN | 5 | No |
| GRAMUSDT | 24 | RED | 22 | No |
| GRASSUSDT | 24 | GREEN | 11 | No |
| GRTUSDT | 15 | RED | 10 | No |
| GRVTUSDT | 24 | GREEN | 14 | No |
| GUSDT | 12 | GREEN | 10 | No |
| GWEIUSDT | 24 | GREEN | 4 | No |
| HAEDALUSDT | 5 | RED | 25 | No |
| HBARUSDT | 24 | GREEN | 29 | No |
| HOMEUSDT | 12 | GREEN | 7 | No |
| HOTUSDT | 7 | GREEN | 5 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 22 | RED | 11 | No |
| HUSDT | 20 | GREEN | 9 | No |
| HYPEUSDT | 24 | RED | 32 | No |
| ICNTUSDT | 24 | GREEN | 30 | No |
| ICPUSDT | 24 | RED | 19 | No |
| IDOLUSDT | 24 | RED | 32 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 24 | RED | 23 | No |
| INJUSDT | 24 | GREEN | 26 | No |
| INXUSDT | 17 | GREEN | 9 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 8 | RED | 15 | No |
| IRYSUSDT | 24 | RED | 18 | No |
| JASMYUSDT | 12 | RED | 26 | No |
| JCTUSDT | 24 | GREEN | 37 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JSTUSDT | 4 | RED | 10 | No |
| JTOUSDT | 23 | GREEN | 11 | No |
| JUPUSDT | 24 | GREEN | 21 | No |
| KAIAUSDT | 11 | RED | 10 | No |
| KAITOUSDT | 24 | GREEN | 5 | No |
| KASUSDT | 24 | RED | 23 | No |
| KAVAUSDT | 21 | GREEN | 9 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 22 | GREEN | 20 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 24 | RED | 25 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 24 | RED | 5 | No |
| LINEAUSDT | 5 | GREEN | 12 | No |
| LINKUSDT | 24 | GREEN | 27 | No |
| LISTAUSDT | 19 | GREEN | 11 | No |
| LITUSDT | 24 | GREEN | 20 | No |
| LPTUSDT | 7 | RED | 1 | No |
| LSKUSDT | 24 | GREEN | 7 | No |
| LTCUSDT | 24 | GREEN | 29 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 5 | GREEN | 30 | No |
| MAGICUSDT | 21 | GREEN | 22 | No |
| MAGMAUSDT | 22 | RED | 17 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 16 | RED | 20 | No |
| MARSCOINUSDT | 24 | RED | 16 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 24 | GREEN | 8 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 12 | GREEN | 32 | No |
| MERLUSDT | 12 | GREEN | 7 | No |
| METUSDT | 19 | GREEN | 16 | No |
| MEUSDT | 20 | RED | 4 | No |
| MINAUSDT | 7 | GREEN | 5 | No |
| MMTUSDT | 24 | GREEN | 12 | No |
| MONUSDT | 24 | GREEN | 11 | No |
| MOODENGUSDT | 14 | RED | 11 | No |
| MORPHOUSDT | 20 | RED | 12 | No |
| MOVEUSDT | 11 | RED | 18 | No |
| MOVRUSDT | 13 | GREEN | 4 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 24 | GREEN | 10 | No |
| MUSDT | 14 | GREEN | 8 | No |
| MYXUSDT | 23 | RED | 7 | No |
| NAORISUSDT | 24 | GREEN | 10 | No |
| NEARUSDT | 24 | RED | 33 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 13 | GREEN | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 24 | GREEN | 15 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 24 | GREEN | 22 | No |
| ONEUSDT | 13 | RED | 30 | No |
| ONGUSDT | 21 | RED | 9 | No |
| OPGUSDT | 22 | GREEN | 4 | No |
| OPUSDT | 24 | RED | 12 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 24 | GREEN | 6 | No |
| OUSDT | 15 | RED | 23 | No |
| PARTIUSDT | 10 | RED | 11 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 24 | GREEN | 14 | No |
| PENGUUSDT | 24 | GREEN | 20 | No |
| PEOPLEUSDT | 23 | GREEN | 14 | No |
| PEPEUSDT | 24 | RED | 33 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 24 | RED | 38 | No |
| PIPPINUSDT | 24 | RED | 15 | No |
| PIUSDT | 24 | GREEN | 11 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 22 | GREEN | 4 | No |
| PNUTUSDT | 12 | RED | 10 | No |
| POLUSDT | 24 | GREEN | 13 | No |
| POLYXUSDT | 7 | GREEN | 5 | No |
| PONSUSDT | 24 | GREEN | 28 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 22 | RED | 33 | No |
| PROMUSDT | 24 | RED | 14 | No |
| PROSUSDT | 18 | GREEN | 13 | No |
| PUMPUSDT | 24 | GREEN | 30 | No |
| PYTHUSDT | 24 | RED | 12 | No |
| QNTUSDT | 24 | GREEN | 21 | No |
| QUSDT | 19 | RED | 21 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 22 | GREEN | 17 | No |
| RAYUSDT | 24 | RED | 13 | No |
| RENDERUSDT | 24 | GREEN | 22 | No |
| RESOLVUSDT | 12 | RED | 11 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 24 | GREEN | 23 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 17 | GREEN | 12 | No |
| SAHARAUSDT | 24 | GREEN | 11 | No |
| SANDUSDT | 24 | RED | 26 | No |
| SAPIENUSDT | 9 | RED | 12 | No |
| SEIUSDT | 24 | GREEN | 15 | No |
| SENTUSDT | 12 | GREEN | 18 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 24 | GREEN | 27 | No |
| SIRENUSDT | 16 | RED | 15 | No |
| SKYAIUSDT | 24 | GREEN | 27 | No |
| SKYUSDT | 24 | GREEN | 8 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 24 | GREEN | 31 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 2 | GREEN | 9 | No |
| SPACEUSDT | 21 | GREEN | 17 | No |
| SPKUSDT | 21 | GREEN | 12 | No |
| SPXUSDT | 17 | GREEN | 3 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 14 | RED | 10 | No |
| STABLEUSDT | 12 | GREEN | 11 | No |
| STONKUSDT | 15 | GREEN | 24 | No |
| STRKUSDT | 24 | RED | 33 | No |
| STXUSDT | 24 | RED | 15 | No |
| SUIUSDT | 24 | GREEN | 30 | No |
| SUSDT | 12 | GREEN | 8 | No |
| SUSHIUSDT | 12 | GREEN | 7 | No |
| SYNUSDT | 12 | RED | 14 | No |
| TAGUSDT | 12 | GREEN | 5 | No |
| TAOUSDT | 24 | RED | 30 | No |
| THETAUSDT | 10 | RED | 4 | No |
| TIAUSDT | 24 | GREEN | 22 | No |
| TLMUSDT | 5 | RED | 5 | No |
| TRBUSDT | 18 | RED | 6 | No |
| TRIAUSDT | 7 | RED | 16 | No |
| TRUMPUSDT | 24 | GREEN | 29 | No |
| TRXUSDT | 24 | GREEN | 18 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 24 | GREEN | 25 | No |
| UBUSDT | 14 | RED | 8 | No |
| UNITASUSDT | 19 | GREEN | 14 | No |
| UNIUSDT | 24 | RED | 29 | No |
| USDBRLUSDT | 24 | GREEN | 21 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 24 | GREEN | 7 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 12 | GREEN | 26 | No |
| VELVETUSDT | 24 | RED | 24 | No |
| VETUSDT | 12 | RED | 7 | No |
| VIRTUALUSDT | 24 | RED | 13 | No |
| VVVUSDT | 24 | RED | 27 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 24 | GREEN | 23 | No |
| WLDUSDT | 24 | GREEN | 26 | No |
| WLFIUSDT | 24 | GREEN | 17 | No |
| WOOUSDT | 7 | RED | 18 | No |
| WUSDT | 10 | RED | 19 | No |
| XANUSDT | 12 | RED | 18 | No |
| XLMUSDT | 24 | RED | 30 | No |
| XMRUSDT | 24 | GREEN | 25 | No |
| XPLUSDT | 24 | GREEN | 30 | No |
| XRPUSDT | 24 | RED | 30 | Yes |
| XVGUSDT | 12 | RED | 13 | No |
| ZAMAUSDT | 7 | GREEN | 6 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 24 | RED | 34 | No |
| ZENUSDT | 20 | RED | 9 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZETAUSDT | 12 | RED | 26 | No |
| ZKUSDT | 17 | GREEN | 11 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 24 | GREEN | 21 | No |
| 牛来USDT | 24 | GREEN | 5 | No |
| 龙虾USDT | 24 | GREEN | 12 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 3399 |
| $1m–$10m 24h futures turnover | 50 | 4872 |
| $10m–$100m 24h futures turnover | 12 | 2866 |
| $100m+ 24h futures turnover | 6 | 600 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6083; negative outcomes: 17191; flat: 0
- Win rate among scored outcomes: 26.1%
- Gross positive outcomes: 18664.708389 USDT
- Gross negative outcomes: 61795.818861 USDT
- Total estimated net after trading fees: -43131.110472 USDT
- Profit factor (gross gains / gross losses): 0.302
- Average winning outcome: 3.068339 USDT
- Average losing outcome: -3.594661 USDT
- Mean estimated net result: -32.57 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3726 | 891 | 2835 | -33.65 |
| breakout | 2400 | 554 | 1846 | -43.48 |
| ema_volume | 17148 | 4638 | 12510 | -30.81 |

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
