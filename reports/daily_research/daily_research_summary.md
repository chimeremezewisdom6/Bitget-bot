# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-21T20:05:44.353256+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 228
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2485
- Watch-only RSI conditions (no entry): 3923
- Two-snapshot order-book shadow outcomes: 23592
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 16561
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
- LONG/SHORT ignition candidates (score at least 4/7): 24
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ORDERUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5836% | 0.5836% | 0.4409% | 2.867x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.2239% | -0.3891% | -0.486% | 7.145x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| HUMAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8081% | 1.0121% | 0.63% | 3.769x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| EDGEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5435% | 1.0009% | 1.0455% | 2.967x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CFXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1789% | 0.3584% | 0.3794% | 0.87x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2988% | 0.2988% | 0.277% | 154.563x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ONDOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3802% | 2.5243% | 1.8685% | 2.192x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ICNTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.6516% | -0.9313% | -0.5709% | 2.94x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| GRIFFAINUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.6091% | -0.7099% | 1.8971% | 4.803x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CHIPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3676% | 0.2448% | 0.1472% | 2.26x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LDOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3403% | 0.3403% | 0.2897% | 0.025x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SOONUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4729% | 0.5258% | 0.518% | 17.092x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0818% | 0.4722% | 0.3101% | 0.797x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ROBOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1683% | 0.1683% | -0.7324% | 1.925x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MUBARAKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1154% | 0.4244% | 0.1432% | 2.636x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| QUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0389% | 0.3645% | 0.3367% | 0.748x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RAVEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3555% | 0.4805% | 0.4092% | 1.486x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HOMEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3049% | -1.1813% | 2.1998% | 1.907x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2615% | -0.4849% | -0.4548% | 2.229x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| FRAXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.0048% | 0.7667% | 0.5234% | 0.714x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ALGOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0% | 0.1536% | 0.0939% | 1.829x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2591% | -0.1729% | 0.6892% | 1.187x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2404% | -0.1924% | -0.2907% | 2.234x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| XMRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.0081% | 0.5535% | 0.6283% | 4.056x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1461% | 0.2193% | 0.0751% | 1.87x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FOGOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.158% | 0.1585% | 0.9442% | 1.607x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ATOMUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3354% | 0.1674% | 0.1196% | 16.036x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.0056% | -0.6726% | 1.709% | 15.289x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| GENIUSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2148% | 0.2531% | -1.1447% | 10.817x | 2/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| LITUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1654% | -0.4946% | -0.3588% | 1.593x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| GRVTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6278% | 0.4661% | 0.2989% | 0.24x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SENTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5536% | 0.5934% | 0.5359% | 5.35x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7523% | -0.27% | -3.8647% | 5.794x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| IMXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1441% | -0.2878% | 0.2868% | 3.466x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KUAISHOUUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4556% | 0.1297% | -0.3244% | 4.338x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| KITEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6207% | 1.4427% | 1.7025% | 0.208x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BTCUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1473% | -0.2798% | -0.3484% | 2.261x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| MMTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9834% | -0.1526% | 0.0329% | 3.799x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| FIGHTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3654% | 0.2881% | 0.3687% | 1.248x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RESOLVUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4435% | 0.5549% | 0.8117% | 0.711x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000BONKUSDT | 74 | RED | 6 | No |
| 1000SATSUSDT | 58 | GREEN | 5 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 74 | RED | 20 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 74 | GREEN | 14 | No |
| AEONUSDT | 47 | RED | 4 | No |
| AEROUSDT | 74 | RED | 11 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 74 | RED | 28 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 74 | GREEN | 30 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 74 | RED | 12 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 66 | RED | 7 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 60 | RED | 20 | No |
| APTUSDT | 74 | RED | 18 | No |
| ARBUSDT | 74 | RED | 22 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 69 | GREEN | 4 | No |
| ARXUSDT | 64 | GREEN | 21 | No |
| ASTERUSDT | 74 | RED | 11 | No |
| ATOMUSDT | 74 | RED | 11 | No |
| ATUSDT | 52 | RED | 24 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 74 | RED | 23 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 16 | GREEN | 2 | No |
| AXISUSDT | 46 | RED | 5 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 34 | RED | 25 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 53 | RED | 9 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 51 | GREEN | 8 | No |
| BASEDUSDT | 38 | GREEN | 6 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 74 | GREEN | 26 | No |
| BEAMUSDT | 67 | RED | 4 | No |
| BEATUSDT | 71 | RED | 18 | No |
| BERAUSDT | 35 | GREEN | 4 | No |
| BGBUSDT | 74 | GREEN | 7 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 39 | GREEN | 10 | No |
| BILLUSDT | 51 | RED | 13 | No |
| BIOUSDT | 35 | GREEN | 6 | No |
| BIRBUSDT | 53 | GREEN | 25 | No |
| BLESSUSDT | 74 | GREEN | 21 | No |
| BLURUSDT | 21 | RED | 1 | No |
| BNBUSDT | 74 | RED | 29 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 57 | RED | 11 | No |
| BSBUSDT | 57 | GREEN | 8 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 74 | GREEN | 31 | Yes |
| BTWUSDT | 74 | GREEN | 37 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 55 | GREEN | 2 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 68 | RED | 14 | No |
| CFXUSDT | 51 | RED | 23 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 72 | RED | 19 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 62 | RED | 15 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 40 | RED | 12 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 51 | GREEN | 5 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 65 | GREEN | 2 | No |
| CROSSUSDT | 17 | RED | 21 | No |
| CROUSDT | 38 | GREEN | 4 | No |
| CRVUSDT | 74 | RED | 11 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 74 | GREEN | 9 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 50 | RED | 25 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 69 | RED | 9 | No |
| DATAUSDT | 34 | GREEN | 7 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 25 | RED | 1 | No |
| DOGEUSDT | 74 | RED | 29 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 32 | GREEN | 17 | No |
| DOTUSDT | 74 | RED | 14 | No |
| DRIFTUSDT | 6 | GREEN | 5 | No |
| DYMUSDT | 33 | GREEN | 15 | No |
| EDGEUSDT | 47 | GREEN | 29 | No |
| EGLDUSDT | 47 | RED | 20 | No |
| EIGENUSDT | 57 | RED | 12 | No |
| ELICEUSDT | 35 | GREEN | 4 | No |
| ELSAUSDT | 67 | RED | 11 | Yes |
| ENAUSDT | 74 | RED | 33 | No |
| ENSOUSDT | 18 | RED | 4 | No |
| ENSUSDT | 69 | RED | 3 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 35 | GREEN | 4 | No |
| ETCUSDT | 74 | RED | 22 | No |
| ETHFIUSDT | 74 | RED | 9 | No |
| ETHUSDT | 74 | GREEN | 33 | No |
| EULUSDT | 56 | RED | 3 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 74 | RED | 28 | No |
| FARTCOINUSDT | 74 | RED | 24 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 74 | GREEN | 19 | No |
| FFUSDT | 67 | GREEN | 9 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 62 | GREEN | 31 | No |
| FILUSDT | 74 | RED | 22 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 69 | GREEN | 15 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 8 | RED | 20 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 15 | RED | 7 | No |
| FRAXUSDT | 31 | GREEN | 34 | No |
| FUSDT | 6 | GREEN | 8 | No |
| GALAUSDT | 74 | GREEN | 16 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 26 | RED | 15 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 45 | GREEN | 3 | No |
| GRAMUSDT | 74 | GREEN | 10 | No |
| GRASSUSDT | 73 | RED | 3 | No |
| GRIFFAINUSDT | 21 | RED | 17 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 65 | RED | 16 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 64 | RED | 25 | No |
| HAEDALUSDT | 19 | RED | 9 | No |
| HBARUSDT | 74 | RED | 18 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 27 | RED | 31 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 29 | GREEN | 12 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 74 | RED | 32 | No |
| ICNTUSDT | 74 | RED | 33 | No |
| ICPUSDT | 74 | RED | 14 | No |
| IDOLUSDT | 74 | RED | 29 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 21 | RED | 6 | No |
| INFYUSDT | 24 | GREEN | 3 | No |
| INITUSDT | 74 | GREEN | 36 | Yes |
| INJUSDT | 74 | RED | 20 | No |
| INUSDT | 21 | RED | 8 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 43 | RED | 10 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 46 | RED | 7 | No |
| JASMYUSDT | 47 | RED | 9 | No |
| JCTUSDT | 69 | RED | 8 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 40 | GREEN | 6 | No |
| JTOUSDT | 73 | GREEN | 17 | No |
| JUPUSDT | 74 | RED | 14 | No |
| KAIAUSDT | 50 | RED | 5 | No |
| KAITOUSDT | 67 | RED | 3 | No |
| KASUSDT | 74 | GREEN | 11 | No |
| KATUSDT | 12 | RED | 30 | No |
| KAVAUSDT | 53 | GREEN | 6 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 64 | GREEN | 11 | No |
| KMNOUSDT | 10 | GREEN | 7 | No |
| KUAISHOUUSDT | 18 | RED | 5 | No |
| LABUSDT | 73 | RED | 15 | No |
| LAUSDT | 19 | RED | 15 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 74 | RED | 8 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 74 | RED | 21 | No |
| LISTAUSDT | 45 | RED | 30 | No |
| LITUSDT | 74 | RED | 17 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 61 | GREEN | 11 | No |
| LTCUSDT | 74 | RED | 29 | No |
| LUMIAUSDT | 35 | GREEN | 4 | No |
| LUNAUSDT | 11 | RED | 6 | No |
| LUNCUSDT | 32 | RED | 20 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 63 | GREEN | 19 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 58 | RED | 33 | No |
| MARSCOINUSDT | 74 | GREEN | 8 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 58 | RED | 3 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 49 | RED | 24 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 60 | RED | 7 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 22 | GREEN | 9 | No |
| MIRAUSDT | 23 | RED | 9 | No |
| MMTUSDT | 74 | GREEN | 25 | No |
| MONUSDT | 73 | GREEN | 2 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 70 | GREEN | 10 | No |
| MOVEUSDT | 28 | GREEN | 13 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 70 | GREEN | 8 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 62 | RED | 6 | No |
| NEARUSDT | 74 | GREEN | 29 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 54 | RED | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 70 | GREEN | 11 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 30 | RED | 24 | No |
| NTSKUSDT | 24 | GREEN | 4 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 74 | GREEN | 26 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 68 | RED | 6 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 74 | GREEN | 10 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 13 | GREEN | 10 | No |
| ORDIUSDT | 64 | RED | 4 | No |
| OUSDT | 65 | RED | 28 | Yes |
| PARTIUSDT | 49 | RED | 6 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 71 | GREEN | 14 | No |
| PENGUUSDT | 74 | GREEN | 9 | No |
| PEOPLEUSDT | 56 | GREEN | 4 | No |
| PEPEUSDT | 74 | GREEN | 29 | Yes |
| PHAUSDT | 14 | RED | 15 | No |
| PIEVERSEUSDT | 74 | GREEN | 29 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 74 | RED | 15 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 55 | RED | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 71 | GREEN | 7 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 74 | GREEN | 30 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 72 | GREEN | 30 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 71 | RED | 12 | No |
| PROSUSDT | 60 | GREEN | 17 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 74 | GREEN | 18 | No |
| PYTHUSDT | 74 | RED | 12 | No |
| QNTUSDT | 74 | RED | 11 | No |
| QUSDT | 49 | GREEN | 12 | No |
| RAREUSDT | 33 | GREEN | 5 | No |
| RAVEUSDT | 60 | GREEN | 21 | No |
| RAYUSDT | 74 | RED | 6 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 74 | RED | 13 | No |
| RESOLVUSDT | 35 | RED | 22 | No |
| REUSDT | 44 | GREEN | 7 | No |
| REZUSDT | 15 | RED | 16 | No |
| RIVERUSDT | 74 | GREEN | 25 | No |
| ROBOUSDT | 21 | GREEN | 10 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 67 | RED | 10 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 34 | GREEN | 9 | No |
| SANDUSDT | 74 | RED | 11 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 59 | GREEN | 22 | No |
| SEIUSDT | 74 | RED | 14 | No |
| SENTUSDT | 61 | RED | 12 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 74 | GREEN | 11 | No |
| SIRENUSDT | 49 | RED | 14 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 74 | RED | 34 | No |
| SKYUSDT | 64 | RED | 24 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 74 | GREEN | 29 | No |
| SOMIUSDT | 31 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 44 | GREEN | 15 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 51 | RED | 15 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 26 | RED | 6 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 61 | RED | 8 | No |
| STRKUSDT | 74 | GREEN | 30 | Yes |
| STXUSDT | 74 | RED | 6 | No |
| SUIUSDT | 74 | RED | 31 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 12 | GREEN | 6 | No |
| TAGUSDT | 56 | GREEN | 22 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 74 | RED | 22 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 74 | RED | 17 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 55 | GREEN | 5 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 74 | RED | 24 | No |
| TRUSTUSDT | 45 | GREEN | 25 | No |
| TRXUSDT | 74 | RED | 9 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 69 | RED | 13 | No |
| UBUSDT | 53 | RED | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 68 | RED | 7 | No |
| UNIUSDT | 74 | RED | 17 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 74 | GREEN | 25 | No |
| USUALUSDT | 22 | GREEN | 6 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 61 | RED | 2 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 31 | GREEN | 6 | No |
| VIRTUALUSDT | 74 | RED | 9 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 74 | RED | 27 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 19 | GREEN | 5 | No |
| WIFUSDT | 74 | RED | 12 | No |
| WLDUSDT | 74 | GREEN | 20 | No |
| WLFIUSDT | 74 | RED | 11 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 45 | GREEN | 11 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 74 | GREEN | 24 | No |
| XMRUSDT | 74 | GREEN | 27 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 74 | GREEN | 10 | No |
| XRPUSDT | 74 | RED | 29 | Yes |
| XTZUSDT | 17 | GREEN | 12 | No |
| XVGUSDT | 30 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 47 | RED | 11 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 74 | GREEN | 31 | No |
| ZENUSDT | 62 | RED | 10 | No |
| ZESTUSDT | 33 | GREEN | 6 | No |
| ZETAUSDT | 62 | RED | 12 | No |
| ZILUSDT | 21 | GREEN | 7 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 67 | RED | 11 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 74 | GREEN | 12 | No |
| 牛来USDT | 70 | GREEN | 5 | No |
| 龙虾USDT | 69 | RED | 14 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4878 |
| $1m–$10m 24h futures turnover | 50 | 4802 |
| $10m–$100m 24h futures turnover | 16 | 1996 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5533; negative outcomes: 18059; flat: 0
- Win rate among scored outcomes: 23.5%
- Gross positive outcomes: 27225.725255 USDT
- Gross negative outcomes: 72331.222034 USDT
- Total estimated net after trading fees: -45105.496780 USDT
- Profit factor (gross gains / gross losses): 0.376
- Average winning outcome: 4.920608 USDT
- Average losing outcome: -4.005273 USDT
- Mean estimated net result: -33.80 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3315 | 781 | 2534 | -36.46 |
| breakout | 2961 | 514 | 2447 | -42.66 |
| ema_volume | 17316 | 4238 | 13078 | -31.78 |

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
