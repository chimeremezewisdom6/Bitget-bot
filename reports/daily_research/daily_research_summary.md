# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-23T21:15:38.518135+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 218
- Current Bitget turnover-watchlist contracts: 122
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2451
- Watch-only RSI conditions (no entry): 4338
- Two-snapshot order-book shadow outcomes: 23211
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 18962
- Checks meeting 40+ same-colour candles: 18

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 815
- Breakout-based trend starts found: 12685 (LONG: 5840; SHORT: 6845)
- Average direction-matching candle share in first hour: 25.1%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 815
- Complete trend events with early-window measurements: 12685

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12685 | 39.6% | 6159/12685 (48.6%) | 0.0218% |
| 10 | 12685 | 31.5% | 6231/12685 (49.1%) | 0.0349% |
| 15 | 12685 | 28.9% | 6219/12685 (49.0%) | 0.0395% |
| 20 | 12685 | 27.5% | 6207/12685 (48.9%) | 0.0371% |
| 30 | 12685 | 26.2% | 6199/12685 (48.9%) | 0.0411% |
| 60 | 12685 | 25.1% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 203
- LONG/SHORT ignition candidates (score at least 4/7): 22
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| BTWUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 5.9534% | 8.1713% | 6.0715% | 5.098x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VELVETUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4013% | 0.4013% | 0.406% | 0.163x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| UNITASUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.1628% | -0.8746% | 0.3813% | 0.122x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| HBARUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1545% | -0.4182% | -0.4975% | 5.962x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| EVAAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4651% | 0.354% | 0.327% | 1.114x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BSBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4843% | 0.7894% | 1.2815% | 0.526x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4541% | -1.1116% | -1.9097% | 0.076x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| CRVUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1526% | -0.4563% | -0.7752% | 2.775x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| WETUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4312% | 0.8933% | 1.1201% | 1.569x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.397% | -0.6491% | -0.6397% | 1.438x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| DATAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1715% | 0.8636% | 0.9658% | 0.004x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2472% | 0.612% | 0.3298% | 0.347x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARXUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.566% | -0.566% | 0.7915% | 1.595x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1139% | -1.3161% | -1.7567% | 2.53x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| HYPEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2154% | -0.9604% | -1.0757% | 2.229x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| SKYAIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7738% | 3.5188% | 3.6509% | 0.568x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.6913% | 0.5333% | 0.3671% | 1.583x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TAOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2735% | -0.7221% | 0.7085% | 0.865x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2138% | -0.568% | -0.9935% | 2.22x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| AAVEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5439% | -0.9104% | -0.2712% | 2.869x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| UNIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2305% | -0.7339% | -0.4089% | 21.035x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| TRUMPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | 0.0393% | -0.1962% | -0.3409% | 2.101x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| TLMUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.5181% | 0.0% | 0.6877% | 3.896x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ETCUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1021% | -0.3666% | -0.4098% | 1.581x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| PENDLEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1721% | -0.5146% | -0.1545% | 9.318x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| KATUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1249% | 0.4175% | 0.2809% | 0.046x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VETUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.8463% | -0.9627% | -0.9448% | 3.687x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| LSKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5195% | -0.5195% | -1.3045% | 4.549x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| PYTHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2902% | -0.5068% | -1.3195% | 4.045x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| LAYERUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.353% | -0.353% | -0.1884% | 16.232x | 2/1 | NO_CLEAR_OI_CONFIRMATION |
| RAYUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3827% | -1.0035% | -0.8138% | 61.798x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| BSVUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2825% | -0.6334% | -0.6108% | 0.394x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| KGENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5876% | -0.4707% | -0.012% | 49.973x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| 1000XECUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2014% | -0.313% | -0.2022% | 54.418x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| APRUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.089% | 0.3126% | 0.357% | 3.582x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2048% | -0.4769% | -0.9351% | 2.168x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| SOLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1627% | -0.5739% | -0.3176% | 1.019x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| NEARUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0136% | -0.6115% | -0.7305% | 1.65x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| PEPEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2153% | -0.704% | -3.3067% | 0.305x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SUIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0704% | -0.5079% | -0.7693% | 2.225x | 2/3 | NO_CLEAR_OI_CONFIRMATION |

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
| 1000BONKUSDT | 84 | RED | 10 | No |
| 1000SATSUSDT | 64 | GREEN | 4 | No |
| 1000XECUSDT | 17 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 84 | GREEN | 28 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 84 | GREEN | 20 | No |
| AEONUSDT | 57 | GREEN | 6 | No |
| AEROUSDT | 84 | RED | 29 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 13 | GREEN | 6 | No |
| AKEUSDT | 84 | RED | 22 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 84 | GREEN | 34 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 84 | RED | 16 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 75 | GREEN | 20 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 70 | RED | 9 | No |
| APTUSDT | 84 | GREEN | 21 | No |
| ARBUSDT | 84 | GREEN | 30 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 79 | GREEN | 14 | No |
| ARXUSDT | 73 | GREEN | 13 | No |
| ASTERUSDT | 84 | GREEN | 13 | No |
| ATOMUSDT | 84 | RED | 17 | No |
| ATUSDT | 62 | RED | 8 | No |
| AUCTIONUSDT | 12 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 84 | GREEN | 25 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 57 | GREEN | 10 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 15 | GREEN | 16 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 45 | GREEN | 8 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 63 | RED | 15 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 60 | GREEN | 16 | No |
| BASEDUSDT | 48 | GREEN | 9 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 84 | RED | 27 | No |
| BEAMUSDT | 71 | RED | 3 | No |
| BEATUSDT | 81 | GREEN | 30 | No |
| BERAUSDT | 45 | GREEN | 24 | No |
| BGBUSDT | 84 | RED | 8 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 48 | RED | 20 | No |
| BILLUSDT | 61 | GREEN | 16 | No |
| BIOUSDT | 45 | GREEN | 13 | No |
| BIRBUSDT | 63 | GREEN | 14 | No |
| BLESSUSDT | 84 | RED | 12 | No |
| BLURUSDT | 25 | GREEN | 1 | No |
| BNBUSDT | 84 | RED | 26 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 24 | GREEN | 3 | No |
| BRUSDT | 66 | GREEN | 10 | No |
| BSBUSDT | 67 | GREEN | 21 | No |
| BSVUSDT | 36 | RED | 7 | No |
| BTCUSDT | 84 | GREEN | 31 | Yes |
| BTWUSDT | 84 | GREEN | 32 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 25 | GREEN | 18 | No |
| CAPUSDT | 65 | RED | 38 | No |
| CCUSDT | 21 | RED | 13 | No |
| CFGUSDT | 78 | RED | 3 | No |
| CFXUSDT | 61 | GREEN | 13 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 82 | RED | 13 | No |
| CHZUSDT | 11 | GREEN | 12 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 72 | GREEN | 7 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 49 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 61 | RED | 7 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 69 | RED | 1 | No |
| CROSSUSDT | 17 | RED | 21 | No |
| CROUSDT | 43 | GREEN | 10 | No |
| CRVUSDT | 84 | RED | 13 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 84 | RED | 15 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 18 | RED | 17 | No |
| CYSUSDT | 60 | RED | 17 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 79 | RED | 6 | No |
| DATAUSDT | 44 | GREEN | 8 | No |
| DEEPUSDT | 20 | RED | 6 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 31 | GREEN | 3 | No |
| DIAUSDT | 6 | RED | 30 | No |
| DOGEUSDT | 84 | GREEN | 31 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 26 | GREEN | 10 | No |
| DOSUSDT | 42 | GREEN | 9 | No |
| DOTUSDT | 84 | GREEN | 11 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 37 | GREEN | 19 | No |
| EDGEUSDT | 57 | GREEN | 12 | No |
| EGLDUSDT | 57 | GREEN | 11 | No |
| EIGENUSDT | 67 | GREEN | 10 | No |
| ELICEUSDT | 39 | GREEN | 3 | No |
| ELSAUSDT | 73 | GREEN | 8 | Yes |
| ENAUSDT | 84 | RED | 33 | No |
| ENSOUSDT | 27 | GREEN | 13 | No |
| ENSUSDT | 73 | RED | 3 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 84 | RED | 13 | No |
| ETHFIUSDT | 84 | RED | 14 | No |
| ETHUSDT | 84 | GREEN | 30 | No |
| EULUSDT | 66 | GREEN | 16 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 84 | RED | 25 | No |
| FARTCOINUSDT | 84 | GREEN | 23 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 84 | RED | 15 | No |
| FFUSDT | 77 | GREEN | 19 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 72 | GREEN | 26 | No |
| FILUSDT | 84 | RED | 23 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 78 | GREEN | 23 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 16 | GREEN | 8 | No |
| FOGOUSDT | 18 | GREEN | 11 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 25 | RED | 5 | No |
| FRAXUSDT | 41 | RED | 37 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 84 | RED | 8 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 36 | GREEN | 5 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 55 | GREEN | 3 | No |
| GRAMUSDT | 84 | GREEN | 15 | No |
| GRASSUSDT | 84 | GREEN | 18 | No |
| GRIFFAINUSDT | 31 | RED | 16 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 69 | RED | 11 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 74 | RED | 12 | No |
| HAEDALUSDT | 29 | GREEN | 9 | No |
| HBARUSDT | 84 | RED | 21 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 37 | GREEN | 36 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 38 | GREEN | 15 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 84 | RED | 37 | No |
| ICNTUSDT | 84 | GREEN | 26 | No |
| ICPUSDT | 84 | RED | 15 | No |
| IDOLUSDT | 83 | RED | 25 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 31 | RED | 8 | No |
| INFYUSDT | 29 | RED | 7 | No |
| INITUSDT | 84 | RED | 34 | Yes |
| INJUSDT | 84 | GREEN | 23 | No |
| INUSDT | 25 | GREEN | 6 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 53 | RED | 11 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 56 | RED | 12 | No |
| JASMYUSDT | 58 | RED | 8 | No |
| JCTUSDT | 79 | GREEN | 6 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 50 | GREEN | 16 | No |
| JTOUSDT | 83 | GREEN | 28 | No |
| JUPUSDT | 84 | RED | 15 | No |
| KAIAUSDT | 60 | RED | 8 | No |
| KAITOUSDT | 73 | RED | 5 | No |
| KASUSDT | 84 | RED | 17 | No |
| KATUSDT | 22 | GREEN | 16 | No |
| KAVAUSDT | 57 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 25 | RED | 9 | No |
| KITEUSDT | 74 | GREEN | 5 | No |
| KMNOUSDT | 16 | RED | 4 | No |
| KUAISHOUUSDT | 22 | RED | 8 | No |
| LABUSDT | 84 | GREEN | 11 | No |
| LAUSDT | 29 | GREEN | 13 | No |
| LAYERUSDT | 13 | GREEN | 10 | No |
| LDOUSDT | 84 | RED | 25 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 84 | GREEN | 28 | No |
| LISTAUSDT | 55 | RED | 10 | No |
| LITUSDT | 84 | RED | 17 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 71 | RED | 6 | No |
| LTCUSDT | 84 | RED | 32 | No |
| LUMIAUSDT | 44 | GREEN | 24 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 32 | RED | 20 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 73 | GREEN | 10 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 68 | RED | 7 | No |
| MARSCOINUSDT | 84 | RED | 11 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 67 | GREEN | 20 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 60 | GREEN | 13 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 60 | RED | 7 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 28 | RED | 3 | No |
| MIRAUSDT | 34 | RED | 17 | No |
| MMTUSDT | 84 | GREEN | 27 | No |
| MONUSDT | 84 | GREEN | 13 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 80 | GREEN | 20 | No |
| MOVEUSDT | 33 | GREEN | 15 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 80 | GREEN | 5 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 67 | GREEN | 4 | No |
| NEARUSDT | 84 | RED | 31 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 63 | GREEN | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 80 | RED | 7 | No |
| NILUSDT | 23 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 40 | GREEN | 17 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 84 | GREEN | 26 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 78 | RED | 21 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 84 | RED | 11 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 19 | GREEN | 5 | No |
| ORDIUSDT | 74 | RED | 6 | No |
| OUSDT | 75 | GREEN | 30 | Yes |
| PARTIUSDT | 59 | GREEN | 0 | No |
| PBRUSDT | 26 | GREEN | 3 | No |
| PENDLEUSDT | 81 | GREEN | 18 | No |
| PENGUUSDT | 84 | RED | 25 | No |
| PEOPLEUSDT | 61 | GREEN | 5 | No |
| PEPEUSDT | 84 | RED | 35 | Yes |
| PHAUSDT | 24 | RED | 7 | No |
| PIEVERSEUSDT | 84 | GREEN | 31 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 84 | GREEN | 18 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 61 | GREEN | 6 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 81 | GREEN | 7 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 84 | RED | 32 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 82 | RED | 33 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 81 | GREEN | 10 | No |
| PROSUSDT | 70 | GREEN | 18 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 84 | RED | 39 | No |
| PYTHUSDT | 84 | RED | 10 | No |
| QNTUSDT | 84 | RED | 16 | No |
| QUSDT | 59 | GREEN | 33 | No |
| RAREUSDT | 37 | RED | 4 | No |
| RAVEUSDT | 70 | GREEN | 9 | No |
| RAYUSDT | 84 | RED | 5 | No |
| RECALLUSDT | 12 | GREEN | 13 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 84 | RED | 19 | No |
| RESOLVUSDT | 45 | RED | 8 | No |
| REUSDT | 53 | GREEN | 8 | No |
| REZUSDT | 21 | GREEN | 15 | No |
| RIVERUSDT | 84 | GREEN | 30 | No |
| ROBOUSDT | 31 | RED | 3 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 76 | GREEN | 17 | No |
| RVNUSDT | 16 | GREEN | 16 | No |
| SAHARAUSDT | 38 | GREEN | 8 | No |
| SANDUSDT | 84 | RED | 25 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 69 | GREEN | 5 | No |
| SEIUSDT | 84 | GREEN | 11 | No |
| SENTUSDT | 65 | GREEN | 13 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 84 | GREEN | 20 | No |
| SIRENUSDT | 59 | GREEN | 7 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 84 | GREEN | 36 | No |
| SKYUSDT | 74 | RED | 24 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 84 | RED | 34 | No |
| SOMIUSDT | 37 | RED | 9 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 54 | RED | 6 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 38 | GREEN | 7 | No |
| SPKUSDT | 51 | RED | 15 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 30 | RED | 5 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 67 | RED | 10 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 84 | RED | 30 | Yes |
| STXUSDT | 84 | GREEN | 11 | No |
| SUIUSDT | 84 | RED | 32 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 30 | RED | 8 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 21 | GREEN | 12 | No |
| TAGUSDT | 66 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 84 | RED | 30 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 84 | GREEN | 16 | No |
| TLMUSDT | 18 | RED | 23 | No |
| TNSRUSDT | 14 | GREEN | 13 | No |
| TOWNSUSDT | 18 | RED | 17 | No |
| TRBUSDT | 65 | GREEN | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 84 | RED | 25 | No |
| TRUSTUSDT | 55 | GREEN | 20 | No |
| TRXUSDT | 84 | GREEN | 9 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 69 | RED | 13 | No |
| UBUSDT | 63 | GREEN | 13 | No |
| UMAUSDT | 17 | RED | 12 | No |
| UNITASUSDT | 78 | RED | 10 | No |
| UNIUSDT | 84 | RED | 28 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 84 | RED | 28 | No |
| USUALUSDT | 22 | GREEN | 6 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 61 | RED | 2 | No |
| VELVETUSDT | 41 | GREEN | 12 | No |
| VETUSDT | 41 | GREEN | 9 | No |
| VIRTUALUSDT | 84 | GREEN | 16 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 84 | GREEN | 31 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 29 | RED | 11 | No |
| WIFUSDT | 84 | GREEN | 18 | No |
| WLDUSDT | 84 | GREEN | 30 | No |
| WLFIUSDT | 84 | RED | 13 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 55 | RED | 5 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 84 | RED | 25 | No |
| XMRUSDT | 84 | RED | 31 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 84 | GREEN | 17 | No |
| XRPUSDT | 84 | GREEN | 29 | Yes |
| XTZUSDT | 21 | GREEN | 12 | No |
| XVGUSDT | 30 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 57 | RED | 16 | No |
| ZBTUSDT | 21 | GREEN | 11 | No |
| ZECUSDT | 84 | RED | 31 | No |
| ZENUSDT | 73 | RED | 3 | No |
| ZESTUSDT | 44 | GREEN | 18 | No |
| ZETAUSDT | 72 | GREEN | 22 | No |
| ZILUSDT | 31 | GREEN | 17 | No |
| ZKCUSDT | 15 | GREEN | 16 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 77 | RED | 13 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 84 | RED | 21 | No |
| 牛来USDT | 80 | RED | 11 | No |
| 龙虾USDT | 79 | GREEN | 23 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4523 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 18 | 1503 |
| $100m+ 24h futures turnover | 4 | 400 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6181; negative outcomes: 17030; flat: 0
- Win rate among scored outcomes: 26.6%
- Gross positive outcomes: 19199.293872 USDT
- Gross negative outcomes: 59198.791473 USDT
- Total estimated net after trading fees: -39999.497601 USDT
- Profit factor (gross gains / gross losses): 0.324
- Average winning outcome: 3.106179 USDT
- Average losing outcome: -3.476147 USDT
- Mean estimated net result: -30.68 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3345 | 551 | 2794 | -47.71 |
| breakout | 3471 | 1177 | 2294 | -16.02 |
| ema_volume | 16395 | 4453 | 11942 | -30.31 |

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
