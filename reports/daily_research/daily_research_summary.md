# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-21T20:05:44.353256+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 227
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2529
- Watch-only RSI conditions (no entry): 4017
- Two-snapshot order-book shadow outcomes: 23454
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 16961
- Checks meeting 40+ same-colour candles: 15

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 823
- Breakout-based trend starts found: 12678 (LONG: 5935; SHORT: 6743)
- Average direction-matching candle share in first hour: 24.8%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 823
- Complete trend events with early-window measurements: 12678

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12678 | 39.7% | 5796/12678 (45.7%) | -0.0269% |
| 10 | 12678 | 31.6% | 5924/12678 (46.7%) | -0.0228% |
| 15 | 12678 | 28.9% | 5891/12678 (46.5%) | -0.0196% |
| 20 | 12678 | 27.5% | 5884/12678 (46.4%) | -0.0232% |
| 30 | 12678 | 26.1% | 5866/12678 (46.3%) | -0.0107% |
| 60 | 12678 | 24.8% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 200
- LONG/SHORT ignition candidates (score at least 4/7): 18
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| JTOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1452% | 0.7305% | 0.5881% | 2.253x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BSBUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1893% | 0.2755% | 0.276% | 12.901x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LISTAUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.533% | -1.0704% | -1.0631% | 0.523x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SOONUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4188% | 0.7882% | 0.679% | 0.671x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TAGUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.5124% | -2.2314% | -2.5062% | 1.752x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| LUMIAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1979% | 0.3966% | 0.382% | 2.968x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ONDOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8228% | 0.9506% | 0.8011% | 0.784x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1932% | 0.7775% | 0.475% | 0.22x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FOGOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.158% | 0.158% | 0.4953% | 0.189x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EDGEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.403% | 1.5399% | 1.4833% | 0.968x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MARSCOINUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1515% | 0.405% | 0.3067% | 186.206x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WLFIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1613% | 0.1613% | 0.1945% | 1.808x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| REUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0632% | 0.6709% | 0.7503% | 58.039x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2452% | 0.3136% | 0.1906% | 0.349x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FRAXUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.734% | -0.4752% | -3.4886% | 2.24x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| POWERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2182% | 1.0449% | 0.998% | 0.207x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2228% | 0.8068% | 0.8% | 0.118x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WETUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7108% | 0.7108% | 0.6796% | 0.269x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HUMAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.994% | 0.6061% | 1.7639% | 1.863x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ALLOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.057% | 0.8151% | 0.693% | 2.175x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0571% | 0.2863% | 0.3959% | 2.454x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KAIAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1611% | 0.3632% | 0.1166% | 220.852x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1505% | -0.1505% | -0.0362% | 15.286x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| GALAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1125% | -0.7821% | 1.976% | 0.591x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1079% | 0.1079% | -0.0513% | 3.722x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| WUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.8278% | 0.7343% | 2.687x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| INUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.558% | 0.558% | 0.597% | 0.49x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RUNEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4408% | 0.3244% | 0.3732% | 1.197x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| IDOLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2831% | -0.7825% | -0.7238% | 0.387x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| HAEDALUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0717% | 0.504% | 0.562% | 0.325x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MUBARAKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0768% | 0.1923% | 0.5244% | 31.484x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SENTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0789% | 0.3559% | 0.2943% | 0.118x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ORDIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.186% | 0.186% | 0.0376% | 27.516x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RAVEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0706% | 0.7465% | 0.7157% | 0.612x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HOMEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3773% | -1.1918% | 3.8717% | 0.506x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.13% | 0.2603% | 0.2839% | 1.161x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6057% | 0.4319% | 0.3901% | 0.267x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0342% | 0.0616% | 0.0434% | 0.523x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CYSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4903% | -0.6851% | -0.4682% | 8.05x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| GWEIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6961% | -1.4582% | -1.5121% | 2.182x | 1/4 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| INITUSDT | SHORT | 2026-12-21 10:50 | 20 | 40 | 0 | 40 / 60 | 66.67% | 12.9584%
| TRUSTUSDT | LONG | 2026-12-21 13:49 | 40 | 20 | 0 | 40 / 60 | 66.67% | 0.4679%
| PEPEUSDT | LONG | 2026-12-18 21:50 | 39 | 20 | 1 | 39 / 60 | 65.0% | 1.7958%
| LISTAUSDT | SHORT | 2026-12-19 02:15 | 21 | 39 | 0 | 39 / 60 | 65.0% | 10.0715%
| RIVERUSDT | LONG | 2026-12-19 01:50 | 39 | 17 | 4 | 39 / 60 | 65.0% | 13.4293%
| TAOUSDT | LONG | 2026-12-19 06:49 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.5144%
| BTWUSDT | SHORT | 2026-12-20 09:06 | 21 | 39 | 0 | 39 / 60 | 65.0% | 18.3881%
| IDOLUSDT | SHORT | 2026-12-21 12:34 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0632%
| INITUSDT | SHORT | 2026-12-21 11:51 | 21 | 39 | 0 | 39 / 60 | 65.0% | 10.6538%
| IDOLUSDT | SHORT | 2026-12-21 12:34 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0632%
| LISTAUSDT | LONG | 2026-12-19 04:10 | 38 | 21 | 1 | 38 / 60 | 63.33% | 11.1248%
| FILUSDT | LONG | 2026-12-18 21:30 | 38 | 22 | 0 | 38 / 60 | 63.33% | 2.3736%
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
| SKYAIUSDT | LONG | 2026-12-18 15:08 | 37 | 18 | 5 | 37 / 60 | 61.67% | 6.4535%
| BTCUSDT | SHORT | 2026-12-19 17:06 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.5416%
| HYPEUSDT | LONG | 2026-12-18 21:48 | 37 | 23 | 0 | 37 / 60 | 61.67% | 0.7609%
| OUSDT | SHORT | 2026-12-19 01:56 | 23 | 37 | 0 | 37 / 60 | 61.67% | 4.128%
| XMRUSDT | LONG | 2026-12-19 10:53 | 37 | 20 | 3 | 37 / 60 | 61.67% | 2.7959%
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
| ETHUSDT | LONG | 2026-12-19 07:33 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.4941%
| ETHUSDT | SHORT | 2026-12-19 16:31 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.5927%
| PEPEUSDT | LONG | 2026-12-19 00:27 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.6605%
| PEPEUSDT | LONG | 2026-12-19 07:27 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.9329%
| ENAUSDT | LONG | 2026-12-18 20:53 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.865%
| EVAAUSDT | LONG | 2026-12-19 01:11 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.2108%
| BTWUSDT | SHORT | 2026-12-19 07:15 | 24 | 36 | 0 | 36 / 60 | 60.0% | 5.7619%
| PONSUSDT | LONG | 2026-12-19 00:34 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.1581%
| BIRBUSDT | LONG | 2026-12-19 07:23 | 36 | 13 | 11 | 36 / 60 | 60.0% | 2.7061%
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
| BTCUSDT | LONG | 2026-12-18 21:43 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.1443%
| MMTUSDT | LONG | 2026-12-19 04:01 | 35 | 22 | 3 | 35 / 60 | 58.33% | 6.766%
| NEARUSDT | LONG | 2026-12-19 01:29 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.4087%
| NEARUSDT | SHORT | 2026-12-19 05:12 | 25 | 35 | 0 | 35 / 60 | 58.33% | -0.6067%
| WLDUSDT | LONG | 2026-12-19 05:04 | 35 | 21 | 4 | 35 / 60 | 58.33% | 2.2481%
| LISTAUSDT | SHORT | 2026-12-19 00:58 | 25 | 35 | 0 | 35 / 60 | 58.33% | 5.3625%
| ENAUSDT | LONG | 2026-12-18 23:28 | 35 | 23 | 2 | 35 / 60 | 58.33% | 1.2028%
| TAOUSDT | LONG | 2026-12-19 10:33 | 35 | 24 | 1 | 35 / 60 | 58.33% | 0.0664%
| EVAAUSDT | LONG | 2026-12-19 05:55 | 35 | 24 | 1 | 35 / 60 | 58.33% | 3.1649%
| FRAXUSDT | SHORT | 2026-12-19 05:20 | 23 | 35 | 2 | 35 / 60 | 58.33% | 1.0742%
| FIGHTUSDT | SHORT | 2026-12-19 02:21 | 25 | 35 | 0 | 35 / 60 | 58.33% | 1.8023%
| FIGHTUSDT | SHORT | 2026-12-19 09:21 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.2046%
| XLMUSDT | LONG | 2026-12-19 01:29 | 35 | 23 | 2 | 35 / 60 | 58.33% | 0.3998%
| USELESSUSDT | LONG | 2026-12-19 00:56 | 35 | 20 | 5 | 35 / 60 | 58.33% | 4.6397%
| APTUSDT | LONG | 2026-12-19 08:17 | 35 | 23 | 2 | 35 / 60 | 58.33% | 1.3903%
| TRUSTUSDT | LONG | 2026-12-19 03:43 | 35 | 25 | 0 | 35 / 60 | 58.33% | 15.0147%
| BLESSUSDT | LONG | 2026-12-19 02:33 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.9957%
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

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 23 | GREEN | 3 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 76 | RED | 6 | No |
| 1000SATSUSDT | 58 | GREEN | 5 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 76 | RED | 22 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 76 | RED | 15 | No |
| AEONUSDT | 49 | RED | 4 | No |
| AEROUSDT | 76 | RED | 11 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 76 | RED | 28 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 76 | GREEN | 26 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 76 | GREEN | 11 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 68 | RED | 7 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 62 | RED | 17 | No |
| APTUSDT | 76 | RED | 17 | No |
| ARBUSDT | 76 | RED | 22 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 71 | GREEN | 3 | No |
| ARXUSDT | 66 | GREEN | 20 | No |
| ASTERUSDT | 76 | RED | 11 | No |
| ATOMUSDT | 76 | RED | 11 | No |
| ATUSDT | 54 | RED | 19 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 76 | RED | 24 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 16 | GREEN | 2 | No |
| AXISUSDT | 46 | RED | 5 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 34 | RED | 25 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 55 | RED | 6 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 53 | GREEN | 8 | No |
| BASEDUSDT | 40 | GREEN | 8 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 76 | RED | 27 | No |
| BEAMUSDT | 69 | RED | 3 | No |
| BEATUSDT | 71 | RED | 18 | No |
| BERAUSDT | 35 | GREEN | 4 | No |
| BGBUSDT | 76 | GREEN | 7 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 41 | GREEN | 9 | No |
| BILLUSDT | 51 | RED | 13 | No |
| BIOUSDT | 37 | GREEN | 5 | No |
| BIRBUSDT | 55 | GREEN | 25 | No |
| BLESSUSDT | 76 | GREEN | 22 | No |
| BLURUSDT | 23 | GREEN | 1 | No |
| BNBUSDT | 76 | GREEN | 30 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 57 | RED | 11 | No |
| BSBUSDT | 59 | GREEN | 9 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 76 | GREEN | 32 | Yes |
| BTWUSDT | 76 | GREEN | 36 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 57 | GREEN | 3 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 70 | GREEN | 12 | No |
| CFXUSDT | 53 | RED | 24 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 74 | RED | 17 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 64 | RED | 14 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 42 | RED | 10 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 53 | GREEN | 4 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 67 | GREEN | 2 | No |
| CROSSUSDT | 17 | RED | 21 | No |
| CROUSDT | 38 | GREEN | 4 | No |
| CRVUSDT | 76 | RED | 11 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 76 | GREEN | 11 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 52 | RED | 26 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 71 | RED | 8 | No |
| DATAUSDT | 36 | GREEN | 5 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 25 | RED | 1 | No |
| DOGEUSDT | 76 | RED | 30 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 34 | GREEN | 17 | No |
| DOTUSDT | 76 | RED | 14 | No |
| DRIFTUSDT | 8 | RED | 6 | No |
| DYMUSDT | 35 | GREEN | 17 | No |
| EDGEUSDT | 49 | GREEN | 31 | No |
| EGLDUSDT | 49 | RED | 21 | No |
| EIGENUSDT | 59 | RED | 15 | No |
| ELICEUSDT | 37 | GREEN | 3 | No |
| ELSAUSDT | 67 | RED | 11 | Yes |
| ENAUSDT | 76 | RED | 32 | No |
| ENSOUSDT | 20 | RED | 5 | No |
| ENSUSDT | 71 | RED | 3 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 37 | GREEN | 4 | No |
| ETCUSDT | 76 | RED | 23 | No |
| ETHFIUSDT | 76 | RED | 10 | No |
| ETHUSDT | 76 | GREEN | 33 | No |
| EULUSDT | 56 | RED | 3 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 76 | GREEN | 28 | No |
| FARTCOINUSDT | 76 | RED | 24 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 76 | GREEN | 18 | No |
| FFUSDT | 69 | GREEN | 7 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 64 | GREEN | 35 | No |
| FILUSDT | 76 | RED | 25 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 71 | GREEN | 12 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 10 | GREEN | 18 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 17 | RED | 8 | No |
| FRAXUSDT | 33 | GREEN | 33 | No |
| FUSDT | 8 | GREEN | 8 | No |
| GALAUSDT | 76 | RED | 17 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 28 | RED | 17 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 47 | GREEN | 3 | No |
| GRAMUSDT | 76 | GREEN | 8 | No |
| GRASSUSDT | 73 | RED | 3 | No |
| GRIFFAINUSDT | 23 | GREEN | 19 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 67 | RED | 13 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 66 | RED | 31 | No |
| HAEDALUSDT | 21 | RED | 8 | No |
| HBARUSDT | 76 | RED | 19 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 29 | RED | 32 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 31 | GREEN | 14 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 76 | RED | 33 | No |
| ICNTUSDT | 76 | RED | 32 | No |
| ICPUSDT | 76 | RED | 13 | No |
| IDOLUSDT | 76 | RED | 34 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 23 | RED | 7 | No |
| INFYUSDT | 24 | GREEN | 3 | No |
| INITUSDT | 76 | GREEN | 34 | Yes |
| INJUSDT | 76 | RED | 20 | No |
| INUSDT | 23 | RED | 7 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 45 | RED | 7 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 48 | GREEN | 6 | No |
| JASMYUSDT | 47 | RED | 9 | No |
| JCTUSDT | 71 | RED | 7 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 40 | GREEN | 6 | No |
| JTOUSDT | 75 | GREEN | 17 | No |
| JUPUSDT | 76 | RED | 13 | No |
| KAIAUSDT | 52 | RED | 6 | No |
| KAITOUSDT | 67 | RED | 3 | No |
| KASUSDT | 76 | GREEN | 9 | No |
| KATUSDT | 14 | RED | 31 | No |
| KAVAUSDT | 55 | GREEN | 6 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 66 | GREEN | 10 | No |
| KMNOUSDT | 10 | GREEN | 7 | No |
| KUAISHOUUSDT | 20 | RED | 7 | No |
| LABUSDT | 73 | RED | 15 | No |
| LAUSDT | 19 | RED | 15 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 76 | RED | 7 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 76 | RED | 22 | No |
| LISTAUSDT | 47 | RED | 31 | No |
| LITUSDT | 76 | RED | 16 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 63 | GREEN | 10 | No |
| LTCUSDT | 76 | RED | 26 | No |
| LUMIAUSDT | 37 | GREEN | 4 | No |
| LUNAUSDT | 13 | RED | 7 | No |
| LUNCUSDT | 32 | RED | 20 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 65 | GREEN | 18 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 60 | RED | 30 | No |
| MARSCOINUSDT | 76 | RED | 9 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 60 | RED | 3 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 49 | RED | 24 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 60 | RED | 7 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 22 | GREEN | 9 | No |
| MIRAUSDT | 23 | RED | 9 | No |
| MMTUSDT | 76 | GREEN | 22 | No |
| MONUSDT | 73 | GREEN | 2 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 72 | GREEN | 7 | No |
| MOVEUSDT | 28 | GREEN | 13 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 72 | GREEN | 6 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 62 | RED | 6 | No |
| NEARUSDT | 76 | GREEN | 30 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 56 | RED | 5 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 72 | GREEN | 11 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 32 | RED | 23 | No |
| NTSKUSDT | 26 | GREEN | 6 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 76 | GREEN | 32 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 70 | RED | 4 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 76 | GREEN | 9 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 15 | GREEN | 9 | No |
| ORDIUSDT | 66 | RED | 4 | No |
| OUSDT | 67 | RED | 28 | Yes |
| PARTIUSDT | 51 | GREEN | 5 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 73 | RED | 13 | No |
| PENGUUSDT | 76 | GREEN | 8 | No |
| PEOPLEUSDT | 56 | GREEN | 4 | No |
| PEPEUSDT | 76 | RED | 29 | Yes |
| PHAUSDT | 16 | RED | 16 | No |
| PIEVERSEUSDT | 76 | GREEN | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 76 | RED | 18 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 55 | RED | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 73 | GREEN | 6 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 76 | GREEN | 28 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 74 | GREEN | 31 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 73 | RED | 12 | No |
| PROSUSDT | 62 | GREEN | 16 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 76 | GREEN | 18 | No |
| PYTHUSDT | 76 | RED | 11 | No |
| QNTUSDT | 76 | RED | 11 | No |
| QUSDT | 51 | GREEN | 14 | No |
| RAREUSDT | 35 | RED | 4 | No |
| RAVEUSDT | 62 | GREEN | 20 | No |
| RAYUSDT | 76 | RED | 6 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 76 | RED | 12 | No |
| RESOLVUSDT | 37 | RED | 19 | No |
| REUSDT | 46 | GREEN | 7 | No |
| REZUSDT | 15 | RED | 16 | No |
| RIVERUSDT | 76 | RED | 25 | No |
| ROBOUSDT | 23 | GREEN | 11 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 69 | RED | 10 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 36 | GREEN | 7 | No |
| SANDUSDT | 76 | RED | 12 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 61 | GREEN | 22 | No |
| SEIUSDT | 76 | RED | 13 | No |
| SENTUSDT | 63 | RED | 14 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 76 | RED | 11 | No |
| SIRENUSDT | 51 | RED | 14 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 76 | RED | 34 | No |
| SKYUSDT | 66 | RED | 22 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 76 | RED | 30 | No |
| SOMIUSDT | 31 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 46 | GREEN | 14 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 51 | RED | 15 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 28 | RED | 6 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 61 | RED | 8 | No |
| STRKUSDT | 76 | GREEN | 31 | Yes |
| STXUSDT | 76 | RED | 6 | No |
| SUIUSDT | 76 | RED | 33 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 14 | GREEN | 6 | No |
| TAGUSDT | 58 | RED | 25 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 76 | RED | 22 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 76 | RED | 17 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 57 | GREEN | 6 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 76 | RED | 25 | No |
| TRUSTUSDT | 47 | GREEN | 25 | No |
| TRXUSDT | 76 | RED | 10 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 69 | RED | 13 | No |
| UBUSDT | 53 | RED | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 70 | RED | 8 | No |
| UNIUSDT | 76 | RED | 17 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 76 | RED | 24 | No |
| USUALUSDT | 22 | GREEN | 6 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 61 | RED | 2 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 33 | RED | 7 | No |
| VIRTUALUSDT | 76 | RED | 9 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 76 | RED | 30 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 21 | GREEN | 4 | No |
| WIFUSDT | 76 | RED | 13 | No |
| WLDUSDT | 76 | GREEN | 21 | No |
| WLFIUSDT | 76 | RED | 10 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 47 | GREEN | 13 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 76 | RED | 21 | No |
| XMRUSDT | 76 | GREEN | 26 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 76 | GREEN | 11 | No |
| XRPUSDT | 76 | RED | 27 | Yes |
| XTZUSDT | 19 | GREEN | 12 | No |
| XVGUSDT | 30 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 47 | RED | 11 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 76 | GREEN | 31 | No |
| ZENUSDT | 62 | RED | 10 | No |
| ZESTUSDT | 33 | GREEN | 6 | No |
| ZETAUSDT | 64 | GREEN | 15 | No |
| ZILUSDT | 23 | GREEN | 8 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 69 | RED | 10 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 76 | RED | 10 | No |
| 牛来USDT | 72 | GREEN | 5 | No |
| 龙虾USDT | 71 | RED | 11 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4878 |
| $1m–$10m 24h futures turnover | 50 | 4806 |
| $10m–$100m 24h futures turnover | 16 | 1988 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5429; negative outcomes: 18025; flat: 0
- Win rate among scored outcomes: 23.1%
- Gross positive outcomes: 26007.010908 USDT
- Gross negative outcomes: 71607.980182 USDT
- Total estimated net after trading fees: -45600.969274 USDT
- Profit factor (gross gains / gross losses): 0.363
- Average winning outcome: 4.790387 USDT
- Average losing outcome: -3.972703 USDT
- Mean estimated net result: -34.41 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3285 | 763 | 2522 | -37.59 |
| breakout | 2958 | 511 | 2447 | -41.87 |
| ema_volume | 17211 | 4155 | 13056 | -32.52 |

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
