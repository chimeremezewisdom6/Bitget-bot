# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-15T16:26:47.472192+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 348
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2774
- Watch-only RSI conditions (no entry): 4524
- Two-snapshot order-book shadow outcomes: 22702
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 9898
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 818
- Breakout-based trend starts found: 12684 (LONG: 6048; SHORT: 6636)
- Average direction-matching candle share in first hour: 26.0%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 818
- Complete trend events with early-window measurements: 12684

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12684 | 40.8% | 5974/12684 (47.1%) | -0.0140% |
| 10 | 12684 | 32.8% | 6069/12684 (47.8%) | -0.0097% |
| 15 | 12684 | 30.1% | 6025/12684 (47.5%) | -0.0096% |
| 20 | 12684 | 28.8% | 5964/12684 (47.0%) | -0.0095% |
| 30 | 12684 | 27.4% | 5910/12684 (46.6%) | -0.0100% |
| 60 | 12684 | 26.0% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 263
- LONG/SHORT ignition candidates (score at least 4/7): 77
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| FFUSDT | LONG | 8 / 7 | IGNITION_CANDIDATE | 1.0406% | 1.8558% | 1.642% | 1.659x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BCHUSDT | LONG | 8 / 7 | IGNITION_CANDIDATE | 0.6256% | 0.6368% | 0.5101% | 1.667x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MUBARAKUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.154% | 2.9358% | 3.4785% | 0.805x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.6636% | 0.6906% | 0.6706% | 2.687x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| UNIUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.3933% | 0.6837% | 0.7708% | 1.544x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AVAXUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.4125% | 0.3945% | 0.4358% | 4.412x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BGBUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.2558% | 0.1979% | 0.255% | 2.196x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SOMIUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.2322% | 1.6938% | 0.6231% | 8.292x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MORPHOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5742% | 0.3165% | 0.4069% | 15.665x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BEAMUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.2795% | 1.4815% | 2.1288% | 3.997x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4146% | 0.4044% | 0.3023% | 3.207x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XLMUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4142% | 0.3449% | 0.4438% | 2.128x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4739% | 0.39% | 0.4202% | 1.373x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XMRUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5581% | 0.4619% | 0.4386% | 1.835x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ONDOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4012% | 0.4516% | 0.4953% | 0.492x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LINKUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5726% | 0.6302% | 0.5263% | 1.266x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6045% | 0.5177% | 0.4845% | 2.126x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| IOTXUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3333% | 0.4003% | 0.3162% | 0.327x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5558% | 0.705% | 0.7289% | 0.482x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SYNUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3256% | 0.2472% | 0.8708% | 1.518x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SPKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5961% | 0.8969% | 0.9254% | 0.475x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| WIFUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6863% | 0.391% | 0.5306% | 0.347x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5529% | 0.6572% | 0.762% | 0.078x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000BONKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4435% | 0.6108% | 0.1087% | 2.29x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4736% | 0.6098% | 0.5473% | 0.09x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VIRTUALUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6039% | 0.6039% | 0.3703% | 0.26x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4199% | 0.4199% | 0.4388% | 1.205x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| POWRUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4535% | -0.3028% | -0.433% | 21.109x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| RUNEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6966% | 0.6966% | 0.7807% | 22.136x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AXLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5871% | 1.1015% | 1.9775% | 0.062x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4776% | 0.286% | 0.2519% | 0.923x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.0232% | 0.5973% | 0.5301% | 0.908x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SOLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5707% | 0.6616% | 0.6929% | 1.87x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5673% | 0.6217% | 0.4497% | 2.422x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.1716% | 1.2352% | 2.1717% | 1.046x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DOGEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5425% | 0.7703% | 0.6697% | 1.101x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4818% | 0.4818% | 0.4072% | 1.165x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SUIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.51% | 0.51% | 0.4004% | 1.478x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TAOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3855% | 0.219% | 0.6461% | 2.931x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WLFIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6462% | 0.6462% | 0.4034% | 0.074x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000000MOGUSDT | 11 | RED | 8 | No |
| 1000BONKUSDT | 46 | GREEN | 9 | No |
| 1000SATSUSDT | 35 | RED | 8 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 46 | GREEN | 23 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 34 | GREEN | 19 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 46 | GREEN | 19 | No |
| AEONUSDT | 21 | RED | 8 | No |
| AEROUSDT | 46 | GREEN | 15 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 46 | RED | 27 | No |
| ALGOUSDT | 46 | GREEN | 30 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 46 | GREEN | 29 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 40 | RED | 15 | No |
| APEUSDT | 32 | GREEN | 6 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 39 | GREEN | 20 | No |
| APTUSDT | 46 | RED | 32 | No |
| ARBUSDT | 46 | GREEN | 29 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 46 | GREEN | 21 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 7 | GREEN | 29 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 43 | RED | 6 | No |
| ARXUSDT | 35 | GREEN | 26 | No |
| ASTERUSDT | 46 | GREEN | 23 | No |
| ATOMUSDT | 46 | GREEN | 19 | No |
| ATUSDT | 24 | GREEN | 25 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 46 | GREEN | 29 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 10 | GREEN | 21 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 33 | RED | 4 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 25 | RED | 28 | No |
| BANUSDT | 17 | GREEN | 7 | No |
| BARDUSDT | 23 | GREEN | 22 | No |
| BASEDUSDT | 10 | GREEN | 27 | No |
| BATUSDT | 19 | GREEN | 17 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 46 | GREEN | 29 | No |
| BEAMUSDT | 39 | GREEN | 28 | No |
| BEATUSDT | 44 | RED | 20 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 46 | GREEN | 19 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 29 | GREEN | 5 | No |
| BILLUSDT | 24 | RED | 23 | No |
| BIOUSDT | 9 | RED | 13 | No |
| BIRBUSDT | 25 | GREEN | 20 | No |
| BLESSUSDT | 46 | GREEN | 26 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 46 | GREEN | 30 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 30 | GREEN | 35 | No |
| BSBUSDT | 34 | RED | 19 | No |
| BSVUSDT | 18 | RED | 13 | No |
| BTCUSDT | 46 | GREEN | 32 | Yes |
| BTWUSDT | 46 | GREEN | 32 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 27 | RED | 20 | No |
| CCUSDT | 4 | GREEN | 14 | No |
| CFGUSDT | 40 | GREEN | 26 | No |
| CFXUSDT | 23 | GREEN | 27 | No |
| CHILLGUYUSDT | 3 | GREEN | 5 | No |
| CHIPUSDT | 44 | RED | 17 | No |
| CIBRUSDT | 2 | GREEN | 4 | No |
| CKBUSDT | 34 | GREEN | 25 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 30 | RED | 10 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 39 | RED | 14 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 15 | RED | 9 | No |
| CRVUSDT | 46 | GREEN | 16 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 46 | RED | 27 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 27 | GREEN | 20 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 41 | RED | 6 | No |
| DATAUSDT | 11 | GREEN | 5 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 25 | RED | 8 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 46 | GREEN | 31 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 46 | GREEN | 18 | No |
| DYMUSDT | 7 | RED | 11 | No |
| EDGEUSDT | 19 | RED | 29 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 31 | GREEN | 11 | No |
| ELICEUSDT | 19 | RED | 4 | No |
| ELSAUSDT | 45 | RED | 22 | Yes |
| ENAUSDT | 46 | RED | 30 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 41 | GREEN | 12 | No |
| ERAUSDT | 42 | RED | 21 | No |
| ESPUSDT | 26 | GREEN | 10 | No |
| ETCUSDT | 46 | GREEN | 24 | No |
| ETHFIUSDT | 46 | GREEN | 23 | No |
| ETHUSDT | 46 | RED | 33 | No |
| EULUSDT | 31 | RED | 10 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 46 | RED | 29 | No |
| FARTCOINUSDT | 46 | RED | 30 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 46 | GREEN | 19 | No |
| FFUSDT | 39 | GREEN | 32 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 34 | RED | 34 | No |
| FILUSDT | 46 | GREEN | 29 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 41 | GREEN | 16 | No |
| FLUIDUSDT | 4 | GREEN | 22 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| FORMUSDT | 2 | RED | 5 | No |
| FRAXUSDT | 3 | GREEN | 36 | No |
| GALAUSDT | 46 | GREEN | 13 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 12 | GREEN | 18 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 22 | GREEN | 14 | No |
| GRAMUSDT | 46 | GREEN | 16 | No |
| GRASSUSDT | 46 | GREEN | 27 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 41 | GREEN | 21 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 41 | GREEN | 15 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 46 | GREEN | 27 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 35 | GREEN | 13 | No |
| HYPEUSDT | 46 | GREEN | 30 | No |
| ICNTUSDT | 46 | RED | 32 | No |
| ICPUSDT | 46 | GREEN | 18 | No |
| IDOLUSDT | 46 | RED | 20 | No |
| IMXUSDT | 1 | RED | 20 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 46 | RED | 31 | Yes |
| INJUSDT | 46 | GREEN | 27 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 21 | GREEN | 15 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 15 | GREEN | 16 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 22 | GREEN | 3 | No |
| JCTUSDT | 45 | GREEN | 10 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 13 | GREEN | 14 | No |
| JSTUSDT | 17 | GREEN | 9 | No |
| JTOUSDT | 45 | GREEN | 22 | No |
| JUPUSDT | 46 | GREEN | 23 | No |
| KAIAUSDT | 22 | RED | 23 | No |
| KAITOUSDT | 45 | RED | 13 | No |
| KASUSDT | 46 | GREEN | 11 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 12 | RED | 18 | No |
| KITEUSDT | 36 | GREEN | 33 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 46 | RED | 29 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 46 | GREEN | 11 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 46 | GREEN | 28 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 46 | RED | 25 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 33 | GREEN | 24 | No |
| LTCUSDT | 46 | RED | 28 | No |
| LUMIAUSDT | 7 | RED | 37 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 40 | RED | 29 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 30 | RED | 26 | No |
| MARSCOINUSDT | 46 | RED | 27 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 35 | GREEN | 15 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 26 | RED | 32 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 33 | GREEN | 15 | No |
| MEUSDT | 30 | GREEN | 16 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 6 | GREEN | 20 | No |
| MMTUSDT | 46 | GREEN | 25 | No |
| MONUSDT | 46 | GREEN | 22 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 42 | GREEN | 15 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 42 | GREEN | 34 | No |
| MUSDT | 28 | RED | 20 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 42 | GREEN | 4 | No |
| NEARUSDT | 46 | RED | 33 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 30 | GREEN | 3 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 42 | GREEN | 8 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 13 | RED | 9 | No |
| NOTUSDT | 4 | GREEN | 8 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 3 | GREEN | 3 | No |
| ONDOUSDT | 46 | GREEN | 29 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 40 | GREEN | 28 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 46 | GREEN | 15 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 36 | GREEN | 9 | No |
| OUSDT | 37 | RED | 34 | No |
| PARTIUSDT | 20 | GREEN | 26 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 43 | GREEN | 23 | No |
| PENGUUSDT | 46 | GREEN | 20 | No |
| PEOPLEUSDT | 28 | RED | 7 | No |
| PEPEUSDT | 46 | GREEN | 32 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 46 | RED | 28 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 46 | GREEN | 27 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 33 | RED | 16 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 43 | GREEN | 9 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 46 | GREEN | 30 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 44 | RED | 34 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 43 | GREEN | 31 | No |
| PROSUSDT | 31 | GREEN | 6 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 46 | GREEN | 26 | No |
| PYTHUSDT | 46 | GREEN | 14 | No |
| QNTUSDT | 46 | RED | 14 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 19 | GREEN | 14 | No |
| RAVEUSDT | 42 | GREEN | 36 | No |
| RAYUSDT | 46 | GREEN | 13 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| RENDERUSDT | 46 | RED | 22 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 16 | RED | 16 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 46 | RED | 24 | No |
| ROBOUSDT | 5 | RED | 5 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 39 | RED | 7 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 46 | GREEN | 24 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 31 | RED | 18 | No |
| SEIUSDT | 46 | GREEN | 16 | No |
| SENTUSDT | 33 | RED | 28 | No |
| SHELLUSDT | 17 | GREEN | 24 | No |
| SHIBUSDT | 46 | GREEN | 20 | No |
| SIRENUSDT | 23 | RED | 5 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 46 | RED | 32 | No |
| SKYUSDT | 38 | RED | 16 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 46 | GREEN | 31 | No |
| SOMIUSDT | 7 | GREEN | 17 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 37 | GREEN | 15 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 31 | GREEN | 16 | No |
| STRKUSDT | 46 | RED | 35 | No |
| STXUSDT | 45 | GREEN | 16 | No |
| SUIUSDT | 46 | GREEN | 28 | No |
| SUSDT | 23 | GREEN | 7 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 30 | GREEN | 31 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 28 | RED | 17 | No |
| TAIKOUSDT | 7 | GREEN | 26 | No |
| TAOUSDT | 46 | GREEN | 32 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 46 | GREEN | 17 | No |
| TLMUSDT | 9 | GREEN | 14 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 5 | GREEN | 5 | No |
| TRBUSDT | 34 | GREEN | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 46 | RED | 32 | No |
| TRUSTUSDT | 17 | RED | 15 | No |
| TRXUSDT | 46 | GREEN | 24 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 39 | GREEN | 20 | No |
| UBUSDT | 36 | RED | 19 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 39 | RED | 22 | No |
| UNIUSDT | 46 | GREEN | 26 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 16 | GREEN | 1 | No |
| USELESSUSDT | 46 | RED | 19 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 31 | GREEN | 12 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 46 | GREEN | 19 | No |
| VTHOUSDT | 1 | RED | 34 | No |
| VVVUSDT | 46 | GREEN | 23 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 46 | GREEN | 19 | No |
| WLDUSDT | 46 | RED | 25 | No |
| WLFIUSDT | 46 | GREEN | 18 | No |
| WOOUSDT | 22 | GREEN | 27 | No |
| WUSDT | 16 | GREEN | 17 | No |
| XANUSDT | 23 | GREEN | 11 | No |
| XLMUSDT | 46 | GREEN | 30 | No |
| XMRUSDT | 46 | GREEN | 27 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 46 | GREEN | 22 | No |
| XRPUSDT | 46 | GREEN | 30 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 25 | GREEN | 13 | No |
| ZBTUSDT | 7 | RED | 10 | No |
| ZECUSDT | 46 | RED | 38 | No |
| ZENUSDT | 37 | RED | 14 | No |
| ZESTUSDT | 15 | GREEN | 7 | No |
| ZETAUSDT | 34 | RED | 31 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 39 | GREEN | 7 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 46 | RED | 16 | No |
| 牛来USDT | 42 | RED | 5 | No |
| 龙虾USDT | 46 | RED | 5 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4699 |
| $1m–$10m 24h futures turnover | 50 | 4995 |
| $10m–$100m 24h futures turnover | 17 | 1244 |
| $100m+ 24h futures turnover | 4 | 549 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 8030; negative outcomes: 14672; flat: 0
- Win rate among scored outcomes: 35.4%
- Gross positive outcomes: 63026.023421 USDT
- Gross negative outcomes: 99399.876281 USDT
- Total estimated net after trading fees: -36373.852860 USDT
- Profit factor (gross gains / gross losses): 0.634
- Average winning outcome: 7.848820 USDT
- Average losing outcome: -6.774801 USDT
- Mean estimated net result: -27.91 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2526 | 943 | 1583 | -15.31 |
| breakout | 3321 | 1061 | 2260 | -23.52 |
| ema_volume | 16855 | 6026 | 10829 | -30.66 |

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
