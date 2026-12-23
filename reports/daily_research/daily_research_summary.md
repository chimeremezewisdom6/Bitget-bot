# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-23T21:15:38.518135+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 217
- Current Bitget turnover-watchlist contracts: 122
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2510
- Watch-only RSI conditions (no entry): 4497
- Two-snapshot order-book shadow outcomes: 22993
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 19362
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

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 21
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| GRIFFAINUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5102% | 1.1553% | 0.9522% | 1.983x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETCUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1637% | -0.3676% | -0.6084% | 1.256x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| PYTHUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2911% | -0.5804% | -1.0947% | 2.89x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| RAVEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4585% | -0.4234% | -0.4303% | 18.078x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| JASMYUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1837% | -0.6581% | -0.4921% | 42.41x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| DOGEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4451% | -0.4048% | -0.9906% | 1.599x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| LITUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.7479% | -0.9658% | -0.6363% | 2.23x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| CHZUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6202% | -0.6202% | -0.821% | 2.968x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| JUPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3128% | -0.7269% | -0.8766% | 0.981x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| GALAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2475% | -0.6165% | -0.9353% | 14.574x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| STXUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.3873% | -2.4698% | -1.3388% | 4.496x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| PENDLEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.108% | -0.4841% | 0.1359% | 0.09x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RENDERUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3326% | -0.4007% | -0.3618% | 0.236x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| WETUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5368% | 0.9431% | 1.5776% | 4.753x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3765% | -0.772% | -0.7571% | 0.363x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| TRBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1352% | -0.3122% | -0.4069% | 0.739x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| ARXUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.566% | -0.566% | 0.7915% | 1.595x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6223% | -0.6223% | -1.2504% | 2.842x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ICNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 2.4286% | 2.4833% | 2.5929% | 19.22x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MIRAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1169% | -0.1946% | -0.1217% | 0.746x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ZROUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7987% | -1.2974% | -1.9065% | 1.882x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| TLMUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2571% | 1.0363% | 0.8002% | 1.769x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SIRENUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4094% | 0.4094% | 0.308% | 0.11x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SOMIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3079% | -0.4305% | -0.3279% | 1.854x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| 1000BONKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2595% | -0.4145% | -0.7474% | 11.059x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| PENGUUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3409% | -0.4643% | -0.458% | 0.611x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| VELVETUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.2998% | 0.1003% | 0.7141% | 196.954x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CRVUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3053% | -0.3814% | -0.9448% | 1.658x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| FLUXUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.394% | -0.9922% | -3.5098% | 18.475x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| GRASSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0293% | -0.2825% | -0.2462% | 1.737x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| PLUMEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1252% | -0.25% | -0.0778% | 0.577x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| SEIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3288% | -0.6555% | -0.717% | 1.565x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| LABUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3448% | -0.3939% | -0.6428% | 7.778x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| RAYUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2694% | -0.513% | -0.4982% | 3.979x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| COMPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4107% | -0.4107% | -0.1897% | 15.09x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| STONKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7402% | -1.1063% | 0.5447% | 0.097x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MINAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3284% | -0.7088% | -1.4253% | 52.528x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| TAGUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2959% | -0.4082% | -0.3816% | 3.843x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| FOGOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4699% | -0.2355% | -0.4435% | 4.194x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| BREVUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2784% | -0.2784% | -0.2242% | 3.472x | 0/1 | NO_CLEAR_OI_CONFIRMATION |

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
| 1000BONKUSDT | 86 | RED | 11 | No |
| 1000SATSUSDT | 66 | GREEN | 3 | No |
| 1000XECUSDT | 19 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 86 | GREEN | 29 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 86 | GREEN | 20 | No |
| AEONUSDT | 59 | GREEN | 6 | No |
| AEROUSDT | 86 | RED | 27 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 13 | GREEN | 6 | No |
| AKEUSDT | 86 | GREEN | 20 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 86 | GREEN | 29 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 86 | GREEN | 15 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 77 | GREEN | 17 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 72 | GREEN | 9 | No |
| APTUSDT | 86 | GREEN | 24 | No |
| ARBUSDT | 86 | RED | 29 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 81 | GREEN | 14 | No |
| ARXUSDT | 73 | GREEN | 13 | No |
| ASTERUSDT | 86 | GREEN | 15 | No |
| ATOMUSDT | 86 | RED | 17 | No |
| ATUSDT | 64 | GREEN | 9 | No |
| AUCTIONUSDT | 12 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 86 | GREEN | 26 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 59 | GREEN | 10 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 15 | GREEN | 16 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 47 | GREEN | 6 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 65 | RED | 12 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 60 | GREEN | 16 | No |
| BASEDUSDT | 50 | GREEN | 10 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 86 | RED | 29 | No |
| BEAMUSDT | 71 | RED | 3 | No |
| BEATUSDT | 81 | GREEN | 30 | No |
| BERAUSDT | 45 | GREEN | 24 | No |
| BGBUSDT | 86 | RED | 9 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 48 | RED | 20 | No |
| BILLUSDT | 61 | GREEN | 16 | No |
| BIOUSDT | 47 | GREEN | 13 | No |
| BIRBUSDT | 65 | GREEN | 16 | No |
| BLESSUSDT | 86 | RED | 15 | No |
| BLURUSDT | 25 | GREEN | 1 | No |
| BNBUSDT | 86 | RED | 30 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 26 | GREEN | 3 | No |
| BRUSDT | 66 | GREEN | 10 | No |
| BSBUSDT | 69 | GREEN | 22 | No |
| BSVUSDT | 38 | RED | 7 | No |
| BTCUSDT | 86 | GREEN | 30 | Yes |
| BTWUSDT | 86 | RED | 32 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 25 | GREEN | 18 | No |
| CAPUSDT | 67 | RED | 36 | No |
| CCUSDT | 21 | RED | 13 | No |
| CFGUSDT | 80 | RED | 3 | No |
| CFXUSDT | 63 | GREEN | 12 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 84 | RED | 11 | No |
| CHZUSDT | 13 | GREEN | 9 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 74 | GREEN | 8 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 49 | RED | 8 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 63 | RED | 7 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 69 | RED | 1 | No |
| CROSSUSDT | 17 | RED | 21 | No |
| CROUSDT | 43 | GREEN | 10 | No |
| CRVUSDT | 86 | RED | 14 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 86 | RED | 14 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 20 | RED | 18 | No |
| CYSUSDT | 62 | RED | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 81 | RED | 7 | No |
| DATAUSDT | 46 | GREEN | 7 | No |
| DEEPUSDT | 20 | RED | 6 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 33 | GREEN | 3 | No |
| DIAUSDT | 8 | GREEN | 27 | No |
| DOGEUSDT | 86 | GREEN | 30 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 26 | GREEN | 10 | No |
| DOSUSDT | 44 | GREEN | 8 | No |
| DOTUSDT | 86 | GREEN | 10 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 37 | GREEN | 19 | No |
| EDGEUSDT | 59 | GREEN | 14 | No |
| EGLDUSDT | 59 | GREEN | 10 | No |
| EIGENUSDT | 69 | GREEN | 10 | No |
| ELICEUSDT | 39 | GREEN | 3 | No |
| ELSAUSDT | 73 | GREEN | 8 | Yes |
| ENAUSDT | 86 | RED | 30 | No |
| ENSOUSDT | 27 | GREEN | 13 | No |
| ENSUSDT | 73 | RED | 3 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 86 | RED | 16 | No |
| ETHFIUSDT | 86 | RED | 15 | No |
| ETHUSDT | 86 | RED | 31 | No |
| EULUSDT | 66 | GREEN | 16 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 86 | GREEN | 27 | No |
| FARTCOINUSDT | 86 | RED | 22 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 86 | RED | 14 | No |
| FFUSDT | 79 | GREEN | 19 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 74 | RED | 29 | No |
| FILUSDT | 86 | RED | 24 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 78 | GREEN | 23 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 18 | GREEN | 9 | No |
| FOGOUSDT | 20 | RED | 11 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 27 | RED | 6 | No |
| FRAXUSDT | 43 | RED | 34 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 86 | RED | 7 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 38 | GREEN | 6 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 57 | GREEN | 3 | No |
| GRAMUSDT | 86 | GREEN | 15 | No |
| GRASSUSDT | 86 | RED | 18 | No |
| GRIFFAINUSDT | 33 | GREEN | 15 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 69 | RED | 11 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 76 | RED | 13 | No |
| HAEDALUSDT | 31 | GREEN | 9 | No |
| HBARUSDT | 86 | RED | 24 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 39 | GREEN | 35 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 38 | GREEN | 15 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 86 | RED | 38 | No |
| ICNTUSDT | 86 | RED | 27 | No |
| ICPUSDT | 86 | RED | 16 | No |
| IDOLUSDT | 83 | RED | 25 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 29 | RED | 7 | No |
| INITUSDT | 86 | RED | 33 | Yes |
| INJUSDT | 86 | GREEN | 22 | No |
| INUSDT | 25 | GREEN | 6 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 55 | GREEN | 12 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 58 | RED | 13 | No |
| JASMYUSDT | 60 | RED | 8 | No |
| JCTUSDT | 81 | RED | 7 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 50 | GREEN | 16 | No |
| JTOUSDT | 85 | RED | 24 | No |
| JUPUSDT | 86 | RED | 17 | No |
| KAIAUSDT | 62 | RED | 10 | No |
| KAITOUSDT | 75 | RED | 7 | No |
| KASUSDT | 86 | RED | 16 | No |
| KATUSDT | 24 | GREEN | 16 | No |
| KAVAUSDT | 57 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 27 | RED | 7 | No |
| KITEUSDT | 76 | GREEN | 7 | No |
| KMNOUSDT | 18 | RED | 4 | No |
| KUAISHOUUSDT | 22 | RED | 8 | No |
| LABUSDT | 86 | GREEN | 11 | No |
| LAUSDT | 29 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 10 | No |
| LDOUSDT | 86 | RED | 25 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 86 | RED | 26 | No |
| LISTAUSDT | 57 | RED | 11 | No |
| LITUSDT | 86 | RED | 18 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 73 | RED | 6 | No |
| LTCUSDT | 86 | RED | 29 | No |
| LUMIAUSDT | 44 | GREEN | 24 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 32 | RED | 20 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 75 | GREEN | 8 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 70 | RED | 5 | No |
| MARSCOINUSDT | 86 | RED | 11 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 67 | GREEN | 20 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 62 | RED | 14 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 60 | RED | 7 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 30 | RED | 6 | No |
| MIRAUSDT | 36 | RED | 19 | No |
| MMTUSDT | 86 | GREEN | 28 | No |
| MONUSDT | 86 | GREEN | 15 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 82 | RED | 20 | No |
| MOVEUSDT | 33 | GREEN | 15 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 82 | GREEN | 4 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 67 | GREEN | 4 | No |
| NEARUSDT | 86 | RED | 32 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 63 | GREEN | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 82 | RED | 7 | No |
| NILUSDT | 23 | GREEN | 18 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 42 | GREEN | 15 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 86 | GREEN | 22 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 80 | RED | 19 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 86 | GREEN | 11 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 19 | GREEN | 5 | No |
| ORDIUSDT | 76 | RED | 5 | No |
| OUSDT | 77 | GREEN | 33 | Yes |
| PARTIUSDT | 61 | GREEN | 0 | No |
| PBRUSDT | 28 | GREEN | 3 | No |
| PENDLEUSDT | 83 | GREEN | 16 | No |
| PENGUUSDT | 86 | RED | 26 | No |
| PEOPLEUSDT | 61 | GREEN | 5 | No |
| PEPEUSDT | 86 | RED | 33 | Yes |
| PHAUSDT | 26 | RED | 7 | No |
| PIEVERSEUSDT | 86 | RED | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 86 | GREEN | 19 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 63 | GREEN | 7 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 83 | RED | 9 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 86 | RED | 35 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 84 | RED | 33 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 83 | GREEN | 9 | No |
| PROSUSDT | 72 | RED | 17 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 86 | RED | 36 | No |
| PYTHUSDT | 86 | RED | 11 | No |
| QNTUSDT | 86 | RED | 18 | No |
| QUSDT | 61 | GREEN | 31 | No |
| RAREUSDT | 37 | RED | 4 | No |
| RAVEUSDT | 72 | GREEN | 6 | No |
| RAYUSDT | 86 | RED | 6 | No |
| RECALLUSDT | 12 | GREEN | 13 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 86 | RED | 19 | No |
| RESOLVUSDT | 47 | GREEN | 6 | No |
| REUSDT | 53 | GREEN | 8 | No |
| REZUSDT | 23 | GREEN | 16 | No |
| RIVERUSDT | 86 | GREEN | 29 | No |
| ROBOUSDT | 33 | RED | 6 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 76 | GREEN | 17 | No |
| RVNUSDT | 18 | RED | 17 | No |
| SAHARAUSDT | 38 | GREEN | 8 | No |
| SANDUSDT | 86 | RED | 24 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 71 | GREEN | 5 | No |
| SEIUSDT | 86 | RED | 9 | No |
| SENTUSDT | 65 | GREEN | 13 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 86 | GREEN | 19 | No |
| SIRENUSDT | 61 | GREEN | 8 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 86 | GREEN | 36 | No |
| SKYUSDT | 76 | RED | 24 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 86 | RED | 38 | No |
| SOMIUSDT | 39 | GREEN | 6 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 56 | RED | 6 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 40 | GREEN | 9 | No |
| SPKUSDT | 51 | RED | 15 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 30 | RED | 5 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 69 | RED | 11 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 86 | RED | 30 | Yes |
| STXUSDT | 86 | RED | 13 | No |
| SUIUSDT | 86 | RED | 31 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 30 | RED | 8 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 21 | GREEN | 12 | No |
| TAGUSDT | 68 | GREEN | 6 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 86 | RED | 31 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 86 | RED | 17 | No |
| TLMUSDT | 20 | GREEN | 25 | No |
| TNSRUSDT | 14 | GREEN | 13 | No |
| TOWNSUSDT | 20 | RED | 16 | No |
| TRBUSDT | 67 | GREEN | 9 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 86 | RED | 27 | No |
| TRUSTUSDT | 57 | GREEN | 19 | No |
| TRXUSDT | 86 | GREEN | 9 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 69 | RED | 13 | No |
| UBUSDT | 63 | GREEN | 13 | No |
| UMAUSDT | 19 | RED | 10 | No |
| UNITASUSDT | 80 | RED | 11 | No |
| UNIUSDT | 86 | RED | 29 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 86 | RED | 28 | No |
| USUALUSDT | 22 | GREEN | 6 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 61 | RED | 2 | No |
| VELVETUSDT | 43 | GREEN | 15 | No |
| VETUSDT | 43 | GREEN | 11 | No |
| VIRTUALUSDT | 86 | GREEN | 16 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 86 | GREEN | 31 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 31 | GREEN | 10 | No |
| WIFUSDT | 86 | RED | 19 | No |
| WLDUSDT | 86 | GREEN | 28 | No |
| WLFIUSDT | 86 | RED | 15 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 57 | GREEN | 4 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 86 | RED | 28 | No |
| XMRUSDT | 86 | GREEN | 29 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 86 | GREEN | 20 | No |
| XRPUSDT | 86 | RED | 30 | Yes |
| XTZUSDT | 21 | GREEN | 12 | No |
| XVGUSDT | 30 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 57 | RED | 16 | No |
| ZBTUSDT | 21 | GREEN | 11 | No |
| ZECUSDT | 86 | RED | 34 | No |
| ZENUSDT | 75 | RED | 4 | No |
| ZESTUSDT | 46 | GREEN | 15 | No |
| ZETAUSDT | 74 | GREEN | 25 | No |
| ZILUSDT | 33 | GREEN | 15 | No |
| ZKCUSDT | 15 | GREEN | 16 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 79 | RED | 10 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 86 | RED | 23 | No |
| 牛来USDT | 82 | RED | 10 | No |
| 龙虾USDT | 81 | GREEN | 22 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4527 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 18 | 1509 |
| $100m+ 24h futures turnover | 4 | 400 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6116; negative outcomes: 16877; flat: 0
- Win rate among scored outcomes: 26.6%
- Gross positive outcomes: 19124.414156 USDT
- Gross negative outcomes: 59060.722481 USDT
- Total estimated net after trading fees: -39936.308325 USDT
- Profit factor (gross gains / gross losses): 0.324
- Average winning outcome: 3.126948 USDT
- Average losing outcome: -3.499480 USDT
- Mean estimated net result: -30.94 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3223 | 516 | 2707 | -48.74 |
| breakout | 3477 | 1177 | 2300 | -16.64 |
| ema_volume | 16293 | 4423 | 11870 | -30.46 |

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
