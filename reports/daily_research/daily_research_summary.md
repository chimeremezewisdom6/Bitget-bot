# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-25T22:25:33.586390+00:00
- Session ended UTC: not recorded
- Collector cycles: 237
- Distinct symbols observed: 223
- Current Bitget turnover-watchlist contracts: 115
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2499
- Watch-only RSI conditions (no entry): 5627
- Two-snapshot order-book shadow outcomes: 21874
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 21

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 816
- Breakout-based trend starts found: 12693 (LONG: 6563; SHORT: 6130)
- Average direction-matching candle share in first hour: 24.2%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 816
- Complete trend events with early-window measurements: 12693

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12693 | 38.7% | 5978/12693 (47.1%) | -0.0056% |
| 10 | 12693 | 30.6% | 6062/12693 (47.8%) | 0.0107% |
| 15 | 12693 | 28.1% | 6059/12693 (47.7%) | 0.0103% |
| 20 | 12693 | 26.8% | 5944/12693 (46.8%) | -0.0004% |
| 30 | 12693 | 25.5% | 5913/12693 (46.6%) | 0.0074% |
| 60 | 12693 | 24.2% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 58
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| CYSUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7802% | 0.7802% | 0.7113% | 5.994x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2311% | 0.2311% | 0.2558% | 8.522x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ROBOUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.813% | -1.0046% | 1.2198% | 6.786x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SPKUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9377% | 0.8701% | 0.8078% | 77.03x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CATIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.955% | 2.2156% | 2.6372% | 3.517x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.277% | 0.3989% | 0.5043% | 5.057x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DIAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.0253% | 1.0253% | 1.2842% | 2.027x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ETCUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3684% | 0.3684% | 0.278% | 3.06x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.275% | 0.413% | 0.4107% | 0.656x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3768% | 0.4059% | 0.406% | 3.63x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| EGLDUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2858% | 0.2449% | 0.259% | 1.573x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CKBUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3152% | -0.5503% | -0.5999% | 57.966x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| BTCUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2079% | 0.2337% | 0.1928% | 4.344x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1901% | 0.2492% | -0.0539% | 2.759x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ZECUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1516% | 0.3875% | -0.1427% | 1.752x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| XRPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1868% | 0.2242% | 0.2655% | 3.392x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2038% | 0.2103% | 0.1882% | 4.001x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CAPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1018% | 0.3992% | 0.3114% | 0.066x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| INJUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4287% | 0.4483% | 0.3523% | 0.369x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4592% | -0.9553% | -1.166% | 2.166x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| DOTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3717% | 0.3717% | 0.4065% | 6.118x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2478% | 0.6323% | 1.2568% | 33.195x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SHIBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3162% | 0.3479% | 0.4151% | 2.501x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2381% | 0.4773% | 0.5952% | 1.17x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| OPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2206% | 0.2206% | 0.2117% | 2.183x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WIFUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3565% | 0.2671% | 0.2679% | 0.332x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2452% | 0.1838% | 0.1216% | 3.966x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RENDERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1867% | 0.2951% | -0.135% | 8.881x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| VETUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1835% | 0.3907% | 0.117% | 1.562x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000BONKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4126% | 0.4126% | unavailable | 4.218x | 2/1 | OI_HISTORY_UNAVAILABLE |
| MARSCOINUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3433% | 0.3433% | -0.805% | 26.352x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| QNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1944% | 0.1775% | 0.1805% | 3.042x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3164% | 0.3799% | 0.22% | 17.144x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| STXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2198% | 0.2749% | 0.2704% | 3.961x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PYTHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1238% | 0.0742% | 0.7444% | 2.779x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| DASHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2677% | 0.3013% | -0.0076% | 4.368x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| RUNEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2938% | 0.0838% | 0.2902% | 2.179x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TNSRUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.3585% | -1.9505% | -0.9807% | 1.222x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| GRASSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1336% | 0.5499% | 0.5995% | 0.642x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MORPHOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2087% | 0.4628% | 0.5914% | 0.033x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| SKYAIUSDT | LONG | 2026-12-25 02:00 | 42 | 18 | 0 | 42 / 60 | 70.0% | 20.0709%
| BTCUSDT | SHORT | 2026-12-22 23:29 | 19 | 41 | 0 | 41 / 60 | 68.33% | 1.2671%
| CAPUSDT | LONG | 2026-12-24 18:09 | 40 | 18 | 2 | 40 / 60 | 66.67% | 2.4931%
| USELESSUSDT | LONG | 2026-12-25 17:59 | 40 | 17 | 3 | 40 / 60 | 66.67% | 6.2795%
| ETHUSDT | SHORT | 2026-12-22 23:39 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.2637%
| HYPEUSDT | SHORT | 2026-12-23 00:05 | 20 | 39 | 1 | 39 / 60 | 65.0% | 1.2704%
| SKYAIUSDT | SHORT | 2026-12-23 05:04 | 21 | 39 | 0 | 39 / 60 | 65.0% | 4.5281%
| OUSDT | SHORT | 2026-12-23 03:03 | 19 | 39 | 2 | 39 / 60 | 65.0% | 8.458%
| TAOUSDT | SHORT | 2026-12-22 23:29 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.6433%
| BTWUSDT | SHORT | 2026-12-24 02:27 | 21 | 39 | 0 | 39 / 60 | 65.0% | 7.1604%
| ARBUSDT | LONG | 2026-12-24 07:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 4.1864%
| SENTUSDT | LONG | 2026-12-24 07:17 | 39 | 14 | 7 | 39 / 60 | 65.0% | 2.6843%
| PEPEUSDT | LONG | 2026-12-25 09:39 | 39 | 19 | 2 | 39 / 60 | 65.0% | 2.5907%
| ENAUSDT | SHORT | 2026-12-22 23:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.5572%
| SKYAIUSDT | SHORT | 2026-12-24 19:27 | 22 | 38 | 0 | 38 / 60 | 63.33% | 3.1424%
| SKYAIUSDT | SHORT | 2026-12-24 20:50 | 21 | 38 | 1 | 38 / 60 | 63.33% | 0.2237%
| QUSDT | LONG | 2026-12-24 04:25 | 38 | 21 | 1 | 38 / 60 | 63.33% | 0.8881%
| FIGHTUSDT | SHORT | 2026-12-24 17:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 4.2019%
| SUPERUSDT | LONG | 2026-12-25 05:34 | 38 | 19 | 3 | 38 / 60 | 63.33% | 18.4267%
| BIRBUSDT | LONG | 2026-12-25 14:41 | 38 | 22 | 0 | 38 / 60 | 63.33% | -1.1274%
| FIGHTUSDT | SHORT | 2026-12-25 06:32 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.8125%
| XMRUSDT | LONG | 2026-12-25 21:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 3.0373%
| SOLUSDT | SHORT | 2026-12-23 00:29 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.2142%
| XRPUSDT | SHORT | 2026-12-22 23:49 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.8681%
| ARBUSDT | SHORT | 2026-12-23 01:36 | 20 | 37 | 3 | 37 / 60 | 61.67% | 2.1384%
| TOWNSUSDT | LONG | 2026-12-23 02:11 | 37 | 20 | 3 | 37 / 60 | 61.67% | 12.776%
| BSBUSDT | LONG | 2026-12-23 16:26 | 37 | 23 | 0 | 37 / 60 | 61.67% | 4.6364%
| BCHUSDT | SHORT | 2026-12-23 00:36 | 22 | 37 | 1 | 37 / 60 | 61.67% | 0.6833%
| MMTUSDT | LONG | 2026-12-24 01:00 | 37 | 17 | 6 | 37 / 60 | 61.67% | 4.2272%
| ICNTUSDT | SHORT | 2026-12-24 09:44 | 22 | 37 | 1 | 37 / 60 | 61.67% | 6.8037%
| OPGUSDT | LONG | 2026-12-24 13:18 | 37 | 20 | 3 | 37 / 60 | 61.67% | 9.621%
| SKYAIUSDT | SHORT | 2026-12-25 15:21 | 23 | 37 | 0 | 37 / 60 | 61.67% | 10.2634%
| HYPEUSDT | SHORT | 2026-12-25 06:50 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.5975%
| GWEIUSDT | LONG | 2026-12-25 15:32 | 37 | 16 | 7 | 37 / 60 | 61.67% | 7.5338%
| PONSUSDT | LONG | 2026-12-25 05:45 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.388%
| ETHUSDT | SHORT | 2026-12-23 13:11 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.5616%
| ZECUSDT | SHORT | 2026-12-22 23:29 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.7787%
| SOLUSDT | SHORT | 2026-12-23 01:48 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.22%
| SOLUSDT | LONG | 2026-12-23 06:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.5301%
| HYPEUSDT | SHORT | 2026-12-23 01:32 | 23 | 36 | 1 | 36 / 60 | 60.0% | 1.3541%
| HYPEUSDT | LONG | 2026-12-23 06:24 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.7511%
| SKYAIUSDT | LONG | 2026-12-23 20:11 | 36 | 23 | 1 | 36 / 60 | 60.0% | 7.7537%
| DIAUSDT | LONG | 2026-12-23 06:50 | 36 | 24 | 0 | 36 / 60 | 60.0% | 26.9143%
| NEARUSDT | SHORT | 2026-12-22 23:41 | 22 | 36 | 2 | 36 / 60 | 60.0% | 1.7215%
| NEARUSDT | LONG | 2026-12-23 16:05 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.3535%
| BTWUSDT | LONG | 2026-12-23 03:38 | 36 | 24 | 0 | 36 / 60 | 60.0% | 9.1109%
| BTWUSDT | SHORT | 2026-12-23 07:45 | 24 | 36 | 0 | 36 / 60 | 60.0% | 8.4617%
| PEPEUSDT | SHORT | 2026-12-23 00:36 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.0019%
| WLDUSDT | SHORT | 2026-12-22 23:41 | 22 | 36 | 2 | 36 / 60 | 60.0% | 1.0556%
| WLDUSDT | LONG | 2026-12-23 17:47 | 36 | 23 | 1 | 36 / 60 | 60.0% | -2.2348%
| POWERUSDT | LONG | 2026-12-23 15:11 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.2632%
| STRKUSDT | SHORT | 2026-12-23 09:46 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.4736%
| BNBUSDT | SHORT | 2026-12-23 14:21 | 22 | 36 | 2 | 36 / 60 | 60.0% | 0.6199%
| XMRUSDT | SHORT | 2026-12-23 08:22 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.1243%
| FRAXUSDT | SHORT | 2026-12-23 20:09 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.5416%
| PIEVERSEUSDT | LONG | 2026-12-23 06:45 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.9101%
| FARTCOINUSDT | LONG | 2026-12-23 07:30 | 36 | 20 | 4 | 36 / 60 | 60.0% | 1.1028%
| SKYAIUSDT | SHORT | 2026-12-23 23:00 | 22 | 36 | 2 | 36 / 60 | 60.0% | 13.2188%
| DIAUSDT | SHORT | 2026-12-24 11:31 | 22 | 36 | 2 | 36 / 60 | 60.0% | 4.4243%
| FIGHTUSDT | SHORT | 2026-12-24 01:34 | 23 | 36 | 1 | 36 / 60 | 60.0% | 4.3358%
| FRAXUSDT | LONG | 2026-12-24 12:30 | 36 | 23 | 1 | 36 / 60 | 60.0% | 6.8438%
| POWERUSDT | SHORT | 2026-12-24 09:09 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.5428%
| TRUSTUSDT | LONG | 2026-12-24 15:48 | 36 | 21 | 3 | 36 / 60 | 60.0% | 6.2827%
| CATIUSDT | LONG | 2026-12-25 06:53 | 36 | 21 | 3 | 36 / 60 | 60.0% | 1.662%
| CATIUSDT | SHORT | 2026-12-25 20:19 | 24 | 36 | 0 | 36 / 60 | 60.0% | 14.312%
| HYPEUSDT | SHORT | 2026-12-25 15:09 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.0073%
| HOMEUSDT | SHORT | 2026-12-24 23:27 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.2318%
| EVAAUSDT | LONG | 2026-12-25 05:11 | 36 | 23 | 1 | 36 / 60 | 60.0% | 4.9114%
| CAPUSDT | LONG | 2026-12-25 15:15 | 36 | 22 | 2 | 36 / 60 | 60.0% | 0.2378%
| RIVERUSDT | LONG | 2026-12-25 16:45 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.7098%
| FIGHTUSDT | LONG | 2026-12-25 04:52 | 36 | 24 | 0 | 36 / 60 | 60.0% | 5.7932%
| BTCUSDT | SHORT | 2026-12-23 00:32 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.3338%
| BTCUSDT | SHORT | 2026-12-23 14:24 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.8683%
| ETHUSDT | SHORT | 2026-12-23 10:00 | 25 | 35 | 0 | 35 / 60 | 58.33% | -0.155%
| SKYAIUSDT | SHORT | 2026-12-23 09:12 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.6851%
| DIAUSDT | SHORT | 2026-12-23 08:31 | 23 | 35 | 2 | 35 / 60 | 58.33% | 25.1486%
| ENAUSDT | LONG | 2026-12-23 16:46 | 35 | 22 | 3 | 35 / 60 | 58.33% | 2.246%
| INITUSDT | LONG | 2026-12-22 22:20 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.7374%
| PEPEUSDT | SHORT | 2026-12-22 23:25 | 25 | 35 | 0 | 35 / 60 | 58.33% | 1.3164%
| SUIUSDT | SHORT | 2026-12-23 00:31 | 23 | 35 | 2 | 35 / 60 | 58.33% | 0.9554%
| SUIUSDT | LONG | 2026-12-23 08:24 | 35 | 21 | 4 | 35 / 60 | 58.33% | 0.7994%
| WLDUSDT | SHORT | 2026-12-23 18:49 | 21 | 35 | 4 | 35 / 60 | 58.33% | 1.026%
| BNBUSDT | SHORT | 2026-12-22 23:23 | 24 | 35 | 1 | 35 / 60 | 58.33% | 0.8269%
| ARBUSDT | SHORT | 2026-12-22 23:29 | 24 | 35 | 1 | 35 / 60 | 58.33% | 1.0783%
| TOWNSUSDT | LONG | 2026-12-23 03:11 | 35 | 23 | 2 | 35 / 60 | 58.33% | 3.9945%
| XMRUSDT | SHORT | 2026-12-22 23:25 | 24 | 35 | 1 | 35 / 60 | 58.33% | 0.5688%
| QUSDT | LONG | 2026-12-23 18:46 | 35 | 25 | 0 | 35 / 60 | 58.33% | 10.4351%
| QUSDT | LONG | 2026-12-23 19:50 | 35 | 25 | 0 | 35 / 60 | 58.33% | 4.5089%
| ICNTUSDT | SHORT | 2026-12-23 06:44 | 23 | 35 | 2 | 35 / 60 | 58.33% | 1.1194%
| EGLDUSDT | LONG | 2026-12-23 02:44 | 35 | 23 | 2 | 35 / 60 | 58.33% | 1.479%
| VELVETUSDT | LONG | 2026-12-23 07:40 | 35 | 25 | 0 | 35 / 60 | 58.33% | 4.5184%
| ETHUSDT | LONG | 2026-12-24 15:08 | 35 | 25 | 0 | 35 / 60 | 58.33% | -0.9378%
| ZECUSDT | LONG | 2026-12-24 13:22 | 35 | 25 | 0 | 35 / 60 | 58.33% | -0.2858%
| SOLUSDT | LONG | 2026-12-24 05:15 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.6479%
| DIAUSDT | LONG | 2026-12-24 00:55 | 35 | 24 | 1 | 35 / 60 | 58.33% | 5.7128%
| HOMEUSDT | LONG | 2026-12-24 03:31 | 35 | 25 | 0 | 35 / 60 | 58.33% | -0.7407%
| BTWUSDT | LONG | 2026-12-24 00:56 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.942%
| STRKUSDT | LONG | 2026-12-24 14:43 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.7911%
| STRKUSDT | LONG | 2026-12-24 16:19 | 35 | 25 | 0 | 35 / 60 | 58.33% | 3.1894%
| INITUSDT | SHORT | 2026-12-24 02:57 | 25 | 35 | 0 | 35 / 60 | 58.33% | -2.1957%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 23 | GREEN | 16 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 87 | GREEN | 14 | No |
| 1000SATSUSDT | 67 | GREEN | 3 | No |
| 1000XECUSDT | 21 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 15 | GREEN | 4 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 24 | No |
| AAVEUSDT | 86 | RED | 32 | No |
| ACEUSDT | 16 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 1 | RED | 12 | No |
| ADAUSDT | 86 | RED | 23 | No |
| AEONUSDT | 50 | GREEN | 8 | No |
| AEROUSDT | 87 | RED | 14 | No |
| AEVOUSDT | 21 | RED | 6 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 10 | GREEN | 10 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 86 | GREEN | 20 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 87 | RED | 32 | No |
| ALICEUSDT | 1 | RED | 9 | No |
| ALLOUSDT | 87 | RED | 10 | No |
| ALTUSDT | 3 | RED | 8 | No |
| AMDLUSDT | 68 | GREEN | 16 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 73 | RED | 4 | No |
| APTUSDT | 86 | RED | 23 | No |
| ARBUSDT | 86 | GREEN | 30 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 51 | GREEN | 10 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 36 | GREEN | 2 | Yes |
| ARUSDT | 82 | GREEN | 2 | No |
| ARXUSDT | 72 | GREEN | 8 | No |
| ASTERUSDT | 87 | GREEN | 9 | No |
| ATHUSDT | 5 | GREEN | 7 | No |
| ATOMUSDT | 86 | RED | 12 | No |
| ATUSDT | 64 | GREEN | 30 | No |
| AUCTIONUSDT | 17 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 86 | RED | 25 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 60 | RED | 10 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 30 | RED | 7 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 49 | GREEN | 6 | No |
| BABYUSDT | 46 | GREEN | 6 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 66 | RED | 6 | No |
| BANUSDT | 52 | RED | 14 | No |
| BARDUSDT | 64 | RED | 8 | No |
| BASEDUSDT | 62 | GREEN | 3 | No |
| BATUSDT | 51 | RED | 27 | No |
| BBUSDT | 25 | GREEN | 10 | No |
| BCHUSDT | 86 | RED | 30 | No |
| BEAMUSDT | 75 | RED | 27 | No |
| BEATUSDT | 80 | GREEN | 7 | No |
| BERAUSDT | 55 | GREEN | 23 | No |
| BGBUSDT | 86 | RED | 12 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 53 | GREEN | 21 | No |
| BILLUSDT | 71 | RED | 4 | No |
| BIOUSDT | 49 | GREEN | 15 | No |
| BIRBUSDT | 77 | RED | 25 | No |
| BLESSUSDT | 86 | RED | 24 | No |
| BLURUSDT | 23 | GREEN | 3 | No |
| BNBUSDT | 86 | RED | 30 | No |
| BOMEUSDT | 41 | GREEN | 6 | No |
| BREVUSDT | 27 | GREEN | 5 | No |
| BRUSDT | 75 | RED | 15 | No |
| BSBUSDT | 81 | GREEN | 1 | No |
| BSVUSDT | 47 | GREEN | 3 | No |
| BTCUSDT | 86 | GREEN | 30 | Yes |
| BTWUSDT | 86 | GREEN | 30 | Yes |
| BUSDT | 16 | GREEN | 6 | No |
| CAKEUSDT | 28 | RED | 4 | No |
| CAPUSDT | 70 | GREEN | 23 | Yes |
| CATIUSDT | 15 | RED | 36 | No |
| CCUSDT | 26 | GREEN | 21 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CFGUSDT | 81 | RED | 9 | No |
| CFXUSDT | 75 | GREEN | 11 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 85 | RED | 17 | No |
| CHZUSDT | 25 | RED | 9 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 86 | RED | 16 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 38 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 75 | RED | 5 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 7 | GREEN | 20 | No |
| CPUSDT | 59 | RED | 1 | No |
| CROSSUSDT | 11 | RED | 17 | No |
| CROUSDT | 53 | RED | 2 | No |
| CRVUSDT | 86 | GREEN | 21 | No |
| CTRUSDT | 17 | GREEN | 8 | No |
| CTUSDT | 87 | RED | 6 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 16 | RED | 7 | No |
| CYSUSDT | 63 | RED | 10 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 86 | RED | 17 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 20 | RED | 6 | No |
| DEXEUSDT | 36 | GREEN | 7 | No |
| DGAIUSDT | 29 | GREEN | 7 | No |
| DIAUSDT | 20 | RED | 24 | No |
| DOGEUSDT | 86 | RED | 29 | No |
| DOGSUSDT | 25 | GREEN | 6 | No |
| DOODUSDT | 21 | GREEN | 10 | No |
| DOSUSDT | 44 | RED | 7 | No |
| DOTUSDT | 86 | RED | 15 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 42 | RED | 19 | No |
| EDGEUSDT | 65 | GREEN | 8 | No |
| EGLDUSDT | 65 | RED | 20 | No |
| EIDOUSDT | 5 | GREEN | 16 | No |
| EIGENUSDT | 72 | GREEN | 15 | No |
| ELICEUSDT | 31 | GREEN | 3 | No |
| ELSAUSDT | 61 | GREEN | 8 | Yes |
| ENAUSDT | 86 | RED | 28 | No |
| ENSOUSDT | 21 | RED | 8 | No |
| ENSUSDT | 74 | GREEN | 3 | No |
| ERAUSDT | 48 | GREEN | 11 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 87 | GREEN | 16 | No |
| ETHFIUSDT | 87 | RED | 21 | No |
| ETHUSDT | 86 | GREEN | 30 | No |
| EULUSDT | 71 | RED | 5 | No |
| EURUSDUSDT | 17 | RED | 7 | No |
| EVAAUSDT | 86 | GREEN | 29 | No |
| FARTCOINUSDT | 86 | RED | 29 | No |
| FETUSDT | 86 | RED | 18 | No |
| FFUSDT | 85 | GREEN | 12 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 86 | RED | 35 | No |
| FILUSDT | 86 | RED | 27 | No |
| FLOCKUSDT | 12 | GREEN | 3 | No |
| FLOKIUSDT | 77 | GREEN | 12 | No |
| FLUIDUSDT | 20 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 32 | RED | 12 | No |
| FOLKSUSDT | 38 | GREEN | 3 | No |
| FORMUSDT | 39 | GREEN | 6 | No |
| FRAXUSDT | 55 | GREEN | 34 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 87 | GREEN | 12 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 40 | GREEN | 6 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 51 | GREEN | 3 | No |
| GRAMUSDT | 86 | RED | 18 | No |
| GRASSUSDT | 87 | RED | 9 | No |
| GRIFFAINUSDT | 40 | GREEN | 5 | No |
| GRTUSDT | 26 | RED | 5 | No |
| GRVTUSDT | 58 | RED | 11 | No |
| GUSDT | 41 | GREEN | 6 | No |
| GWEIUSDT | 77 | GREEN | 32 | No |
| HAEDALUSDT | 33 | GREEN | 9 | No |
| HBARUSDT | 86 | RED | 25 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 51 | GREEN | 35 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 1 | RED | 2 | No |
| HUMAUSDT | 27 | GREEN | 15 | No |
| HUSDT | 42 | GREEN | 11 | No |
| HYPEUSDT | 86 | RED | 31 | No |
| ICNTUSDT | 87 | GREEN | 28 | No |
| ICPUSDT | 86 | GREEN | 16 | No |
| IDOLUSDT | 87 | RED | 29 | No |
| IDUSDT | 5 | GREEN | 35 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 27 | RED | 7 | No |
| INITUSDT | 86 | GREEN | 30 | Yes |
| INJUSDT | 86 | RED | 27 | No |
| INUSDT | 35 | GREEN | 6 | No |
| INXUSDT | 12 | RED | 4 | No |
| IOSTUSDT | 20 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 57 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 58 | RED | 14 | No |
| JASMYUSDT | 67 | RED | 10 | No |
| JCTUSDT | 81 | RED | 9 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 1 | RED | 4 | No |
| JOEUSDT | 40 | RED | 9 | No |
| JSTUSDT | 55 | GREEN | 11 | No |
| JTOUSDT | 87 | RED | 22 | No |
| JUPUSDT | 86 | GREEN | 12 | No |
| KAIAUSDT | 73 | RED | 12 | No |
| KAITOUSDT | 71 | GREEN | 13 | No |
| KASUSDT | 87 | RED | 17 | No |
| KATUSDT | 26 | GREEN | 12 | No |
| KAVAUSDT | 58 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 8 | GREEN | 3 | No |
| KGENUSDT | 30 | GREEN | 6 | No |
| KITEUSDT | 77 | RED | 4 | No |
| KMNOUSDT | 20 | RED | 4 | No |
| KUAISHOUUSDT | 11 | RED | 8 | No |
| LABUSDT | 87 | GREEN | 8 | No |
| LAUSDT | 22 | GREEN | 13 | No |
| LAYERUSDT | 16 | GREEN | 13 | No |
| LDOUSDT | 87 | GREEN | 9 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 86 | GREEN | 28 | No |
| LISTAUSDT | 57 | RED | 13 | No |
| LITUSDT | 87 | GREEN | 24 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 74 | RED | 9 | No |
| LTCUSDT | 86 | GREEN | 31 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 25 | GREEN | 13 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 41 | RED | 20 | No |
| MAGMAUSDT | 78 | RED | 19 | No |
| MANTAUSDT | 11 | RED | 11 | No |
| MANTRAUSDT | 76 | RED | 15 | No |
| MARSCOINUSDT | 87 | GREEN | 8 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 71 | RED | 9 | No |
| MEMEUSDT | 74 | RED | 12 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 63 | GREEN | 15 | No |
| MEUSDT | 32 | GREEN | 31 | No |
| MEWUSDT | 10 | RED | 10 | No |
| MINAUSDT | 32 | RED | 6 | No |
| MIRAUSDT | 48 | RED | 14 | No |
| MMTUSDT | 86 | RED | 18 | No |
| MOCAUSDT | 5 | GREEN | 5 | No |
| MONUSDT | 86 | RED | 13 | No |
| MOODENGUSDT | 25 | GREEN | 12 | No |
| MORPHOUSDT | 86 | RED | 12 | No |
| MOVEUSDT | 34 | GREEN | 34 | No |
| MOVRUSDT | 21 | RED | 20 | No |
| MUBARAKUSDT | 83 | GREEN | 11 | No |
| MUSDT | 50 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 61 | GREEN | 7 | No |
| NEARUSDT | 86 | RED | 30 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 61 | RED | 3 | No |
| NEOUSDT | 25 | GREEN | 6 | No |
| NIGHTUSDT | 83 | RED | 12 | No |
| NILUSDT | 13 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 54 | GREEN | 19 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 86 | RED | 21 | No |
| ONEUSDT | 27 | GREEN | 32 | No |
| ONGUSDT | 12 | RED | 15 | No |
| OPGUSDT | 82 | RED | 7 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 87 | RED | 27 | No |
| ORCAUSDT | 10 | GREEN | 28 | No |
| ORDERUSDT | 18 | RED | 19 | No |
| ORDIUSDT | 77 | RED | 13 | No |
| OUSDT | 87 | GREEN | 22 | Yes |
| PARTIUSDT | 63 | GREEN | 0 | No |
| PBRUSDT | 22 | GREEN | 4 | No |
| PENDLEUSDT | 84 | GREEN | 31 | No |
| PENGUUSDT | 87 | RED | 26 | No |
| PEOPLEUSDT | 51 | GREEN | 5 | No |
| PEPEUSDT | 86 | GREEN | 35 | Yes |
| PHAUSDT | 30 | GREEN | 6 | No |
| PIEVERSEUSDT | 86 | RED | 28 | No |
| PIPPINUSDT | 16 | RED | 14 | No |
| PIUSDT | 87 | GREEN | 21 | No |
| PIXELUSDT | 20 | GREEN | 18 | No |
| PLUMEUSDT | 64 | RED | 9 | No |
| PNUTUSDT | 18 | RED | 28 | No |
| POLUSDT | 84 | GREEN | 8 | No |
| POLYXUSDT | 20 | RED | 13 | No |
| PONSUSDT | 86 | RED | 29 | No |
| POPCATUSDT | 11 | RED | 28 | No |
| POWERUSDT | 87 | GREEN | 25 | No |
| POWRUSDT | 15 | RED | 6 | No |
| PRLUSDT | 17 | GREEN | 20 | No |
| PROMUSDT | 83 | RED | 11 | No |
| PROSUSDT | 71 | GREEN | 6 | No |
| PROVEUSDT | 17 | GREEN | 1 | No |
| PUMPUSDT | 86 | RED | 29 | No |
| PYTHUSDT | 87 | GREEN | 7 | No |
| QNTUSDT | 86 | RED | 19 | No |
| QUSDT | 64 | GREEN | 12 | No |
| RAREUSDT | 26 | RED | 4 | No |
| RAVEUSDT | 74 | RED | 12 | No |
| RAYUSDT | 87 | GREEN | 20 | No |
| RECALLUSDT | 22 | RED | 19 | No |
| REDUSDT | 35 | RED | 3 | No |
| RENDERUSDT | 86 | RED | 20 | No |
| RESOLVUSDT | 59 | GREEN | 10 | No |
| REUSDT | 52 | RED | 1 | No |
| REZUSDT | 25 | GREEN | 15 | No |
| RIVERUSDT | 87 | GREEN | 30 | No |
| ROBOUSDT | 45 | GREEN | 18 | No |
| RUNEUSDT | 86 | GREEN | 8 | No |
| RVNUSDT | 30 | RED | 9 | No |
| SAHARAUSDT | 32 | GREEN | 27 | No |
| SANDUSDT | 87 | GREEN | 21 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 74 | GREEN | 1 | No |
| SEIUSDT | 86 | RED | 13 | No |
| SENTUSDT | 75 | RED | 17 | No |
| SHELLUSDT | 50 | RED | 6 | No |
| SHIBUSDT | 86 | GREEN | 20 | No |
| SIRENUSDT | 69 | RED | 10 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 86 | RED | 30 | No |
| SKYUSDT | 77 | GREEN | 12 | No |
| SLXUSDT | 12 | GREEN | 10 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 86 | RED | 31 | No |
| SOMIUSDT | 46 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 48 | GREEN | 5 | No |
| SOPHUSDT | 7 | RED | 8 | No |
| SPACEUSDT | 44 | RED | 4 | No |
| SPKUSDT | 57 | RED | 21 | No |
| SPXUSDT | 25 | GREEN | 7 | No |
| SQDUSDT | 21 | RED | 5 | No |
| SSVUSDT | 22 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 79 | RED | 5 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 87 | RED | 32 | Yes |
| STXUSDT | 87 | GREEN | 10 | No |
| SUIUSDT | 86 | RED | 34 | No |
| SUPERUSDT | 10 | GREEN | 14 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 30 | RED | 8 | No |
| SYNUSDT | 61 | RED | 27 | No |
| SYRUPUSDT | 36 | GREEN | 3 | No |
| TAGUSDT | 75 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 86 | GREEN | 30 | No |
| THETAUSDT | 28 | GREEN | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 87 | RED | 25 | No |
| TLMUSDT | 27 | RED | 9 | No |
| TNSRUSDT | 29 | RED | 11 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 32 | GREEN | 13 | No |
| TRBUSDT | 74 | RED | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 20 | RED | 7 | No |
| TRUMPUSDT | 86 | RED | 30 | No |
| TRUSTUSDT | 69 | GREEN | 9 | No |
| TRXUSDT | 87 | GREEN | 10 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 6 | GREEN | 24 | No |
| TUTUSDT | 21 | RED | 5 | No |
| UAIUSDT | 68 | RED | 11 | No |
| UBUSDT | 58 | GREEN | 13 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 81 | GREEN | 25 | No |
| UNIUSDT | 86 | RED | 27 | No |
| USDBRLUSDT | 21 | RED | 4 | No |
| USDJPYUSDT | 19 | RED | 3 | No |
| USELESSUSDT | 87 | RED | 30 | No |
| USUALUSDT | 26 | RED | 7 | No |
| USUSDT | 10 | GREEN | 7 | No |
| VANAUSDT | 76 | GREEN | 13 | No |
| VELVETUSDT | 39 | RED | 10 | No |
| VETUSDT | 55 | RED | 13 | No |
| VIRTUALUSDT | 87 | RED | 10 | No |
| VTHOUSDT | 30 | RED | 7 | No |
| VVVUSDT | 86 | RED | 31 | No |
| WAXPUSDT | 12 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 43 | GREEN | 2 | No |
| WIFUSDT | 86 | RED | 21 | No |
| WLDUSDT | 86 | GREEN | 29 | No |
| WLFIUSDT | 87 | RED | 12 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 69 | RED | 29 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 86 | RED | 28 | No |
| XMRUSDT | 86 | GREEN | 35 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 86 | RED | 18 | No |
| XRPUSDT | 86 | RED | 32 | Yes |
| XTZUSDT | 36 | RED | 18 | No |
| XVGUSDT | 25 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 62 | GREEN | 21 | No |
| ZBTUSDT | 29 | GREEN | 12 | No |
| ZECUSDT | 86 | RED | 31 | No |
| ZENUSDT | 75 | GREEN | 6 | No |
| ZESTUSDT | 43 | RED | 10 | No |
| ZETAUSDT | 86 | GREEN | 19 | No |
| ZILUSDT | 45 | GREEN | 20 | No |
| ZKCUSDT | 20 | GREEN | 29 | No |
| ZKPUSDT | 13 | RED | 2 | No |
| ZKUSDT | 87 | RED | 10 | No |
| ZORAUSDT | 11 | RED | 2 | No |
| ZROUSDT | 86 | RED | 25 | No |
| 牛来USDT | 82 | RED | 23 | No |
| 龙虾USDT | 82 | RED | 13 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4674 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 12 | 1200 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 4809; negative outcomes: 17065; flat: 0
- Win rate among scored outcomes: 22.0%
- Gross positive outcomes: 12706.272066 USDT
- Gross negative outcomes: 50415.882838 USDT
- Total estimated net after trading fees: -37709.610772 USDT
- Profit factor (gross gains / gross losses): 0.252
- Average winning outcome: 2.642186 USDT
- Average losing outcome: -2.954344 USDT
- Mean estimated net result: -30.84 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3291 | 706 | 2585 | -29.10 |
| breakout | 2971 | 687 | 2284 | -32.21 |
| ema_volume | 15612 | 3416 | 12196 | -30.95 |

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
