# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-27T23:30:36.441043+00:00
- Session ended UTC: not recorded
- Collector cycles: 261
- Distinct symbols observed: 224
- Current Bitget turnover-watchlist contracts: 117
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2730
- Watch-only RSI conditions (no entry): 4332
- Two-snapshot order-book shadow outcomes: 22938
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 19

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 825
- Breakout-based trend starts found: 12681 (LONG: 6275; SHORT: 6406)
- Average direction-matching candle share in first hour: 22.5%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 825
- Complete trend events with early-window measurements: 12681

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12681 | 38.1% | 5678/12681 (44.8%) | -0.0282% |
| 10 | 12681 | 29.7% | 5725/12681 (45.1%) | -0.0215% |
| 15 | 12681 | 26.8% | 5730/12681 (45.2%) | -0.0218% |
| 20 | 12681 | 25.2% | 5751/12681 (45.4%) | -0.0159% |
| 30 | 12681 | 23.8% | 5802/12681 (45.8%) | 0.0039% |
| 60 | 12681 | 22.5% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 83
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| PENDLEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.326% | 1.3817% | 1.6933% | 2.547x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3923% | 0.544% | 0.2889% | 6.613x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LDOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1428% | 0.2382% | 0.343% | 5.767x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3842% | 0.4895% | 0.3278% | 2.034x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| STXUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7018% | 0.6429% | 0.4043% | 170.765x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KAIAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2933% | 0.5038% | 0.3413% | 3.029x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3813% | 0.9702% | 0.3916% | 100.13x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BATUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2619% | 0.8727% | 0.3926% | 1.93x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KMNOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5959% | 0.5959% | 0.5789% | 2.707x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BILLUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2156% | 0.743% | 1.1109% | 1.743x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BEAMUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5307% | 0.5603% | 0.4102% | 9.982x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.772% | 0.772% | 0.4731% | 173.236x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.0047% | 2.4457% | 0.4403% | 1.763x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SAHARAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4797% | 1.0371% | 0.7827% | 0.716x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUMPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.414% | 0.656% | 2.5889% | 1.048x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| HBARUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2447% | 0.4682% | 0.2607% | 2.858x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RENDERUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5245% | 0.6384% | 0.3672% | 2.776x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CFGUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.0845% | 0.8856% | 0.8416% | 12.965x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ALLOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1824% | 0.2354% | 0.498% | 13.586x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GRASSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7229% | 0.6677% | 0.5065% | 14.217x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RAYUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3131% | 0.3759% | 0.5747% | 2.389x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VETUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3225% | 0.2976% | 0.1664% | 6.949x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000BONKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6536% | 0.5988% | 0.1619% | 6.084x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| IRYSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4655% | 0.6216% | 0.5861% | 219.889x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.249% | 1.2066% | 0.4224% | 2.15x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EULUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2981% | 0.7485% | 0.4367% | 2.122x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LSKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3578% | 0.5376% | -0.163% | 20.473x | 2/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| CYSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3761% | 0.6285% | 0.1934% | 74.289x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BABYUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4386% | 1.3274% | 2.8253% | 0.145x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2611% | 0.2611% | 0.2915% | 20.334x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3307% | 0.6158% | 0.6436% | 2.813x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RAVEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.465% | 0.465% | 0.316% | 46.814x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| JASMYUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3143% | 0.9889% | 0.8904% | 0.104x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BIGTIMEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2308% | 0.486% | -0.0813% | 1.344x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| USELESSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4304% | 0.5409% | -0.1164% | 1.337x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| FARTCOINUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6839% | 1.3772% | 1.2431% | 9.451x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.291% | 0.2181% | 0.0782% | 2.714x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CHIPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3183% | 0.4782% | 0.6886% | 12.6x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XPLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3905% | 0.3469% | 0.1133% | 1.877x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3932% | 0.4371% | 0.2063% | 89.653x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| SKYAIUSDT | LONG | 2026-12-25 02:00 | 42 | 18 | 0 | 42 / 60 | 70.0% | 20.0709%
| INITUSDT | LONG | 2026-12-26 16:42 | 41 | 19 | 0 | 41 / 60 | 68.33% | 8.9418%
| ZECUSDT | SHORT | 2026-12-27 20:00 | 19 | 41 | 0 | 41 / 60 | 68.33% | 2.1745%
| USELESSUSDT | LONG | 2026-12-25 17:59 | 40 | 17 | 3 | 40 / 60 | 66.67% | 6.2795%
| PEPEUSDT | LONG | 2026-12-25 09:39 | 39 | 19 | 2 | 39 / 60 | 65.0% | 2.5907%
| EVAAUSDT | LONG | 2026-12-26 11:31 | 39 | 19 | 2 | 39 / 60 | 65.0% | 1.5837%
| ENAUSDT | SHORT | 2026-12-27 20:37 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.749%
| SUPERUSDT | LONG | 2026-12-25 05:34 | 38 | 19 | 3 | 38 / 60 | 63.33% | 18.4267%
| BIRBUSDT | LONG | 2026-12-25 14:41 | 38 | 22 | 0 | 38 / 60 | 63.33% | -1.1274%
| FIGHTUSDT | SHORT | 2026-12-25 06:32 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.8125%
| XMRUSDT | LONG | 2026-12-25 21:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 3.0373%
| TAOUSDT | LONG | 2026-12-26 18:23 | 38 | 22 | 0 | 38 / 60 | 63.33% | 5.287%
| MEUSDT | LONG | 2026-12-26 01:08 | 38 | 19 | 3 | 38 / 60 | 63.33% | 4.2949%
| FRAXUSDT | LONG | 2026-12-26 15:25 | 38 | 19 | 3 | 38 / 60 | 63.33% | 1.3834%
| PEPEUSDT | SHORT | 2026-12-27 20:42 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.0737%
| IDUSDT | LONG | 2026-12-27 07:37 | 38 | 16 | 6 | 38 / 60 | 63.33% | 0.4418%
| BLESSUSDT | LONG | 2026-12-27 06:21 | 38 | 21 | 1 | 38 / 60 | 63.33% | 4.8095%
| SKYAIUSDT | SHORT | 2026-12-25 15:21 | 23 | 37 | 0 | 37 / 60 | 61.67% | 10.2634%
| HYPEUSDT | SHORT | 2026-12-25 06:50 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.5975%
| GWEIUSDT | LONG | 2026-12-25 15:32 | 37 | 16 | 7 | 37 / 60 | 61.67% | 7.5338%
| PONSUSDT | LONG | 2026-12-25 05:45 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.388%
| BTCUSDT | SHORT | 2026-12-26 21:19 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.1584%
| IDOLUSDT | LONG | 2026-12-26 19:16 | 37 | 21 | 2 | 37 / 60 | 61.67% | 5.9579%
| PIEVERSEUSDT | LONG | 2026-12-26 15:17 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.9693%
| FIGHTUSDT | SHORT | 2026-12-26 10:25 | 22 | 37 | 1 | 37 / 60 | 61.67% | 0.8454%
| NEARUSDT | SHORT | 2026-12-27 00:37 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.3488%
| INITUSDT | SHORT | 2026-12-27 03:59 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.0121%
| SAHARAUSDT | SHORT | 2026-12-27 03:45 | 23 | 37 | 0 | 37 / 60 | 61.67% | 2.2402%
| SAHARAUSDT | SHORT | 2026-12-27 15:31 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.081%
| USELESSUSDT | SHORT | 2026-12-27 20:16 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.5106%
| CATIUSDT | LONG | 2026-12-25 06:53 | 36 | 21 | 3 | 36 / 60 | 60.0% | 1.662%
| CATIUSDT | SHORT | 2026-12-25 20:19 | 24 | 36 | 0 | 36 / 60 | 60.0% | 14.312%
| HYPEUSDT | SHORT | 2026-12-25 15:09 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.0073%
| HOMEUSDT | SHORT | 2026-12-24 23:27 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.2318%
| EVAAUSDT | LONG | 2026-12-25 05:11 | 36 | 23 | 1 | 36 / 60 | 60.0% | 4.9114%
| CAPUSDT | LONG | 2026-12-25 15:15 | 36 | 22 | 2 | 36 / 60 | 60.0% | 0.2378%
| RIVERUSDT | LONG | 2026-12-25 16:45 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.7098%
| FIGHTUSDT | LONG | 2026-12-25 04:52 | 36 | 24 | 0 | 36 / 60 | 60.0% | 5.7932%
| SOLUSDT | SHORT | 2026-12-26 00:04 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.1193%
| TAOUSDT | SHORT | 2026-12-26 03:56 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.7617%
| IDOLUSDT | LONG | 2026-12-26 06:52 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.6828%
| SOLUSDT | SHORT | 2026-12-27 20:40 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.0467%
| ZECUSDT | LONG | 2026-12-27 03:10 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.5091%
| HYPEUSDT | LONG | 2026-12-27 13:26 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.3412%
| TAOUSDT | LONG | 2026-12-27 13:12 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.0533%
| PEPEUSDT | LONG | 2026-12-27 05:29 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.305%
| BTWUSDT | LONG | 2026-12-27 12:11 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.4051%
| RIVERUSDT | LONG | 2026-12-27 14:07 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.5936%
| UNIUSDT | SHORT | 2026-12-27 00:34 | 19 | 36 | 5 | 36 / 60 | 60.0% | 0.5332%
| BLESSUSDT | LONG | 2026-12-27 19:46 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.6706%
| PIEVERSEUSDT | SHORT | 2026-12-27 12:04 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.1604%
| PIPPINUSDT | LONG | 2026-12-27 14:02 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.8047%
| BNBUSDT | LONG | 2026-12-27 14:36 | 36 | 23 | 1 | 36 / 60 | 60.0% | -0.1467%
| BEATUSDT | SHORT | 2026-12-27 17:48 | 20 | 36 | 4 | 36 / 60 | 60.0% | 6.5366%
| FIGHTUSDT | SHORT | 2026-12-27 05:32 | 20 | 36 | 4 | 36 / 60 | 60.0% | 1.4632%
| SKYAIUSDT | LONG | 2026-12-25 10:03 | 35 | 25 | 0 | 35 / 60 | 58.33% | 6.2063%
| BTWUSDT | LONG | 2026-12-25 15:14 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.744%
| ENAUSDT | LONG | 2026-12-25 21:01 | 35 | 23 | 2 | 35 / 60 | 58.33% | 1.1552%
| EVAAUSDT | LONG | 2026-12-25 06:52 | 35 | 24 | 1 | 35 / 60 | 58.33% | 4.8222%
| EVAAUSDT | LONG | 2026-12-25 12:54 | 35 | 25 | 0 | 35 / 60 | 58.33% | -1.6115%
| SUIUSDT | LONG | 2026-12-25 07:51 | 35 | 21 | 4 | 35 / 60 | 58.33% | 0.3378%
| INITUSDT | LONG | 2026-12-25 09:30 | 35 | 24 | 1 | 35 / 60 | 58.33% | 2.698%
| ARBUSDT | LONG | 2026-12-25 21:22 | 35 | 24 | 1 | 35 / 60 | 58.33% | 1.5509%
| PIEVERSEUSDT | LONG | 2026-12-25 08:37 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.8068%
| ETHUSDT | LONG | 2026-12-26 07:11 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.5896%
| ZECUSDT | SHORT | 2026-12-26 02:39 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.6423%
| SOLUSDT | SHORT | 2026-12-26 02:39 | 23 | 35 | 2 | 35 / 60 | 58.33% | 0.9818%
| SOLUSDT | SHORT | 2026-12-26 19:06 | 23 | 35 | 2 | 35 / 60 | 58.33% | -0.2025%
| MOVEUSDT | SHORT | 2026-12-26 20:34 | 21 | 35 | 4 | 35 / 60 | 58.33% | 0.8703%
| HYPEUSDT | SHORT | 2026-12-26 03:55 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.3176%
| HYPEUSDT | LONG | 2026-12-26 13:31 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.0129%
| HOMEUSDT | SHORT | 2026-12-26 00:08 | 24 | 35 | 1 | 35 / 60 | 58.33% | 2.2377%
| TAOUSDT | LONG | 2026-12-26 00:32 | 35 | 25 | 0 | 35 / 60 | 58.33% | 2.4662%
| TAOUSDT | LONG | 2026-12-26 13:03 | 35 | 24 | 1 | 35 / 60 | 58.33% | 1.2841%
| CATIUSDT | SHORT | 2026-12-26 13:41 | 24 | 35 | 1 | 35 / 60 | 58.33% | 2.6824%
| IDOLUSDT | SHORT | 2026-12-26 15:35 | 24 | 35 | 1 | 35 / 60 | 58.33% | 12.9106%
| RIVERUSDT | SHORT | 2026-12-26 18:31 | 24 | 35 | 1 | 35 / 60 | 58.33% | 1.2872%
| CHIPUSDT | LONG | 2026-12-26 12:37 | 35 | 24 | 1 | 35 / 60 | 58.33% | 1.5655%
| BTCUSDT | LONG | 2026-12-27 08:23 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.3026%
| ZECUSDT | SHORT | 2026-12-27 10:05 | 25 | 35 | 0 | 35 / 60 | 58.33% | -0.1586%
| BIGTIMEUSDT | LONG | 2026-12-27 01:45 | 35 | 25 | 0 | 35 / 60 | 58.33% | 10.9536%
| HYPEUSDT | SHORT | 2026-12-27 20:22 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.4381%
| TAOUSDT | SHORT | 2026-12-27 20:36 | 22 | 35 | 3 | 35 / 60 | 58.33% | 1.5221%
| BTWUSDT | SHORT | 2026-12-27 15:03 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.0124%
| ENAUSDT | LONG | 2026-12-27 08:18 | 35 | 24 | 1 | 35 / 60 | 58.33% | 0.9552%
| PUMPUSDT | SHORT | 2026-12-27 19:09 | 20 | 35 | 5 | 35 / 60 | 58.33% | 2.1156%
| INITUSDT | LONG | 2026-12-27 16:37 | 35 | 25 | 0 | 35 / 60 | 58.33% | -1.3989%
| SAHARAUSDT | LONG | 2026-12-27 07:14 | 35 | 23 | 2 | 35 / 60 | 58.33% | 2.4161%
| RIVERUSDT | LONG | 2026-12-27 04:05 | 35 | 23 | 2 | 35 / 60 | 58.33% | 1.3632%
| UNIUSDT | SHORT | 2026-12-27 20:43 | 23 | 35 | 2 | 35 / 60 | 58.33% | 1.4471%
| BLESSUSDT | SHORT | 2026-12-27 01:41 | 23 | 35 | 2 | 35 / 60 | 58.33% | 0.7712%
| ARBUSDT | SHORT | 2026-12-27 20:39 | 23 | 35 | 2 | 35 / 60 | 58.33% | 1.5611%
| BEATUSDT | LONG | 2026-12-27 05:17 | 35 | 24 | 1 | 35 / 60 | 58.33% | 2.2535%
| VVVUSDT | SHORT | 2026-12-27 11:11 | 17 | 35 | 8 | 35 / 60 | 58.33% | 0.6075%
| SPACEUSDT | LONG | 2026-12-28 19:05 | 35 | 24 | 1 | 35 / 60 | 58.33% | 8.6338%
| BTCUSDT | LONG | 2026-12-25 05:04 | 34 | 26 | 0 | 34 / 60 | 56.67% | 0.5503%
| ETHUSDT | LONG | 2026-12-25 01:05 | 34 | 26 | 0 | 34 / 60 | 56.67% | 0.3479%
| ETHUSDT | LONG | 2026-12-25 08:31 | 34 | 26 | 0 | 34 / 60 | 56.67% | 0.5933%
| ETHUSDT | LONG | 2026-12-25 16:15 | 34 | 26 | 0 | 34 / 60 | 56.67% | -0.2933%
| XRPUSDT | LONG | 2026-12-25 09:40 | 34 | 22 | 4 | 34 / 60 | 56.67% | 1.0461%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 32 | RED | 11 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 86 | RED | 12 | No |
| 1000SATSUSDT | 56 | GREEN | 3 | No |
| 1000XECUSDT | 16 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 5 | GREEN | 4 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 86 | GREEN | 29 | No |
| ACEUSDT | 14 | GREEN | 16 | No |
| ACHUSDT | 5 | GREEN | 9 | No |
| ACTUSDT | 31 | GREEN | 20 | No |
| ACUUSDT | 1 | RED | 12 | No |
| ADAUSDT | 86 | RED | 27 | No |
| AEONUSDT | 46 | GREEN | 8 | No |
| AEROUSDT | 86 | RED | 14 | No |
| AEVOUSDT | 31 | GREEN | 11 | No |
| AGLDUSDT | 3 | RED | 9 | No |
| AIOUSDT | 10 | GREEN | 10 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 86 | GREEN | 31 | No |
| AKTUSDT | 15 | RED | 17 | No |
| ALGOUSDT | 86 | GREEN | 28 | No |
| ALLOUSDT | 86 | GREEN | 14 | No |
| ALTUSDT | 13 | RED | 8 | No |
| AMDLUSDT | 57 | GREEN | 16 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 31 | RED | 14 | No |
| API3USDT | 16 | RED | 10 | No |
| APRUSDT | 72 | GREEN | 15 | No |
| APTUSDT | 86 | RED | 25 | No |
| ARBUSDT | 86 | GREEN | 29 | Yes |
| ARCUSDT | 16 | RED | 25 | No |
| ARIAUSDT | 41 | GREEN | 10 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 35 | GREEN | 2 | Yes |
| ARUSDT | 81 | RED | 16 | No |
| ARXUSDT | 66 | GREEN | 22 | No |
| ASTERUSDT | 86 | RED | 20 | No |
| ATHUSDT | 10 | GREEN | 5 | No |
| ATOMUSDT | 86 | GREEN | 21 | No |
| ATUSDT | 74 | RED | 15 | No |
| AUCTIONUSDT | 22 | GREEN | 2 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 86 | GREEN | 29 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 24 | GREEN | 11 | No |
| AXISUSDT | 68 | RED | 15 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| AZTECUSDT | 13 | GREEN | 6 | No |
| B2USDT | 49 | GREEN | 6 | No |
| BABYUSDT | 52 | RED | 8 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANANAUSDT | 5 | RED | 26 | No |
| BANKUSDT | 65 | GREEN | 21 | No |
| BANUSDT | 57 | RED | 22 | No |
| BARDUSDT | 74 | RED | 13 | No |
| BASEDUSDT | 67 | RED | 12 | No |
| BATUSDT | 61 | RED | 7 | No |
| BBUSDT | 25 | GREEN | 10 | No |
| BCHUSDT | 86 | GREEN | 27 | No |
| BEAMUSDT | 77 | RED | 6 | No |
| BEATUSDT | 79 | RED | 24 | No |
| BERAUSDT | 55 | GREEN | 15 | No |
| BGBUSDT | 86 | RED | 14 | No |
| BICOUSDT | 13 | GREEN | 12 | No |
| BIGTIMEUSDT | 53 | RED | 31 | No |
| BILLUSDT | 71 | GREEN | 8 | No |
| BIOUSDT | 59 | GREEN | 21 | No |
| BIRBUSDT | 77 | GREEN | 19 | No |
| BLESSUSDT | 86 | GREEN | 31 | No |
| BLURUSDT | 23 | GREEN | 3 | No |
| BNBUSDT | 86 | GREEN | 31 | No |
| BOMEUSDT | 30 | GREEN | 6 | No |
| BREVUSDT | 32 | RED | 16 | No |
| BRUSDT | 65 | RED | 15 | No |
| BSBUSDT | 76 | GREEN | 11 | No |
| BSVUSDT | 42 | GREEN | 3 | No |
| BTCUSDT | 86 | GREEN | 32 | No |
| BTWUSDT | 86 | GREEN | 34 | Yes |
| BUSDT | 5 | GREEN | 6 | No |
| CAKEUSDT | 18 | RED | 4 | No |
| CAPUSDT | 80 | RED | 27 | Yes |
| CATIUSDT | 25 | RED | 26 | No |
| CCUSDT | 36 | GREEN | 19 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CFGUSDT | 80 | GREEN | 12 | No |
| CFXUSDT | 75 | RED | 22 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 84 | RED | 18 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 86 | RED | 19 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 37 | RED | 8 | No |
| COAIUSDT | 20 | RED | 11 | No |
| COMPUSDT | 75 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 15 | GREEN | 4 | No |
| CPUSDT | 53 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 53 | RED | 10 | No |
| CRVUSDT | 86 | GREEN | 20 | No |
| CTRUSDT | 27 | GREEN | 3 | No |
| CTUSDT | 86 | GREEN | 19 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 62 | GREEN | 18 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 86 | RED | 17 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 15 | RED | 6 | No |
| DEXEUSDT | 25 | GREEN | 7 | No |
| DGAIUSDT | 28 | GREEN | 7 | No |
| DIAUSDT | 30 | GREEN | 27 | No |
| DOGEUSDT | 86 | RED | 30 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 26 | RED | 8 | No |
| DOSUSDT | 44 | RED | 13 | No |
| DOTUSDT | 86 | RED | 18 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 52 | RED | 19 | No |
| EDGEUSDT | 74 | RED | 12 | No |
| EGLDUSDT | 65 | RED | 23 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 72 | GREEN | 12 | No |
| ELICEUSDT | 30 | GREEN | 3 | No |
| ELSAUSDT | 61 | GREEN | 9 | Yes |
| ENAUSDT | 86 | RED | 32 | No |
| ENSOUSDT | 20 | RED | 8 | No |
| ENSUSDT | 68 | RED | 6 | No |
| ERAUSDT | 47 | RED | 7 | No |
| ESPUSDT | 34 | GREEN | 3 | No |
| ETCUSDT | 86 | GREEN | 25 | No |
| ETHFIUSDT | 86 | GREEN | 21 | No |
| ETHUSDT | 86 | GREEN | 31 | No |
| EULUSDT | 71 | RED | 12 | No |
| EURUSDUSDT | 7 | RED | 7 | No |
| EVAAUSDT | 86 | GREEN | 29 | No |
| FARTCOINUSDT | 86 | RED | 25 | No |
| FETUSDT | 86 | RED | 19 | No |
| FFUSDT | 86 | GREEN | 19 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 86 | GREEN | 37 | No |
| FILUSDT | 86 | GREEN | 28 | No |
| FLOCKUSDT | 12 | GREEN | 3 | No |
| FLOKIUSDT | 80 | RED | 22 | No |
| FLUIDUSDT | 20 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 42 | RED | 19 | No |
| FOLKSUSDT | 33 | GREEN | 14 | No |
| FORMUSDT | 49 | RED | 14 | No |
| FRAXUSDT | 65 | RED | 26 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 86 | RED | 10 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 40 | GREEN | 6 | No |
| GIGGLEUSDT | 34 | RED | 16 | No |
| GMTUSDT | 8 | RED | 5 | No |
| GMXUSDT | 5 | GREEN | 5 | No |
| GPSUSDT | 60 | GREEN | 18 | No |
| GRAMUSDT | 86 | GREEN | 14 | No |
| GRASSUSDT | 86 | RED | 18 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 26 | RED | 14 | No |
| GRVTUSDT | 57 | GREEN | 12 | No |
| GUSDT | 36 | GREEN | 7 | No |
| GWEIUSDT | 76 | GREEN | 21 | No |
| HAEDALUSDT | 38 | RED | 15 | No |
| HBARUSDT | 86 | GREEN | 23 | No |
| HOLOUSDT | 12 | GREEN | 20 | No |
| HOMEUSDT | 51 | RED | 31 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HUMAUSDT | 16 | GREEN | 15 | No |
| HUSDT | 37 | GREEN | 28 | No |
| HYPERUSDT | 10 | RED | 11 | No |
| HYPEUSDT | 86 | GREEN | 33 | No |
| ICNTUSDT | 86 | RED | 30 | No |
| ICPUSDT | 86 | RED | 16 | No |
| IDOLUSDT | 86 | RED | 26 | No |
| IDUSDT | 15 | GREEN | 21 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 26 | RED | 7 | No |
| INITUSDT | 86 | RED | 33 | Yes |
| INJUSDT | 86 | GREEN | 27 | No |
| INUSDT | 40 | GREEN | 23 | No |
| INXUSDT | 11 | RED | 4 | No |
| IOSTUSDT | 10 | GREEN | 16 | No |
| IOTAUSDT | 17 | GREEN | 16 | No |
| IOTXUSDT | 57 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 58 | RED | 12 | No |
| JASMYUSDT | 67 | RED | 13 | No |
| JCTUSDT | 81 | GREEN | 10 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JOEUSDT | 50 | RED | 11 | No |
| JSTUSDT | 56 | GREEN | 7 | No |
| JTOUSDT | 86 | RED | 22 | No |
| JUPUSDT | 86 | GREEN | 19 | No |
| KAIAUSDT | 73 | RED | 11 | No |
| KAITOUSDT | 65 | GREEN | 14 | No |
| KASUSDT | 86 | RED | 24 | No |
| KATUSDT | 36 | GREEN | 14 | No |
| KAVAUSDT | 48 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 40 | GREEN | 11 | No |
| KITEUSDT | 76 | RED | 13 | No |
| KMNOUSDT | 30 | RED | 18 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 81 | GREEN | 22 | No |
| LAUSDT | 21 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 86 | GREEN | 11 | No |
| LINEAUSDT | 18 | RED | 7 | No |
| LINKUSDT | 86 | RED | 29 | No |
| LISTAUSDT | 57 | RED | 3 | No |
| LITUSDT | 86 | GREEN | 25 | No |
| LPTUSDT | 41 | GREEN | 15 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 73 | GREEN | 7 | No |
| LTCUSDT | 86 | GREEN | 28 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 15 | GREEN | 13 | No |
| LYNUSDT | 13 | GREEN | 31 | No |
| MAGICUSDT | 35 | GREEN | 4 | No |
| MAGMAUSDT | 77 | RED | 31 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 76 | RED | 18 | No |
| MARSCOINUSDT | 86 | GREEN | 19 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 65 | GREEN | 5 | No |
| MEMEUSDT | 74 | GREEN | 13 | No |
| MERLUSDT | 5 | GREEN | 10 | No |
| METISUSDT | 7 | RED | 6 | No |
| METUSDT | 63 | RED | 15 | No |
| MEUSDT | 32 | RED | 25 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 27 | RED | 6 | No |
| MIRAUSDT | 58 | GREEN | 10 | No |
| MMTUSDT | 86 | RED | 20 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 86 | RED | 16 | No |
| MOODENGUSDT | 15 | GREEN | 12 | No |
| MORPHOUSDT | 86 | GREEN | 16 | No |
| MOVEUSDT | 37 | GREEN | 34 | No |
| MOVRUSDT | 11 | RED | 20 | No |
| MUBARAKUSDT | 82 | RED | 12 | No |
| MUSDT | 39 | RED | 9 | No |
| MYXUSDT | 25 | GREEN | 5 | No |
| NAORISUSDT | 60 | GREEN | 7 | No |
| NEARUSDT | 86 | GREEN | 30 | No |
| NEMUSDT | 60 | RED | 11 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 82 | RED | 16 | No |
| NILUSDT | 13 | GREEN | 18 | No |
| NMRUSDT | 41 | GREEN | 21 | No |
| NOTUSDT | 64 | RED | 21 | No |
| NTSKUSDT | 33 | GREEN | 4 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 86 | GREEN | 27 | No |
| ONEUSDT | 22 | GREEN | 32 | No |
| ONGUSDT | 7 | GREEN | 25 | No |
| OPGUSDT | 82 | RED | 12 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 86 | GREEN | 32 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 76 | RED | 12 | No |
| OUSDT | 86 | GREEN | 27 | Yes |
| PARTIUSDT | 63 | RED | 12 | No |
| PBRUSDT | 22 | GREEN | 4 | No |
| PENDLEUSDT | 83 | RED | 23 | No |
| PENGUUSDT | 86 | RED | 22 | No |
| PEOPLEUSDT | 40 | GREEN | 5 | No |
| PEPEUSDT | 86 | GREEN | 31 | Yes |
| PHAUSDT | 35 | GREEN | 5 | No |
| PIEVERSEUSDT | 86 | RED | 30 | No |
| PIPPINUSDT | 20 | GREEN | 24 | No |
| PIUSDT | 86 | GREEN | 27 | No |
| PIXELUSDT | 20 | RED | 10 | No |
| PLUMEUSDT | 58 | GREEN | 14 | No |
| PNUTUSDT | 9 | RED | 28 | No |
| POLUSDT | 83 | RED | 18 | No |
| POLYXUSDT | 15 | RED | 13 | No |
| PONSUSDT | 86 | GREEN | 25 | No |
| POWERUSDT | 86 | RED | 26 | No |
| POWRUSDT | 20 | GREEN | 10 | No |
| PRLUSDT | 27 | GREEN | 9 | No |
| PROMUSDT | 83 | GREEN | 26 | No |
| PROSUSDT | 71 | RED | 10 | No |
| PROVEUSDT | 17 | GREEN | 1 | No |
| PUMPUSDT | 86 | RED | 31 | No |
| PYTHUSDT | 86 | GREEN | 13 | No |
| QNTUSDT | 86 | GREEN | 16 | No |
| QUSDT | 64 | RED | 15 | No |
| RAREUSDT | 20 | RED | 4 | No |
| RAVEUSDT | 74 | RED | 20 | No |
| RAYUSDT | 86 | GREEN | 20 | No |
| RECALLUSDT | 32 | RED | 11 | No |
| REDUSDT | 35 | RED | 3 | No |
| RENDERUSDT | 86 | GREEN | 23 | No |
| RESOLVUSDT | 59 | GREEN | 19 | No |
| REUSDT | 51 | RED | 1 | No |
| REZUSDT | 25 | GREEN | 15 | No |
| RIVERUSDT | 86 | GREEN | 36 | No |
| ROBOUSDT | 55 | RED | 15 | No |
| RUNEUSDT | 86 | GREEN | 21 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAHARAUSDT | 31 | GREEN | 31 | No |
| SANDUSDT | 81 | RED | 12 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 84 | RED | 19 | No |
| SEIUSDT | 86 | GREEN | 22 | No |
| SENTUSDT | 85 | GREEN | 17 | No |
| SHELLUSDT | 60 | RED | 11 | No |
| SHIBUSDT | 86 | GREEN | 21 | No |
| SIRENUSDT | 69 | GREEN | 14 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 86 | GREEN | 33 | No |
| SKYUSDT | 76 | RED | 14 | No |
| SLXUSDT | 12 | GREEN | 10 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 86 | RED | 30 | No |
| SOMIUSDT | 46 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 48 | GREEN | 5 | No |
| SOPHUSDT | 7 | RED | 8 | No |
| SPACEUSDT | 38 | GREEN | 30 | No |
| SPKUSDT | 54 | GREEN | 19 | No |
| SPXUSDT | 30 | RED | 9 | No |
| SQDUSDT | 21 | RED | 5 | No |
| SSVUSDT | 12 | GREEN | 8 | No |
| STABLEUSDT | 12 | GREEN | 17 | No |
| STONKUSDT | 78 | GREEN | 15 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 86 | RED | 33 | Yes |
| STXUSDT | 86 | RED | 17 | No |
| SUIUSDT | 86 | RED | 31 | No |
| SUPERUSDT | 20 | RED | 19 | No |
| SUSDT | 18 | GREEN | 21 | No |
| SUSHIUSDT | 20 | RED | 8 | No |
| SYNUSDT | 60 | GREEN | 11 | No |
| SYRUPUSDT | 36 | GREEN | 3 | No |
| TAGUSDT | 65 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 86 | GREEN | 33 | No |
| THETAUSDT | 18 | GREEN | 9 | No |
| THEUSDT | 16 | RED | 30 | No |
| TIAUSDT | 86 | GREEN | 18 | No |
| TLMUSDT | 22 | RED | 9 | No |
| TNSRUSDT | 39 | RED | 18 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 37 | GREEN | 1 | No |
| TRBUSDT | 73 | GREEN | 11 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 20 | RED | 7 | No |
| TRUMPUSDT | 86 | GREEN | 30 | No |
| TRUSTUSDT | 79 | RED | 29 | No |
| TRXUSDT | 86 | GREEN | 14 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 67 | RED | 18 | No |
| UBUSDT | 59 | RED | 19 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 85 | RED | 14 | No |
| UNIUSDT | 86 | GREEN | 29 | No |
| USDBRLUSDT | 10 | RED | 4 | No |
| USDJPYUSDT | 23 | GREEN | 4 | No |
| USELESSUSDT | 86 | RED | 30 | No |
| USUALUSDT | 25 | RED | 7 | No |
| USUSDT | 14 | RED | 24 | No |
| VANAUSDT | 76 | RED | 14 | No |
| VELVETUSDT | 38 | RED | 33 | No |
| VETUSDT | 55 | GREEN | 11 | No |
| VIRTUALUSDT | 86 | RED | 19 | No |
| VTHOUSDT | 35 | GREEN | 22 | No |
| VVVUSDT | 86 | RED | 24 | No |
| WAXPUSDT | 11 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 53 | GREEN | 5 | No |
| WIFUSDT | 86 | RED | 20 | No |
| WLDUSDT | 86 | GREEN | 25 | No |
| WLFIUSDT | 86 | RED | 13 | No |
| WOOUSDT | 46 | RED | 18 | No |
| WUSDT | 69 | GREEN | 27 | No |
| XAIUSDT | 10 | RED | 24 | No |
| XANUSDT | 38 | GREEN | 5 | No |
| XLMUSDT | 86 | GREEN | 28 | No |
| XMRUSDT | 86 | GREEN | 31 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 86 | GREEN | 20 | No |
| XRPUSDT | 86 | RED | 29 | No |
| XTZUSDT | 36 | RED | 18 | No |
| XVGUSDT | 20 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 57 | GREEN | 21 | No |
| ZBTUSDT | 34 | RED | 2 | No |
| ZECUSDT | 86 | RED | 33 | No |
| ZENUSDT | 64 | GREEN | 6 | No |
| ZESTUSDT | 43 | RED | 10 | No |
| ZETAUSDT | 86 | RED | 19 | No |
| ZILUSDT | 55 | GREEN | 21 | No |
| ZKCUSDT | 25 | RED | 4 | No |
| ZKPUSDT | 13 | RED | 2 | No |
| ZKUSDT | 86 | RED | 15 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 86 | GREEN | 23 | No |
| 牛来USDT | 82 | RED | 11 | No |
| 龙虾USDT | 81 | GREEN | 14 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4716 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 15 | 1500 |
| $100m+ 24h futures turnover | 2 | 200 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5669; negative outcomes: 17269; flat: 0
- Win rate among scored outcomes: 24.7%
- Gross positive outcomes: 29176.646220 USDT
- Gross negative outcomes: 57368.535432 USDT
- Total estimated net after trading fees: -28191.889213 USDT
- Profit factor (gross gains / gross losses): 0.509
- Average winning outcome: 5.146701 USDT
- Average losing outcome: -3.322053 USDT
- Mean estimated net result: -21.40 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3642 | 966 | 2676 | -25.30 |
| breakout | 2760 | 590 | 2170 | -11.77 |
| ema_volume | 16536 | 4113 | 12423 | -22.14 |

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
