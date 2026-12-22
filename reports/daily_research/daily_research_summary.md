# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-22T20:40:39.934533+00:00
- Session ended UTC: not recorded
- Collector cycles: 4
- Distinct symbols observed: 221
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2517
- Watch-only RSI conditions (no entry): 4470
- Two-snapshot order-book shadow outcomes: 23013
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 18371
- Checks meeting 40+ same-colour candles: 17

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 822
- Breakout-based trend starts found: 12681 (LONG: 5764; SHORT: 6917)
- Average direction-matching candle share in first hour: 24.6%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 822
- Complete trend events with early-window measurements: 12681

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12681 | 39.3% | 5955/12681 (47.0%) | 0.0078% |
| 10 | 12681 | 31.3% | 6033/12681 (47.6%) | 0.0133% |
| 15 | 12681 | 28.5% | 6023/12681 (47.5%) | 0.0138% |
| 20 | 12681 | 27.1% | 6051/12681 (47.7%) | 0.0138% |
| 30 | 12681 | 25.8% | 6055/12681 (47.7%) | 0.0218% |
| 60 | 12681 | 24.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 204
- LONG/SHORT ignition candidates (score at least 4/7): 38
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| TRXUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.1677% | 0.2572% | 0.2672% | 2.435x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| POLUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4503% | 0.8317% | 1.8458% | 6.754x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| B2USDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9983% | 1.6243% | 1.1498% | 2.837x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ORDERUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6989% | 0.6989% | 1.1725% | 8.063x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NILUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9384% | 1.2055% | 0.5831% | 2.554x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RAYUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8252% | 0.9572% | 1.3798% | 1.43x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PEOPLEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6359% | 0.7097% | -0.0432% | 47.821x | 2/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| FRAXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 2.3507% | 1.5717% | 1.7067% | 0.567x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6267% | 1.095% | 2.1397% | 1.136x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KATUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.61% | 0.7857% | 0.4081% | 1.448x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SAPIENUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.5237% | 1.7738% | 5.4981% | 2.652x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MANTRAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4039% | 0.8929% | 0.922% | 0.117x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| EULUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.0355% | 1.6369% | 2.641% | 26.326x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CRVUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8252% | 1.0526% | 0.9871% | 0.181x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LISTAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6214% | 1.0671% | 1.3159% | 1.045x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AXISUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.9399% | 0.2737% | 0.8397% | 2.293x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5794% | 0.5744% | 0.3597% | 2.818x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PROMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3654% | 0.4383% | 0.451% | 0.108x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8617% | 0.8617% | 0.1118% | 0.435x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ASTERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4804% | 0.4042% | 0.3867% | 0.995x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.0583% | 0.9633% | 1.0426% | 0.345x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| IMXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.939% | 0.939% | 1.3226% | 2.074x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AUCTIONUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6586% | 0.7606% | 0.6203% | 0.048x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HOMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 6.7797% | 9.2129% | 7.6473% | 17.028x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYAIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 3.1625% | 4.5254% | 4.6713% | 2.486x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 龙虾USDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 8.1945% | 10.0453% | 8.4343% | 10.041x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6061% | 1.2908% | 1.3865% | 5.045x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MMTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5132% | 1.0317% | 1.7312% | 0.392x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.43% | 5.5534% | 5.3511% | 1.301x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUSTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3291% | 0.7912% | 0.4555% | 2.812x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GRIFFAINUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.6425% | 2.3346% | 3.8083% | 0.504x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.1674% | 1.4754% | 1.9797% | 0.735x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LAYERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1147% | 0.8379% | 1.1486% | 3.256x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DOSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2757% | 0.8504% | 1.7099% | 0.878x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MAGMAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5453% | 0.5005% | 0.7137% | 9.586x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XMRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2572% | 0.8454% | 0.7566% | 1.942x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| EGLDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.9032% | 0.7732% | 0.5822% | 0.139x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETCUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4256% | 0.8549% | 0.6307% | 0.463x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DASHUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 1.0062% | 0.8663% | 0.4575% | 0.173x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 1.0256% | 0.7673% | 0.5619% | 1.101x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| HYPEUSDT | LONG | 2026-12-22 08:27 | 42 | 18 | 0 | 42 / 60 | 70.0% | 2.0457%
| ETHUSDT | LONG | 2026-12-22 08:25 | 41 | 19 | 0 | 41 / 60 | 68.33% | 1.482%
| SKYAIUSDT | LONG | 2026-12-22 01:36 | 41 | 19 | 0 | 41 / 60 | 68.33% | 32.4258%
| INITUSDT | SHORT | 2026-12-21 10:50 | 20 | 40 | 0 | 40 / 60 | 66.67% | 12.9584%
| TRUSTUSDT | LONG | 2026-12-21 13:49 | 40 | 20 | 0 | 40 / 60 | 66.67% | 0.4679%
| BTWUSDT | SHORT | 2026-12-20 09:06 | 21 | 39 | 0 | 39 / 60 | 65.0% | 18.3881%
| IDOLUSDT | SHORT | 2026-12-21 12:34 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0632%
| INITUSDT | SHORT | 2026-12-21 11:51 | 21 | 39 | 0 | 39 / 60 | 65.0% | 10.6538%
| IDOLUSDT | SHORT | 2026-12-21 12:34 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0632%
| SOLUSDT | LONG | 2026-12-22 08:25 | 39 | 19 | 2 | 39 / 60 | 65.0% | 1.1247%
| INITUSDT | SHORT | 2026-12-22 18:07 | 21 | 39 | 0 | 39 / 60 | 65.0% | 4.9941%
| BTWUSDT | SHORT | 2026-12-22 13:35 | 21 | 39 | 0 | 39 / 60 | 65.0% | 8.5703%
| ENAUSDT | LONG | 2026-12-19 20:53 | 38 | 20 | 2 | 38 / 60 | 63.33% | 6.3108%
| HYPEUSDT | SHORT | 2026-12-20 01:44 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3042%
| IDOLUSDT | SHORT | 2026-12-21 11:33 | 21 | 38 | 1 | 38 / 60 | 63.33% | 6.3388%
| INITUSDT | LONG | 2026-12-21 18:21 | 38 | 22 | 0 | 38 / 60 | 63.33% | 23.63%
| SKYAIUSDT | SHORT | 2026-12-21 17:16 | 22 | 38 | 0 | 38 / 60 | 63.33% | 10.5727%
| FRAXUSDT | LONG | 2026-12-21 02:14 | 38 | 19 | 3 | 38 / 60 | 63.33% | 5.7595%
| MAGMAUSDT | LONG | 2026-12-21 09:15 | 38 | 21 | 1 | 38 / 60 | 63.33% | 4.6508%
| PONSUSDT | LONG | 2026-12-21 03:50 | 38 | 22 | 0 | 38 / 60 | 63.33% | 2.3462%
| FOGOUSDT | LONG | 2026-12-21 13:02 | 38 | 20 | 2 | 38 / 60 | 63.33% | 12.1784%
| IDOLUSDT | SHORT | 2026-12-21 11:33 | 21 | 38 | 1 | 38 / 60 | 63.33% | 6.3388%
| BTCUSDT | LONG | 2026-12-22 08:15 | 38 | 22 | 0 | 38 / 60 | 63.33% | 1.1093%
| SKYAIUSDT | SHORT | 2026-12-22 00:22 | 22 | 38 | 0 | 38 / 60 | 63.33% | 8.413%
| POWERUSDT | SHORT | 2026-12-22 19:30 | 22 | 38 | 0 | 38 / 60 | 63.33% | 8.5189%
| OUSDT | SHORT | 2026-12-22 18:40 | 20 | 38 | 2 | 38 / 60 | 63.33% | 8.5921%
| FRAXUSDT | LONG | 2026-12-20 12:46 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.4911%
| ALGOUSDT | SHORT | 2026-12-20 11:47 | 21 | 37 | 2 | 37 / 60 | 61.67% | 1.503%
| PIEVERSEUSDT | SHORT | 2026-12-20 02:47 | 23 | 37 | 0 | 37 / 60 | 61.67% | 2.1033%
| TRUMPUSDT | LONG | 2026-12-20 13:09 | 37 | 22 | 1 | 37 / 60 | 61.67% | -0.3031%
| XMRUSDT | LONG | 2026-12-20 03:59 | 37 | 19 | 4 | 37 / 60 | 61.67% | 0.2249%
| IDOLUSDT | SHORT | 2026-12-21 13:34 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.3911%
| BTWUSDT | LONG | 2026-12-21 19:05 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.5647%
| FRAXUSDT | LONG | 2026-12-21 06:26 | 37 | 23 | 0 | 37 / 60 | 61.67% | 13.2539%
| ENAUSDT | LONG | 2026-12-21 13:58 | 37 | 20 | 3 | 37 / 60 | 61.67% | 0.426%
| FIGHTUSDT | SHORT | 2026-12-21 01:58 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.8864%
| PONSUSDT | SHORT | 2026-12-21 05:15 | 19 | 37 | 4 | 37 / 60 | 61.67% | 1.4625%
| IDOLUSDT | SHORT | 2026-12-21 13:34 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.3911%
| ETHUSDT | SHORT | 2026-12-22 11:55 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.3781%
| SOLUSDT | SHORT | 2026-12-22 04:36 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.9634%
| INITUSDT | SHORT | 2026-12-21 21:52 | 23 | 37 | 0 | 37 / 60 | 61.67% | 22.1113%
| SKYAIUSDT | LONG | 2026-12-22 07:18 | 37 | 23 | 0 | 37 / 60 | 61.67% | 7.8216%
| NEARUSDT | LONG | 2026-12-22 19:35 | 37 | 23 | 0 | 37 / 60 | 61.67% | 4.7815%
| POWERUSDT | LONG | 2026-12-22 03:36 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.5615%
| SUIUSDT | LONG | 2026-12-22 08:00 | 37 | 20 | 3 | 37 / 60 | 61.67% | 1.143%
| 龙虾USDT | LONG | 2026-12-22 10:50 | 37 | 22 | 1 | 37 / 60 | 61.67% | 2.0307%
| ALGOUSDT | LONG | 2026-12-22 10:36 | 37 | 21 | 2 | 37 / 60 | 61.67% | 1.9929%
| PIEVERSEUSDT | SHORT | 2026-12-22 13:37 | 19 | 37 | 4 | 37 / 60 | 61.67% | 3.2267%
| ZECUSDT | SHORT | 2026-12-20 09:48 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.1745%
| HYPEUSDT | LONG | 2026-12-20 00:29 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.018%
| HYPEUSDT | SHORT | 2026-12-20 09:36 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4154%
| NEARUSDT | LONG | 2026-12-19 21:05 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.8851%
| STRKUSDT | SHORT | 2026-12-20 10:01 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.0562%
| OUSDT | LONG | 2026-12-20 08:31 | 36 | 23 | 1 | 36 / 60 | 60.0% | -0.1807%
| ARBUSDT | LONG | 2026-12-20 02:34 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.6385%
| ALGOUSDT | LONG | 2026-12-20 16:33 | 36 | 20 | 4 | 36 / 60 | 60.0% | 3.0628%
| VETUSDT | SHORT | 2026-12-20 06:10 | 23 | 36 | 1 | 36 / 60 | 60.0% | 3.1591%
| AKEUSDT | SHORT | 2026-12-20 09:32 | 24 | 36 | 0 | 36 / 60 | 60.0% | 16.3015%
| PIEVERSEUSDT | SHORT | 2026-12-19 21:39 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.6567%
| EVAAUSDT | SHORT | 2026-12-20 15:01 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.082%
| INJUSDT | LONG | 2026-12-19 21:00 | 36 | 20 | 4 | 36 / 60 | 60.0% | 1.7626%
| FIGHTUSDT | LONG | 2026-12-20 12:48 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.4053%
| ROBOUSDT | LONG | 2026-12-21 13:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 4.4903%
| HOMEUSDT | LONG | 2026-12-21 12:39 | 36 | 24 | 0 | 36 / 60 | 60.0% | 23.1049%
| FIGHTUSDT | SHORT | 2026-12-21 13:39 | 23 | 36 | 1 | 36 / 60 | 60.0% | 1.0373%
| FIGHTUSDT | SHORT | 2026-12-21 15:13 | 23 | 36 | 1 | 36 / 60 | 60.0% | 8.2356%
| CYSUSDT | SHORT | 2026-12-21 12:45 | 23 | 36 | 1 | 36 / 60 | 60.0% | 3.2869%
| GWEIUSDT | LONG | 2026-12-21 12:45 | 36 | 20 | 4 | 36 / 60 | 60.0% | 10.1277%
| ROBOUSDT | LONG | 2026-12-21 13:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 4.4903%
| ZECUSDT | LONG | 2026-12-22 08:46 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.3875%
| SOLUSDT | SHORT | 2026-12-22 11:44 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4028%
| INITUSDT | SHORT | 2026-12-22 10:00 | 24 | 36 | 0 | 36 / 60 | 60.0% | 42.8477%
| HYPEUSDT | SHORT | 2026-12-22 04:28 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.4485%
| HYPEUSDT | SHORT | 2026-12-22 11:49 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.5836%
| PEPEUSDT | SHORT | 2026-12-22 11:45 | 22 | 36 | 2 | 36 / 60 | 60.0% | 0.767%
| OUSDT | SHORT | 2026-12-22 13:23 | 20 | 36 | 4 | 36 / 60 | 60.0% | 3.4022%
| 龙虾USDT | LONG | 2026-12-22 01:12 | 36 | 22 | 2 | 36 / 60 | 60.0% | 10.2205%
| LINKUSDT | LONG | 2026-12-22 07:59 | 36 | 16 | 8 | 36 / 60 | 60.0% | 1.3826%
| BNBUSDT | LONG | 2026-12-22 07:59 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.9084%
| UNIUSDT | LONG | 2026-12-22 08:17 | 36 | 17 | 7 | 36 / 60 | 60.0% | 1.9524%
| TRUSTUSDT | SHORT | 2026-12-22 05:17 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.9177%
| PONSUSDT | SHORT | 2026-12-22 04:24 | 16 | 36 | 8 | 36 / 60 | 60.0% | 3.0279%
| BCHUSDT | SHORT | 2026-12-22 06:44 | 20 | 36 | 4 | 36 / 60 | 60.0% | 1.3775%
| MAGMAUSDT | LONG | 2026-12-22 11:33 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.519%
| ZECUSDT | SHORT | 2026-12-20 15:29 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.6072%
| SKYAIUSDT | SHORT | 2026-12-20 00:11 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.4709%
| BTWUSDT | SHORT | 2026-12-20 12:00 | 25 | 35 | 0 | 35 / 60 | 58.33% | 5.555%
| CYSUSDT | LONG | 2026-12-20 05:44 | 35 | 24 | 1 | 35 / 60 | 58.33% | 8.8376%
| STRKUSDT | LONG | 2026-12-20 05:45 | 35 | 25 | 0 | 35 / 60 | 58.33% | 4.6194%
| BTCUSDT | SHORT | 2026-12-20 21:37 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.5447%
| ZECUSDT | SHORT | 2026-12-21 05:15 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.8016%
| HYPEUSDT | SHORT | 2026-12-21 17:14 | 25 | 35 | 0 | 35 / 60 | 58.33% | 1.1589%
| INITUSDT | LONG | 2026-12-21 06:34 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.3473%
| INITUSDT | SHORT | 2026-12-21 16:38 | 25 | 35 | 0 | 35 / 60 | 58.33% | 5.2184%
| BTWUSDT | SHORT | 2026-12-21 06:50 | 25 | 35 | 0 | 35 / 60 | 58.33% | 12.2129%
| ONDOUSDT | LONG | 2026-12-21 02:05 | 35 | 17 | 8 | 35 / 60 | 58.33% | 4.2414%
| NEARUSDT | SHORT | 2026-12-21 12:47 | 23 | 35 | 2 | 35 / 60 | 58.33% | 0.5865%
| POWERUSDT | SHORT | 2026-12-21 08:50 | 25 | 35 | 0 | 35 / 60 | 58.33% | 3.5688%
| POWERUSDT | SHORT | 2026-12-21 13:30 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.1618%
| ALGOUSDT | SHORT | 2026-12-21 06:07 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.0386%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 28 | GREEN | 7 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 82 | GREEN | 20 | No |
| 1000SATSUSDT | 58 | GREEN | 5 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 82 | GREEN | 31 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 82 | GREEN | 29 | No |
| AEONUSDT | 55 | RED | 10 | No |
| AEROUSDT | 82 | RED | 26 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 12 | GREEN | 6 | No |
| AKEUSDT | 82 | GREEN | 32 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 82 | GREEN | 31 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 82 | RED | 11 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 70 | RED | 9 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 68 | GREEN | 20 | No |
| APTUSDT | 82 | RED | 29 | No |
| ARBUSDT | 82 | GREEN | 35 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 77 | GREEN | 18 | No |
| ARXUSDT | 72 | GREEN | 13 | No |
| ASTERUSDT | 82 | GREEN | 22 | No |
| ATOMUSDT | 82 | GREEN | 27 | No |
| ATUSDT | 60 | RED | 12 | No |
| AUCTIONUSDT | 11 | GREEN | 16 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 82 | GREEN | 28 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 55 | GREEN | 19 | No |
| AXLUSDT | 26 | GREEN | 14 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 43 | GREEN | 25 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 61 | RED | 30 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 59 | GREEN | 16 | No |
| BASEDUSDT | 46 | GREEN | 27 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 82 | GREEN | 32 | No |
| BEAMUSDT | 71 | RED | 3 | No |
| BEATUSDT | 79 | GREEN | 34 | No |
| BERAUSDT | 44 | GREEN | 23 | No |
| BGBUSDT | 82 | GREEN | 17 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 47 | RED | 20 | No |
| BILLUSDT | 60 | GREEN | 17 | No |
| BIOUSDT | 43 | GREEN | 13 | No |
| BIRBUSDT | 61 | GREEN | 24 | No |
| BLESSUSDT | 82 | RED | 30 | No |
| BLURUSDT | 25 | GREEN | 1 | No |
| BNBUSDT | 82 | GREEN | 33 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 66 | GREEN | 10 | No |
| BSBUSDT | 65 | GREEN | 11 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 82 | GREEN | 36 | Yes |
| BTWUSDT | 82 | GREEN | 37 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 21 | GREEN | 13 | No |
| CAPUSDT | 63 | RED | 15 | No |
| CCUSDT | 20 | GREEN | 12 | No |
| CFGUSDT | 76 | RED | 5 | No |
| CFXUSDT | 59 | GREEN | 20 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 80 | GREEN | 22 | No |
| CHZUSDT | 9 | GREEN | 23 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 70 | GREEN | 27 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 44 | RED | 9 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 59 | GREEN | 17 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 69 | RED | 1 | No |
| CROSSUSDT | 17 | RED | 21 | No |
| CROUSDT | 38 | GREEN | 4 | No |
| CRVUSDT | 82 | GREEN | 21 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 82 | RED | 18 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 58 | GREEN | 24 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 77 | GREEN | 27 | No |
| DATAUSDT | 38 | GREEN | 5 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 25 | RED | 1 | No |
| DOGEUSDT | 82 | GREEN | 29 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 25 | GREEN | 9 | No |
| DOSUSDT | 40 | GREEN | 18 | No |
| DOTUSDT | 82 | GREEN | 17 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 37 | GREEN | 19 | No |
| EDGEUSDT | 55 | RED | 24 | No |
| EGLDUSDT | 55 | GREEN | 27 | No |
| EIGENUSDT | 65 | GREEN | 12 | No |
| ELICEUSDT | 39 | GREEN | 3 | No |
| ELSAUSDT | 73 | GREEN | 8 | Yes |
| ENAUSDT | 82 | GREEN | 32 | No |
| ENSOUSDT | 26 | GREEN | 13 | No |
| ENSUSDT | 73 | RED | 3 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 82 | GREEN | 34 | No |
| ETHFIUSDT | 82 | GREEN | 23 | No |
| ETHUSDT | 82 | GREEN | 34 | No |
| EULUSDT | 65 | GREEN | 17 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 82 | GREEN | 33 | No |
| FARTCOINUSDT | 82 | GREEN | 29 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 82 | GREEN | 24 | No |
| FFUSDT | 75 | RED | 25 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 70 | GREEN | 34 | No |
| FILUSDT | 82 | RED | 31 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 77 | GREEN | 22 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 14 | GREEN | 15 | No |
| FOGOUSDT | 16 | RED | 17 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 23 | GREEN | 19 | No |
| FRAXUSDT | 39 | GREEN | 35 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 82 | GREEN | 19 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 34 | GREEN | 12 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 53 | GREEN | 23 | No |
| GRAMUSDT | 82 | GREEN | 16 | No |
| GRASSUSDT | 82 | GREEN | 21 | No |
| GRIFFAINUSDT | 29 | GREEN | 19 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 69 | RED | 11 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 72 | RED | 14 | No |
| HAEDALUSDT | 23 | RED | 8 | No |
| HBARUSDT | 82 | GREEN | 27 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 35 | GREEN | 34 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 37 | GREEN | 15 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 82 | GREEN | 35 | No |
| ICNTUSDT | 82 | GREEN | 28 | No |
| ICPUSDT | 82 | GREEN | 27 | No |
| IDOLUSDT | 82 | RED | 26 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 29 | GREEN | 13 | No |
| INFYUSDT | 29 | RED | 7 | No |
| INITUSDT | 82 | GREEN | 32 | Yes |
| INJUSDT | 82 | GREEN | 31 | No |
| INUSDT | 25 | GREEN | 6 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 47 | RED | 3 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 54 | GREEN | 27 | No |
| JASMYUSDT | 52 | RED | 8 | No |
| JCTUSDT | 73 | GREEN | 7 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 48 | GREEN | 15 | No |
| JTOUSDT | 81 | GREEN | 23 | No |
| JUPUSDT | 82 | GREEN | 25 | No |
| KAIAUSDT | 58 | GREEN | 8 | No |
| KAITOUSDT | 67 | RED | 3 | No |
| KASUSDT | 82 | RED | 16 | No |
| KATUSDT | 20 | GREEN | 20 | No |
| KAVAUSDT | 57 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 19 | GREEN | 5 | No |
| KITEUSDT | 72 | GREEN | 16 | No |
| KMNOUSDT | 10 | GREEN | 7 | No |
| KUAISHOUUSDT | 22 | RED | 8 | No |
| LABUSDT | 78 | GREEN | 22 | No |
| LAUSDT | 28 | GREEN | 12 | No |
| LAYERUSDT | 11 | GREEN | 21 | No |
| LDOUSDT | 82 | RED | 24 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 82 | GREEN | 29 | No |
| LISTAUSDT | 53 | GREEN | 23 | No |
| LITUSDT | 82 | RED | 26 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 69 | GREEN | 18 | No |
| LTCUSDT | 82 | GREEN | 30 | No |
| LUMIAUSDT | 43 | GREEN | 25 | No |
| LUNAUSDT | 19 | GREEN | 11 | No |
| LUNCUSDT | 32 | RED | 20 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 71 | RED | 21 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 66 | GREEN | 20 | No |
| MARSCOINUSDT | 82 | RED | 15 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 66 | GREEN | 20 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 58 | GREEN | 33 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 60 | RED | 7 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 22 | GREEN | 9 | No |
| MIRAUSDT | 32 | GREEN | 30 | No |
| MMTUSDT | 82 | GREEN | 24 | No |
| MONUSDT | 82 | GREEN | 29 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 78 | GREEN | 15 | No |
| MOVEUSDT | 33 | GREEN | 15 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 74 | GREEN | 7 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 67 | GREEN | 4 | No |
| NEARUSDT | 82 | GREEN | 34 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 62 | RED | 3 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 78 | GREEN | 23 | No |
| NILUSDT | 22 | GREEN | 19 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 38 | GREEN | 26 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 82 | GREEN | 29 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 76 | RED | 6 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 82 | GREEN | 17 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 17 | GREEN | 10 | No |
| ORDIUSDT | 72 | GREEN | 11 | No |
| OUSDT | 73 | GREEN | 32 | Yes |
| PARTIUSDT | 53 | GREEN | 6 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 79 | GREEN | 27 | No |
| PENGUUSDT | 82 | GREEN | 22 | No |
| PEOPLEUSDT | 61 | GREEN | 5 | No |
| PEPEUSDT | 82 | GREEN | 33 | Yes |
| PHAUSDT | 22 | GREEN | 10 | No |
| PIEVERSEUSDT | 82 | GREEN | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 82 | GREEN | 22 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 55 | RED | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 79 | GREEN | 16 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 82 | RED | 33 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 80 | GREEN | 30 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 79 | GREEN | 16 | No |
| PROSUSDT | 68 | GREEN | 15 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 82 | GREEN | 34 | No |
| PYTHUSDT | 82 | GREEN | 26 | No |
| QNTUSDT | 82 | RED | 28 | No |
| QUSDT | 57 | GREEN | 15 | No |
| RAREUSDT | 37 | RED | 4 | No |
| RAVEUSDT | 68 | GREEN | 21 | No |
| RAYUSDT | 82 | GREEN | 24 | No |
| RECALLUSDT | 11 | GREEN | 13 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 82 | GREEN | 27 | No |
| RESOLVUSDT | 43 | GREEN | 24 | No |
| REUSDT | 52 | GREEN | 8 | No |
| REZUSDT | 15 | RED | 16 | No |
| RIVERUSDT | 82 | GREEN | 26 | No |
| ROBOUSDT | 29 | GREEN | 13 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 75 | GREEN | 17 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 38 | GREEN | 8 | No |
| SANDUSDT | 82 | GREEN | 26 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 67 | GREEN | 12 | No |
| SEIUSDT | 82 | GREEN | 23 | No |
| SENTUSDT | 65 | GREEN | 13 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 82 | GREEN | 28 | No |
| SIRENUSDT | 57 | GREEN | 19 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 82 | GREEN | 33 | No |
| SKYUSDT | 72 | GREEN | 16 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 82 | GREEN | 33 | No |
| SOMIUSDT | 31 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 52 | GREEN | 12 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 51 | RED | 15 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 30 | RED | 5 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 61 | RED | 8 | No |
| STOUSDT | 9 | RED | 11 | No |
| STRKUSDT | 82 | RED | 34 | Yes |
| STXUSDT | 82 | GREEN | 17 | No |
| SUIUSDT | 82 | GREEN | 30 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 16 | GREEN | 7 | No |
| TAGUSDT | 64 | GREEN | 10 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 82 | GREEN | 35 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 82 | GREEN | 27 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 14 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 63 | GREEN | 17 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 82 | GREEN | 32 | No |
| TRUSTUSDT | 53 | GREEN | 19 | No |
| TRXUSDT | 82 | GREEN | 25 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 69 | RED | 13 | No |
| UBUSDT | 62 | GREEN | 12 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 76 | RED | 14 | No |
| UNIUSDT | 82 | RED | 34 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 82 | GREEN | 32 | No |
| USUALUSDT | 22 | GREEN | 6 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 61 | RED | 2 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 39 | GREEN | 16 | No |
| VIRTUALUSDT | 82 | GREEN | 17 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 82 | RED | 33 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 27 | GREEN | 11 | No |
| WIFUSDT | 82 | GREEN | 24 | No |
| WLDUSDT | 82 | GREEN | 30 | No |
| WLFIUSDT | 82 | GREEN | 22 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 53 | GREEN | 23 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 82 | RED | 29 | No |
| XMRUSDT | 82 | GREEN | 31 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 82 | GREEN | 26 | No |
| XRPUSDT | 82 | GREEN | 36 | Yes |
| XTZUSDT | 21 | GREEN | 12 | No |
| XVGUSDT | 30 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 56 | RED | 18 | No |
| ZBTUSDT | 21 | GREEN | 11 | No |
| ZECUSDT | 82 | GREEN | 36 | No |
| ZENUSDT | 71 | GREEN | 19 | No |
| ZESTUSDT | 42 | RED | 27 | No |
| ZETAUSDT | 70 | GREEN | 28 | No |
| ZILUSDT | 29 | GREEN | 14 | No |
| ZKCUSDT | 14 | GREEN | 16 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 75 | GREEN | 14 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 82 | GREEN | 26 | No |
| 牛来USDT | 78 | GREEN | 21 | No |
| 龙虾USDT | 77 | GREEN | 40 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4732 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 15 | 1596 |
| $100m+ 24h futures turnover | 4 | 304 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7318; negative outcomes: 15695; flat: 0
- Win rate among scored outcomes: 31.8%
- Gross positive outcomes: 29149.744082 USDT
- Gross negative outcomes: 59359.357811 USDT
- Total estimated net after trading fees: -30209.613729 USDT
- Profit factor (gross gains / gross losses): 0.491
- Average winning outcome: 3.983294 USDT
- Average losing outcome: -3.782055 USDT
- Mean estimated net result: -23.00 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3048 | 772 | 2276 | -28.92 |
| breakout | 3618 | 1383 | 2235 | -12.21 |
| ema_volume | 16347 | 5163 | 11184 | -24.28 |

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
