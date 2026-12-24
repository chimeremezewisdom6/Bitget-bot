# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-23T21:15:38.518135+00:00
- Session ended UTC: not recorded
- Collector cycles: 278
- Distinct symbols observed: 222
- Current Bitget turnover-watchlist contracts: 122
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2641
- Watch-only RSI conditions (no entry): 3891
- Two-snapshot order-book shadow outcomes: 23468
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 18

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 815
- Breakout-based trend starts found: 12677 (LONG: 5904; SHORT: 6773)
- Average direction-matching candle share in first hour: 24.7%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 815
- Complete trend events with early-window measurements: 12677

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12677 | 39.2% | 6132/12677 (48.4%) | 0.0230% |
| 10 | 12677 | 31.1% | 6202/12677 (48.9%) | 0.0366% |
| 15 | 12677 | 28.5% | 6208/12677 (49.0%) | 0.0414% |
| 20 | 12677 | 27.2% | 6206/12677 (49.0%) | 0.0403% |
| 30 | 12677 | 25.9% | 6166/12677 (48.6%) | 0.0447% |
| 60 | 12677 | 24.7% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 35
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| PIUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.2551% | 0.7509% | 0.7353% | 4.904x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.5815% | 0.6491% | 0.4259% | 2.967x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4005% | 0.7081% | 0.7995% | 6.576x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| DIAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5257% | 0.467% | 0.6345% | 0.925x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| POLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2683% | 0.2683% | -0.4999% | 13.232x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| SPKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4596% | 0.5917% | 0.6109% | 9.291x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PYTHUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2724% | 0.4216% | 1.2845% | 8.136x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5481% | 0.6484% | 0.622% | 5.106x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5015% | 0.5015% | 0.4239% | 1.539x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6133% | 0.4979% | 0.2104% | 1.589x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| POWERUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3274% | 0.5421% | 0.5061% | 0.491x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XPLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2779% | 0.5173% | 0.2946% | 1.668x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BSBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2812% | 0.3597% | 0.2546% | 0.675x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| STXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2787% | 0.3346% | 0.8878% | 1.708x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MORPHOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4978% | 0.245% | -0.4947% | 2.121x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BGBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0886% | 0.0725% | 0.057% | 23.434x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AXISUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6744% | 0.5204% | 0.6738% | 0.203x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MEWUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2574% | 0.479% | 0.4575% | 0.095x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.9946% | 0.9946% | 0.8825% | 1.25x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZENUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3955% | 0.3955% | 0.2113% | 6019.303x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| DASHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4477% | 0.275% | 0.1972% | 8.882x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1222% | 0.3472% | 0.775% | 8.833x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| DOSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1657% | 0.221% | 2.5441% | 18.186x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3771% | 0.4217% | 0.6428% | 0.252x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PHAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3626% | 0.3626% | -0.3111% | 22.778x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| CATIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.9795% | 2.3946% | 1.9543% | 1.381x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4804% | 0.4075% | 0.05% | 4.61x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SOLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3349% | 0.2359% | 0.1698% | 2.347x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| HOMEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7238% | 0.7724% | 0.4207% | 0.601x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BTWUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7392% | 0.4067% | 0.3647% | 0.284x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| QUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | 0.02% | -0.3783% | 0.3214% | 0.363x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2123% | 0.1729% | 0.1708% | 2.292x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8801% | 0.4762% | -0.7448% | 4.915x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ALLOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1958% | -2.2172% | -2.0271% | 0.321x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| CYBERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2462% | 0.2462% | 0.2271% | 0.216x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GRAMUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0554% | -0.207% | 0.411% | 30.572x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ETCUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2447% | 0.163% | 0.1809% | 4.106x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000BONKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2592% | 0.1554% | -0.1987% | 17.421x | 1/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| EGLDUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1662% | 0.2912% | 0.3862% | 0.075x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| IRYSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3852% | 0.1537% | 0.1839% | 3.571x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| HYPEUSDT | LONG | 2026-12-22 08:27 | 42 | 18 | 0 | 42 / 60 | 70.0% | 2.0457%
| ETHUSDT | LONG | 2026-12-22 08:25 | 41 | 19 | 0 | 41 / 60 | 68.33% | 1.482%
| SKYAIUSDT | LONG | 2026-12-22 01:36 | 41 | 19 | 0 | 41 / 60 | 68.33% | 32.4258%
| BTCUSDT | SHORT | 2026-12-22 23:29 | 19 | 41 | 0 | 41 / 60 | 68.33% | 1.2671%
| INITUSDT | SHORT | 2026-12-21 10:50 | 20 | 40 | 0 | 40 / 60 | 66.67% | 12.9584%
| TRUSTUSDT | LONG | 2026-12-21 13:49 | 40 | 20 | 0 | 40 / 60 | 66.67% | 0.4679%
| IDOLUSDT | SHORT | 2026-12-21 12:34 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0632%
| INITUSDT | SHORT | 2026-12-21 11:51 | 21 | 39 | 0 | 39 / 60 | 65.0% | 10.6538%
| IDOLUSDT | SHORT | 2026-12-21 12:34 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0632%
| SOLUSDT | LONG | 2026-12-22 08:25 | 39 | 19 | 2 | 39 / 60 | 65.0% | 1.1247%
| INITUSDT | SHORT | 2026-12-22 18:07 | 21 | 39 | 0 | 39 / 60 | 65.0% | 4.9941%
| BTWUSDT | SHORT | 2026-12-22 13:35 | 21 | 39 | 0 | 39 / 60 | 65.0% | 8.5703%
| ETHUSDT | SHORT | 2026-12-22 23:39 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.2637%
| HYPEUSDT | SHORT | 2026-12-23 00:05 | 20 | 39 | 1 | 39 / 60 | 65.0% | 1.2704%
| SKYAIUSDT | SHORT | 2026-12-23 05:04 | 21 | 39 | 0 | 39 / 60 | 65.0% | 4.5281%
| OUSDT | SHORT | 2026-12-23 03:03 | 19 | 39 | 2 | 39 / 60 | 65.0% | 8.458%
| TAOUSDT | SHORT | 2026-12-22 23:29 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.6433%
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
| ENAUSDT | SHORT | 2026-12-22 23:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.5572%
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
| SOLUSDT | SHORT | 2026-12-23 00:29 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.2142%
| XRPUSDT | SHORT | 2026-12-22 23:49 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.8681%
| ARBUSDT | SHORT | 2026-12-23 01:36 | 20 | 37 | 3 | 37 / 60 | 61.67% | 2.1384%
| TOWNSUSDT | LONG | 2026-12-23 02:11 | 37 | 20 | 3 | 37 / 60 | 61.67% | 12.776%
| BSBUSDT | LONG | 2026-12-23 16:26 | 37 | 23 | 0 | 37 / 60 | 61.67% | 4.6364%
| BCHUSDT | SHORT | 2026-12-23 00:36 | 22 | 37 | 1 | 37 / 60 | 61.67% | 0.6833%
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
| BTCUSDT | SHORT | 2026-12-20 21:37 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.5447%
| ZECUSDT | SHORT | 2026-12-21 05:15 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.8016%
| HYPEUSDT | SHORT | 2026-12-21 17:14 | 25 | 35 | 0 | 35 / 60 | 58.33% | 1.1589%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 28 | GREEN | 7 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 88 | GREEN | 12 | No |
| 1000SATSUSDT | 68 | GREEN | 3 | No |
| 1000XECUSDT | 21 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 88 | GREEN | 29 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 88 | GREEN | 22 | No |
| AEONUSDT | 61 | GREEN | 8 | No |
| AEROUSDT | 88 | RED | 27 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 13 | GREEN | 6 | No |
| AKEUSDT | 88 | GREEN | 19 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 88 | GREEN | 31 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 88 | GREEN | 15 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 79 | GREEN | 16 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 74 | GREEN | 10 | No |
| APTUSDT | 88 | GREEN | 25 | No |
| ARBUSDT | 88 | GREEN | 30 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 5 | RED | 14 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 83 | GREEN | 17 | No |
| ARXUSDT | 78 | GREEN | 6 | No |
| ASTERUSDT | 88 | GREEN | 15 | No |
| ATOMUSDT | 88 | RED | 17 | No |
| ATUSDT | 66 | GREEN | 8 | No |
| AUCTIONUSDT | 12 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 88 | GREEN | 32 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 61 | GREEN | 11 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 20 | GREEN | 6 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 49 | GREEN | 6 | No |
| BABYUSDT | 47 | GREEN | 23 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 67 | RED | 11 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 65 | RED | 15 | No |
| BASEDUSDT | 52 | GREEN | 9 | No |
| BATUSDT | 46 | GREEN | 10 | No |
| BBUSDT | 20 | GREEN | 19 | No |
| BCHUSDT | 88 | RED | 28 | No |
| BEAMUSDT | 76 | GREEN | 11 | No |
| BEATUSDT | 86 | RED | 16 | No |
| BERAUSDT | 50 | RED | 5 | No |
| BGBUSDT | 88 | RED | 9 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 53 | GREEN | 7 | No |
| BILLUSDT | 66 | RED | 7 | No |
| BIOUSDT | 49 | GREEN | 15 | No |
| BIRBUSDT | 67 | GREEN | 17 | No |
| BLESSUSDT | 88 | RED | 18 | No |
| BLURUSDT | 30 | GREEN | 18 | No |
| BNBUSDT | 88 | RED | 29 | No |
| BOMEUSDT | 47 | GREEN | 26 | No |
| BREVUSDT | 28 | RED | 4 | No |
| BRUSDT | 71 | RED | 15 | No |
| BSBUSDT | 71 | GREEN | 25 | No |
| BSVUSDT | 40 | RED | 6 | No |
| BTCUSDT | 87 | GREEN | 30 | Yes |
| BTWUSDT | 88 | RED | 32 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 25 | GREEN | 18 | No |
| CAPUSDT | 69 | RED | 33 | No |
| CATIUSDT | 5 | GREEN | 22 | No |
| CCUSDT | 21 | RED | 13 | No |
| CELOUSDT | 5 | GREEN | 32 | No |
| CFGUSDT | 82 | RED | 2 | No |
| CFXUSDT | 65 | GREEN | 12 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 86 | GREEN | 11 | No |
| CHZUSDT | 15 | GREEN | 11 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 76 | GREEN | 8 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 49 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 65 | GREEN | 8 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 69 | RED | 1 | No |
| CROSSUSDT | 17 | RED | 21 | No |
| CROUSDT | 48 | GREEN | 12 | No |
| CRVUSDT | 88 | RED | 14 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 88 | RED | 13 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 22 | RED | 15 | No |
| CYSUSDT | 64 | RED | 15 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 83 | RED | 7 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 20 | RED | 6 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 35 | GREEN | 3 | No |
| DIAUSDT | 10 | GREEN | 28 | No |
| DOGEUSDT | 88 | GREEN | 31 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 26 | GREEN | 10 | No |
| DOSUSDT | 46 | GREEN | 9 | No |
| DOTUSDT | 88 | GREEN | 11 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 37 | GREEN | 19 | No |
| EDGEUSDT | 61 | GREEN | 16 | No |
| EGLDUSDT | 61 | GREEN | 11 | No |
| EIGENUSDT | 71 | GREEN | 10 | No |
| ELICEUSDT | 39 | GREEN | 3 | No |
| ELSAUSDT | 73 | GREEN | 8 | Yes |
| ENAUSDT | 87 | RED | 29 | No |
| ENSOUSDT | 32 | RED | 8 | No |
| ENSUSDT | 73 | RED | 3 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 88 | RED | 20 | No |
| ETHFIUSDT | 88 | RED | 14 | No |
| ETHUSDT | 87 | GREEN | 31 | No |
| EULUSDT | 71 | RED | 5 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 87 | GREEN | 26 | No |
| FARTCOINUSDT | 88 | GREEN | 23 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 88 | RED | 16 | No |
| FFUSDT | 81 | RED | 20 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 76 | RED | 31 | No |
| FILUSDT | 88 | RED | 23 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 83 | GREEN | 12 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 22 | GREEN | 10 | No |
| FOLKSUSDT | 38 | GREEN | 8 | No |
| FORMUSDT | 29 | GREEN | 5 | No |
| FRAXUSDT | 45 | RED | 33 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 88 | RED | 8 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 40 | GREEN | 6 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 59 | GREEN | 3 | No |
| GRAMUSDT | 88 | GREEN | 14 | No |
| GRASSUSDT | 88 | GREEN | 21 | No |
| GRIFFAINUSDT | 35 | GREEN | 14 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 69 | RED | 11 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 78 | RED | 11 | No |
| HAEDALUSDT | 33 | GREEN | 9 | No |
| HBARUSDT | 88 | RED | 23 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 41 | GREEN | 34 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 38 | GREEN | 15 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 87 | RED | 34 | No |
| ICNTUSDT | 88 | RED | 31 | No |
| ICPUSDT | 88 | GREEN | 16 | No |
| IDOLUSDT | 88 | GREEN | 27 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 29 | RED | 7 | No |
| INITUSDT | 88 | RED | 34 | Yes |
| INJUSDT | 88 | GREEN | 24 | No |
| INUSDT | 30 | RED | 15 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 57 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 60 | RED | 11 | No |
| JASMYUSDT | 62 | RED | 7 | No |
| JCTUSDT | 83 | GREEN | 7 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 30 | RED | 17 | No |
| JSTUSDT | 55 | GREEN | 11 | No |
| JTOUSDT | 87 | GREEN | 23 | No |
| JUPUSDT | 88 | RED | 19 | No |
| KAIAUSDT | 64 | RED | 8 | No |
| KAITOUSDT | 77 | RED | 8 | No |
| KASUSDT | 88 | GREEN | 17 | No |
| KATUSDT | 26 | GREEN | 12 | No |
| KAVAUSDT | 57 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 29 | RED | 7 | No |
| KITEUSDT | 78 | GREEN | 7 | No |
| KMNOUSDT | 20 | RED | 4 | No |
| KUAISHOUUSDT | 22 | RED | 8 | No |
| LABUSDT | 88 | GREEN | 13 | No |
| LAUSDT | 29 | GREEN | 13 | No |
| LAYERUSDT | 17 | GREEN | 13 | No |
| LDOUSDT | 88 | GREEN | 24 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 88 | RED | 26 | No |
| LISTAUSDT | 59 | RED | 11 | No |
| LITUSDT | 88 | RED | 19 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 75 | GREEN | 4 | No |
| LTCUSDT | 88 | RED | 26 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 37 | GREEN | 13 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 77 | GREEN | 8 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 72 | GREEN | 4 | No |
| MARSCOINUSDT | 88 | RED | 12 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 5 | RED | 18 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 72 | GREEN | 7 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 64 | GREEN | 18 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 65 | GREEN | 16 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MEWUSDT | 5 | GREEN | 29 | No |
| MINAUSDT | 32 | RED | 6 | No |
| MIRAUSDT | 38 | RED | 19 | No |
| MMTUSDT | 88 | GREEN | 29 | No |
| MONUSDT | 88 | GREEN | 15 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 84 | RED | 18 | No |
| MOVEUSDT | 33 | GREEN | 15 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 84 | GREEN | 4 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 72 | GREEN | 7 | No |
| NEARUSDT | 87 | RED | 33 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 68 | RED | 3 | No |
| NEOUSDT | 15 | GREEN | 10 | No |
| NIGHTUSDT | 84 | GREEN | 9 | No |
| NILUSDT | 23 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 44 | GREEN | 14 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 88 | GREEN | 24 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 82 | RED | 18 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 88 | GREEN | 14 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 19 | GREEN | 5 | No |
| ORDIUSDT | 78 | GREEN | 5 | No |
| OUSDT | 79 | GREEN | 30 | Yes |
| PARTIUSDT | 63 | GREEN | 0 | No |
| PBRUSDT | 30 | GREEN | 4 | No |
| PENDLEUSDT | 85 | GREEN | 14 | No |
| PENGUUSDT | 88 | RED | 26 | No |
| PEOPLEUSDT | 61 | GREEN | 5 | No |
| PEPEUSDT | 88 | RED | 30 | Yes |
| PHAUSDT | 28 | RED | 6 | No |
| PIEVERSEUSDT | 87 | GREEN | 29 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 88 | GREEN | 24 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 65 | GREEN | 8 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 85 | RED | 9 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 88 | RED | 34 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 86 | RED | 32 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 85 | GREEN | 10 | No |
| PROSUSDT | 74 | RED | 17 | No |
| PROVEUSDT | 12 | GREEN | 22 | No |
| PUMPUSDT | 88 | RED | 33 | No |
| PYTHUSDT | 88 | RED | 11 | No |
| QNTUSDT | 88 | RED | 17 | No |
| QUSDT | 63 | GREEN | 31 | No |
| RAREUSDT | 37 | RED | 4 | No |
| RAVEUSDT | 74 | GREEN | 7 | No |
| RAYUSDT | 88 | GREEN | 7 | No |
| RECALLUSDT | 12 | GREEN | 13 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 88 | RED | 16 | No |
| RESOLVUSDT | 49 | GREEN | 8 | No |
| REUSDT | 53 | GREEN | 8 | No |
| REZUSDT | 25 | GREEN | 15 | No |
| RIVERUSDT | 88 | GREEN | 28 | No |
| ROBOUSDT | 35 | RED | 5 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 81 | GREEN | 9 | No |
| RVNUSDT | 20 | RED | 14 | No |
| SAHARAUSDT | 38 | GREEN | 8 | No |
| SANDUSDT | 88 | RED | 22 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 73 | GREEN | 5 | No |
| SEIUSDT | 88 | GREEN | 11 | No |
| SENTUSDT | 70 | GREEN | 39 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 88 | GREEN | 20 | No |
| SIRENUSDT | 63 | GREEN | 7 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 88 | GREEN | 33 | No |
| SKYUSDT | 78 | RED | 19 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 87 | RED | 35 | No |
| SOMIUSDT | 41 | RED | 5 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 58 | GREEN | 5 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 42 | GREEN | 13 | No |
| SPKUSDT | 56 | RED | 24 | No |
| SPXUSDT | 25 | GREEN | 4 | No |
| SQDUSDT | 30 | RED | 5 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 71 | RED | 7 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 88 | RED | 32 | Yes |
| STXUSDT | 88 | RED | 14 | No |
| SUIUSDT | 88 | RED | 29 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 30 | RED | 8 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 26 | GREEN | 6 | No |
| TAGUSDT | 70 | RED | 6 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 88 | RED | 30 | No |
| THETAUSDT | 28 | GREEN | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 88 | GREEN | 18 | No |
| TLMUSDT | 22 | GREEN | 27 | No |
| TNSRUSDT | 19 | GREEN | 15 | No |
| TOSHIUSDT | 5 | GREEN | 25 | No |
| TOWNSUSDT | 22 | RED | 16 | No |
| TRBUSDT | 69 | GREEN | 11 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 15 | GREEN | 17 | No |
| TRUMPUSDT | 88 | RED | 29 | No |
| TRUSTUSDT | 59 | GREEN | 21 | No |
| TRXUSDT | 88 | GREEN | 9 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 69 | RED | 13 | No |
| UBUSDT | 63 | GREEN | 13 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 82 | RED | 10 | No |
| UNIUSDT | 88 | RED | 28 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 88 | RED | 27 | No |
| USUALUSDT | 27 | RED | 8 | No |
| USUSDT | 11 | GREEN | 7 | No |
| VANAUSDT | 66 | GREEN | 8 | No |
| VELVETUSDT | 45 | GREEN | 12 | No |
| VETUSDT | 45 | GREEN | 12 | No |
| VIRTUALUSDT | 88 | GREEN | 19 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 88 | GREEN | 31 | No |
| WAXPUSDT | 10 | GREEN | 26 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 33 | GREEN | 10 | No |
| WIFUSDT | 88 | GREEN | 20 | No |
| WLDUSDT | 88 | GREEN | 29 | No |
| WLFIUSDT | 88 | RED | 15 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 59 | GREEN | 5 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 88 | GREEN | 26 | No |
| XMRUSDT | 88 | GREEN | 29 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 88 | GREEN | 22 | No |
| XRPUSDT | 87 | RED | 29 | Yes |
| XTZUSDT | 26 | GREEN | 13 | No |
| XVGUSDT | 30 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 57 | RED | 16 | No |
| ZBTUSDT | 21 | GREEN | 11 | No |
| ZECUSDT | 87 | RED | 36 | No |
| ZENUSDT | 77 | RED | 4 | No |
| ZESTUSDT | 48 | RED | 10 | No |
| ZETAUSDT | 76 | GREEN | 28 | No |
| ZILUSDT | 35 | GREEN | 15 | No |
| ZKCUSDT | 15 | GREEN | 16 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 81 | GREEN | 8 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 88 | RED | 25 | No |
| 牛来USDT | 84 | RED | 10 | No |
| 龙虾USDT | 83 | GREEN | 20 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4580 |
| $1m–$10m 24h futures turnover | 50 | 4997 |
| $10m–$100m 24h futures turnover | 18 | 1800 |
| $100m+ 24h futures turnover | 4 | 400 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6250; negative outcomes: 17218; flat: 0
- Win rate among scored outcomes: 26.6%
- Gross positive outcomes: 21137.732518 USDT
- Gross negative outcomes: 66940.005705 USDT
- Total estimated net after trading fees: -45802.273187 USDT
- Profit factor (gross gains / gross losses): 0.316
- Average winning outcome: 3.382037 USDT
- Average losing outcome: -3.887792 USDT
- Mean estimated net result: -35.01 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3210 | 813 | 2397 | -35.53 |
| breakout | 2529 | 569 | 1960 | -40.56 |
| ema_volume | 17729 | 4868 | 12861 | -34.12 |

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
