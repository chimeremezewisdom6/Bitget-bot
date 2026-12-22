# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-21T20:05:44.353256+00:00
- Session ended UTC: not recorded
- Collector cycles: 288
- Distinct symbols observed: 220
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2615
- Watch-only RSI conditions (no entry): 4842
- Two-snapshot order-book shadow outcomes: 22543
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 17566
- Checks meeting 40+ same-colour candles: 15

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 825
- Breakout-based trend starts found: 12673 (LONG: 5930; SHORT: 6743)
- Average direction-matching candle share in first hour: 24.3%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 825
- Complete trend events with early-window measurements: 12673

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12673 | 39.3% | 5780/12673 (45.6%) | -0.0262% |
| 10 | 12673 | 31.1% | 5907/12673 (46.6%) | -0.0209% |
| 15 | 12673 | 28.4% | 5868/12673 (46.3%) | -0.0177% |
| 20 | 12673 | 27.1% | 5869/12673 (46.3%) | -0.0203% |
| 30 | 12673 | 25.7% | 5858/12673 (46.2%) | -0.0073% |
| 60 | 12673 | 24.3% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 93
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ICPUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.7027% | 0.7027% | 0.8711% | 12.019x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CYSUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.9774% | 1.7167% | 0.8122% | 3.454x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.9911% | 0.8337% | 0.7339% | 19.839x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.7794% | 1.8286% | 0.6995% | 37.408x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8651% | 0.7548% | 0.7233% | 8.915x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| QNTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.1449% | 1.4441% | 0.8365% | 3.49x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8671% | 1.013% | 1.2611% | 3.574x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TAGUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2107% | 0.7201% | 0.9535% | 3.493x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5105% | 0.5105% | 0.5461% | 34.591x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BERAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8183% | 0.8183% | 0.7644% | 2.447x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| JUPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.0199% | 0.9115% | 0.9151% | 14.444x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RAYUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.3085% | 1.0611% | 1.1502% | 15.851x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VIRTUALUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9578% | 0.9578% | 0.9585% | 107.035x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MARSCOINUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.3161% | 1.3161% | 1.4793% | 3.189x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PYTHUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9873% | 0.7069% | 0.804% | 37.849x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.0075% | 0.9494% | 0.9082% | 8.624x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5326% | 1.0371% | 0.8527% | 3.908x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6072% | 0.9845% | 1.0081% | 7.777x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9977% | 0.8202% | 0.8401% | 1.764x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZILUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9112% | 0.5675% | 3.0663% | 9.87x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ASTERUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4107% | 0.4881% | 0.3605% | 40.602x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ROBOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.0114% | 1.0114% | 2.8304% | 2108.552x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SANDUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7061% | 0.7061% | 0.5063% | 3.384x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PEOPLEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8885% | 0.8885% | 0.8391% | 39.23x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| INJUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9301% | 0.8051% | 0.7837% | 2.93x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XLMUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.45% | 0.5133% | 0.6243% | 11.743x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XPLUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7165% | 0.6714% | 0.6266% | 6.702x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000BONKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7463% | 0.6926% | 0.3123% | 24.934x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| EULUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6042% | 0.7564% | 0.5837% | 1.166x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CRVUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8494% | 0.7716% | 0.6552% | 26.806x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8477% | 0.8744% | 0.4167% | 6.059x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BIGTIMEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5095% | 0.3212% | 1.0178% | 1.586x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CHIPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9004% | 1.0216% | 0.2802% | 8.423x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BARDUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5089% | 0.894% | 1.523% | 0.037x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MORPHOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7734% | 0.3986% | 0.5031% | 4.543x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| STOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9369% | 1.1264% | 5.3454% | 45.614x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LSKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4621% | 0.4621% | -1.1974% | 42.328x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BIOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9197% | 0.8354% | 0.6915% | 2.542x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| IMXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8% | 0.9615% | 1.0124% | 0.33x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LUMIAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.59% | 0.9207% | 2.1152% | 3.203x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| POWERUSDT | SHORT | 2026-12-21 13:30 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.1618%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 28 | GREEN | 7 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 78 | GREEN | 4 | No |
| 1000SATSUSDT | 58 | GREEN | 5 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 78 | RED | 23 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 78 | GREEN | 15 | No |
| AEONUSDT | 51 | RED | 4 | No |
| AEROUSDT | 78 | RED | 9 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 8 | GREEN | 4 | No |
| AKEUSDT | 78 | RED | 25 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 78 | GREEN | 24 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 78 | GREEN | 12 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 70 | RED | 9 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 9 | RED | 10 | No |
| APRUSDT | 64 | RED | 16 | No |
| APTUSDT | 78 | GREEN | 17 | No |
| ARBUSDT | 78 | RED | 21 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARTYUSDT | 37 | GREEN | 2 | Yes |
| ARUSDT | 73 | GREEN | 3 | No |
| ARXUSDT | 68 | GREEN | 20 | No |
| ASTERUSDT | 78 | RED | 10 | No |
| ATOMUSDT | 78 | GREEN | 10 | No |
| ATUSDT | 56 | RED | 14 | No |
| AUCTIONUSDT | 7 | GREEN | 4 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 78 | RED | 21 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 21 | GREEN | 8 | No |
| AXISUSDT | 51 | RED | 16 | No |
| AXLUSDT | 22 | GREEN | 19 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 39 | RED | 18 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 57 | RED | 5 | No |
| BANUSDT | 42 | RED | 17 | No |
| BARDUSDT | 55 | GREEN | 7 | No |
| BASEDUSDT | 42 | GREEN | 9 | No |
| BATUSDT | 41 | RED | 8 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 78 | RED | 26 | No |
| BEAMUSDT | 71 | RED | 3 | No |
| BEATUSDT | 76 | GREEN | 11 | No |
| BERAUSDT | 40 | GREEN | 22 | No |
| BGBUSDT | 78 | GREEN | 6 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 43 | GREEN | 10 | No |
| BILLUSDT | 56 | GREEN | 19 | No |
| BIOUSDT | 39 | GREEN | 4 | No |
| BIRBUSDT | 57 | GREEN | 22 | No |
| BLESSUSDT | 78 | GREEN | 20 | No |
| BLURUSDT | 25 | GREEN | 1 | No |
| BNBUSDT | 78 | GREEN | 35 | No |
| BOMEUSDT | 42 | GREEN | 4 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 62 | RED | 17 | No |
| BSBUSDT | 61 | GREEN | 14 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 78 | GREEN | 34 | Yes |
| BTWUSDT | 78 | GREEN | 30 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 59 | GREEN | 4 | No |
| CCUSDT | 16 | GREEN | 15 | No |
| CFGUSDT | 72 | GREEN | 12 | No |
| CFXUSDT | 55 | GREEN | 21 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 76 | RED | 11 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 66 | GREEN | 9 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 44 | RED | 9 | No |
| COAIUSDT | 25 | RED | 11 | No |
| COMPUSDT | 55 | GREEN | 4 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 69 | RED | 1 | No |
| CROSSUSDT | 17 | RED | 21 | No |
| CROUSDT | 38 | GREEN | 4 | No |
| CRVUSDT | 78 | GREEN | 8 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 12 | GREEN | 22 | No |
| CTUSDT | 78 | GREEN | 11 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 54 | RED | 26 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 73 | RED | 4 | No |
| DATAUSDT | 38 | GREEN | 5 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 47 | GREEN | 7 | No |
| DGAIUSDT | 25 | RED | 1 | No |
| DOGEUSDT | 78 | RED | 28 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 21 | GREEN | 8 | No |
| DOSUSDT | 36 | GREEN | 16 | No |
| DOTUSDT | 78 | GREEN | 12 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 37 | GREEN | 19 | No |
| EDGEUSDT | 51 | GREEN | 29 | No |
| EGLDUSDT | 51 | RED | 20 | No |
| EIGENUSDT | 61 | RED | 12 | No |
| ELICEUSDT | 39 | GREEN | 3 | No |
| ELSAUSDT | 72 | RED | 14 | Yes |
| ENAUSDT | 78 | RED | 29 | No |
| ENSOUSDT | 22 | RED | 4 | No |
| ENSUSDT | 73 | RED | 3 | No |
| ERAUSDT | 54 | RED | 6 | No |
| ESPUSDT | 39 | GREEN | 3 | No |
| ETCUSDT | 78 | GREEN | 21 | No |
| ETHFIUSDT | 78 | RED | 7 | No |
| ETHUSDT | 78 | GREEN | 33 | No |
| EULUSDT | 61 | GREEN | 12 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 78 | GREEN | 27 | No |
| FARTCOINUSDT | 78 | GREEN | 19 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 78 | GREEN | 18 | No |
| FFUSDT | 71 | GREEN | 6 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 66 | GREEN | 36 | No |
| FILUSDT | 78 | GREEN | 18 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 73 | GREEN | 11 | No |
| FLUIDUSDT | 23 | GREEN | 3 | No |
| FLUXUSDT | 10 | RED | 27 | No |
| FOGOUSDT | 12 | GREEN | 19 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 19 | RED | 5 | No |
| FRAXUSDT | 35 | GREEN | 34 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 78 | RED | 20 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 30 | RED | 15 | No |
| GIGGLEUSDT | 29 | RED | 9 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 49 | RED | 4 | No |
| GRAMUSDT | 78 | GREEN | 9 | No |
| GRASSUSDT | 78 | RED | 26 | No |
| GRIFFAINUSDT | 25 | RED | 23 | No |
| GRTUSDT | 26 | GREEN | 3 | No |
| GRVTUSDT | 69 | RED | 11 | No |
| GUSDT | 31 | GREEN | 7 | No |
| GWEIUSDT | 68 | RED | 30 | No |
| HAEDALUSDT | 23 | RED | 8 | No |
| HBARUSDT | 78 | GREEN | 15 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 31 | RED | 33 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 33 | GREEN | 15 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 78 | RED | 34 | No |
| ICNTUSDT | 78 | RED | 30 | No |
| ICPUSDT | 78 | RED | 10 | No |
| IDOLUSDT | 78 | RED | 32 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 25 | RED | 3 | No |
| INFYUSDT | 29 | RED | 7 | No |
| INITUSDT | 78 | GREEN | 34 | Yes |
| INJUSDT | 78 | RED | 18 | No |
| INUSDT | 25 | GREEN | 6 | No |
| INXUSDT | 23 | RED | 4 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 47 | RED | 3 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 50 | GREEN | 5 | No |
| JASMYUSDT | 52 | RED | 8 | No |
| JCTUSDT | 73 | GREEN | 7 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 45 | RED | 10 | No |
| JTOUSDT | 77 | GREEN | 18 | No |
| JUPUSDT | 78 | GREEN | 13 | No |
| KAIAUSDT | 54 | RED | 7 | No |
| KAITOUSDT | 67 | RED | 3 | No |
| KASUSDT | 78 | RED | 11 | No |
| KATUSDT | 16 | RED | 30 | No |
| KAVAUSDT | 57 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 19 | GREEN | 3 | No |
| KGENUSDT | 19 | GREEN | 5 | No |
| KITEUSDT | 68 | GREEN | 11 | No |
| KMNOUSDT | 10 | GREEN | 7 | No |
| KUAISHOUUSDT | 22 | RED | 8 | No |
| LABUSDT | 78 | GREEN | 22 | No |
| LAUSDT | 24 | GREEN | 10 | No |
| LAYERUSDT | 7 | RED | 25 | No |
| LDOUSDT | 78 | RED | 7 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 78 | RED | 22 | No |
| LISTAUSDT | 49 | RED | 34 | No |
| LITUSDT | 78 | RED | 13 | No |
| LPTUSDT | 36 | RED | 2 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 65 | GREEN | 10 | No |
| LTCUSDT | 78 | RED | 25 | No |
| LUMIAUSDT | 39 | GREEN | 3 | No |
| LUNAUSDT | 15 | RED | 5 | No |
| LUNCUSDT | 32 | RED | 20 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 46 | RED | 20 | No |
| MAGMAUSDT | 67 | GREEN | 18 | No |
| MANTAUSDT | 14 | RED | 11 | No |
| MANTRAUSDT | 62 | RED | 30 | No |
| MARSCOINUSDT | 78 | RED | 10 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 62 | RED | 3 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 54 | RED | 13 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 60 | RED | 7 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 22 | GREEN | 9 | No |
| MIRAUSDT | 28 | GREEN | 39 | No |
| MMTUSDT | 78 | GREEN | 26 | No |
| MONUSDT | 78 | GREEN | 24 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 74 | GREEN | 5 | No |
| MOVEUSDT | 33 | GREEN | 15 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 74 | GREEN | 7 | No |
| MUSDT | 51 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 67 | GREEN | 4 | No |
| NEARUSDT | 78 | GREEN | 31 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 58 | GREEN | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 74 | GREEN | 12 | No |
| NILUSDT | 18 | GREEN | 29 | No |
| NMRUSDT | 36 | GREEN | 8 | No |
| NOTUSDT | 34 | RED | 21 | No |
| NTSKUSDT | 28 | GREEN | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 78 | GREEN | 31 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 72 | GREEN | 2 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 78 | GREEN | 10 | No |
| ORCAUSDT | 16 | GREEN | 2 | No |
| ORDERUSDT | 17 | GREEN | 10 | No |
| ORDIUSDT | 68 | GREEN | 3 | No |
| OUSDT | 69 | RED | 31 | Yes |
| PARTIUSDT | 53 | GREEN | 6 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 75 | RED | 10 | No |
| PENGUUSDT | 78 | GREEN | 9 | No |
| PEOPLEUSDT | 61 | GREEN | 5 | No |
| PEPEUSDT | 78 | RED | 28 | Yes |
| PHAUSDT | 18 | RED | 16 | No |
| PIEVERSEUSDT | 78 | GREEN | 32 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 78 | RED | 21 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 55 | RED | 4 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 75 | GREEN | 7 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 78 | RED | 27 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 76 | GREEN | 29 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 12 | RED | 6 | No |
| PROMUSDT | 75 | RED | 14 | No |
| PROSUSDT | 64 | GREEN | 15 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 78 | GREEN | 21 | No |
| PYTHUSDT | 78 | RED | 8 | No |
| QNTUSDT | 78 | GREEN | 11 | No |
| QUSDT | 53 | GREEN | 15 | No |
| RAREUSDT | 37 | RED | 4 | No |
| RAVEUSDT | 64 | GREEN | 21 | No |
| RAYUSDT | 78 | RED | 5 | No |
| RECALLUSDT | 7 | GREEN | 24 | No |
| REDUSDT | 25 | GREEN | 2 | No |
| RENDERUSDT | 78 | RED | 10 | No |
| RESOLVUSDT | 39 | RED | 20 | No |
| REUSDT | 48 | GREEN | 8 | No |
| REZUSDT | 15 | RED | 16 | No |
| RIVERUSDT | 78 | RED | 27 | No |
| ROBOUSDT | 25 | GREEN | 13 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 71 | GREEN | 9 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 38 | GREEN | 8 | No |
| SANDUSDT | 78 | GREEN | 9 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 63 | GREEN | 22 | No |
| SEIUSDT | 78 | RED | 11 | No |
| SENTUSDT | 65 | GREEN | 13 | No |
| SHELLUSDT | 44 | RED | 6 | No |
| SHIBUSDT | 78 | GREEN | 10 | No |
| SIRENUSDT | 53 | GREEN | 16 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 15 | RED | 15 | No |
| SKYAIUSDT | 78 | RED | 34 | No |
| SKYUSDT | 68 | RED | 20 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 78 | GREEN | 30 | No |
| SOMIUSDT | 31 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 48 | GREEN | 15 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 51 | RED | 15 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 30 | RED | 5 | No |
| SSVUSDT | 24 | GREEN | 8 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 61 | RED | 8 | No |
| STOUSDT | 5 | RED | 31 | No |
| STRKUSDT | 78 | GREEN | 33 | Yes |
| STXUSDT | 78 | GREEN | 3 | No |
| SUIUSDT | 78 | RED | 32 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 57 | GREEN | 13 | No |
| SYRUPUSDT | 16 | GREEN | 7 | No |
| TAGUSDT | 60 | RED | 28 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 78 | RED | 22 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 78 | RED | 18 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 14 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 59 | GREEN | 5 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 78 | GREEN | 24 | No |
| TRUSTUSDT | 49 | GREEN | 23 | No |
| TRXUSDT | 78 | RED | 12 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 69 | RED | 13 | No |
| UBUSDT | 58 | GREEN | 6 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 72 | RED | 6 | No |
| UNIUSDT | 78 | RED | 15 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 78 | RED | 26 | No |
| USUALUSDT | 22 | GREEN | 6 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 61 | RED | 2 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 35 | RED | 8 | No |
| VIRTUALUSDT | 78 | GREEN | 7 | No |
| VTHOUSDT | 25 | RED | 9 | No |
| VVVUSDT | 78 | RED | 29 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 23 | GREEN | 4 | No |
| WIFUSDT | 78 | RED | 11 | No |
| WLDUSDT | 78 | GREEN | 22 | No |
| WLFIUSDT | 78 | RED | 7 | No |
| WOOUSDT | 51 | RED | 18 | No |
| WUSDT | 49 | GREEN | 13 | No |
| XANUSDT | 48 | GREEN | 5 | No |
| XLMUSDT | 78 | GREEN | 22 | No |
| XMRUSDT | 78 | GREEN | 28 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 78 | GREEN | 11 | No |
| XRPUSDT | 78 | RED | 25 | Yes |
| XTZUSDT | 21 | GREEN | 12 | No |
| XVGUSDT | 30 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 52 | GREEN | 6 | No |
| ZBTUSDT | 21 | GREEN | 11 | No |
| ZECUSDT | 78 | GREEN | 31 | No |
| ZENUSDT | 67 | GREEN | 7 | No |
| ZESTUSDT | 38 | GREEN | 35 | No |
| ZETAUSDT | 66 | GREEN | 16 | No |
| ZILUSDT | 25 | GREEN | 6 | No |
| ZKCUSDT | 10 | GREEN | 28 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 71 | RED | 7 | No |
| ZORAUSDT | 10 | RED | 5 | No |
| ZROUSDT | 78 | GREEN | 11 | No |
| 牛来USDT | 74 | GREEN | 6 | No |
| 龙虾USDT | 73 | RED | 8 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4752 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 16 | 1600 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6231; negative outcomes: 16312; flat: 0
- Win rate among scored outcomes: 27.6%
- Gross positive outcomes: 24031.410630 USDT
- Gross negative outcomes: 62935.681973 USDT
- Total estimated net after trading fees: -38904.271343 USDT
- Profit factor (gross gains / gross losses): 0.382
- Average winning outcome: 3.856750 USDT
- Average losing outcome: -3.858244 USDT
- Mean estimated net result: -30.68 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3243 | 844 | 2399 | -26.48 |
| breakout | 3144 | 951 | 2193 | -27.41 |
| ema_volume | 16156 | 4436 | 11720 | -32.17 |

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
