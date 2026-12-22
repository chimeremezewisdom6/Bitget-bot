# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-22T20:40:39.934533+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 221
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2485
- Watch-only RSI conditions (no entry): 4502
- Two-snapshot order-book shadow outcomes: 23013
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 17971
- Checks meeting 40+ same-colour candles: 16

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 822
- Breakout-based trend starts found: 12680 (LONG: 5761; SHORT: 6919)
- Average direction-matching candle share in first hour: 24.6%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 822
- Complete trend events with early-window measurements: 12680

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12680 | 39.3% | 5955/12680 (47.0%) | 0.0072% |
| 10 | 12680 | 31.3% | 6033/12680 (47.6%) | 0.0128% |
| 15 | 12680 | 28.6% | 6021/12680 (47.5%) | 0.0133% |
| 20 | 12680 | 27.2% | 6049/12680 (47.7%) | 0.0135% |
| 30 | 12680 | 25.8% | 6058/12680 (47.8%) | 0.0218% |
| 60 | 12680 | 24.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 204
- LONG/SHORT ignition candidates (score at least 4/7): 35
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| PIEVERSEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.1585% | 0.4899% | 0.2914% | 3.819x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ORDERUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6989% | 0.6989% | 1.1725% | 8.063x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CKBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.0359% | 1.3589% | 1.0465% | 6.896x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CFXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2761% | 1.0435% | 0.5198% | 0.862x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RAVEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2418% | 0.8164% | 0.6969% | 1.75x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| B2USDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4699% | 0.7281% | 0.3195% | 1.59x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GIGGLEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2801% | 0.2801% | 0.2756% | 4.286x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PEOPLEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6359% | 0.7097% | -0.0432% | 47.821x | 2/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BTWUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 2.4533% | 5.0243% | 4.9924% | 5.689x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ICNTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6226% | 1.7487% | 1.3577% | 2.341x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BIRBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9243% | 1.7014% | 1.2807% | 5.838x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| POLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3071% | 0.4523% | 0.8405% | 3.604x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000BONKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.156% | 0.5744% | 0.3145% | 1.107x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| QNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.861% | 1.4205% | 1.4024% | 7.478x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4203% | -0.7072% | 1.3044% | 2.002x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| GRASSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5891% | 0.3436% | 0.46% | 0.153x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1767% | 2.1162% | 1.7662% | 2.039x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.755% | 0.5516% | 0.5538% | 1.561x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6806% | 0.5893% | 0.3453% | 0.01x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RECALLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.9589% | 0.5457% | 1.214% | 32.971x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2116% | 1.1151% | 1.4124% | 5.125x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LUMIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0959% | 0.7076% | 3.7163% | 0.702x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SOONUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3566% | 0.4589% | 0.4423% | 9.232x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TRBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.579% | 0.9979% | 3.3983% | 9.799x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3747% | 0.288% | 0.404% | 3.634x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| REUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.1049% | 1.8626% | 2.6851% | 2.546x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 龙虾USDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.05% | 2.7734% | 3.9498% | 0.784x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ALGOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1128% | -0.8584% | -0.1134% | 3.449x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| KATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3489% | 0.9653% | 0.8006% | 0.732x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5848% | 1.0664% | 1.5831% | 0.503x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SAPIENUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1714% | 1.062% | 4.1385% | 9.689x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EGLDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3435% | 1.3004% | 0.5128% | 0.445x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WLFIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.64% | 0.9631% | 0.7498% | 2.298x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| WIFUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2786% | 0.4651% | 0.6685% | 1.516x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BEATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8683% | 1.5356% | 1.6343% | 0.347x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SHIBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4411% | 0.6631% | 0.6948% | 0.386x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PROSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.147% | 0.4422% | 0.2522% | 0.221x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4251% | 0.5676% | 0.5078% | 1.374x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.234% | 0.9101% | 0.4261% | 1.457x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EULUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4451% | 0.4451% | 0.4123% | 1.425x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000BONKUSDT | 80 | GREEN | 19 | No |
| 1000SATSUSDT | 58 | GREEN | 5 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 80 | GREEN | 29 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 80 | GREEN | 28 | No |
| AEONUSDT | 53 | GREEN | 10 | No |
| AEROUSDT | 80 | RED | 22 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 80 | GREEN | 33 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 80 | GREEN | 32 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 80 | GREEN | 12 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 70 | RED | 9 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 66 | GREEN | 21 | No |
| APTUSDT | 80 | GREEN | 25 | No |
| ARBUSDT | 80 | GREEN | 34 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 75 | GREEN | 17 | No |
| ARXUSDT | 70 | GREEN | 13 | No |
| ASTERUSDT | 80 | GREEN | 23 | No |
| ATOMUSDT | 80 | GREEN | 26 | No |
| ATUSDT | 58 | GREEN | 10 | No |
| AUCTIONUSDT | 9 | GREEN | 13 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 80 | GREEN | 25 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 53 | GREEN | 18 | No |
| AXLUSDT | 24 | GREEN | 14 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 41 | GREEN | 23 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 59 | RED | 31 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 57 | GREEN | 20 | No |
| BASEDUSDT | 44 | GREEN | 25 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 80 | GREEN | 33 | No |
| BEAMUSDT | 71 | RED | 3 | No |
| BEATUSDT | 78 | GREEN | 35 | No |
| BERAUSDT | 42 | GREEN | 22 | No |
| BGBUSDT | 80 | GREEN | 15 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 45 | RED | 19 | No |
| BILLUSDT | 58 | GREEN | 19 | No |
| BIOUSDT | 41 | GREEN | 13 | No |
| BIRBUSDT | 59 | GREEN | 26 | No |
| BLESSUSDT | 80 | RED | 28 | No |
| BLURUSDT | 25 | GREEN | 1 | No |
| BNBUSDT | 80 | GREEN | 32 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 64 | GREEN | 14 | No |
| BSBUSDT | 63 | GREEN | 11 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 80 | GREEN | 36 | Yes |
| BTWUSDT | 80 | GREEN | 35 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 61 | GREEN | 17 | No |
| CCUSDT | 18 | RED | 14 | No |
| CFGUSDT | 74 | RED | 7 | No |
| CFXUSDT | 57 | GREEN | 21 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 78 | GREEN | 22 | No |
| CHZUSDT | 7 | GREEN | 23 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 68 | GREEN | 26 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 44 | RED | 9 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 57 | GREEN | 15 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 69 | RED | 1 | No |
| CROSSUSDT | 17 | RED | 21 | No |
| CROUSDT | 38 | GREEN | 4 | No |
| CRVUSDT | 80 | GREEN | 20 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 80 | RED | 16 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 56 | GREEN | 25 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 75 | GREEN | 27 | No |
| DATAUSDT | 38 | GREEN | 5 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 25 | RED | 1 | No |
| DOGEUSDT | 80 | GREEN | 30 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 23 | GREEN | 10 | No |
| DOSUSDT | 38 | GREEN | 15 | No |
| DOTUSDT | 80 | GREEN | 17 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 37 | GREEN | 19 | No |
| EDGEUSDT | 53 | GREEN | 23 | No |
| EGLDUSDT | 53 | GREEN | 25 | No |
| EIGENUSDT | 63 | GREEN | 13 | No |
| ELICEUSDT | 39 | GREEN | 3 | No |
| ELSAUSDT | 73 | GREEN | 8 | Yes |
| ENAUSDT | 80 | GREEN | 33 | No |
| ENSOUSDT | 24 | GREEN | 15 | No |
| ENSUSDT | 73 | RED | 3 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 80 | GREEN | 33 | No |
| ETHFIUSDT | 80 | GREEN | 23 | No |
| ETHUSDT | 80 | GREEN | 34 | No |
| EULUSDT | 63 | GREEN | 16 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 80 | GREEN | 35 | No |
| FARTCOINUSDT | 80 | GREEN | 28 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 80 | GREEN | 23 | No |
| FFUSDT | 73 | RED | 25 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 68 | GREEN | 32 | No |
| FILUSDT | 80 | RED | 30 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 75 | GREEN | 23 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 12 | GREEN | 11 | No |
| FOGOUSDT | 14 | RED | 18 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 21 | GREEN | 19 | No |
| FRAXUSDT | 37 | GREEN | 35 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 80 | GREEN | 17 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 32 | RED | 14 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 51 | GREEN | 18 | No |
| GRAMUSDT | 80 | GREEN | 16 | No |
| GRASSUSDT | 80 | GREEN | 19 | No |
| GRIFFAINUSDT | 27 | GREEN | 19 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 69 | RED | 11 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 70 | RED | 15 | No |
| HAEDALUSDT | 23 | RED | 8 | No |
| HBARUSDT | 80 | GREEN | 24 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 33 | GREEN | 33 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 35 | GREEN | 14 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 80 | GREEN | 37 | No |
| ICNTUSDT | 80 | GREEN | 27 | No |
| ICPUSDT | 80 | GREEN | 29 | No |
| IDOLUSDT | 80 | RED | 25 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 27 | GREEN | 14 | No |
| INFYUSDT | 29 | RED | 7 | No |
| INITUSDT | 80 | GREEN | 32 | Yes |
| INJUSDT | 80 | GREEN | 32 | No |
| INUSDT | 25 | GREEN | 6 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 47 | RED | 3 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 52 | GREEN | 26 | No |
| JASMYUSDT | 52 | RED | 8 | No |
| JCTUSDT | 73 | GREEN | 7 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 46 | GREEN | 12 | No |
| JTOUSDT | 79 | GREEN | 25 | No |
| JUPUSDT | 80 | GREEN | 26 | No |
| KAIAUSDT | 56 | GREEN | 8 | No |
| KAITOUSDT | 67 | RED | 3 | No |
| KASUSDT | 80 | GREEN | 15 | No |
| KATUSDT | 18 | GREEN | 19 | No |
| KAVAUSDT | 57 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 19 | GREEN | 5 | No |
| KITEUSDT | 70 | GREEN | 21 | No |
| KMNOUSDT | 10 | GREEN | 7 | No |
| KUAISHOUUSDT | 22 | RED | 8 | No |
| LABUSDT | 78 | GREEN | 22 | No |
| LAUSDT | 26 | GREEN | 13 | No |
| LAYERUSDT | 9 | GREEN | 19 | No |
| LDOUSDT | 80 | RED | 19 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 80 | GREEN | 27 | No |
| LISTAUSDT | 51 | GREEN | 20 | No |
| LITUSDT | 80 | RED | 24 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 67 | GREEN | 20 | No |
| LTCUSDT | 80 | GREEN | 28 | No |
| LUMIAUSDT | 41 | GREEN | 25 | No |
| LUNAUSDT | 17 | GREEN | 11 | No |
| LUNCUSDT | 32 | RED | 20 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 69 | RED | 24 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 64 | GREEN | 18 | No |
| MARSCOINUSDT | 80 | RED | 16 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 64 | GREEN | 18 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 56 | GREEN | 30 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 60 | RED | 7 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 22 | GREEN | 9 | No |
| MIRAUSDT | 30 | GREEN | 32 | No |
| MMTUSDT | 80 | RED | 24 | No |
| MONUSDT | 80 | GREEN | 27 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 76 | GREEN | 15 | No |
| MOVEUSDT | 33 | GREEN | 15 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 74 | GREEN | 7 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 67 | GREEN | 4 | No |
| NEARUSDT | 80 | GREEN | 37 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 60 | RED | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 76 | GREEN | 22 | No |
| NILUSDT | 20 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 36 | GREEN | 27 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 80 | GREEN | 28 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 74 | GREEN | 8 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 80 | GREEN | 17 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 17 | GREEN | 10 | No |
| ORDIUSDT | 70 | GREEN | 11 | No |
| OUSDT | 71 | GREEN | 30 | Yes |
| PARTIUSDT | 53 | GREEN | 6 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 77 | GREEN | 27 | No |
| PENGUUSDT | 80 | GREEN | 19 | No |
| PEOPLEUSDT | 61 | GREEN | 5 | No |
| PEPEUSDT | 80 | GREEN | 32 | Yes |
| PHAUSDT | 20 | GREEN | 11 | No |
| PIEVERSEUSDT | 80 | RED | 29 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 80 | GREEN | 19 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 55 | RED | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 77 | GREEN | 15 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 80 | RED | 31 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 78 | RED | 31 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 77 | RED | 16 | No |
| PROSUSDT | 66 | GREEN | 18 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 80 | GREEN | 33 | No |
| PYTHUSDT | 80 | GREEN | 25 | No |
| QNTUSDT | 80 | GREEN | 23 | No |
| QUSDT | 55 | GREEN | 14 | No |
| RAREUSDT | 37 | RED | 4 | No |
| RAVEUSDT | 66 | GREEN | 21 | No |
| RAYUSDT | 80 | GREEN | 22 | No |
| RECALLUSDT | 9 | GREEN | 14 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 80 | GREEN | 26 | No |
| RESOLVUSDT | 41 | GREEN | 27 | No |
| REUSDT | 50 | GREEN | 7 | No |
| REZUSDT | 15 | RED | 16 | No |
| RIVERUSDT | 80 | GREEN | 26 | No |
| ROBOUSDT | 27 | GREEN | 11 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 73 | GREEN | 21 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 38 | GREEN | 8 | No |
| SANDUSDT | 80 | GREEN | 25 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 65 | GREEN | 11 | No |
| SEIUSDT | 80 | GREEN | 24 | No |
| SENTUSDT | 65 | GREEN | 13 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 80 | GREEN | 28 | No |
| SIRENUSDT | 55 | GREEN | 19 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 80 | GREEN | 31 | No |
| SKYUSDT | 70 | GREEN | 13 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 80 | GREEN | 32 | No |
| SOMIUSDT | 31 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 50 | GREEN | 12 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 51 | RED | 15 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 30 | RED | 5 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 61 | RED | 8 | No |
| STOUSDT | 7 | GREEN | 12 | No |
| STRKUSDT | 80 | RED | 33 | Yes |
| STXUSDT | 80 | GREEN | 15 | No |
| SUIUSDT | 80 | GREEN | 30 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 16 | GREEN | 7 | No |
| TAGUSDT | 62 | RED | 10 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 80 | GREEN | 34 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 80 | GREEN | 26 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 14 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 61 | GREEN | 17 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 80 | GREEN | 31 | No |
| TRUSTUSDT | 51 | GREEN | 19 | No |
| TRXUSDT | 80 | GREEN | 21 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 69 | RED | 13 | No |
| UBUSDT | 60 | GREEN | 13 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 74 | RED | 14 | No |
| UNIUSDT | 80 | RED | 33 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 80 | GREEN | 34 | No |
| USUALUSDT | 22 | GREEN | 6 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 61 | RED | 2 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 37 | GREEN | 14 | No |
| VIRTUALUSDT | 80 | GREEN | 17 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 80 | GREEN | 30 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 25 | GREEN | 9 | No |
| WIFUSDT | 80 | GREEN | 22 | No |
| WLDUSDT | 80 | GREEN | 29 | No |
| WLFIUSDT | 80 | GREEN | 21 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 51 | GREEN | 23 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 80 | GREEN | 29 | No |
| XMRUSDT | 80 | GREEN | 34 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 80 | GREEN | 26 | No |
| XRPUSDT | 80 | GREEN | 36 | Yes |
| XTZUSDT | 21 | GREEN | 12 | No |
| XVGUSDT | 30 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 54 | RED | 19 | No |
| ZBTUSDT | 21 | GREEN | 11 | No |
| ZECUSDT | 80 | GREEN | 37 | No |
| ZENUSDT | 69 | GREEN | 21 | No |
| ZESTUSDT | 40 | RED | 27 | No |
| ZETAUSDT | 68 | GREEN | 26 | No |
| ZILUSDT | 27 | GREEN | 12 | No |
| ZKCUSDT | 12 | GREEN | 13 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 73 | GREEN | 14 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 80 | GREEN | 27 | No |
| 牛来USDT | 76 | GREEN | 24 | No |
| 龙虾USDT | 75 | GREEN | 40 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4730 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 15 | 1598 |
| $100m+ 24h futures turnover | 4 | 302 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7271; negative outcomes: 15742; flat: 0
- Win rate among scored outcomes: 31.6%
- Gross positive outcomes: 28705.252777 USDT
- Gross negative outcomes: 59382.886168 USDT
- Total estimated net after trading fees: -30677.633391 USDT
- Profit factor (gross gains / gross losses): 0.483
- Average winning outcome: 3.947910 USDT
- Average losing outcome: -3.772258 USDT
- Mean estimated net result: -23.38 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3072 | 792 | 2280 | -27.11 |
| breakout | 3624 | 1375 | 2249 | -13.46 |
| ema_volume | 16317 | 5104 | 11213 | -24.87 |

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
