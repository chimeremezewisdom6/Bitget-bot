# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-31T01:10:45.381351+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 214
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2505
- Watch-only RSI conditions (no entry): 4362
- Two-snapshot order-book shadow outcomes: 23133
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 52
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 15

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 818
- Breakout-based trend starts found: 12674 (LONG: 6275; SHORT: 6399)
- Average direction-matching candle share in first hour: 26.9%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 818
- Complete trend events with early-window measurements: 12674

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12674 | 41.1% | 5792/12674 (45.7%) | 0.0360% |
| 10 | 12674 | 33.4% | 5897/12674 (46.5%) | 0.0373% |
| 15 | 12674 | 30.8% | 5894/12674 (46.5%) | 0.0402% |
| 20 | 12674 | 29.6% | 5905/12674 (46.6%) | 0.0330% |
| 30 | 12674 | 28.1% | 6001/12674 (47.3%) | 0.0478% |
| 60 | 12674 | 26.9% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 38
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ETCUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.4936% | 0.2051% | 0.8075% | 0.9x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6709% | 0.2358% | 1.2313% | 1.246x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZRXUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7407% | 0.8902% | 0.632% | 3.765x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.435% | 0.1301% | 1.0639% | 0.502x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FFUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.128% | 1.5244% | 0.5858% | 0.727x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6634% | 0.1147% | 0.3869% | 0.169x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GRAMUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5707% | 0.2988% | 1.5005% | 0.34x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RAVEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5548% | 0.6088% | 0.9548% | 6.917x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MUBARAKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4618% | 0.5332% | 0.8454% | 1.257x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PHAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.3023% | 1.4065% | -0.0301% | 7.245x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| RAYUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7899% | 0.3554% | -0.6471% | 0.147x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| XRPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4917% | 0.2323% | 0.5344% | 0.498x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6387% | 0.7672% | 1.2089% | 0.635x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4529% | 0.5136% | 0.8867% | 0.595x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ENJUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -4.9886% | -1.7511% | 9.0092% | 1.183x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| ICNTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.9552% | -2.5442% | -2.0976% | 6.928x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| ACUUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.1423% | 4.7122% | 0.9641% | 2.127x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9958% | 0.3134% | 0.8733% | 0.533x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FRAXUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.5075% | -1.8091% | -0.0942% | 1.141x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| DASHUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.0805% | 1.2532% | -0.1199% | 0.568x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| KGENUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.0553% | -0.2484% | 0.3725% | 1.962x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ATOMUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5048% | 0.5264% | -0.0439% | 0.226x | 5/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| PROVEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 6.9322% | 14.4436% | 38.4657% | 1.299x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MANAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7481% | 0.6739% | 2.8809% | 1.835x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AVNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2387% | 0.6592% | 0.3583% | 0.803x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| QNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.643% | 0.1707% | 3.8365% | 0.19x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.9335% | 0.5814% | 1.1111% | 0.206x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| REUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3223% | 0.3774% | 1.4361% | 1.813x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BILLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2088% | -0.4464% | 0.3198% | 34.509x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GIGGLEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5345% | 0.32% | 1.9198% | 2.413x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SUIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6816% | 0.1739% | 0.2882% | 0.427x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BANKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5743% | -1.0794% | 0.6695% | 0.378x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| BIOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2876% | 0.2876% | 0.4156% | 0.478x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| YBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.386% | -1.0583% | 0.3681% | 1.057x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| HBARUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2357% | 0.6238% | 1.6019% | 0.75x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MYXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.3363% | 0.7911% | -1.574% | 0.844x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| PONSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.54% | 1.3846% | 2.9046% | 0.622x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| NIGHTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3678% | 0.414% | 0.2562% | 5.981x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.457% | 0.3195% | 0.6274% | 0.26x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MONUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2092% | -0.3135% | 0.1477% | 2.217x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| POWERUSDT | SHORT | 2026-12-29 04:48 | 16 | 44 | 0 | 44 / 60 | 73.33% | -7.2171%
| FRAXUSDT | SHORT | 2026-12-29 05:24 | 17 | 43 | 0 | 43 / 60 | 71.67% | 34.7799%
| BANANAUSDT | LONG | 2026-12-30 04:25 | 43 | 17 | 0 | 43 / 60 | 71.67% | 58.2727%
| BLESSUSDT | LONG | 2026-12-28 14:20 | 42 | 15 | 3 | 42 / 60 | 70.0% | 7.9581%
| YBUSDT | SHORT | 2026-12-30 08:48 | 18 | 41 | 1 | 41 / 60 | 68.33% | 6.528%
| MAGMAUSDT | LONG | 2026-12-28 15:24 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.4665%
| FRAXUSDT | LONG | 2026-12-28 15:45 | 40 | 20 | 0 | 40 / 60 | 66.67% | 19.6589%
| CATIUSDT | LONG | 2026-12-28 11:22 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.2337%
| BTCUSDT | SHORT | 2026-12-29 10:11 | 20 | 40 | 0 | 40 / 60 | 66.67% | 0.6455%
| MAGMAUSDT | LONG | 2026-12-29 10:22 | 40 | 20 | 0 | 40 / 60 | 66.67% | 19.7205%
| SKYAIUSDT | LONG | 2026-12-28 02:07 | 39 | 20 | 1 | 39 / 60 | 65.0% | -1.1707%
| AKEUSDT | LONG | 2026-12-28 11:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 10.2276%
| ARXUSDT | SHORT | 2026-12-28 13:55 | 18 | 39 | 3 | 39 / 60 | 65.0% | 4.4225%
| RIVERUSDT | LONG | 2026-12-29 20:35 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.8594%
| PIEVERSEUSDT | SHORT | 2026-12-29 21:37 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.4235%
| REDUSDT | LONG | 2026-12-30 08:49 | 39 | 21 | 0 | 39 / 60 | 65.0% | 30.9829%
| FIGHTUSDT | SHORT | 2026-12-30 11:04 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0399%
| ROBOUSDT | LONG | 2026-12-30 04:21 | 39 | 19 | 2 | 39 / 60 | 65.0% | 8.2684%
| FRAXUSDT | LONG | 2026-12-28 22:10 | 38 | 22 | 0 | 38 / 60 | 63.33% | 5.8211%
| OUSDT | LONG | 2026-12-28 22:32 | 38 | 15 | 7 | 38 / 60 | 63.33% | 2.7632%
| FIGHTUSDT | SHORT | 2026-12-28 23:04 | 20 | 38 | 2 | 38 / 60 | 63.33% | 3.5895%
| ELSAUSDT | LONG | 2026-12-28 05:45 | 38 | 20 | 2 | 38 / 60 | 63.33% | 13.4632%
| PENDLEUSDT | LONG | 2026-12-28 21:05 | 38 | 20 | 2 | 38 / 60 | 63.33% | 2.2093%
| IDOLUSDT | SHORT | 2026-12-28 06:59 | 22 | 38 | 0 | 38 / 60 | 63.33% | 4.3548%
| FIGHTUSDT | SHORT | 2026-12-29 05:06 | 21 | 38 | 1 | 38 / 60 | 63.33% | -0.4726%
| FRAXUSDT | SHORT | 2026-12-29 23:30 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.6223%
| TRUSTUSDT | LONG | 2026-12-29 03:21 | 38 | 22 | 0 | 38 / 60 | 63.33% | 13.8835%
| PIEVERSEUSDT | SHORT | 2026-12-29 22:39 | 21 | 38 | 1 | 38 / 60 | 63.33% | 0.1868%
| MAGMAUSDT | LONG | 2026-12-30 15:10 | 38 | 22 | 0 | 38 / 60 | 63.33% | 34.4052%
| BANANAUSDT | SHORT | 2026-12-30 08:40 | 22 | 38 | 0 | 38 / 60 | 63.33% | 7.4126%
| RIVERUSDT | SHORT | 2026-12-30 15:50 | 21 | 38 | 1 | 38 / 60 | 63.33% | 3.8053%
| AVNTUSDT | LONG | 2026-12-30 02:20 | 38 | 20 | 2 | 38 / 60 | 63.33% | 8.7298%
| STONKUSDT | LONG | 2026-12-30 06:22 | 38 | 21 | 1 | 38 / 60 | 63.33% | 6.9363%
| FRAXUSDT | LONG | 2026-12-28 14:44 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.4534%
| BTWUSDT | SHORT | 2026-12-28 15:00 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.8945%
| BANUSDT | LONG | 2026-12-28 07:38 | 37 | 22 | 1 | 37 / 60 | 61.67% | 6.9116%
| INITUSDT | SHORT | 2026-12-28 16:03 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.8349%
| AAVEUSDT | LONG | 2026-12-28 22:42 | 37 | 16 | 7 | 37 / 60 | 61.67% | 3.324%
| BLESSUSDT | SHORT | 2026-12-28 18:57 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.2023%
| ARXUSDT | SHORT | 2026-12-28 14:55 | 20 | 37 | 3 | 37 / 60 | 61.67% | 2.7803%
| SKYAIUSDT | SHORT | 2026-12-29 01:55 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.497%
| BANKUSDT | LONG | 2026-12-29 04:33 | 37 | 21 | 2 | 37 / 60 | 61.67% | 15.0574%
| BANKUSDT | LONG | 2026-12-29 14:06 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.9474%
| RIVERUSDT | LONG | 2026-12-29 13:03 | 37 | 21 | 2 | 37 / 60 | 61.67% | 8.2734%
| RIVERUSDT | LONG | 2026-12-29 21:52 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.5117%
| FIGHTUSDT | LONG | 2026-12-29 11:29 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.9526%
| POWERUSDT | SHORT | 2026-12-29 18:48 | 21 | 37 | 2 | 37 / 60 | 61.67% | 3.3311%
| TRUSTUSDT | SHORT | 2026-12-29 08:07 | 22 | 37 | 1 | 37 / 60 | 61.67% | 10.7974%
| PIEVERSEUSDT | LONG | 2026-12-29 14:42 | 37 | 23 | 0 | 37 / 60 | 61.67% | 4.8457%
| ARIAUSDT | SHORT | 2026-12-29 15:23 | 21 | 37 | 2 | 37 / 60 | 61.67% | 8.0012%
| NEARUSDT | SHORT | 2026-12-30 03:18 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.9438%
| HYPEUSDT | SHORT | 2026-12-30 06:59 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.6107%
| SKYAIUSDT | SHORT | 2026-12-30 05:17 | 21 | 37 | 2 | 37 / 60 | 61.67% | 6.563%
| SKYAIUSDT | LONG | 2026-12-30 08:19 | 37 | 23 | 0 | 37 / 60 | 61.67% | 15.1499%
| RIVERUSDT | LONG | 2026-12-30 14:01 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.6434%
| ICNTUSDT | SHORT | 2026-12-30 09:22 | 19 | 37 | 4 | 37 / 60 | 61.67% | 9.4992%
| INITUSDT | SHORT | 2026-12-30 02:17 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.106%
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
| ETHUSDT | SHORT | 2026-12-29 15:07 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.0719%
| BANKUSDT | SHORT | 2026-12-29 11:14 | 23 | 36 | 1 | 36 / 60 | 60.0% | 8.3961%
| ICNTUSDT | LONG | 2026-12-29 06:22 | 36 | 22 | 2 | 36 / 60 | 60.0% | 10.7047%
| BTWUSDT | SHORT | 2026-12-29 03:31 | 24 | 36 | 0 | 36 / 60 | 60.0% | 9.6961%
| FIGHTUSDT | SHORT | 2026-12-29 18:05 | 22 | 36 | 2 | 36 / 60 | 60.0% | 9.2605%
| STRKUSDT | SHORT | 2026-12-29 20:30 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.3453%
| TRUSTUSDT | SHORT | 2026-12-29 05:35 | 24 | 36 | 0 | 36 / 60 | 60.0% | 4.7542%
| TAOUSDT | SHORT | 2026-12-29 15:07 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.4018%
| BNBUSDT | SHORT | 2026-12-29 15:21 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.0984%
| BANUSDT | LONG | 2026-12-29 09:33 | 36 | 22 | 2 | 36 / 60 | 60.0% | -0.9942%
| PENGUUSDT | LONG | 2026-12-29 11:08 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.6733%
| FFUSDT | SHORT | 2026-12-29 10:01 | 21 | 36 | 3 | 36 / 60 | 60.0% | 4.4664%
| FOGOUSDT | LONG | 2026-12-29 12:32 | 36 | 22 | 2 | 36 / 60 | 60.0% | 7.0751%
| IDOLUSDT | SHORT | 2026-12-29 15:06 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.3243%
| ETHUSDT | SHORT | 2026-12-30 16:46 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.2703%
| ETHUSDT | LONG | 2026-12-30 23:37 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.5084%
| MAGMAUSDT | LONG | 2026-12-30 16:37 | 36 | 24 | 0 | 36 / 60 | 60.0% | 10.5594%
| MAGMAUSDT | SHORT | 2026-12-30 18:03 | 24 | 36 | 0 | 36 / 60 | 60.0% | 18.0955%
| SOLUSDT | LONG | 2026-12-30 23:37 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.8638%
| BANANAUSDT | LONG | 2026-12-30 03:20 | 36 | 24 | 0 | 36 / 60 | 60.0% | 13.1905%
| BANANAUSDT | LONG | 2026-12-30 15:23 | 36 | 24 | 0 | 36 / 60 | 60.0% | 13.7334%
| HOMEUSDT | SHORT | 2026-12-30 11:01 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.1096%
| HOMEUSDT | SHORT | 2026-12-30 18:04 | 23 | 36 | 1 | 36 / 60 | 60.0% | 3.8368%
| ALGOUSDT | SHORT | 2026-12-30 11:46 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.0394%
| FIGHTUSDT | SHORT | 2026-12-30 07:52 | 24 | 36 | 0 | 36 / 60 | 60.0% | -3.2932%
| AIOUSDT | LONG | 2026-12-30 08:06 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.433%
| AIOUSDT | LONG | 2026-12-30 15:29 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.3988%
| XLMUSDT | LONG | 2026-12-30 21:30 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.1513%
| BEATUSDT | LONG | 2026-12-30 17:04 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.2761%
| ZAMAUSDT | LONG | 2026-12-30 09:50 | 36 | 24 | 0 | 36 / 60 | 60.0% | -1.2965%
| FILUSDT | LONG | 2026-12-30 05:07 | 36 | 19 | 5 | 36 / 60 | 60.0% | 1.8395%
| MAGICUSDT | LONG | 2026-12-30 10:35 | 36 | 24 | 0 | 36 / 60 | 60.0% | -1.4066%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 30 | RED | 11 | No |
| 1000000MOGUSDT | 27 | GREEN | 2 | No |
| 1000BONKUSDT | 85 | GREEN | 30 | No |
| 1000SATSUSDT | 42 | GREEN | 3 | No |
| 1000XECUSDT | 10 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 5 | GREEN | 4 | No |
| 1MCHEEMSUSDT | 1 | RED | 13 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 85 | GREEN | 34 | Yes |
| ACHUSDT | 18 | GREEN | 12 | No |
| ACTUSDT | 26 | GREEN | 20 | No |
| ACUUSDT | 8 | GREEN | 34 | Yes |
| ADAUSDT | 85 | GREEN | 29 | No |
| AEONUSDT | 45 | GREEN | 8 | No |
| AEROUSDT | 85 | GREEN | 35 | No |
| AEVOUSDT | 31 | GREEN | 12 | No |
| AIOUSDT | 23 | GREEN | 24 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 85 | GREEN | 29 | No |
| AKTUSDT | 15 | RED | 17 | No |
| ALGOUSDT | 85 | GREEN | 29 | No |
| ALLOUSDT | 85 | GREEN | 20 | No |
| ALTUSDT | 12 | RED | 8 | No |
| AMDLUSDT | 44 | GREEN | 16 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 22 | RED | 10 | No |
| API3USDT | 13 | RED | 10 | No |
| APRUSDT | 72 | GREEN | 27 | No |
| APTUSDT | 85 | GREEN | 33 | No |
| ARBUSDT | 85 | GREEN | 36 | Yes |
| ARCUSDT | 11 | GREEN | 11 | No |
| ARIAUSDT | 40 | RED | 18 | No |
| ARKMUSDT | 8 | GREEN | 30 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 24 | GREEN | 2 | Yes |
| ARUSDT | 81 | GREEN | 24 | No |
| ARXUSDT | 68 | RED | 22 | No |
| ASTERUSDT | 82 | GREEN | 11 | No |
| ATHUSDT | 18 | GREEN | 11 | No |
| ATOMUSDT | 85 | GREEN | 30 | No |
| ATUSDT | 85 | GREEN | 10 | No |
| AUCTIONUSDT | 20 | GREEN | 2 | No |
| AUSDT | 3 | GREEN | 8 | No |
| AVAXUSDT | 85 | GREEN | 34 | No |
| AVNTUSDT | 18 | GREEN | 22 | No |
| AWEUSDT | 23 | GREEN | 11 | No |
| AXISUSDT | 74 | GREEN | 19 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| AZTECUSDT | 1 | GREEN | 6 | No |
| B2USDT | 40 | GREEN | 6 | No |
| BABYUSDT | 47 | GREEN | 8 | No |
| BANANAS31USDT | 6 | GREEN | 2 | No |
| BANANAUSDT | 18 | RED | 31 | No |
| BANKUSDT | 78 | RED | 28 | No |
| BANUSDT | 64 | GREEN | 33 | No |
| BARDUSDT | 85 | GREEN | 30 | No |
| BASEDUSDT | 80 | GREEN | 30 | No |
| BATUSDT | 71 | GREEN | 17 | No |
| BBUSDT | 13 | GREEN | 10 | No |
| BCHUSDT | 85 | GREEN | 30 | No |
| BEAMUSDT | 71 | GREEN | 6 | No |
| BEATUSDT | 78 | GREEN | 33 | No |
| BERAUSDT | 59 | GREEN | 20 | No |
| BGBUSDT | 85 | GREEN | 20 | No |
| BICOUSDT | 10 | GREEN | 6 | No |
| BIGTIMEUSDT | 56 | GREEN | 23 | No |
| BILLUSDT | 74 | GREEN | 26 | No |
| BIOUSDT | 68 | GREEN | 27 | No |
| BIRBUSDT | 85 | GREEN | 17 | No |
| BLESSUSDT | 85 | RED | 30 | No |
| BLURUSDT | 21 | GREEN | 3 | No |
| BNBUSDT | 85 | GREEN | 35 | No |
| BOMEUSDT | 43 | GREEN | 29 | No |
| BREVUSDT | 39 | GREEN | 12 | No |
| BRUSDT | 66 | GREEN | 4 | No |
| BSBUSDT | 67 | GREEN | 3 | No |
| BSVUSDT | 33 | GREEN | 3 | No |
| BTCUSDT | 85 | GREEN | 35 | No |
| BTWUSDT | 85 | RED | 35 | No |
| CAKEUSDT | 12 | RED | 4 | No |
| CAPUSDT | 85 | RED | 20 | Yes |
| CARVUSDT | 5 | RED | 9 | No |
| CATIUSDT | 38 | GREEN | 22 | No |
| CCUSDT | 48 | GREEN | 14 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CETUSUSDT | 13 | GREEN | 23 | No |
| CFGUSDT | 81 | GREEN | 18 | No |
| CFXUSDT | 77 | RED | 14 | No |
| CHILLGUYUSDT | 6 | RED | 10 | No |
| CHIPUSDT | 83 | GREEN | 18 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 85 | GREEN | 19 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 30 | RED | 8 | No |
| COAIUSDT | 22 | RED | 5 | No |
| COMPUSDT | 61 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 23 | GREEN | 21 | No |
| CPUSDT | 40 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 47 | RED | 10 | No |
| CRVUSDT | 85 | GREEN | 26 | No |
| CTRUSDT | 32 | GREEN | 3 | No |
| CTUSDT | 85 | GREEN | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 75 | GREEN | 13 | No |
| DASHUSDT | 86 | RED | 32 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 8 | RED | 6 | No |
| DEXEUSDT | 25 | GREEN | 7 | No |
| DGAIUSDT | 28 | GREEN | 7 | No |
| DIAUSDT | 43 | RED | 14 | No |
| DOGEUSDT | 85 | GREEN | 31 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 22 | RED | 8 | No |
| DOSUSDT | 50 | GREEN | 15 | No |
| DOTUSDT | 85 | GREEN | 21 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 62 | RED | 6 | No |
| EDGEUSDT | 81 | GREEN | 18 | No |
| EGLDUSDT | 73 | GREEN | 24 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 77 | GREEN | 17 | No |
| ELICEUSDT | 27 | RED | 4 | No |
| ELSAUSDT | 61 | RED | 15 | No |
| ENAUSDT | 85 | GREEN | 33 | No |
| ENJUSDT | 8 | GREEN | 32 | No |
| ENSOUSDT | 25 | GREEN | 9 | No |
| ENSUSDT | 56 | RED | 6 | No |
| ERAUSDT | 42 | GREEN | 9 | No |
| ESPUSDT | 29 | GREEN | 18 | No |
| ETCUSDT | 85 | GREEN | 34 | No |
| ETHFIUSDT | 86 | GREEN | 34 | No |
| ETHUSDT | 85 | GREEN | 33 | No |
| EULUSDT | 71 | GREEN | 34 | No |
| EVAAUSDT | 85 | GREEN | 29 | No |
| FARTCOINUSDT | 85 | GREEN | 33 | No |
| FETUSDT | 85 | GREEN | 28 | No |
| FFUSDT | 85 | GREEN | 25 | No |
| FIGHTUSDT | 85 | RED | 35 | No |
| FILUSDT | 85 | GREEN | 27 | No |
| FLOCKUSDT | 12 | GREEN | 3 | No |
| FLOKIUSDT | 73 | GREEN | 17 | No |
| FLUIDUSDT | 25 | RED | 10 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 55 | GREEN | 14 | No |
| FOLKSUSDT | 35 | GREEN | 15 | No |
| FORMUSDT | 49 | RED | 14 | No |
| FRAXUSDT | 78 | GREEN | 32 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 85 | GREEN | 20 | No |
| GENIUSUSDT | 53 | GREEN | 4 | No |
| GIGGLEUSDT | 45 | GREEN | 17 | No |
| GMTUSDT | 8 | RED | 5 | No |
| GPSUSDT | 52 | GREEN | 18 | No |
| GRAMUSDT | 85 | GREEN | 20 | No |
| GRASSUSDT | 85 | GREEN | 24 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 25 | RED | 14 | No |
| GRVTUSDT | 54 | GREEN | 12 | No |
| GUSDT | 30 | RED | 9 | No |
| GWEIUSDT | 80 | GREEN | 12 | No |
| HAEDALUSDT | 45 | GREEN | 15 | No |
| HBARUSDT | 85 | GREEN | 37 | No |
| HOLOUSDT | 20 | RED | 21 | No |
| HOMEUSDT | 53 | RED | 35 | No |
| HUMAUSDT | 31 | GREEN | 26 | No |
| HUSDT | 35 | RED | 9 | No |
| HYPERUSDT | 23 | GREEN | 24 | No |
| HYPEUSDT | 85 | GREEN | 34 | No |
| ICNTUSDT | 85 | GREEN | 29 | No |
| ICPUSDT | 85 | GREEN | 28 | No |
| IDOLUSDT | 83 | GREEN | 16 | No |
| IDUSDT | 25 | GREEN | 29 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 15 | RED | 7 | No |
| INITUSDT | 85 | RED | 32 | Yes |
| INJUSDT | 85 | GREEN | 34 | No |
| INUSDT | 31 | GREEN | 23 | No |
| INXUSDT | 5 | RED | 4 | No |
| IOSTUSDT | 10 | GREEN | 16 | No |
| IOTAUSDT | 10 | GREEN | 16 | No |
| IOTXUSDT | 52 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 63 | GREEN | 21 | No |
| JASMYUSDT | 63 | RED | 12 | No |
| JCTUSDT | 77 | GREEN | 10 | No |
| JOEUSDT | 47 | RED | 11 | No |
| JSTUSDT | 64 | RED | 14 | No |
| JTOUSDT | 85 | GREEN | 26 | No |
| JUPUSDT | 85 | GREEN | 32 | No |
| KAIAUSDT | 85 | GREEN | 16 | No |
| KAITOUSDT | 65 | GREEN | 18 | No |
| KASUSDT | 85 | GREEN | 31 | No |
| KATUSDT | 31 | GREEN | 14 | No |
| KAVAUSDT | 40 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 53 | GREEN | 31 | No |
| KITEUSDT | 85 | GREEN | 29 | No |
| KMNOUSDT | 43 | GREEN | 25 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 80 | GREEN | 31 | No |
| LAUSDT | 18 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 86 | GREEN | 30 | No |
| LINEAUSDT | 7 | RED | 7 | No |
| LINKUSDT | 85 | GREEN | 37 | No |
| LISTAUSDT | 57 | RED | 4 | No |
| LITUSDT | 85 | GREEN | 28 | No |
| LPTUSDT | 36 | GREEN | 11 | No |
| LQTYUSDT | 3 | GREEN | 2 | No |
| LSKUSDT | 80 | GREEN | 18 | No |
| LTCUSDT | 85 | GREEN | 34 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 15 | GREEN | 13 | No |
| LYNUSDT | 2 | GREEN | 31 | No |
| MAGICUSDT | 38 | GREEN | 30 | No |
| MAGMAUSDT | 78 | RED | 32 | No |
| MANAUSDT | 8 | GREEN | 17 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 82 | RED | 9 | No |
| MARSCOINUSDT | 85 | GREEN | 35 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 69 | GREEN | 4 | No |
| MEMEUSDT | 75 | GREEN | 23 | No |
| METISUSDT | 18 | GREEN | 9 | No |
| METUSDT | 61 | GREEN | 31 | No |
| MEUSDT | 37 | GREEN | 12 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 21 | RED | 6 | No |
| MIRAUSDT | 68 | GREEN | 15 | No |
| MMTUSDT | 85 | GREEN | 23 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 85 | GREEN | 24 | No |
| MOODENGUSDT | 8 | GREEN | 12 | No |
| MORPHOUSDT | 86 | GREEN | 23 | No |
| MOVEUSDT | 49 | GREEN | 23 | No |
| MOVRUSDT | 3 | RED | 20 | No |
| MUBARAKUSDT | 85 | GREEN | 23 | No |
| MUSDT | 28 | RED | 9 | No |
| MYXUSDT | 23 | GREEN | 22 | No |
| NAORISUSDT | 56 | GREEN | 8 | No |
| NEARUSDT | 85 | GREEN | 30 | No |
| NEMUSDT | 52 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 84 | GREEN | 32 | No |
| NILUSDT | 10 | GREEN | 18 | No |
| NMRUSDT | 43 | GREEN | 11 | No |
| NOTUSDT | 77 | GREEN | 27 | No |
| NTSKUSDT | 44 | GREEN | 7 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 85 | RED | 27 | No |
| ONEUSDT | 15 | GREEN | 32 | No |
| ONGUSDT | 10 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 79 | GREEN | 2 | No |
| OPNUSDT | 16 | RED | 22 | No |
| OPUSDT | 85 | GREEN | 33 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 73 | RED | 5 | No |
| OUSDT | 85 | GREEN | 25 | Yes |
| PARTIUSDT | 63 | RED | 12 | No |
| PBRUSDT | 20 | GREEN | 4 | No |
| PENDLEUSDT | 83 | GREEN | 31 | No |
| PENGUUSDT | 85 | GREEN | 38 | No |
| PEOPLEUSDT | 48 | GREEN | 26 | No |
| PEPEUSDT | 85 | RED | 32 | No |
| PHAUSDT | 49 | GREEN | 18 | No |
| PIEVERSEUSDT | 85 | RED | 33 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 85 | GREEN | 25 | No |
| PIXELUSDT | 30 | GREEN | 2 | No |
| PLUMEUSDT | 64 | GREEN | 27 | No |
| PNUTUSDT | 5 | RED | 28 | No |
| POLUSDT | 83 | GREEN | 23 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 85 | GREEN | 39 | Yes |
| POPCATUSDT | 8 | GREEN | 27 | No |
| POWERUSDT | 85 | RED | 28 | No |
| POWRUSDT | 30 | RED | 28 | No |
| PRLUSDT | 38 | RED | 6 | No |
| PROMUSDT | 82 | GREEN | 10 | No |
| PROSUSDT | 67 | RED | 10 | No |
| PROVEUSDT | 18 | GREEN | 38 | No |
| PUMPUSDT | 85 | GREEN | 29 | No |
| PYTHUSDT | 85 | GREEN | 28 | No |
| QNTUSDT | 85 | GREEN | 32 | No |
| QUSDT | 60 | RED | 9 | No |
| RAREUSDT | 20 | RED | 4 | No |
| RAVEUSDT | 75 | RED | 19 | No |
| RAYUSDT | 86 | GREEN | 29 | No |
| RECALLUSDT | 41 | GREEN | 21 | No |
| REDUSDT | 43 | RED | 31 | No |
| RENDERUSDT | 85 | GREEN | 34 | No |
| RESOLVUSDT | 55 | RED | 14 | No |
| REUSDT | 64 | GREEN | 26 | No |
| REZUSDT | 20 | GREEN | 15 | No |
| RIVERUSDT | 85 | RED | 30 | No |
| ROBOUSDT | 66 | GREEN | 16 | No |
| RUNEUSDT | 85 | GREEN | 31 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAHARAUSDT | 35 | RED | 26 | No |
| SANDUSDT | 80 | RED | 23 | No |
| SANTOSUSDT | 1 | GREEN | 3 | No |
| SAPIENUSDT | 81 | RED | 3 | No |
| SEIUSDT | 85 | GREEN | 33 | No |
| SENTUSDT | 80 | RED | 22 | No |
| SHELLUSDT | 65 | GREEN | 19 | No |
| SHIBUSDT | 85 | GREEN | 32 | No |
| SIRENUSDT | 67 | RED | 10 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 85 | GREEN | 26 | No |
| SKYUSDT | 79 | GREEN | 21 | No |
| SLXUSDT | 5 | GREEN | 10 | No |
| SOLUSDT | 85 | GREEN | 37 | No |
| SOMIUSDT | 48 | GREEN | 28 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 40 | GREEN | 5 | No |
| SPACEUSDT | 39 | GREEN | 6 | No |
| SPKUSDT | 57 | GREEN | 22 | No |
| SPXUSDT | 30 | GREEN | 5 | No |
| SQDUSDT | 17 | RED | 5 | No |
| SSVUSDT | 7 | GREEN | 8 | No |
| STABLEUSDT | 5 | GREEN | 17 | No |
| STONKUSDT | 78 | GREEN | 33 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 85 | RED | 32 | Yes |
| STXUSDT | 86 | GREEN | 31 | No |
| SUIUSDT | 85 | GREEN | 33 | No |
| SUPERUSDT | 28 | GREEN | 26 | No |
| SUSDT | 7 | GREEN | 21 | No |
| SUSHIUSDT | 13 | RED | 8 | No |
| SYNUSDT | 62 | RED | 15 | No |
| SYRUPUSDT | 35 | GREEN | 3 | No |
| TAGUSDT | 57 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 85 | GREEN | 33 | No |
| THETAUSDT | 11 | GREEN | 9 | No |
| THEUSDT | 15 | RED | 13 | No |
| TIAUSDT | 85 | GREEN | 25 | No |
| TLMUSDT | 20 | RED | 9 | No |
| TNSRUSDT | 39 | RED | 18 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 37 | GREEN | 1 | No |
| TRBUSDT | 69 | GREEN | 18 | No |
| TREEUSDT | 4 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 7 | No |
| TRUMPUSDT | 85 | RED | 30 | No |
| TRUSTUSDT | 85 | RED | 31 | No |
| TRXUSDT | 85 | GREEN | 26 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 59 | RED | 6 | No |
| UBUSDT | 47 | RED | 19 | No |
| UMAUSDT | 17 | RED | 9 | No |
| UNITASUSDT | 82 | GREEN | 10 | No |
| UNIUSDT | 85 | GREEN | 36 | No |
| USDJPYUSDT | 34 | RED | 2 | No |
| USELESSUSDT | 85 | GREEN | 31 | No |
| USUALUSDT | 25 | RED | 7 | No |
| USUSDT | 11 | RED | 24 | No |
| VANAUSDT | 68 | RED | 8 | No |
| VELVETUSDT | 28 | RED | 33 | No |
| VETUSDT | 63 | GREEN | 22 | No |
| VIRTUALUSDT | 85 | GREEN | 23 | No |
| VTHOUSDT | 48 | GREEN | 20 | No |
| VVVUSDT | 85 | GREEN | 30 | No |
| WAXPUSDT | 10 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 54 | RED | 11 | No |
| WIFUSDT | 85 | GREEN | 27 | No |
| WLDUSDT | 85 | GREEN | 31 | No |
| WLFIUSDT | 85 | GREEN | 22 | No |
| WOOUSDT | 37 | RED | 18 | No |
| WUSDT | 80 | GREEN | 31 | No |
| XAIUSDT | 10 | RED | 24 | No |
| XANUSDT | 26 | GREEN | 5 | No |
| XLMUSDT | 85 | GREEN | 32 | No |
| XMRUSDT | 85 | GREEN | 27 | No |
| XPINUSDT | 12 | GREEN | 12 | No |
| XPLUSDT | 85 | GREEN | 27 | No |
| XRPUSDT | 85 | GREEN | 37 | No |
| XTZUSDT | 35 | RED | 18 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 13 | RED | 22 | No |
| ZAMAUSDT | 61 | GREEN | 26 | No |
| ZBTUSDT | 33 | RED | 2 | No |
| ZECUSDT | 85 | GREEN | 33 | No |
| ZENUSDT | 61 | GREEN | 30 | No |
| ZESTUSDT | 37 | RED | 10 | No |
| ZETAUSDT | 82 | GREEN | 14 | No |
| ZILUSDT | 68 | GREEN | 24 | No |
| ZKCUSDT | 23 | RED | 4 | No |
| ZKPUSDT | 7 | RED | 2 | No |
| ZKUSDT | 85 | GREEN | 28 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 85 | GREEN | 31 | No |
| ZRXUSDT | 10 | GREEN | 27 | No |
| 牛来USDT | 78 | GREEN | 13 | No |
| 龙虾USDT | 80 | GREEN | 12 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4553 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 16 | 1503 |
| $100m+ 24h futures turnover | 5 | 403 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6905; negative outcomes: 16228; flat: 0
- Win rate among scored outcomes: 29.8%
- Gross positive outcomes: 24155.830768 USDT
- Gross negative outcomes: 60235.739477 USDT
- Total estimated net after trading fees: -36079.908709 USDT
- Profit factor (gross gains / gross losses): 0.401
- Average winning outcome: 3.498310 USDT
- Average losing outcome: -3.711840 USDT
- Mean estimated net result: -27.43 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2862 | 722 | 2140 | -35.72 |
| breakout | 2988 | 1015 | 1973 | -19.84 |
| ema_volume | 17283 | 5168 | 12115 | -27.37 |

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
