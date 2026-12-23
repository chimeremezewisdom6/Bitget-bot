# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-22T20:40:39.934533+00:00
- Session ended UTC: not recorded
- Collector cycles: 241
- Distinct symbols observed: 215
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2624
- Watch-only RSI conditions (no entry): 3924
- Two-snapshot order-book shadow outcomes: 23452
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 18725
- Checks meeting 40+ same-colour candles: 18

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 822
- Breakout-based trend starts found: 12682 (LONG: 5752; SHORT: 6930)
- Average direction-matching candle share in first hour: 24.3%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 822
- Complete trend events with early-window measurements: 12682

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12682 | 39.1% | 5975/12682 (47.1%) | 0.0179% |
| 10 | 12682 | 31.0% | 6062/12682 (47.8%) | 0.0226% |
| 15 | 12682 | 28.2% | 6038/12682 (47.6%) | 0.0207% |
| 20 | 12682 | 26.8% | 6062/12682 (47.8%) | 0.0197% |
| 30 | 12682 | 25.5% | 6081/12682 (47.9%) | 0.0275% |
| 60 | 12682 | 24.3% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 41
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| BSBUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 2.1185% | 4.9156% | 4.5433% | 5.108x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.5112% | 1.0277% | 0.4411% | 2.352x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ALGOUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.8576% | 1.6535% | 0.5177% | 9.165x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ATOMUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.3535% | 0.5208% | 0.3843% | 5.005x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KATUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5405% | 1.087% | 1.0554% | 0.555x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3166% | 0.6353% | 0.2261% | 3.348x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CAPUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -1.8398% | -1.7756% | -0.518% | 2.657x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| ETHUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2578% | 0.3333% | 0.1019% | 2.906x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TAOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8937% | 1.0731% | 0.3129% | 8.427x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2308% | 0.9295% | 0.5994% | 3.763x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| XLMUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1853% | 0.2738% | 0.0898% | 1.966x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| XMRUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.4562% | -0.4395% | 0.2564% | 1.867x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| FLUXUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1831% | -1.4459% | 3.4969% | 0.072x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VIRTUALUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6647% | 0.6981% | 0.1182% | 2.527x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BANKUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5534% | -0.4747% | 0.6168% | 3.1x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1743% | 1.0862% | 3.8266% | 1.718x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| NOTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1114% | 0.3349% | 1.9749% | 0.595x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUSTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.8345% | -0.6083% | 0.0086% | 1.312x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| PYTHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3964% | 0.5459% | 0.0361% | 1.192x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| B2USDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.413% | -0.7% | -0.0713% | 7.87x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| CKBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.491% | 1.1532% | 0.8128% | 1.124x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RAVEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.528% | -0.8421% | -0.4673% | 2.444x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| EIGENUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1385% | 0.4167% | 0.5071% | 17.957x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PARTIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5002% | -0.334% | -0.0653% | 2.385x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| GENIUSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.861% | -1.8438% | 1.0309% | 0.041x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2494% | 0.21% | 0.0809% | 0.953x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| NEARUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2314% | 0.8241% | 0.395% | 0.595x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1386% | 0.2448% | 0.4605% | 5.251x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DOGEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1229% | 0.1434% | -0.0705% | 3.277x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ONDOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.4304% | 1.233% | -0.0276% | 7.932x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| LINKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0523% | 0.3145% | 0.1745% | 0.046x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1889% | 0.5465% | 0.1316% | 5.514x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| APTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3512% | 0.2925% | 0.0503% | 0.671x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MMTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4743% | 0.953% | 0.9809% | 0.816x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WLFIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3044% | -0.9077% | -1.0023% | 0.494x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| RESOLVUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6188% | -0.4957% | -0.2029% | 2.825x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| SKYUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2478% | -0.4273% | -0.0543% | 0.12x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| OPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4823% | 0.4823% | -0.0117% | 0.457x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| LDOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2481% | 0.4975% | -0.2944% | 5.198x | 2/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| TIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2572% | 0.3002% | 0.0227% | 0.348x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000XECUSDT | 16 | RED | 26 | No |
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
| BREVUSDT | 23 | GREEN | 7 | No |
| BRUSDT | 66 | GREEN | 10 | No |
| BSBUSDT | 66 | GREEN | 10 | No |
| BSVUSDT | 35 | GREEN | 10 | No |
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
| CLSUSDT | 49 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 60 | GREEN | 17 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 69 | RED | 1 | No |
| CROSSUSDT | 17 | RED | 21 | No |
| CROUSDT | 43 | GREEN | 10 | No |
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
| DATAUSDT | 43 | GREEN | 25 | No |
| DEEPUSDT | 20 | RED | 6 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 30 | RED | 15 | No |
| DIAUSDT | 5 | GREEN | 14 | No |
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
| HAEDALUSDT | 28 | RED | 19 | No |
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
| IOTXUSDT | 52 | GREEN | 25 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 55 | GREEN | 27 | No |
| JASMYUSDT | 52 | RED | 8 | No |
| JCTUSDT | 78 | GREEN | 19 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 50 | GREEN | 16 | No |
| JTOUSDT | 82 | GREEN | 24 | No |
| JUPUSDT | 83 | GREEN | 26 | No |
| KAIAUSDT | 59 | GREEN | 9 | No |
| KAITOUSDT | 72 | GREEN | 31 | No |
| KASUSDT | 83 | GREEN | 17 | No |
| KATUSDT | 21 | GREEN | 21 | No |
| KAVAUSDT | 57 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 21 | RED | 16 | No |
| KITEUSDT | 73 | GREEN | 15 | No |
| KMNOUSDT | 10 | GREEN | 7 | No |
| KUAISHOUUSDT | 22 | RED | 8 | No |
| LABUSDT | 83 | GREEN | 20 | No |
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
| MINAUSDT | 27 | GREEN | 21 | No |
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
| PARTIUSDT | 58 | GREEN | 11 | No |
| PBRUSDT | 25 | RED | 15 | No |
| PENDLEUSDT | 80 | GREEN | 28 | No |
| PENGUUSDT | 83 | GREEN | 23 | No |
| PEOPLEUSDT | 61 | GREEN | 5 | No |
| PEPEUSDT | 83 | GREEN | 33 | Yes |
| PHAUSDT | 23 | GREEN | 10 | No |
| PIEVERSEUSDT | 83 | GREEN | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 83 | GREEN | 23 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 60 | GREEN | 7 | No |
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
| REZUSDT | 20 | GREEN | 17 | No |
| RIVERUSDT | 83 | GREEN | 27 | No |
| ROBOUSDT | 30 | GREEN | 14 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 76 | GREEN | 17 | No |
| RVNUSDT | 15 | RED | 15 | No |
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
| SOMIUSDT | 36 | GREEN | 22 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 53 | GREEN | 12 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 37 | RED | 18 | No |
| SPKUSDT | 51 | RED | 15 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 30 | RED | 5 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 66 | GREEN | 13 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 83 | RED | 32 | Yes |
| STXUSDT | 83 | GREEN | 17 | No |
| SUIUSDT | 83 | RED | 30 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 30 | RED | 8 | No |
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
| TOWNSUSDT | 17 | RED | 23 | No |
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
| UMAUSDT | 16 | RED | 15 | No |
| UNITASUSDT | 77 | RED | 15 | No |
| UNIUSDT | 83 | RED | 35 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 83 | GREEN | 31 | No |
| USUALUSDT | 22 | GREEN | 6 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 61 | RED | 2 | No |
| VELVETUSDT | 40 | GREEN | 34 | No |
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
| Under $1m 24h futures turnover | 50 | 4820 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 15 | 1500 |
| $100m+ 24h futures turnover | 4 | 400 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6148; negative outcomes: 17304; flat: 0
- Win rate among scored outcomes: 26.2%
- Gross positive outcomes: 18267.010734 USDT
- Gross negative outcomes: 61786.462086 USDT
- Total estimated net after trading fees: -43519.451352 USDT
- Profit factor (gross gains / gross losses): 0.296
- Average winning outcome: 2.971212 USDT
- Average losing outcome: -3.570646 USDT
- Mean estimated net result: -33.23 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 4380 | 911 | 3469 | -38.30 |
| breakout | 2781 | 814 | 1967 | -37.51 |
| ema_volume | 16291 | 4423 | 11868 | -31.13 |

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
