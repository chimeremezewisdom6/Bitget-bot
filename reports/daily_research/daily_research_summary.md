# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-29T00:05:55.507611+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 222
- Current Bitget turnover-watchlist contracts: 117
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2453
- Watch-only RSI conditions (no entry): 4510
- Two-snapshot order-book shadow outcomes: 23037
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 19

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 826
- Breakout-based trend starts found: 12674 (LONG: 6081; SHORT: 6593)
- Average direction-matching candle share in first hour: 23.5%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 826
- Complete trend events with early-window measurements: 12674

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12674 | 38.7% | 5563/12674 (43.9%) | -0.0421% |
| 10 | 12674 | 30.5% | 5675/12674 (44.8%) | -0.0314% |
| 15 | 12674 | 27.7% | 5686/12674 (44.9%) | -0.0288% |
| 20 | 12674 | 26.2% | 5709/12674 (45.0%) | -0.0219% |
| 30 | 12674 | 24.8% | 5846/12674 (46.1%) | 0.0022% |
| 60 | 12674 | 23.5% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 203
- LONG/SHORT ignition candidates (score at least 4/7): 28
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ERAUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.9141% | -1.2351% | 0.839% | 1.375x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| VTHOUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -1.7594% | -2.2903% | -3.0779% | 3.612x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| FFUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -1.5579% | -2.6012% | -2.5948% | 1.895x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| WETUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.0799% | -0.8658% | 3.3321% | 34.429x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| MAGMAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 5.8703% | 3.5433% | 2.6455% | 2.645x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| USELESSUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.8129% | -1.1166% | -1.1197% | 0.108x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| DYMUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3601% | -0.3601% | -0.6212% | 7.865x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| CFGUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3966% | -0.2978% | -0.17% | 59.108x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| EGLDUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5319% | -0.5726% | -0.2403% | 4.758x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| BIRBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1039% | -0.2995% | -0.4685% | 1.443x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| NIGHTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.8102% | -1.0531% | -1.0763% | 1.111x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| BANANAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2766% | 0.5547% | 0.3516% | 1.549x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| IRYSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3858% | -0.3858% | -0.1086% | 1.809x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| KAIAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2046% | -0.4083% | -0.4636% | 1.545x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| BILLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1509% | -0.8391% | 1.6529% | 2.357x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BEAMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0582% | 0.4678% | 0.3315% | 36.355x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| UAIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.441% | -0.441% | 0.2808% | 3.842x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| JSTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3222% | -0.5727% | -0.7578% | 1.509x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| FRAXUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -2.5313% | -3.3407% | -5.829% | 0.468x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| PUMPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.8018% | -1.7026% | -1.2803% | 0.922x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| APTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4525% | -0.5125% | 0.374% | 0.203x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUMPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2602% | 0.7451% | 1.1309% | 1.735x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FIGHTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4893% | -1.5907% | -1.5431% | 1.191x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| HUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -2.0179% | -1.7978% | -1.8223% | 0.576x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| OPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3936% | -0.865% | -0.9818% | 0.949x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| AKEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4309% | -0.5648% | -0.6885% | 0.328x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| RENDERUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3217% | -0.5416% | -0.6371% | 0.218x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| EDGEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.1547% | -1.1091% | -0.6046% | 1.049x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| LDOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2775% | -0.6452% | -0.456% | 1.324x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| JTOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1779% | -0.3552% | 0.7387% | 0.208x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ARXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -7.1338% | 4.1616% | 5.1189% | 1.761x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| FOGOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.6393% | -0.5764% | 0.1792% | 1.891x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| SENTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1103% | -0.2204% | -0.6287% | 3.811x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| PYTHUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2401% | 0.1066% | 5.4026% | 43.172x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.8522% | -0.9577% | -0.0055% | 0.853x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ALLOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3165% | -0.4215% | -0.2745% | 2.64x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| RAYUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4787% | -0.5247% | -0.4486% | 0.116x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| NMRUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3834% | -0.6092% | 0.3906% | 0.392x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| DASHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3817% | -0.3817% | -0.2173% | 0.945x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| MEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2147% | -0.2147% | -0.0001% | 3.882x | 0/1 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| BLESSUSDT | LONG | 2026-12-28 14:20 | 42 | 15 | 3 | 42 / 60 | 70.0% | 7.9581%
| INITUSDT | LONG | 2026-12-26 16:42 | 41 | 19 | 0 | 41 / 60 | 68.33% | 8.9418%
| ZECUSDT | SHORT | 2026-12-27 20:00 | 19 | 41 | 0 | 41 / 60 | 68.33% | 2.1745%
| MAGMAUSDT | LONG | 2026-12-28 15:24 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.4665%
| FRAXUSDT | LONG | 2026-12-28 15:45 | 40 | 20 | 0 | 40 / 60 | 66.67% | 19.6589%
| CATIUSDT | LONG | 2026-12-28 11:22 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.2337%
| EVAAUSDT | LONG | 2026-12-26 11:31 | 39 | 19 | 2 | 39 / 60 | 65.0% | 1.5837%
| ENAUSDT | SHORT | 2026-12-27 20:37 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.749%
| SKYAIUSDT | LONG | 2026-12-28 02:07 | 39 | 20 | 1 | 39 / 60 | 65.0% | -1.1707%
| AKEUSDT | LONG | 2026-12-28 11:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 10.2276%
| ARXUSDT | SHORT | 2026-12-28 13:55 | 18 | 39 | 3 | 39 / 60 | 65.0% | 4.4225%
| TAOUSDT | LONG | 2026-12-26 18:23 | 38 | 22 | 0 | 38 / 60 | 63.33% | 5.287%
| MEUSDT | LONG | 2026-12-26 01:08 | 38 | 19 | 3 | 38 / 60 | 63.33% | 4.2949%
| FRAXUSDT | LONG | 2026-12-26 15:25 | 38 | 19 | 3 | 38 / 60 | 63.33% | 1.3834%
| PEPEUSDT | SHORT | 2026-12-27 20:42 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.0737%
| IDUSDT | LONG | 2026-12-27 07:37 | 38 | 16 | 6 | 38 / 60 | 63.33% | 0.4418%
| BLESSUSDT | LONG | 2026-12-27 06:21 | 38 | 21 | 1 | 38 / 60 | 63.33% | 4.8095%
| FRAXUSDT | LONG | 2026-12-28 22:10 | 38 | 22 | 0 | 38 / 60 | 63.33% | 5.8211%
| OUSDT | LONG | 2026-12-28 22:32 | 38 | 15 | 7 | 38 / 60 | 63.33% | 2.7632%
| FIGHTUSDT | SHORT | 2026-12-28 23:04 | 20 | 38 | 2 | 38 / 60 | 63.33% | 3.5895%
| ELSAUSDT | LONG | 2026-12-28 05:45 | 38 | 20 | 2 | 38 / 60 | 63.33% | 13.4632%
| PENDLEUSDT | LONG | 2026-12-28 21:05 | 38 | 20 | 2 | 38 / 60 | 63.33% | 2.2093%
| IDOLUSDT | SHORT | 2026-12-28 06:59 | 22 | 38 | 0 | 38 / 60 | 63.33% | 4.3548%
| BTCUSDT | SHORT | 2026-12-26 21:19 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.1584%
| IDOLUSDT | LONG | 2026-12-26 19:16 | 37 | 21 | 2 | 37 / 60 | 61.67% | 5.9579%
| PIEVERSEUSDT | LONG | 2026-12-26 15:17 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.9693%
| FIGHTUSDT | SHORT | 2026-12-26 10:25 | 22 | 37 | 1 | 37 / 60 | 61.67% | 0.8454%
| NEARUSDT | SHORT | 2026-12-27 00:37 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.3488%
| INITUSDT | SHORT | 2026-12-27 03:59 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.0121%
| SAHARAUSDT | SHORT | 2026-12-27 03:45 | 23 | 37 | 0 | 37 / 60 | 61.67% | 2.2402%
| SAHARAUSDT | SHORT | 2026-12-27 15:31 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.081%
| USELESSUSDT | SHORT | 2026-12-27 20:16 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.5106%
| FRAXUSDT | LONG | 2026-12-28 14:44 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.4534%
| BTWUSDT | SHORT | 2026-12-28 15:00 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.8945%
| BANUSDT | LONG | 2026-12-28 07:38 | 37 | 22 | 1 | 37 / 60 | 61.67% | 6.9116%
| INITUSDT | SHORT | 2026-12-28 16:03 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.8349%
| AAVEUSDT | LONG | 2026-12-28 22:42 | 37 | 16 | 7 | 37 / 60 | 61.67% | 3.324%
| BLESSUSDT | SHORT | 2026-12-28 18:57 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.2023%
| ARXUSDT | SHORT | 2026-12-28 14:55 | 20 | 37 | 3 | 37 / 60 | 61.67% | 2.7803%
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
| BTCUSDT | SHORT | 2026-12-28 01:25 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.7035%
| SOLUSDT | SHORT | 2026-12-28 01:48 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.2905%
| SOLUSDT | LONG | 2026-12-28 22:42 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.9228%
| HOMEUSDT | LONG | 2026-12-28 08:32 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.9693%
| BANKUSDT | LONG | 2026-12-28 09:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 7.3045%
| BANKUSDT | SHORT | 2026-12-28 16:47 | 22 | 36 | 2 | 36 / 60 | 60.0% | -3.04%
| ENAUSDT | SHORT | 2026-12-28 01:51 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.7754%
| ENAUSDT | SHORT | 2026-12-28 06:30 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.9677%
| BANUSDT | LONG | 2026-12-28 08:42 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.4615%
| STRKUSDT | SHORT | 2026-12-28 13:25 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.5066%
| USELESSUSDT | SHORT | 2026-12-28 07:10 | 22 | 36 | 2 | 36 / 60 | 60.0% | 0.9912%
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
| HUMAUSDT | LONG | 2026-12-28 17:26 | 35 | 23 | 2 | 35 / 60 | 58.33% | 4.4496%
| HUMAUSDT | LONG | 2026-12-28 19:47 | 35 | 25 | 0 | 35 / 60 | 58.33% | 4.2999%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 32 | RED | 11 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 86 | GREEN | 14 | No |
| 1000SATSUSDT | 55 | GREEN | 3 | No |
| 1000XECUSDT | 15 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 5 | GREEN | 4 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 86 | GREEN | 40 | Yes |
| ACEUSDT | 10 | GREEN | 16 | No |
| ACHUSDT | 5 | GREEN | 9 | No |
| ACTUSDT | 30 | GREEN | 20 | No |
| ACUUSDT | 1 | RED | 12 | No |
| ADAUSDT | 86 | GREEN | 19 | No |
| AEONUSDT | 46 | GREEN | 8 | No |
| AEROUSDT | 86 | GREEN | 12 | No |
| AEVOUSDT | 27 | GREEN | 19 | No |
| AGLDUSDT | 3 | RED | 9 | No |
| AIOUSDT | 10 | GREEN | 10 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 86 | GREEN | 22 | No |
| AKTUSDT | 15 | RED | 17 | No |
| ALGOUSDT | 86 | GREEN | 30 | No |
| ALLOUSDT | 86 | RED | 26 | No |
| ALTUSDT | 13 | RED | 8 | No |
| AMDLUSDT | 56 | GREEN | 16 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 30 | RED | 14 | No |
| API3USDT | 16 | RED | 10 | No |
| APRUSDT | 72 | RED | 16 | No |
| APTUSDT | 86 | GREEN | 27 | No |
| ARBUSDT | 86 | GREEN | 31 | Yes |
| ARCUSDT | 16 | GREEN | 15 | No |
| ARIAUSDT | 40 | GREEN | 10 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 35 | GREEN | 2 | Yes |
| ARUSDT | 81 | GREEN | 15 | No |
| ARXUSDT | 66 | RED | 21 | No |
| ASTERUSDT | 86 | GREEN | 13 | No |
| ATHUSDT | 10 | GREEN | 5 | No |
| ATOMUSDT | 86 | GREEN | 26 | No |
| ATUSDT | 75 | GREEN | 7 | No |
| AUCTIONUSDT | 22 | GREEN | 2 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 86 | GREEN | 32 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 24 | GREEN | 11 | No |
| AXISUSDT | 69 | RED | 16 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| AZTECUSDT | 12 | GREEN | 6 | No |
| B2USDT | 49 | GREEN | 6 | No |
| BABYUSDT | 53 | GREEN | 6 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANANAUSDT | 6 | RED | 16 | No |
| BANKUSDT | 66 | GREEN | 29 | No |
| BANUSDT | 58 | GREEN | 29 | No |
| BARDUSDT | 75 | RED | 26 | No |
| BASEDUSDT | 68 | RED | 5 | No |
| BATUSDT | 62 | GREEN | 13 | No |
| BBUSDT | 25 | GREEN | 10 | No |
| BCHUSDT | 86 | GREEN | 34 | No |
| BEAMUSDT | 77 | GREEN | 6 | No |
| BEATUSDT | 79 | RED | 18 | No |
| BERAUSDT | 56 | GREEN | 15 | No |
| BGBUSDT | 86 | RED | 17 | No |
| BICOUSDT | 14 | GREEN | 7 | No |
| BIGTIMEUSDT | 53 | RED | 30 | No |
| BILLUSDT | 72 | GREEN | 9 | No |
| BIOUSDT | 60 | GREEN | 13 | No |
| BIRBUSDT | 78 | RED | 17 | No |
| BLESSUSDT | 86 | RED | 28 | No |
| BLURUSDT | 23 | GREEN | 3 | No |
| BNBUSDT | 86 | GREEN | 33 | No |
| BOMEUSDT | 30 | GREEN | 6 | No |
| BREVUSDT | 32 | RED | 16 | No |
| BRUSDT | 64 | RED | 15 | No |
| BSBUSDT | 75 | GREEN | 11 | No |
| BSVUSDT | 41 | GREEN | 3 | No |
| BTCUSDT | 86 | GREEN | 31 | No |
| BTWUSDT | 86 | GREEN | 35 | Yes |
| BUSDT | 4 | GREEN | 6 | No |
| CAKEUSDT | 17 | RED | 4 | No |
| CAPUSDT | 81 | RED | 19 | Yes |
| CATIUSDT | 26 | GREEN | 20 | No |
| CCUSDT | 37 | GREEN | 10 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CFGUSDT | 80 | GREEN | 7 | No |
| CFXUSDT | 76 | RED | 14 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 85 | GREEN | 18 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 86 | GREEN | 11 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 37 | RED | 8 | No |
| COAIUSDT | 20 | RED | 11 | No |
| COMPUSDT | 74 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 15 | GREEN | 4 | No |
| CPUSDT | 53 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 53 | RED | 10 | No |
| CRVUSDT | 86 | GREEN | 21 | No |
| CTRUSDT | 27 | GREEN | 3 | No |
| CTUSDT | 86 | GREEN | 12 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 63 | GREEN | 12 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 86 | GREEN | 17 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 15 | RED | 6 | No |
| DEXEUSDT | 25 | GREEN | 7 | No |
| DGAIUSDT | 28 | GREEN | 7 | No |
| DIAUSDT | 31 | GREEN | 14 | No |
| DOGEUSDT | 86 | GREEN | 27 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 26 | RED | 8 | No |
| DOSUSDT | 45 | GREEN | 12 | No |
| DOTUSDT | 86 | GREEN | 19 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 53 | GREEN | 10 | No |
| EDGEUSDT | 75 | RED | 13 | No |
| EGLDUSDT | 66 | RED | 24 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 72 | GREEN | 10 | No |
| ELICEUSDT | 30 | GREEN | 3 | No |
| ELSAUSDT | 61 | RED | 14 | Yes |
| ENAUSDT | 86 | GREEN | 30 | No |
| ENSOUSDT | 20 | RED | 8 | No |
| ENSUSDT | 67 | RED | 6 | No |
| ERAUSDT | 47 | RED | 18 | No |
| ESPUSDT | 33 | GREEN | 3 | No |
| ETCUSDT | 86 | GREEN | 18 | No |
| ETHFIUSDT | 86 | RED | 17 | No |
| ETHUSDT | 86 | GREEN | 32 | No |
| EULUSDT | 71 | GREEN | 7 | No |
| EURUSDUSDT | 7 | RED | 7 | No |
| EVAAUSDT | 86 | RED | 24 | No |
| FARTCOINUSDT | 86 | GREEN | 30 | No |
| FETUSDT | 86 | GREEN | 15 | No |
| FFUSDT | 86 | RED | 21 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 86 | RED | 37 | No |
| FILUSDT | 86 | GREEN | 25 | No |
| FLOCKUSDT | 12 | GREEN | 3 | No |
| FLOKIUSDT | 80 | RED | 22 | No |
| FLUIDUSDT | 20 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 43 | GREEN | 26 | No |
| FOLKSUSDT | 33 | RED | 7 | No |
| FORMUSDT | 49 | RED | 14 | No |
| FRAXUSDT | 66 | RED | 35 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 85 | RED | 10 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 40 | GREEN | 6 | No |
| GIGGLEUSDT | 35 | GREEN | 7 | No |
| GMTUSDT | 8 | RED | 5 | No |
| GMXUSDT | 4 | GREEN | 5 | No |
| GPSUSDT | 60 | GREEN | 18 | No |
| GRAMUSDT | 86 | GREEN | 16 | No |
| GRASSUSDT | 86 | GREEN | 15 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 26 | RED | 14 | No |
| GRVTUSDT | 58 | RED | 18 | No |
| GUSDT | 36 | GREEN | 7 | No |
| GWEIUSDT | 76 | GREEN | 24 | No |
| HAEDALUSDT | 38 | RED | 15 | No |
| HBARUSDT | 86 | GREEN | 25 | No |
| HOLOUSDT | 13 | RED | 22 | No |
| HOMEUSDT | 52 | RED | 31 | No |
| HOTUSDT | 5 | GREEN | 4 | No |
| HUMAUSDT | 22 | GREEN | 32 | No |
| HUSDT | 38 | RED | 21 | No |
| HYPERUSDT | 11 | GREEN | 13 | No |
| HYPEUSDT | 86 | GREEN | 34 | No |
| ICNTUSDT | 86 | RED | 31 | No |
| ICPUSDT | 86 | GREEN | 21 | No |
| IDOLUSDT | 86 | RED | 20 | No |
| IDUSDT | 16 | GREEN | 15 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 26 | RED | 7 | No |
| INITUSDT | 86 | GREEN | 30 | Yes |
| INJUSDT | 86 | GREEN | 32 | No |
| INUSDT | 40 | GREEN | 23 | No |
| INXUSDT | 6 | RED | 4 | No |
| IOSTUSDT | 10 | GREEN | 16 | No |
| IOTAUSDT | 17 | GREEN | 16 | No |
| IOTXUSDT | 57 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 59 | GREEN | 17 | No |
| JASMYUSDT | 66 | RED | 13 | No |
| JCTUSDT | 80 | GREEN | 10 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JOEUSDT | 50 | RED | 11 | No |
| JSTUSDT | 57 | RED | 11 | No |
| JTOUSDT | 86 | RED | 25 | No |
| JUPUSDT | 86 | GREEN | 21 | No |
| KAIAUSDT | 74 | GREEN | 15 | No |
| KAITOUSDT | 66 | RED | 11 | No |
| KASUSDT | 86 | GREEN | 16 | No |
| KATUSDT | 36 | GREEN | 14 | No |
| KAVAUSDT | 47 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 41 | GREEN | 8 | No |
| KITEUSDT | 77 | GREEN | 9 | No |
| KMNOUSDT | 31 | GREEN | 14 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 81 | GREEN | 12 | No |
| LAUSDT | 21 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 86 | GREEN | 21 | No |
| LINEAUSDT | 18 | RED | 7 | No |
| LINKUSDT | 86 | GREEN | 32 | No |
| LISTAUSDT | 57 | RED | 3 | No |
| LITUSDT | 86 | GREEN | 12 | No |
| LPTUSDT | 42 | GREEN | 10 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 73 | GREEN | 13 | No |
| LTCUSDT | 86 | RED | 30 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 15 | GREEN | 13 | No |
| LYNUSDT | 13 | GREEN | 31 | No |
| MAGICUSDT | 35 | GREEN | 4 | No |
| MAGMAUSDT | 77 | RED | 32 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 76 | RED | 18 | No |
| MARSCOINUSDT | 86 | GREEN | 19 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 65 | GREEN | 5 | No |
| MEMEUSDT | 74 | RED | 20 | No |
| MERLUSDT | 4 | GREEN | 10 | No |
| METISUSDT | 7 | RED | 6 | No |
| METUSDT | 62 | RED | 15 | No |
| MEUSDT | 33 | GREEN | 9 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 26 | RED | 6 | No |
| MIRAUSDT | 59 | GREEN | 9 | No |
| MMTUSDT | 86 | GREEN | 15 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 86 | GREEN | 16 | No |
| MOODENGUSDT | 15 | GREEN | 12 | No |
| MORPHOUSDT | 86 | GREEN | 21 | No |
| MOVEUSDT | 38 | GREEN | 27 | No |
| MOVRUSDT | 11 | RED | 20 | No |
| MUBARAKUSDT | 82 | GREEN | 13 | No |
| MUSDT | 39 | RED | 9 | No |
| MYXUSDT | 24 | GREEN | 5 | No |
| NAORISUSDT | 59 | GREEN | 7 | No |
| NEARUSDT | 86 | GREEN | 36 | No |
| NEMUSDT | 61 | GREEN | 3 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 82 | GREEN | 16 | No |
| NILUSDT | 13 | GREEN | 18 | No |
| NMRUSDT | 42 | GREEN | 24 | No |
| NOTUSDT | 65 | GREEN | 15 | No |
| NTSKUSDT | 34 | GREEN | 5 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 86 | GREEN | 27 | No |
| ONEUSDT | 22 | GREEN | 32 | No |
| ONGUSDT | 8 | GREEN | 17 | No |
| OPGUSDT | 81 | RED | 12 | No |
| OPNUSDT | 8 | RED | 20 | No |
| OPUSDT | 86 | GREEN | 30 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 76 | RED | 12 | No |
| OUSDT | 86 | GREEN | 31 | Yes |
| PARTIUSDT | 63 | RED | 12 | No |
| PBRUSDT | 22 | GREEN | 4 | No |
| PENDLEUSDT | 83 | GREEN | 32 | No |
| PENGUUSDT | 86 | GREEN | 21 | No |
| PEOPLEUSDT | 39 | GREEN | 5 | No |
| PEPEUSDT | 86 | GREEN | 33 | Yes |
| PHAUSDT | 36 | GREEN | 9 | No |
| PIEVERSEUSDT | 86 | RED | 30 | No |
| PIPPINUSDT | 16 | GREEN | 21 | No |
| PIUSDT | 86 | GREEN | 21 | No |
| PIXELUSDT | 21 | GREEN | 15 | No |
| PLUMEUSDT | 59 | GREEN | 15 | No |
| PNUTUSDT | 9 | RED | 28 | No |
| POLUSDT | 83 | RED | 17 | No |
| POLYXUSDT | 14 | RED | 13 | No |
| PONSUSDT | 86 | GREEN | 31 | No |
| POWERUSDT | 86 | RED | 28 | No |
| POWRUSDT | 20 | GREEN | 10 | No |
| PRLUSDT | 28 | GREEN | 8 | No |
| PROMUSDT | 83 | GREEN | 15 | No |
| PROSUSDT | 71 | RED | 10 | No |
| PROVEUSDT | 17 | GREEN | 1 | No |
| PUMPUSDT | 86 | RED | 32 | No |
| PYTHUSDT | 86 | GREEN | 21 | No |
| QNTUSDT | 86 | GREEN | 24 | No |
| QUSDT | 65 | GREEN | 7 | No |
| RAREUSDT | 20 | RED | 4 | No |
| RAVEUSDT | 74 | GREEN | 7 | No |
| RAYUSDT | 86 | GREEN | 18 | No |
| RECALLUSDT | 32 | RED | 11 | No |
| REDUSDT | 35 | RED | 3 | No |
| RENDERUSDT | 86 | GREEN | 24 | No |
| RESOLVUSDT | 60 | GREEN | 15 | No |
| REUSDT | 51 | RED | 1 | No |
| REZUSDT | 25 | GREEN | 15 | No |
| RIVERUSDT | 86 | GREEN | 32 | No |
| ROBOUSDT | 55 | RED | 15 | No |
| RUNEUSDT | 86 | GREEN | 22 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAHARAUSDT | 32 | RED | 22 | No |
| SANDUSDT | 80 | RED | 12 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 85 | GREEN | 10 | No |
| SEIUSDT | 86 | GREEN | 25 | No |
| SENTUSDT | 81 | RED | 25 | No |
| SHELLUSDT | 60 | RED | 11 | No |
| SHIBUSDT | 86 | GREEN | 20 | No |
| SIRENUSDT | 69 | GREEN | 8 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 86 | RED | 37 | No |
| SKYUSDT | 76 | GREEN | 14 | No |
| SLXUSDT | 12 | GREEN | 10 | No |
| SOLUSDT | 86 | GREEN | 33 | No |
| SOMIUSDT | 46 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 48 | GREEN | 5 | No |
| SOPHUSDT | 7 | RED | 8 | No |
| SPACEUSDT | 38 | GREEN | 21 | No |
| SPKUSDT | 54 | GREEN | 19 | No |
| SPXUSDT | 29 | RED | 9 | No |
| SQDUSDT | 21 | RED | 5 | No |
| SSVUSDT | 11 | GREEN | 8 | No |
| STABLEUSDT | 11 | GREEN | 17 | No |
| STONKUSDT | 77 | GREEN | 15 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 86 | GREEN | 30 | Yes |
| STXUSDT | 86 | GREEN | 14 | No |
| SUIUSDT | 86 | GREEN | 34 | No |
| SUPERUSDT | 20 | RED | 19 | No |
| SUSDT | 17 | GREEN | 21 | No |
| SUSHIUSDT | 19 | RED | 8 | No |
| SYNUSDT | 61 | GREEN | 22 | No |
| SYRUPUSDT | 36 | GREEN | 3 | No |
| TAGUSDT | 64 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 86 | GREEN | 33 | No |
| THETAUSDT | 18 | GREEN | 9 | No |
| THEUSDT | 17 | GREEN | 13 | No |
| TIAUSDT | 86 | GREEN | 19 | No |
| TLMUSDT | 22 | RED | 9 | No |
| TNSRUSDT | 39 | RED | 18 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 37 | GREEN | 1 | No |
| TRBUSDT | 72 | GREEN | 11 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 15 | RED | 7 | No |
| TRUMPUSDT | 86 | RED | 29 | No |
| TRUSTUSDT | 80 | GREEN | 27 | No |
| TRXUSDT | 86 | RED | 18 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 67 | GREEN | 3 | No |
| UBUSDT | 59 | RED | 19 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 85 | GREEN | 11 | No |
| UNIUSDT | 86 | GREEN | 36 | No |
| USDBRLUSDT | 9 | RED | 4 | No |
| USDJPYUSDT | 24 | RED | 4 | No |
| USELESSUSDT | 86 | RED | 28 | No |
| USUALUSDT | 25 | RED | 7 | No |
| USUSDT | 14 | RED | 24 | No |
| VANAUSDT | 76 | GREEN | 5 | No |
| VELVETUSDT | 38 | RED | 33 | No |
| VETUSDT | 55 | GREEN | 9 | No |
| VIRTUALUSDT | 86 | GREEN | 14 | No |
| VTHOUSDT | 36 | RED | 27 | No |
| VVVUSDT | 86 | RED | 32 | No |
| WAXPUSDT | 11 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 54 | GREEN | 9 | No |
| WIFUSDT | 86 | GREEN | 17 | No |
| WLDUSDT | 86 | GREEN | 29 | No |
| WLFIUSDT | 86 | GREEN | 13 | No |
| WOOUSDT | 45 | RED | 18 | No |
| WUSDT | 70 | GREEN | 29 | No |
| XAIUSDT | 10 | RED | 24 | No |
| XANUSDT | 37 | GREEN | 5 | No |
| XLMUSDT | 86 | GREEN | 29 | No |
| XMRUSDT | 86 | GREEN | 23 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 86 | GREEN | 25 | No |
| XRPUSDT | 86 | GREEN | 30 | No |
| XTZUSDT | 36 | RED | 18 | No |
| XVGUSDT | 19 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 57 | GREEN | 21 | No |
| ZBTUSDT | 34 | RED | 2 | No |
| ZECUSDT | 86 | GREEN | 32 | No |
| ZENUSDT | 63 | GREEN | 6 | No |
| ZESTUSDT | 43 | RED | 10 | No |
| ZETAUSDT | 86 | RED | 21 | No |
| ZILUSDT | 56 | GREEN | 15 | No |
| ZKCUSDT | 25 | RED | 4 | No |
| ZKPUSDT | 13 | RED | 2 | No |
| ZKUSDT | 86 | GREEN | 23 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 86 | GREEN | 21 | No |
| 牛来USDT | 82 | GREEN | 13 | No |
| 龙虾USDT | 81 | RED | 8 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4607 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 13 | 1498 |
| $100m+ 24h futures turnover | 4 | 202 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5650; negative outcomes: 17387; flat: 0
- Win rate among scored outcomes: 24.5%
- Gross positive outcomes: 24595.181118 USDT
- Gross negative outcomes: 55387.867753 USDT
- Total estimated net after trading fees: -30792.686635 USDT
- Profit factor (gross gains / gross losses): 0.444
- Average winning outcome: 4.353129 USDT
- Average losing outcome: -3.185591 USDT
- Mean estimated net result: -23.41 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2598 | 505 | 2093 | -37.09 |
| breakout | 3804 | 950 | 2854 | -14.12 |
| ema_volume | 16635 | 4195 | 12440 | -23.40 |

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
