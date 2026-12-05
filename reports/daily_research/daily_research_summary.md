# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-04T22:30:52.537423+00:00
- Session ended UTC: not recorded
- Collector cycles: 60
- Distinct symbols observed: 297
- Current Bitget turnover-watchlist contracts: 126
- Market observation rows: 17600
- Candidate signals eligible for entry evaluation: 2555
- Watch-only RSI conditions (no entry): 2584
- Two-snapshot order-book shadow outcomes: 24861
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 3594
- Checks meeting 40+ same-colour candles: 2

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 886
- Breakout-based trend starts found: 13914 (LONG: 5822; SHORT: 8092)
- Average direction-matching candle share in first hour: 32.4%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 807
- Complete trend events with early-window measurements: 12675

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12675 | 45.1% | 6517/12675 (51.4%) | 0.0821% |
| 10 | 12675 | 37.5% | 6579/12675 (51.9%) | 0.1037% |
| 15 | 12675 | 34.9% | 6664/12675 (52.6%) | 0.1088% |
| 20 | 12675 | 33.9% | 6549/12675 (51.7%) | 0.0881% |
| 30 | 12675 | 32.7% | 6467/12675 (51.0%) | 0.0611% |
| 60 | 12675 | 31.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 200
- LONG/SHORT ignition candidates (score at least 4/7): 28
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| KAITOUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.5059% | 0.4212% | 0.4939% | 1.865x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FLOKIUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.6593% | 0.3652% | 0.3517% | 4.134x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.5336% | 0.8081% | 0.7227% | 0.509x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ATOMUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7363% | 0.4385% | 0.2248% | 2.869x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RAVEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7783% | 1.0551% | 1.4821% | 2.718x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8941% | 0.8721% | 0.7814% | 3.99x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BIGTIMEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.1286% | 1.4428% | 2.0159% | 1.649x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HBARUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5103% | 0.2878% | 0.2878% | 1.067x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CRVUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.757% | 0.1505% | 0.3474% | 2.109x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7514% | 1.5734% | 2.4426% | 1.907x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RUNEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5068% | 0.3614% | 0.1837% | 1.035x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BILLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1473% | 1.8879% | 5.615% | 6.804x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ADAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6574% | 0.3276% | 0.3411% | 1.671x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XPLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.0701% | 0.8612% | 0.5029% | 1.406x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ASTERUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.586% | 0.4389% | 0.3971% | 1.491x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4824% | 0.1374% | -0.3076% | 1.243x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ZENUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.723% | 0.4389% | -0.3204% | 0.393x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MOVEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1353% | -0.5121% | -0.5507% | 27.139x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| PENDLEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5166% | -0.0719% | -0.2218% | 2.65x | 5/0 | NO_CLEAR_OI_CONFIRMATION |
| PROMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.4849% | 1.5559% | 1.193% | 0.654x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| OPGUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3213% | -0.6405% | -0.72% | 0.312x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| TRUMPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.0071% | 0.61% | -0.7335% | 1.269x | 5/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| QNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1975% | -0.2479% | -0.2092% | 1.619x | 4/1 | NO_CLEAR_OI_CONFIRMATION |
| BCHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3129% | 0.1532% | -0.0499% | 1.43x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MMTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.101% | 0.5071% | 0.8342% | 0.387x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4235% | -1.5585% | 0.3314% | 0.451x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4171% | -0.0519% | -0.2287% | 2.201x | 4/1 | NO_CLEAR_OI_CONFIRMATION |
| CTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1943% | 0.1787% | 2.7136% | 1.521x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| LSKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0952% | -0.5676% | 0.4065% | 0.536x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TRBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4651% | 0.0363% | -1.4643% | 1.302x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| VELVETUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6979% | 0.3023% | 0.2631% | 0.109x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VANAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6178% | 2.8679% | 3.5609% | 5.469x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| GRASSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3648% | -1.3197% | -1.2646% | 2.403x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| APRUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.7375% | 0.5891% | -0.2335% | 0.723x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ALLOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4121% | 0.1203% | -0.5952% | 1.174x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ENSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6166% | 0.2892% | -0.1333% | 1.03x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BERAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1575% | 0.1575% | -0.1183% | 8.171x | 2/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MAGMAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3534% | 0.1364% | 0.1341% | 0.739x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MOVRUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2908% | -1.3114% | -0.9241% | 3.01x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| MANTRAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5257% | 0.4084% | 0.3529% | 0.262x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| EVAAUSDT | SHORT | 2026-11-24 03:44 | 19 | 41 | 0 | 41 / 60 | 68.33% | -1.3488%
| EVAAUSDT | SHORT | 2026-12-04 17:09 | 18 | 41 | 1 | 41 / 60 | 68.33% | 42.2713%
| BEATUSDT | SHORT | 2026-12-04 14:27 | 18 | 41 | 1 | 41 / 60 | 68.33% | 4.7247%
| SKYUSDT | SHORT | 2026-11-23 07:49 | 17 | 40 | 3 | 40 / 60 | 66.67% | 6.3317%
| SOLUSDT | LONG | 2026-11-24 22:04 | 40 | 20 | 0 | 40 / 60 | 66.67% | 0.3963%
| PROSUSDT | LONG | 2026-11-25 06:48 | 40 | 20 | 0 | 40 / 60 | 66.67% | 11.0494%
| ETHUSDT | SHORT | 2026-12-03 23:58 | 19 | 40 | 1 | 40 / 60 | 66.67% | 0.2422%
| PARTIUSDT | SHORT | 2026-12-04 18:10 | 19 | 40 | 1 | 40 / 60 | 66.67% | 19.6536%
| PROMUSDT | LONG | 2026-11-23 14:10 | 39 | 21 | 0 | 39 / 60 | 65.0% | 12.4267%
| PROMUSDT | LONG | 2026-11-23 14:10 | 39 | 21 | 0 | 39 / 60 | 65.0% | 12.4267%
| EVAAUSDT | SHORT | 2026-11-25 01:53 | 20 | 39 | 1 | 39 / 60 | 65.0% | 3.5352%
| PONSUSDT | LONG | 2026-11-25 16:54 | 39 | 21 | 0 | 39 / 60 | 65.0% | 5.3471%
| EVAAUSDT | SHORT | 2026-12-04 19:39 | 21 | 39 | 0 | 39 / 60 | 65.0% | 30.4195%
| CYSUSDT | LONG | 2026-11-23 16:29 | 38 | 22 | 0 | 38 / 60 | 63.33% | 10.4336%
| CYSUSDT | LONG | 2026-11-23 16:29 | 38 | 22 | 0 | 38 / 60 | 63.33% | 10.4336%
| XMRUSDT | LONG | 2026-11-24 03:37 | 38 | 18 | 4 | 38 / 60 | 63.33% | 1.7838%
| LABUSDT | LONG | 2026-11-23 13:56 | 38 | 22 | 0 | 38 / 60 | 63.33% | 4.0981%
| UAIUSDT | LONG | 2026-11-23 13:57 | 38 | 22 | 0 | 38 / 60 | 63.33% | 3.1938%
| INITUSDT | SHORT | 2026-11-25 18:23 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.2657%
| CYSUSDT | LONG | 2026-11-25 01:58 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.6903%
| BTCUSDT | SHORT | 2026-12-04 14:15 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.9979%
| SOLUSDT | SHORT | 2026-12-04 14:36 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.3994%
| HYPEUSDT | SHORT | 2026-12-04 14:38 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.2274%
| HYPEUSDT | LONG | 2026-11-23 08:05 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.6854%
| ENAUSDT | SHORT | 2026-11-23 01:45 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.0189%
| TAOUSDT | SHORT | 2026-11-23 01:07 | 19 | 37 | 4 | 37 / 60 | 61.67% | 0.3284%
| TAOUSDT | SHORT | 2026-11-23 12:21 | 20 | 37 | 3 | 37 / 60 | 61.67% | 0.7265%
| BCHUSDT | LONG | 2026-11-23 14:25 | 37 | 23 | 0 | 37 / 60 | 61.67% | -0.2928%
| PONSUSDT | LONG | 2026-11-23 04:47 | 37 | 23 | 0 | 37 / 60 | 61.67% | 0.1246%
| BTWUSDT | SHORT | 2026-11-23 08:48 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.2253%
| MUBARAKUSDT | LONG | 2026-11-23 07:48 | 37 | 18 | 5 | 37 / 60 | 61.67% | 6.7039%
| TRXUSDT | LONG | 2026-11-23 13:50 | 37 | 21 | 2 | 37 / 60 | 61.67% | 1.037%
| LISTAUSDT | LONG | 2026-11-23 14:02 | 37 | 15 | 8 | 37 / 60 | 61.67% | 10.7115%
| HYPEUSDT | SHORT | 2026-11-24 09:54 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.499%
| EVAAUSDT | SHORT | 2026-11-24 02:34 | 23 | 37 | 0 | 37 / 60 | 61.67% | 13.2311%
| EVAAUSDT | LONG | 2026-11-24 04:48 | 37 | 23 | 0 | 37 / 60 | 61.67% | -1.2676%
| LISTAUSDT | LONG | 2026-11-23 14:02 | 37 | 15 | 8 | 37 / 60 | 61.67% | 10.7115%
| FARTCOINUSDT | LONG | 2026-11-23 13:55 | 37 | 23 | 0 | 37 / 60 | 61.67% | 6.6959%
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
| BTCUSDT | SHORT | 2026-11-23 17:41 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.2298%
| SOLUSDT | SHORT | 2026-11-23 01:47 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.461%
| HYPEUSDT | LONG | 2026-11-23 13:26 | 36 | 24 | 0 | 36 / 60 | 60.0% | 7.9029%
| EVAAUSDT | SHORT | 2026-11-23 15:25 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.4704%
| PROMUSDT | LONG | 2026-11-23 09:56 | 36 | 24 | 0 | 36 / 60 | 60.0% | 20.2309%
| ARIAUSDT | SHORT | 2026-11-23 14:41 | 24 | 36 | 0 | 36 / 60 | 60.0% | 4.8708%
| QNTUSDT | LONG | 2026-11-23 08:08 | 36 | 22 | 2 | 36 / 60 | 60.0% | 2.0614%
| FILUSDT | LONG | 2026-11-23 05:14 | 36 | 20 | 4 | 36 / 60 | 60.0% | 1.3266%
| RENDERUSDT | SHORT | 2026-11-23 15:09 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4643%
| LSKUSDT | LONG | 2026-11-23 13:59 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.6173%
| HBARUSDT | SHORT | 2026-11-23 18:29 | 18 | 36 | 6 | 36 / 60 | 60.0% | 1.3016%
| FLOCKUSDT | SHORT | 2026-11-23 17:41 | 22 | 36 | 2 | 36 / 60 | 60.0% | 9.635%
| BTCUSDT | SHORT | 2026-11-23 17:41 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.2298%
| ETHUSDT | SHORT | 2026-11-24 01:50 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.0024%
| ETHUSDT | LONG | 2026-11-24 04:08 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.3842%
| HYPEUSDT | LONG | 2026-11-23 13:55 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.7575%
| PEPEUSDT | LONG | 2026-11-24 00:19 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.288%
| PEPEUSDT | SHORT | 2026-11-24 02:22 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.3615%
| EVAAUSDT | SHORT | 2026-11-23 15:25 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.4704%
| RENDERUSDT | SHORT | 2026-11-23 15:09 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4643%
| FARTCOINUSDT | SHORT | 2026-11-24 07:35 | 19 | 36 | 5 | 36 / 60 | 60.0% | 1.2365%
| PROSUSDT | LONG | 2026-11-24 11:02 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.4634%
| HBARUSDT | SHORT | 2026-11-23 18:29 | 18 | 36 | 6 | 36 / 60 | 60.0% | 1.3016%
| FLOCKUSDT | SHORT | 2026-11-23 17:41 | 22 | 36 | 2 | 36 / 60 | 60.0% | 9.635%
| LSKUSDT | LONG | 2026-11-23 13:59 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.6173%
| DGAIUSDT | LONG | 2026-11-24 11:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.3522%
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

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 17 | RED | 30 | No |
| 1000SATSUSDT | 7 | RED | 21 | No |
| 1MBABYDOGEUSDT | 5 | RED | 25 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 17 | GREEN | 30 | No |
| ACEUSDT | 12 | RED | 33 | No |
| ACTUSDT | 5 | GREEN | 30 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 17 | RED | 32 | No |
| AEONUSDT | 15 | RED | 21 | No |
| AEROUSDT | 17 | RED | 29 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 17 | RED | 31 | No |
| ALGOUSDT | 17 | GREEN | 33 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 17 | GREEN | 24 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 17 | RED | 23 | No |
| APEUSDT | 5 | GREEN | 23 | No |
| APRUSDT | 17 | RED | 30 | No |
| APTUSDT | 17 | GREEN | 30 | No |
| ARBUSDT | 17 | RED | 31 | No |
| ARIAUSDT | 17 | RED | 35 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 17 | GREEN | 28 | No |
| ARXUSDT | 12 | RED | 15 | No |
| ASTERUSDT | 17 | RED | 31 | No |
| ATOMUSDT | 17 | GREEN | 28 | No |
| ATUSDT | 12 | RED | 21 | No |
| AVAXUSDT | 17 | RED | 32 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 3 | RED | 23 | No |
| BABYUSDT | 15 | RED | 19 | No |
| BANKUSDT | 17 | RED | 28 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 17 | GREEN | 31 | No |
| BEAMUSDT | 14 | RED | 11 | No |
| BEATUSDT | 17 | RED | 33 | No |
| BERAUSDT | 10 | RED | 30 | No |
| BGBUSDT | 17 | RED | 33 | No |
| BIGTIMEUSDT | 10 | RED | 33 | No |
| BILLUSDT | 5 | GREEN | 29 | No |
| BIRBUSDT | 5 | RED | 20 | No |
| BLESSUSDT | 17 | GREEN | 32 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 17 | GREEN | 31 | No |
| BOMEUSDT | 17 | RED | 31 | No |
| BREVUSDT | 16 | RED | 27 | No |
| BRUSDT | 11 | RED | 32 | No |
| BSBUSDT | 5 | RED | 28 | No |
| BTCUSDT | 17 | RED | 38 | Yes |
| BTWUSDT | 17 | RED | 35 | No |
| BUSDT | 11 | GREEN | 24 | No |
| CAKEUSDT | 9 | GREEN | 30 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 13 | RED | 15 | No |
| CFXUSDT | 5 | RED | 24 | No |
| CHIPUSDT | 17 | RED | 24 | No |
| CKBUSDT | 5 | GREEN | 29 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 5 | RED | 28 | No |
| COMPUSDT | 5 | GREEN | 36 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 16 | RED | 31 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 5 | RED | 16 | No |
| CRVUSDT | 17 | RED | 31 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 17 | GREEN | 32 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 17 | RED | 28 | No |
| DASHUSDT | 12 | GREEN | 27 | No |
| DEXEUSDT | 17 | RED | 28 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 17 | RED | 32 | No |
| DOGSUSDT | 5 | RED | 30 | No |
| DOODUSDT | 5 | RED | 8 | No |
| DOSUSDT | 17 | RED | 32 | No |
| DOTUSDT | 17 | RED | 29 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 11 | GREEN | 26 | No |
| EIGENUSDT | 14 | GREEN | 24 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 17 | RED | 29 | No |
| ENAUSDT | 17 | RED | 32 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 15 | GREEN | 26 | No |
| ERAUSDT | 17 | RED | 29 | No |
| ETCUSDT | 17 | RED | 34 | No |
| ETHFIUSDT | 17 | GREEN | 30 | No |
| ETHUSDT | 17 | RED | 31 | No |
| EULUSDT | 5 | RED | 24 | No |
| EURUSDUSDT | 1 | GREEN | 4 | No |
| EVAAUSDT | 17 | GREEN | 32 | No |
| FARTCOINUSDT | 17 | RED | 33 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 17 | RED | 30 | No |
| FFUSDT | 9 | RED | 18 | No |
| FIGHTUSDT | 5 | GREEN | 30 | No |
| FILUSDT | 17 | GREEN | 30 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 17 | RED | 31 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 10 | RED | 25 | No |
| GALAUSDT | 17 | RED | 30 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GPSUSDT | 9 | GREEN | 5 | No |
| GRAMUSDT | 17 | RED | 32 | No |
| GRASSUSDT | 17 | RED | 27 | No |
| GRTUSDT | 5 | RED | 7 | No |
| GRVTUSDT | 12 | GREEN | 6 | No |
| GWEIUSDT | 12 | RED | 5 | No |
| HAEDALUSDT | 5 | RED | 25 | No |
| HBARUSDT | 17 | RED | 32 | No |
| HOMEUSDT | 5 | RED | 28 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 17 | RED | 28 | No |
| HUSDT | 15 | RED | 26 | No |
| HYPEUSDT | 17 | RED | 34 | No |
| ICNTUSDT | 17 | RED | 28 | No |
| ICPUSDT | 17 | RED | 31 | No |
| IDOLUSDT | 17 | RED | 31 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 17 | RED | 31 | No |
| INJUSDT | 17 | RED | 32 | No |
| INXUSDT | 12 | GREEN | 15 | No |
| IOSTUSDT | 15 | RED | 27 | No |
| IRYSUSDT | 17 | GREEN | 27 | No |
| JASMYUSDT | 5 | RED | 29 | No |
| JCTUSDT | 17 | RED | 35 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JTOUSDT | 16 | GREEN | 28 | No |
| JUPUSDT | 17 | GREEN | 30 | No |
| KAIAUSDT | 6 | RED | 29 | No |
| KAITOUSDT | 17 | RED | 29 | No |
| KASUSDT | 17 | GREEN | 29 | No |
| KAVAUSDT | 9 | RED | 12 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 17 | GREEN | 29 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 17 | RED | 34 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 17 | RED | 29 | No |
| LINKUSDT | 17 | GREEN | 30 | No |
| LISTAUSDT | 12 | GREEN | 35 | No |
| LITUSDT | 17 | GREEN | 29 | No |
| LSKUSDT | 17 | GREEN | 28 | No |
| LTCUSDT | 17 | RED | 31 | No |
| LUNCUSDT | 17 | RED | 25 | No |
| LYNUSDT | 5 | GREEN | 30 | No |
| MAGICUSDT | 11 | GREEN | 14 | No |
| MAGMAUSDT | 15 | RED | 32 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 11 | RED | 33 | No |
| MARSCOINUSDT | 17 | RED | 32 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 17 | RED | 26 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 5 | RED | 32 | No |
| METUSDT | 12 | RED | 27 | No |
| MEUSDT | 15 | RED | 30 | No |
| MMTUSDT | 17 | RED | 31 | No |
| MONUSDT | 17 | RED | 27 | No |
| MOODENGUSDT | 9 | GREEN | 27 | No |
| MORPHOUSDT | 13 | RED | 28 | No |
| MOVEUSDT | 9 | RED | 28 | No |
| MOVRUSDT | 8 | RED | 29 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 17 | RED | 31 | No |
| MUSDT | 2 | RED | 12 | No |
| MYXUSDT | 16 | RED | 31 | No |
| NAORISUSDT | 17 | RED | 28 | No |
| NEARUSDT | 17 | RED | 31 | No |
| NEMUSDT | 13 | GREEN | 4 | No |
| NIGHTUSDT | 17 | RED | 30 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 17 | RED | 31 | No |
| ONEUSDT | 13 | RED | 30 | No |
| ONGUSDT | 16 | RED | 28 | No |
| OPGUSDT | 15 | RED | 21 | No |
| OPUSDT | 17 | RED | 29 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 17 | RED | 31 | No |
| OUSDT | 8 | RED | 27 | No |
| PARTIUSDT | 5 | RED | 33 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 17 | RED | 31 | No |
| PENGUUSDT | 17 | RED | 28 | No |
| PEOPLEUSDT | 16 | RED | 30 | No |
| PEPEUSDT | 17 | GREEN | 30 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 17 | RED | 33 | No |
| PIPPINUSDT | 17 | RED | 24 | No |
| PIUSDT | 17 | RED | 30 | No |
| PIXELUSDT | 1 | GREEN | 22 | No |
| PLUMEUSDT | 17 | GREEN | 24 | No |
| PNUTUSDT | 9 | RED | 21 | No |
| POLUSDT | 17 | RED | 30 | No |
| PONSUSDT | 17 | RED | 35 | No |
| POPCATUSDT | 7 | GREEN | 30 | No |
| POWERUSDT | 15 | GREEN | 16 | No |
| PROMUSDT | 17 | RED | 25 | No |
| PROSUSDT | 12 | RED | 31 | No |
| PUMPUSDT | 17 | RED | 31 | No |
| PYTHUSDT | 17 | GREEN | 29 | No |
| QNTUSDT | 17 | GREEN | 30 | No |
| QUSDT | 14 | RED | 30 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 15 | RED | 30 | No |
| RAYUSDT | 17 | RED | 30 | No |
| RENDERUSDT | 17 | RED | 31 | No |
| RESOLVUSDT | 5 | GREEN | 28 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 17 | RED | 31 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 10 | RED | 29 | No |
| SAHARAUSDT | 17 | RED | 29 | No |
| SANDUSDT | 17 | RED | 29 | No |
| SAPIENUSDT | 9 | RED | 12 | No |
| SEIUSDT | 17 | RED | 33 | No |
| SENTUSDT | 5 | GREEN | 13 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 17 | RED | 31 | No |
| SIRENUSDT | 9 | GREEN | 29 | No |
| SKYAIUSDT | 17 | RED | 30 | No |
| SKYUSDT | 17 | RED | 21 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SOLUSDT | 17 | GREEN | 32 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 2 | GREEN | 9 | No |
| SPACEUSDT | 14 | RED | 33 | No |
| SPKUSDT | 14 | RED | 31 | No |
| SPXUSDT | 5 | GREEN | 7 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 7 | RED | 32 | No |
| STABLEUSDT | 5 | RED | 31 | No |
| STONKUSDT | 8 | GREEN | 33 | No |
| STRKUSDT | 17 | GREEN | 32 | No |
| STXUSDT | 17 | GREEN | 25 | No |
| SUIUSDT | 17 | RED | 31 | No |
| SUSDT | 5 | RED | 27 | No |
| SUSHIUSDT | 5 | RED | 25 | No |
| SYNUSDT | 7 | RED | 27 | No |
| TAGUSDT | 5 | RED | 27 | No |
| TAOUSDT | 17 | RED | 32 | No |
| THETAUSDT | 5 | GREEN | 12 | No |
| TIAUSDT | 17 | RED | 31 | No |
| TRBUSDT | 11 | RED | 28 | No |
| TRUMPUSDT | 17 | RED | 32 | No |
| TRXUSDT | 17 | GREEN | 28 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 16 | RED | 27 | No |
| UAIUSDT | 17 | GREEN | 29 | No |
| UBUSDT | 10 | RED | 26 | No |
| UNITASUSDT | 12 | RED | 18 | No |
| UNIUSDT | 17 | RED | 31 | No |
| USDBRLUSDT | 17 | GREEN | 12 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 17 | GREEN | 31 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 5 | GREEN | 30 | No |
| VELVETUSDT | 17 | RED | 29 | No |
| VETUSDT | 5 | GREEN | 22 | No |
| VIRTUALUSDT | 17 | RED | 32 | No |
| VVVUSDT | 17 | GREEN | 29 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 17 | RED | 31 | No |
| WLDUSDT | 17 | GREEN | 29 | No |
| WLFIUSDT | 17 | RED | 32 | No |
| WUSDT | 5 | RED | 28 | No |
| XANUSDT | 5 | RED | 36 | No |
| XLMUSDT | 17 | RED | 31 | No |
| XMRUSDT | 17 | RED | 35 | No |
| XPLUSDT | 17 | RED | 36 | No |
| XRPUSDT | 17 | RED | 36 | Yes |
| XVGUSDT | 5 | GREEN | 14 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 17 | RED | 34 | No |
| ZENUSDT | 13 | RED | 25 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZKUSDT | 10 | RED | 28 | No |
| ZROUSDT | 17 | RED | 32 | No |
| 牛来USDT | 17 | RED | 27 | No |
| 龙虾USDT | 17 | RED | 38 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 3256 |
| $1m–$10m 24h futures turnover | 50 | 3457 |
| $10m–$100m 24h futures turnover | 20 | 1432 |
| $100m+ 24h futures turnover | 6 | 440 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 8378; negative outcomes: 16483; flat: 0
- Win rate among scored outcomes: 33.7%
- Gross positive outcomes: 100370.426497 USDT
- Gross negative outcomes: 142683.742259 USDT
- Total estimated net after trading fees: -42313.315762 USDT
- Profit factor (gross gains / gross losses): 0.703
- Average winning outcome: 11.980237 USDT
- Average losing outcome: -8.656418 USDT
- Mean estimated net result: -29.02 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 4557 | 1522 | 3035 | 6.06 |
| breakout | 2229 | 854 | 1375 | -17.81 |
| ema_volume | 18075 | 6002 | 12073 | -39.25 |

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
