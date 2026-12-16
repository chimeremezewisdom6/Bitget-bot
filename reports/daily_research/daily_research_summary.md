# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-15T16:26:47.472192+00:00
- Session ended UTC: not recorded
- Collector cycles: 10
- Distinct symbols observed: 349
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2852
- Watch-only RSI conditions (no entry): 4617
- Two-snapshot order-book shadow outcomes: 22531
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 10342
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 818
- Breakout-based trend starts found: 12680 (LONG: 6052; SHORT: 6628)
- Average direction-matching candle share in first hour: 26.0%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 818
- Complete trend events with early-window measurements: 12680

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12680 | 40.8% | 5972/12680 (47.1%) | -0.0138% |
| 10 | 12680 | 32.8% | 6069/12680 (47.9%) | -0.0089% |
| 15 | 12680 | 30.0% | 6026/12680 (47.5%) | -0.0090% |
| 20 | 12680 | 28.7% | 5967/12680 (47.1%) | -0.0089% |
| 30 | 12680 | 27.4% | 5906/12680 (46.6%) | -0.0100% |
| 60 | 12680 | 26.0% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 64
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| UNIUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.4766% | 0.5298% | 0.3968% | 1.724x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.3802% | 1.3802% | 1.64% | 2.687x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.6431% | 0.9212% | 0.4523% | 0.255x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.509% | 1.0233% | 1.2923% | 7.78x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MARSCOINUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9273% | 1.4127% | 1.5959% | 2.461x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6766% | 0.6085% | 2.0919% | 10.826x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5766% | 0.6859% | 0.7523% | 3.075x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.632% | 0.4758% | 0.4008% | 0.394x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5365% | 0.2675% | 0.3007% | 1.566x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TAOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8352% | 0.4259% | 0.4378% | 2.598x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ONDOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5071% | 0.6091% | 0.7244% | 2.671x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HBARUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2458% | 0.2234% | 0.3011% | 2.446x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VTHOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 2.3014% | 2.0219% | 2.7274% | 4.149x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LABUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.738% | 0.5789% | 0.4434% | 10.924x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ACTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.9667% | -1.0785% | 0.4677% | 4.757x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| PYTHUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6039% | 0.4523% | 1.4981% | 2.207x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9124% | 0.7286% | 1.6421% | 1.371x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BIRBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8253% | 2.4189% | 3.4166% | 0.943x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ARIAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2152% | 1.4521% | 1.4033% | 0.292x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| HUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4386% | 0.8811% | 1.289% | 1.899x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PARTIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4462% | 0.8963% | 0.5411% | 5.541x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FRAXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 4.2547% | 7.8124% | 0.5198% | 0.92x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3471% | 0.2269% | 0.1936% | 2.308x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| STRKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.6706% | 2.2258% | 1.6758% | 4.292x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4106% | 0.2225% | -0.2813% | 1.675x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| APTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5723% | 0.3172% | 1.5278% | 1.906x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5773% | 0.3929% | 0.3274% | 0.493x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7472% | 0.6296% | -0.1631% | 4.864x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| XLMUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2077% | 0.2164% | 0.0681% | 2.903x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CKBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5564% | 0.6364% | 0.6476% | 1.363x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| INJUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6983% | 0.5493% | 0.5863% | 1.102x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TAIKOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.688% | 0.7313% | 0.4922% | 0.684x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6866% | 0.639% | 0.8975% | 0.334x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MONUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.545% | 0.6821% | 0.8808% | 0.567x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| UBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3491% | 0.2952% | 0.3271% | 1.377x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CHIPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7937% | 0.9786% | 0.6836% | 2.479x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SANDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5228% | 0.2234% | 0.295% | 0.465x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5161% | 0.4189% | 0.1955% | 5.593x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5463% | 0.4596% | 0.0153% | 1.124x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| UNITASUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8368% | 2.1186% | 5.8001% | 2.755x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ARTYUSDT | SHORT | 2026-12-15 01:00 | 13 | 44 | 3 | 44 / 60 | 73.33% | 10.8874%
| ACTUSDT | LONG | 2026-12-11 05:03 | 43 | 16 | 1 | 43 / 60 | 71.67% | 6.1173%
| INITUSDT | LONG | 2026-12-13 13:39 | 41 | 19 | 0 | 41 / 60 | 68.33% | 18.1201%
| BTWUSDT | SHORT | 2026-12-13 21:09 | 19 | 41 | 0 | 41 / 60 | 68.33% | 3.9293%
| DOODUSDT | LONG | 2026-12-12 09:05 | 40 | 18 | 2 | 40 / 60 | 66.67% | 9.2671%
| BTWUSDT | LONG | 2026-12-12 09:30 | 40 | 20 | 0 | 40 / 60 | 66.67% | 10.7805%
| POWERUSDT | LONG | 2026-12-12 10:58 | 40 | 20 | 0 | 40 / 60 | 66.67% | 8.1785%
| DOODUSDT | LONG | 2026-12-12 09:05 | 40 | 18 | 2 | 40 / 60 | 66.67% | 9.2671%
| ARIAUSDT | SHORT | 2026-12-12 17:28 | 17 | 40 | 3 | 40 / 60 | 66.67% | 3.5372%
| INITUSDT | SHORT | 2026-12-14 02:44 | 20 | 40 | 0 | 40 / 60 | 66.67% | 16.2409%
| STRKUSDT | LONG | 2026-12-14 02:07 | 40 | 20 | 0 | 40 / 60 | 66.67% | 4.5535%
| SKYAIUSDT | LONG | 2026-12-13 14:25 | 40 | 19 | 1 | 40 / 60 | 66.67% | 9.5991%
| BRUSDT | LONG | 2026-12-14 17:50 | 40 | 20 | 0 | 40 / 60 | 66.67% | 11.1666%
| ACTUSDT | SHORT | 2026-12-11 08:18 | 19 | 39 | 2 | 39 / 60 | 65.0% | 6.5979%
| TNSRUSDT | LONG | 2026-12-13 00:04 | 39 | 18 | 3 | 39 / 60 | 65.0% | 21.2102%
| INITUSDT | LONG | 2026-12-13 11:12 | 39 | 20 | 1 | 39 / 60 | 65.0% | 4.1267%
| POWERUSDT | LONG | 2026-12-15 09:45 | 39 | 20 | 1 | 39 / 60 | 65.0% | 2.9797%
| ELSAUSDT | LONG | 2026-12-11 08:36 | 38 | 19 | 3 | 38 / 60 | 63.33% | 4.3356%
| PIEVERSEUSDT | SHORT | 2026-12-12 11:04 | 21 | 38 | 1 | 38 / 60 | 63.33% | 2.5983%
| SKYAIUSDT | LONG | 2026-12-12 09:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 4.7373%
| KITEUSDT | SHORT | 2026-12-12 03:16 | 21 | 38 | 1 | 38 / 60 | 63.33% | 10.2006%
| INITUSDT | LONG | 2026-12-12 17:56 | 38 | 20 | 2 | 38 / 60 | 63.33% | 3.7847%
| BTCUSDT | SHORT | 2026-12-14 03:20 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3155%
| INITUSDT | SHORT | 2026-12-14 01:08 | 22 | 38 | 0 | 38 / 60 | 63.33% | 6.7659%
| SKYAIUSDT | SHORT | 2026-12-13 07:33 | 20 | 38 | 2 | 38 / 60 | 63.33% | 4.3586%
| BRUSDT | LONG | 2026-12-14 16:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 2.3783%
| STRKUSDT | LONG | 2026-12-14 17:41 | 38 | 21 | 1 | 38 / 60 | 63.33% | 5.082%
| FIGHTUSDT | LONG | 2026-12-14 21:08 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.8057%
| ARBUSDT | SHORT | 2026-12-14 22:09 | 19 | 38 | 3 | 38 / 60 | 63.33% | 3.3361%
| IDOLUSDT | SHORT | 2026-12-15 13:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 7.4126%
| USELESSUSDT | LONG | 2026-12-15 08:39 | 38 | 17 | 5 | 38 / 60 | 63.33% | 5.5979%
| OPNUSDT | LONG | 2026-12-11 08:07 | 37 | 15 | 8 | 37 / 60 | 61.67% | 8.2413%
| UBUSDT | SHORT | 2026-12-12 05:39 | 22 | 37 | 1 | 37 / 60 | 61.67% | 10.881%
| ETHUSDT | SHORT | 2026-12-14 03:23 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.1675%
| INITUSDT | LONG | 2026-12-13 12:39 | 37 | 23 | 0 | 37 / 60 | 61.67% | 7.0699%
| NEARUSDT | SHORT | 2026-12-13 06:22 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.1748%
| ENAUSDT | LONG | 2026-12-14 01:41 | 37 | 21 | 2 | 37 / 60 | 61.67% | 3.0125%
| SKYAIUSDT | LONG | 2026-12-14 02:18 | 37 | 17 | 6 | 37 / 60 | 61.67% | 2.0838%
| SAPIENUSDT | LONG | 2026-12-14 02:15 | 37 | 22 | 1 | 37 / 60 | 61.67% | 4.4427%
| OUSDT | LONG | 2026-12-14 20:36 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.7236%
| STRKUSDT | SHORT | 2026-12-15 09:02 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.4143%
| STRKUSDT | LONG | 2026-12-15 15:00 | 37 | 22 | 1 | 37 / 60 | 61.67% | -2.0523%
| BNBUSDT | SHORT | 2026-12-15 01:56 | 21 | 37 | 2 | 37 / 60 | 61.67% | -0.0714%
| BNBUSDT | SHORT | 2026-12-15 05:35 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.0158%
| CFGUSDT | LONG | 2026-12-15 10:47 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.7615%
| TRUMPUSDT | LONG | 2026-12-15 08:33 | 37 | 23 | 0 | 37 / 60 | 61.67% | 3.2325%
| BCHUSDT | SHORT | 2026-12-15 05:20 | 22 | 37 | 1 | 37 / 60 | 61.67% | 0.5835%
| CAPUSDT | LONG | 2026-12-15 14:01 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.8006%
| ZESTUSDT | LONG | 2026-12-15 09:13 | 37 | 21 | 2 | 37 / 60 | 61.67% | 1.793%
| ERAUSDT | LONG | 2026-12-11 14:52 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.5718%
| MAGMAUSDT | LONG | 2026-12-11 12:35 | 36 | 15 | 9 | 36 / 60 | 60.0% | 2.9212%
| BTCUSDT | LONG | 2026-12-12 19:31 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.0695%
| BTCUSDT | LONG | 2026-12-12 21:29 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.3972%
| ZECUSDT | LONG | 2026-12-13 00:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.4412%
| HYPEUSDT | LONG | 2026-12-12 04:26 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.8407%
| KITEUSDT | LONG | 2026-12-12 11:37 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.415%
| KITEUSDT | LONG | 2026-12-12 17:02 | 36 | 21 | 3 | 36 / 60 | 60.0% | 0.1814%
| 龙虾USDT | SHORT | 2026-12-12 10:39 | 20 | 36 | 4 | 36 / 60 | 60.0% | 3.7072%
| BLESSUSDT | LONG | 2026-12-12 19:05 | 36 | 19 | 5 | 36 / 60 | 60.0% | 3.1016%
| FARTCOINUSDT | LONG | 2026-12-12 16:09 | 36 | 17 | 7 | 36 / 60 | 60.0% | 1.1632%
| TRUSTUSDT | LONG | 2026-12-12 09:11 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.2718%
| ZECUSDT | LONG | 2026-12-14 01:41 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.1821%
| INITUSDT | LONG | 2026-12-13 14:59 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.8576%
| BTWUSDT | SHORT | 2026-12-14 00:03 | 23 | 36 | 1 | 36 / 60 | 60.0% | 1.9061%
| PEPEUSDT | LONG | 2026-12-13 13:10 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.1091%
| PEPEUSDT | LONG | 2026-12-14 00:08 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.7217%
| FIGHTUSDT | LONG | 2026-12-13 12:53 | 36 | 23 | 1 | 36 / 60 | 60.0% | 3.8719%
| ENAUSDT | LONG | 2026-12-13 17:28 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.0444%
| ARBUSDT | LONG | 2026-12-14 01:24 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.0314%
| PIEVERSEUSDT | LONG | 2026-12-13 16:50 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.1261%
| ACTUSDT | LONG | 2026-12-14 03:42 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.5715%
| XPLUSDT | LONG | 2026-12-13 21:32 | 36 | 24 | 0 | 36 / 60 | 60.0% | 5.1781%
| BRUSDT | LONG | 2026-12-14 17:08 | 36 | 24 | 0 | 36 / 60 | 60.0% | 8.6658%
| BIGTIMEUSDT | LONG | 2026-12-15 00:01 | 36 | 21 | 3 | 36 / 60 | 60.0% | 7.4016%
| ETHUSDT | SHORT | 2026-12-15 02:41 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.4267%
| STRKUSDT | LONG | 2026-12-15 07:09 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.2247%
| BANKUSDT | SHORT | 2026-12-15 07:49 | 17 | 36 | 7 | 36 / 60 | 60.0% | 3.1373%
| BANKUSDT | LONG | 2026-12-15 09:02 | 36 | 22 | 2 | 36 / 60 | 60.0% | 23.7595%
| ENAUSDT | LONG | 2026-12-15 08:48 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.6212%
| ENAUSDT | SHORT | 2026-12-15 14:43 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.5663%
| INITUSDT | SHORT | 2026-12-14 21:10 | 24 | 36 | 0 | 36 / 60 | 60.0% | 5.3908%
| POWERUSDT | LONG | 2026-12-15 01:24 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.8274%
| MANTRAUSDT | LONG | 2026-12-14 21:47 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.3816%
| MANTRAUSDT | LONG | 2026-12-15 01:12 | 36 | 20 | 4 | 36 / 60 | 60.0% | 6.1712%
| FIGHTUSDT | SHORT | 2026-12-15 15:03 | 24 | 36 | 0 | 36 / 60 | 60.0% | 4.0312%
| SKYAIUSDT | SHORT | 2026-12-15 14:23 | 24 | 36 | 0 | 36 / 60 | 60.0% | -2.3507%
| ARBUSDT | LONG | 2026-12-15 11:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.6914%
| INJUSDT | LONG | 2026-12-15 04:13 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.7255%
| PONSUSDT | LONG | 2026-12-15 12:29 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.3638%
| IDOLUSDT | SHORT | 2026-12-15 12:24 | 24 | 36 | 0 | 36 / 60 | 60.0% | 14.6113%
| SYNUSDT | SHORT | 2026-12-15 11:32 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.7322%
| BIGTIMEUSDT | LONG | 2026-12-15 00:01 | 36 | 21 | 3 | 36 / 60 | 60.0% | 7.4016%
| ZAMAUSDT | LONG | 2026-12-15 08:25 | 36 | 20 | 4 | 36 / 60 | 60.0% | -0.6491%
| LABUSDT | LONG | 2026-12-11 09:46 | 35 | 20 | 5 | 35 / 60 | 58.33% | 1.7992%
| ARIAUSDT | LONG | 2026-12-11 10:10 | 35 | 24 | 1 | 35 / 60 | 58.33% | -1.3353%
| OPNUSDT | LONG | 2026-12-11 16:00 | 35 | 22 | 3 | 35 / 60 | 58.33% | 2.7382%
| ETHUSDT | LONG | 2026-12-12 13:30 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.1707%
| RIVERUSDT | LONG | 2026-12-12 06:46 | 35 | 22 | 3 | 35 / 60 | 58.33% | 7.4844%
| PONSUSDT | LONG | 2026-12-12 16:32 | 35 | 25 | 0 | 35 / 60 | 58.33% | 10.5629%
| PEPEUSDT | SHORT | 2026-12-12 17:42 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.5835%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 13 | GREEN | 6 | No |
| 1000BONKUSDT | 48 | GREEN | 10 | No |
| 1000SATSUSDT | 35 | RED | 8 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 48 | GREEN | 25 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 36 | GREEN | 27 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 48 | RED | 18 | No |
| AEONUSDT | 21 | RED | 8 | No |
| AEROUSDT | 48 | GREEN | 11 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 48 | GREEN | 26 | No |
| ALGOUSDT | 48 | RED | 30 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 48 | GREEN | 26 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 40 | RED | 15 | No |
| APEUSDT | 36 | RED | 6 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 39 | GREEN | 20 | No |
| APTUSDT | 48 | RED | 27 | No |
| ARBUSDT | 48 | GREEN | 32 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 48 | RED | 28 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 9 | RED | 31 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 43 | RED | 6 | No |
| ARXUSDT | 38 | RED | 16 | No |
| ASTERUSDT | 48 | GREEN | 22 | No |
| ATOMUSDT | 48 | RED | 16 | No |
| ATUSDT | 26 | RED | 25 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 48 | GREEN | 26 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 12 | GREEN | 32 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 37 | RED | 18 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 27 | GREEN | 28 | No |
| BANUSDT | 17 | GREEN | 7 | No |
| BARDUSDT | 25 | GREEN | 30 | No |
| BASEDUSDT | 12 | RED | 31 | No |
| BATUSDT | 21 | GREEN | 11 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 48 | GREEN | 27 | No |
| BEAMUSDT | 41 | GREEN | 21 | No |
| BEATUSDT | 46 | GREEN | 21 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 48 | RED | 14 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 26 | RED | 16 | No |
| BIOUSDT | 9 | RED | 13 | No |
| BIRBUSDT | 27 | GREEN | 29 | No |
| BLESSUSDT | 48 | RED | 30 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 48 | GREEN | 29 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 32 | RED | 31 | No |
| BSBUSDT | 36 | GREEN | 19 | No |
| BSVUSDT | 20 | RED | 4 | No |
| BTCUSDT | 48 | RED | 32 | Yes |
| BTWUSDT | 48 | GREEN | 30 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 29 | GREEN | 18 | No |
| CCUSDT | 6 | GREEN | 15 | No |
| CFGUSDT | 42 | GREEN | 24 | No |
| CFXUSDT | 25 | RED | 27 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 46 | GREEN | 24 | No |
| CIBRUSDT | 5 | GREEN | 3 | No |
| CKBUSDT | 36 | GREEN | 20 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 30 | RED | 10 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 39 | RED | 14 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 15 | RED | 9 | No |
| CRVUSDT | 48 | GREEN | 12 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 48 | GREEN | 24 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 29 | RED | 22 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 43 | GREEN | 13 | No |
| DATAUSDT | 13 | RED | 6 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 27 | GREEN | 8 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 48 | RED | 32 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 48 | RED | 11 | No |
| DYMUSDT | 12 | RED | 17 | No |
| EDGEUSDT | 21 | RED | 25 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 31 | GREEN | 11 | No |
| ELICEUSDT | 19 | RED | 4 | No |
| ELSAUSDT | 47 | GREEN | 25 | Yes |
| ENAUSDT | 48 | GREEN | 34 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 43 | RED | 7 | No |
| ERAUSDT | 44 | RED | 21 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 48 | RED | 14 | No |
| ETHFIUSDT | 48 | GREEN | 19 | No |
| ETHUSDT | 48 | RED | 34 | No |
| EULUSDT | 31 | RED | 10 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 48 | RED | 31 | No |
| FARTCOINUSDT | 48 | RED | 32 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 48 | RED | 17 | No |
| FFUSDT | 41 | RED | 30 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 36 | GREEN | 30 | No |
| FILUSDT | 48 | GREEN | 30 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 43 | RED | 16 | No |
| FLUIDUSDT | 8 | RED | 22 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| FORMUSDT | 2 | RED | 5 | No |
| FRAXUSDT | 5 | GREEN | 31 | No |
| GALAUSDT | 48 | RED | 16 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 14 | RED | 16 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 24 | RED | 10 | No |
| GRAMUSDT | 48 | RED | 18 | No |
| GRASSUSDT | 48 | RED | 11 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 44 | GREEN | 24 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 43 | RED | 11 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 48 | RED | 26 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 37 | RED | 16 | No |
| HYPEUSDT | 48 | GREEN | 29 | No |
| ICNTUSDT | 48 | GREEN | 32 | No |
| ICPUSDT | 48 | GREEN | 13 | No |
| IDOLUSDT | 48 | RED | 37 | No |
| IMXUSDT | 5 | GREEN | 12 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 48 | GREEN | 32 | Yes |
| INJUSDT | 48 | RED | 23 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 25 | RED | 21 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 17 | RED | 21 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 22 | GREEN | 3 | No |
| JCTUSDT | 45 | GREEN | 10 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 15 | GREEN | 20 | No |
| JSTUSDT | 20 | GREEN | 12 | No |
| JTOUSDT | 47 | GREEN | 14 | No |
| JUPUSDT | 48 | RED | 18 | No |
| KAIAUSDT | 24 | GREEN | 23 | No |
| KAITOUSDT | 47 | GREEN | 17 | No |
| KASUSDT | 48 | RED | 23 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 38 | RED | 24 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 48 | GREEN | 30 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 48 | RED | 13 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 48 | RED | 29 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 48 | RED | 20 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 35 | RED | 20 | No |
| LTCUSDT | 48 | RED | 32 | No |
| LUMIAUSDT | 9 | GREEN | 29 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 42 | RED | 23 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 32 | GREEN | 26 | No |
| MARSCOINUSDT | 48 | RED | 19 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 37 | GREEN | 11 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 28 | RED | 28 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 35 | GREEN | 10 | No |
| MEUSDT | 32 | GREEN | 15 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 8 | RED | 22 | No |
| MMTUSDT | 48 | GREEN | 19 | No |
| MONUSDT | 48 | GREEN | 11 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 44 | RED | 12 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 44 | GREEN | 24 | No |
| MUSDT | 31 | RED | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 42 | GREEN | 4 | No |
| NEARUSDT | 48 | RED | 29 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 33 | RED | 3 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 44 | GREEN | 12 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 13 | RED | 9 | No |
| NOTUSDT | 4 | GREEN | 8 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 3 | GREEN | 3 | No |
| ONDOUSDT | 48 | RED | 24 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 42 | RED | 9 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 48 | RED | 10 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 38 | RED | 9 | No |
| OUSDT | 39 | GREEN | 30 | No |
| PARTIUSDT | 23 | GREEN | 20 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 45 | GREEN | 21 | No |
| PENGUUSDT | 48 | GREEN | 23 | No |
| PEOPLEUSDT | 31 | RED | 13 | No |
| PEPEUSDT | 48 | RED | 33 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 48 | RED | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 48 | RED | 23 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 35 | GREEN | 7 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 45 | GREEN | 10 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 48 | RED | 30 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 46 | GREEN | 33 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 45 | RED | 18 | No |
| PROSUSDT | 34 | RED | 28 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 48 | RED | 24 | No |
| PYTHUSDT | 48 | GREEN | 13 | No |
| QNTUSDT | 48 | GREEN | 18 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 22 | GREEN | 16 | No |
| RAVEUSDT | 44 | RED | 25 | No |
| RAYUSDT | 48 | RED | 18 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 5 | GREEN | 26 | No |
| RENDERUSDT | 48 | GREEN | 25 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 18 | RED | 18 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 48 | RED | 28 | No |
| ROBOUSDT | 5 | RED | 5 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 41 | RED | 8 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 48 | RED | 24 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 33 | GREEN | 21 | No |
| SEIUSDT | 48 | RED | 16 | No |
| SENTUSDT | 35 | GREEN | 27 | No |
| SHELLUSDT | 19 | GREEN | 24 | No |
| SHIBUSDT | 48 | RED | 20 | No |
| SIRENUSDT | 23 | RED | 5 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 48 | RED | 31 | No |
| SKYUSDT | 38 | RED | 16 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 48 | RED | 34 | No |
| SOMIUSDT | 11 | GREEN | 9 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 40 | GREEN | 23 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 31 | GREEN | 16 | No |
| STRKUSDT | 48 | RED | 32 | No |
| STXUSDT | 48 | GREEN | 11 | No |
| SUIUSDT | 48 | RED | 28 | No |
| SUSDT | 23 | GREEN | 7 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 32 | GREEN | 28 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 30 | RED | 22 | No |
| TAIKOUSDT | 9 | RED | 35 | No |
| TAOUSDT | 48 | RED | 30 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 48 | RED | 19 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 7 | GREEN | 13 | No |
| TRBUSDT | 34 | GREEN | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 48 | RED | 30 | No |
| TRUSTUSDT | 19 | RED | 26 | No |
| TRXUSDT | 48 | RED | 22 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 39 | GREEN | 20 | No |
| UBUSDT | 38 | RED | 14 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 42 | GREEN | 25 | No |
| UNIUSDT | 48 | GREEN | 26 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 18 | GREEN | 1 | No |
| USELESSUSDT | 48 | RED | 30 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 31 | GREEN | 12 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 48 | RED | 18 | No |
| VTHOUSDT | 5 | RED | 28 | No |
| VVVUSDT | 48 | GREEN | 28 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 48 | RED | 18 | No |
| WLDUSDT | 48 | GREEN | 22 | No |
| WLFIUSDT | 48 | RED | 17 | No |
| WOOUSDT | 26 | RED | 38 | No |
| WUSDT | 19 | RED | 15 | No |
| XANUSDT | 23 | GREEN | 11 | No |
| XLMUSDT | 48 | RED | 26 | No |
| XMRUSDT | 48 | GREEN | 31 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 48 | GREEN | 19 | No |
| XRPUSDT | 48 | RED | 33 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 27 | RED | 16 | No |
| ZBTUSDT | 11 | GREEN | 10 | No |
| ZECUSDT | 48 | RED | 33 | No |
| ZENUSDT | 37 | RED | 14 | No |
| ZESTUSDT | 17 | RED | 17 | No |
| ZETAUSDT | 36 | GREEN | 28 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 41 | GREEN | 10 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 48 | GREEN | 23 | No |
| 牛来USDT | 44 | RED | 10 | No |
| 龙虾USDT | 46 | RED | 5 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4678 |
| $1m–$10m 24h futures turnover | 50 | 4981 |
| $10m–$100m 24h futures turnover | 17 | 1279 |
| $100m+ 24h futures turnover | 4 | 535 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7601; negative outcomes: 14930; flat: 0
- Win rate among scored outcomes: 33.7%
- Gross positive outcomes: 62178.077498 USDT
- Gross negative outcomes: 100605.558844 USDT
- Total estimated net after trading fees: -38427.481346 USDT
- Profit factor (gross gains / gross losses): 0.618
- Average winning outcome: 8.180250 USDT
- Average losing outcome: -6.738484 USDT
- Mean estimated net result: -29.90 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2427 | 835 | 1592 | -19.05 |
| breakout | 3438 | 1077 | 2361 | -25.73 |
| ema_volume | 16666 | 5689 | 10977 | -32.34 |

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
