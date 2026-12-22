# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-22T20:40:39.934533+00:00
- Session ended UTC: not recorded
- Collector cycles: 17
- Distinct symbols observed: 223
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2619
- Watch-only RSI conditions (no entry): 4277
- Two-snapshot order-book shadow outcomes: 23104
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 18595
- Checks meeting 40+ same-colour candles: 18

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 822
- Breakout-based trend starts found: 12682 (LONG: 5750; SHORT: 6932)
- Average direction-matching candle share in first hour: 24.5%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 822
- Complete trend events with early-window measurements: 12682

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12682 | 39.3% | 5953/12682 (46.9%) | 0.0074% |
| 10 | 12682 | 31.2% | 6033/12682 (47.6%) | 0.0129% |
| 15 | 12682 | 28.5% | 6013/12682 (47.4%) | 0.0129% |
| 20 | 12682 | 27.0% | 6034/12682 (47.6%) | 0.0128% |
| 30 | 12682 | 25.7% | 6045/12682 (47.7%) | 0.0212% |
| 60 | 12682 | 24.5% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 204
- LONG/SHORT ignition candidates (score at least 4/7): 52
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| FLOKIUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.4473% | 1.354% | 1.6693% | 6.033x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.487% | 2.0561% | 2.0122% | 2.724x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.4771% | 1.2235% | 1.229% | 2.597x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SHIBUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.3699% | 1.0552% | 0.9854% | 1.91x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.0233% | 1.8834% | 1.0837% | 0.987x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CYSUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2184% | 0.8547% | 1.2512% | 1.557x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4364% | 1.5675% | 0.7933% | 1.406x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| UBUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3219% | 0.6052% | 0.5658% | 3.467x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| WIFUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5396% | 1.5441% | 1.0056% | 2.659x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VETUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3463% | 1.3051% | 1.1151% | 9.761x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LISTAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4054% | 0.6443% | 0.737% | 2.655x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CHZUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.0606% | -1.3595% | -0.9349% | 0.208x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| SANDUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2117% | 1.2839% | 1.1841% | 1.567x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RECALLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5984% | 2.2297% | 1.1056% | 1.147x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AUCTIONUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5464% | 0.998% | 0.7607% | 0.84x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.2762% | 2.4845% | 3.1651% | 0.773x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1019% | 0.977% | 0.8262% | 2.935x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| DOGEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2537% | 1.0622% | 1.1189% | 1.76x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3219% | 1.4183% | 0.8559% | 2.116x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FRAXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 2.4711% | 3.1087% | 2.1475% | 1.047x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ALGOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4183% | 2.4855% | 3.1679% | 2.39x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6529% | 0.5162% | 0.4694% | 6.41x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| UNITASUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9975% | 1.5038% | 0.3184% | 0.177x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| EGLDUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2951% | 0.8051% | 1.5077% | 0.163x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| CFGUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5016% | 0.8952% | 1.0215% | 3.766x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.25% | 0.8298% | 0.4648% | 2.396x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0424% | 0.8543% | 0.8586% | 0.578x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RENDERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.0767% | 1.1055% | 1.1131% | 0.779x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CKBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0% | 2.0376% | 1.8584% | 0.75x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1501% | 1.3158% | 1.0236% | 4.06x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2262% | 0.4535% | 0.2607% | 5.054x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AXISUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2354% | 2.5855% | 3.8131% | 0.615x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GENIUSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6973% | -1.279% | 4.8661% | 6.3x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BEATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7658% | 2.261% | 2.3461% | 0.391x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.125% | 0.5802% | 0.3161% | 1.828x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3641% | 0.9357% | 1.2307% | 0.53x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BTWUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 2.9843% | 4.867% | 4.6577% | 2.792x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MIRAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6468% | -1.4612% | -2.0188% | 4.823x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| APTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1414% | 1.3746% | 1.0739% | 4.019x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.026% | 0.708% | 0.7519% | 1.87x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000BONKUSDT | 83 | GREEN | 19 | No |
| 1000SATSUSDT | 58 | GREEN | 5 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 83 | GREEN | 30 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 83 | GREEN | 30 | No |
| AEONUSDT | 56 | RED | 10 | No |
| AEROUSDT | 83 | RED | 26 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 13 | GREEN | 6 | No |
| AKEUSDT | 83 | GREEN | 33 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 83 | RED | 32 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 83 | GREEN | 12 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 70 | RED | 9 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 69 | GREEN | 19 | No |
| APTUSDT | 83 | RED | 28 | No |
| ARBUSDT | 83 | GREEN | 34 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 78 | GREEN | 18 | No |
| ARXUSDT | 73 | GREEN | 13 | No |
| ASTERUSDT | 83 | GREEN | 24 | No |
| ATOMUSDT | 83 | GREEN | 26 | No |
| ATUSDT | 61 | RED | 12 | No |
| AUCTIONUSDT | 12 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 83 | GREEN | 28 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 56 | GREEN | 20 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 15 | GREEN | 16 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 44 | GREEN | 24 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 62 | RED | 32 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 60 | GREEN | 16 | No |
| BASEDUSDT | 47 | GREEN | 27 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 83 | GREEN | 30 | No |
| BEAMUSDT | 71 | RED | 3 | No |
| BEATUSDT | 81 | GREEN | 30 | No |
| BERAUSDT | 45 | GREEN | 24 | No |
| BGBUSDT | 83 | GREEN | 19 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 48 | RED | 20 | No |
| BILLUSDT | 61 | GREEN | 16 | No |
| BIOUSDT | 44 | GREEN | 14 | No |
| BIRBUSDT | 62 | GREEN | 22 | No |
| BLESSUSDT | 83 | RED | 30 | No |
| BLURUSDT | 25 | GREEN | 1 | No |
| BNBUSDT | 83 | GREEN | 33 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 66 | GREEN | 10 | No |
| BSBUSDT | 66 | GREEN | 10 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 83 | GREEN | 35 | Yes |
| BTWUSDT | 83 | GREEN | 35 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 25 | GREEN | 18 | No |
| CAPUSDT | 64 | RED | 17 | No |
| CCUSDT | 21 | RED | 13 | No |
| CFGUSDT | 77 | GREEN | 5 | No |
| CFXUSDT | 60 | GREEN | 21 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 81 | GREEN | 22 | No |
| CHZUSDT | 10 | GREEN | 23 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 71 | GREEN | 28 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 44 | RED | 9 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 60 | GREEN | 17 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 69 | RED | 1 | No |
| CROSSUSDT | 17 | RED | 21 | No |
| CROUSDT | 38 | GREEN | 4 | No |
| CRVUSDT | 83 | GREEN | 20 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 83 | RED | 18 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 59 | GREEN | 25 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 78 | GREEN | 27 | No |
| DATAUSDT | 38 | GREEN | 5 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 25 | RED | 1 | No |
| DOGEUSDT | 83 | GREEN | 29 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 26 | GREEN | 10 | No |
| DOSUSDT | 41 | GREEN | 18 | No |
| DOTUSDT | 83 | GREEN | 16 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 37 | GREEN | 19 | No |
| EDGEUSDT | 56 | RED | 24 | No |
| EGLDUSDT | 56 | GREEN | 26 | No |
| EIGENUSDT | 66 | GREEN | 14 | No |
| ELICEUSDT | 39 | GREEN | 3 | No |
| ELSAUSDT | 73 | GREEN | 8 | Yes |
| ENAUSDT | 83 | GREEN | 31 | No |
| ENSOUSDT | 27 | GREEN | 13 | No |
| ENSUSDT | 73 | RED | 3 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 83 | GREEN | 33 | No |
| ETHFIUSDT | 83 | GREEN | 24 | No |
| ETHUSDT | 83 | GREEN | 35 | No |
| EULUSDT | 66 | GREEN | 16 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 83 | GREEN | 33 | No |
| FARTCOINUSDT | 83 | GREEN | 29 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 83 | GREEN | 24 | No |
| FFUSDT | 76 | RED | 25 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 71 | GREEN | 31 | No |
| FILUSDT | 83 | GREEN | 29 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 78 | GREEN | 23 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 15 | GREEN | 15 | No |
| FOGOUSDT | 17 | RED | 16 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 24 | GREEN | 20 | No |
| FRAXUSDT | 40 | GREEN | 38 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 83 | GREEN | 20 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 35 | GREEN | 10 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 54 | GREEN | 21 | No |
| GRAMUSDT | 83 | GREEN | 17 | No |
| GRASSUSDT | 83 | GREEN | 21 | No |
| GRIFFAINUSDT | 30 | GREEN | 19 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 69 | RED | 11 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 73 | RED | 14 | No |
| HAEDALUSDT | 23 | RED | 8 | No |
| HBARUSDT | 83 | GREEN | 27 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 36 | GREEN | 34 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 38 | GREEN | 15 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 83 | GREEN | 35 | No |
| ICNTUSDT | 83 | GREEN | 28 | No |
| ICPUSDT | 83 | GREEN | 27 | No |
| IDOLUSDT | 83 | RED | 25 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 30 | GREEN | 14 | No |
| INFYUSDT | 29 | RED | 7 | No |
| INITUSDT | 83 | GREEN | 31 | Yes |
| INJUSDT | 83 | RED | 29 | No |
| INUSDT | 25 | GREEN | 6 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 47 | RED | 3 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 55 | GREEN | 27 | No |
| JASMYUSDT | 52 | RED | 8 | No |
| JCTUSDT | 74 | RED | 16 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 50 | GREEN | 16 | No |
| JTOUSDT | 82 | GREEN | 24 | No |
| JUPUSDT | 83 | GREEN | 26 | No |
| KAIAUSDT | 59 | GREEN | 9 | No |
| KAITOUSDT | 67 | RED | 3 | No |
| KASUSDT | 83 | GREEN | 17 | No |
| KATUSDT | 21 | GREEN | 21 | No |
| KAVAUSDT | 57 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 19 | GREEN | 5 | No |
| KITEUSDT | 73 | GREEN | 15 | No |
| KMNOUSDT | 10 | GREEN | 7 | No |
| KUAISHOUUSDT | 22 | RED | 8 | No |
| LABUSDT | 78 | GREEN | 22 | No |
| LAUSDT | 29 | GREEN | 13 | No |
| LAYERUSDT | 12 | GREEN | 20 | No |
| LDOUSDT | 83 | RED | 23 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 83 | GREEN | 28 | No |
| LISTAUSDT | 54 | GREEN | 22 | No |
| LITUSDT | 83 | RED | 26 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 70 | GREEN | 17 | No |
| LTCUSDT | 83 | RED | 29 | No |
| LUMIAUSDT | 44 | GREEN | 24 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 32 | RED | 20 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 72 | RED | 21 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 67 | GREEN | 21 | No |
| MARSCOINUSDT | 83 | GREEN | 15 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 67 | GREEN | 20 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 59 | GREEN | 30 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 60 | RED | 7 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 26 | GREEN | 26 | No |
| MIRAUSDT | 33 | GREEN | 29 | No |
| MMTUSDT | 83 | GREEN | 22 | No |
| MONUSDT | 83 | GREEN | 27 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 79 | GREEN | 14 | No |
| MOVEUSDT | 33 | GREEN | 15 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 74 | GREEN | 7 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 67 | GREEN | 4 | No |
| NEARUSDT | 83 | GREEN | 33 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 63 | GREEN | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 79 | GREEN | 24 | No |
| NILUSDT | 23 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 39 | GREEN | 26 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 83 | GREEN | 28 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 77 | RED | 6 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 83 | GREEN | 17 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 19 | GREEN | 5 | No |
| ORDIUSDT | 73 | GREEN | 12 | No |
| OUSDT | 74 | GREEN | 34 | Yes |
| PARTIUSDT | 53 | GREEN | 6 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 80 | GREEN | 28 | No |
| PENGUUSDT | 83 | GREEN | 23 | No |
| PEOPLEUSDT | 61 | GREEN | 5 | No |
| PEPEUSDT | 83 | GREEN | 33 | Yes |
| PHAUSDT | 23 | GREEN | 10 | No |
| PIEVERSEUSDT | 83 | GREEN | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 83 | GREEN | 23 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 55 | RED | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 80 | GREEN | 17 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 83 | GREEN | 30 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 81 | RED | 32 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 80 | RED | 16 | No |
| PROSUSDT | 69 | GREEN | 13 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 83 | GREEN | 34 | No |
| PYTHUSDT | 83 | GREEN | 25 | No |
| QNTUSDT | 83 | RED | 28 | No |
| QUSDT | 58 | GREEN | 15 | No |
| RAREUSDT | 37 | RED | 4 | No |
| RAVEUSDT | 69 | GREEN | 21 | No |
| RAYUSDT | 83 | GREEN | 26 | No |
| RECALLUSDT | 12 | GREEN | 13 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 83 | RED | 28 | No |
| RESOLVUSDT | 44 | GREEN | 23 | No |
| REUSDT | 53 | GREEN | 8 | No |
| REZUSDT | 15 | RED | 16 | No |
| RIVERUSDT | 83 | GREEN | 27 | No |
| ROBOUSDT | 30 | GREEN | 14 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 76 | GREEN | 17 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 38 | GREEN | 8 | No |
| SANDUSDT | 83 | RED | 26 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 68 | GREEN | 12 | No |
| SEIUSDT | 83 | GREEN | 23 | No |
| SENTUSDT | 65 | GREEN | 13 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 83 | GREEN | 29 | No |
| SIRENUSDT | 58 | GREEN | 19 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 83 | GREEN | 33 | No |
| SKYUSDT | 73 | GREEN | 17 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 83 | GREEN | 32 | No |
| SOMIUSDT | 31 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 53 | GREEN | 12 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 51 | RED | 15 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 30 | RED | 5 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 61 | RED | 8 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 83 | RED | 32 | Yes |
| STXUSDT | 83 | GREEN | 17 | No |
| SUIUSDT | 83 | RED | 30 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 21 | GREEN | 12 | No |
| TAGUSDT | 65 | GREEN | 11 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 83 | GREEN | 33 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 83 | GREEN | 28 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 14 | GREEN | 13 | No |
| TOWNSUSDT | 14 | GREEN | 13 | No |
| TRBUSDT | 64 | GREEN | 17 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 83 | GREEN | 31 | No |
| TRUSTUSDT | 54 | RED | 20 | No |
| TRXUSDT | 83 | GREEN | 26 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 69 | RED | 13 | No |
| UBUSDT | 63 | GREEN | 13 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 77 | RED | 15 | No |
| UNIUSDT | 83 | RED | 35 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 83 | GREEN | 31 | No |
| USUALUSDT | 22 | GREEN | 6 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 61 | RED | 2 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 40 | GREEN | 18 | No |
| VIRTUALUSDT | 83 | GREEN | 18 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 83 | RED | 32 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 28 | GREEN | 13 | No |
| WIFUSDT | 83 | RED | 25 | No |
| WLDUSDT | 83 | GREEN | 30 | No |
| WLFIUSDT | 83 | GREEN | 24 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 54 | GREEN | 20 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 83 | RED | 30 | No |
| XMRUSDT | 83 | GREEN | 30 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 83 | GREEN | 26 | No |
| XRPUSDT | 83 | GREEN | 35 | Yes |
| XTZUSDT | 21 | GREEN | 12 | No |
| XVGUSDT | 30 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 57 | RED | 16 | No |
| ZBTUSDT | 21 | GREEN | 11 | No |
| ZECUSDT | 83 | GREEN | 37 | No |
| ZENUSDT | 72 | GREEN | 20 | No |
| ZESTUSDT | 43 | RED | 28 | No |
| ZETAUSDT | 71 | GREEN | 27 | No |
| ZILUSDT | 30 | GREEN | 13 | No |
| ZKCUSDT | 15 | GREEN | 16 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 76 | GREEN | 15 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 83 | GREEN | 26 | No |
| 牛来USDT | 79 | GREEN | 22 | No |
| 龙虾USDT | 78 | GREEN | 40 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4745 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 15 | 1583 |
| $100m+ 24h futures turnover | 4 | 317 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 8410; negative outcomes: 14694; flat: 0
- Win rate among scored outcomes: 36.4%
- Gross positive outcomes: 34267.360991 USDT
- Gross negative outcomes: 54487.155685 USDT
- Total estimated net after trading fees: -20219.794695 USDT
- Profit factor (gross gains / gross losses): 0.629
- Average winning outcome: 4.074597 USDT
- Average losing outcome: -3.708123 USDT
- Mean estimated net result: -14.75 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2481 | 706 | 1775 | -25.57 |
| breakout | 3978 | 1637 | 2341 | -6.73 |
| ema_volume | 16645 | 6067 | 10578 | -15.05 |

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
