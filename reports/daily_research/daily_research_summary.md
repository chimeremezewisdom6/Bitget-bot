# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-15T16:26:47.472192+00:00
- Session ended UTC: not recorded
- Collector cycles: 4
- Distinct symbols observed: 349
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2743
- Watch-only RSI conditions (no entry): 4481
- Two-snapshot order-book shadow outcomes: 22776
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 10098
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

- Coins with usable candle/OI analysis: 263
- LONG/SHORT ignition candidates (score at least 4/7): 16
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| AKEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -1.2128% | -0.5356% | 5.208% | 0.192x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| SPKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5961% | 0.8969% | 0.9254% | 0.475x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| POWRUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4535% | -0.3028% | -0.433% | 21.109x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| INITUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.606% | -0.425% | 1.2525% | 0.617x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| BRUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7275% | 0.5818% | 0.3195% | 0.618x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FLOCKUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5707% | -0.3676% | -0.4897% | 4.285x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ETHFIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.433% | 0.7238% | 0.836% | 0.262x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUSTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5001% | -1.8842% | -1.6125% | 0.042x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| ARIAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.247% | -0.2872% | -1.0403% | 0.248x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| BTWUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.6349% | 2.957% | 3.3393% | 1.862x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| RIVERUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.3854% | -0.6345% | 0.8825% | 1.374x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.0102% | 0.194% | 0.2818% | 0.219x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| KAIAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7471% | -1.0287% | 1.1213% | 4.261x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| LUMIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.4656% | 5.8344% | 5.9129% | 0.518x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2604% | 0.2082% | -0.1372% | 2.091x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| EIGENUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4739% | -0.3165% | 0.1759% | 0.78x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| OPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1637% | 0.3279% | 0.7308% | 0.056x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| USELESSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1993% | 0.4244% | 1.3479% | 0.608x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1898% | 0.285% | 0.7494% | 0.089x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000BONKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1106% | -0.1658% | 0.692% | 0.142x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MMTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.093% | 0.4677% | 1.0719% | 0.861x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| TRBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2474% | -0.2474% | -0.1897% | 17.894x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| 1000SATSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3448% | -0.3448% | 0.3997% | 0.067x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1927% | -0.3846% | 0.3144% | 0.503x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BILLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0867% | 0.1448% | 0.7427% | 4.094x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| STONKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1162% | 0.3827% | 0.3559% | 2.025x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ESPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0404% | 0.2851% | 0.5679% | 6.398x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ICNTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.2555% | -1.6671% | -2.7702% | 1.69x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| DOGEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | -0.0229% | 0.3969% | 0.064x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| STRKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9295% | -1.0454% | -1.1899% | 0.617x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| FIGHTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0668% | 0.0167% | 0.2507% | 0.606x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| POWERUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 1.339% | 3.7387% | 3.8524% | 0.879x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3349% | -0.5016% | 1.1864% | 0.646x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6296% | -1.1116% | -0.0511% | 0.48x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| LINKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0577% | 0.1588% | 0.8032% | 0.539x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| UNIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1062% | 0.0531% | 0.3831% | 0.068x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ONDOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.1523% | 0.9581% | 0.162x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AVAXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0358% | 0.251% | 0.9376% | 0.196x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1565% | -0.1565% | 0.7012% | 0.402x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| XLMUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.026% | 0.0693% | 0.4329% | 0.135x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000000MOGUSDT | 12 | GREEN | 4 | No |
| 1000BONKUSDT | 47 | GREEN | 10 | No |
| 1000SATSUSDT | 35 | RED | 8 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 47 | RED | 25 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 35 | GREEN | 27 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 47 | RED | 19 | No |
| AEONUSDT | 21 | RED | 8 | No |
| AEROUSDT | 47 | GREEN | 12 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 47 | GREEN | 27 | No |
| ALGOUSDT | 47 | RED | 29 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 47 | GREEN | 24 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 40 | RED | 15 | No |
| APEUSDT | 33 | RED | 8 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 39 | GREEN | 20 | No |
| APTUSDT | 47 | RED | 28 | No |
| ARBUSDT | 47 | GREEN | 30 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 47 | RED | 27 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 8 | RED | 31 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 43 | RED | 6 | No |
| ARXUSDT | 36 | RED | 18 | No |
| ASTERUSDT | 47 | RED | 24 | No |
| ATOMUSDT | 47 | RED | 19 | No |
| ATUSDT | 25 | RED | 25 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 47 | RED | 24 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 11 | GREEN | 31 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 34 | RED | 15 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 26 | GREEN | 30 | No |
| BANUSDT | 17 | GREEN | 7 | No |
| BARDUSDT | 24 | GREEN | 31 | No |
| BASEDUSDT | 11 | RED | 30 | No |
| BATUSDT | 20 | GREEN | 9 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 47 | GREEN | 25 | No |
| BEAMUSDT | 40 | GREEN | 23 | No |
| BEATUSDT | 45 | GREEN | 22 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 47 | GREEN | 11 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 30 | GREEN | 14 | No |
| BILLUSDT | 25 | RED | 16 | No |
| BIOUSDT | 9 | RED | 13 | No |
| BIRBUSDT | 26 | GREEN | 29 | No |
| BLESSUSDT | 47 | RED | 31 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 47 | RED | 29 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 31 | GREEN | 31 | No |
| BSBUSDT | 35 | RED | 21 | No |
| BSVUSDT | 19 | RED | 4 | No |
| BTCUSDT | 47 | RED | 34 | Yes |
| BTWUSDT | 47 | RED | 32 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 28 | GREEN | 18 | No |
| CCUSDT | 5 | GREEN | 14 | No |
| CFGUSDT | 41 | GREEN | 23 | No |
| CFXUSDT | 24 | RED | 26 | No |
| CHILLGUYUSDT | 4 | RED | 9 | No |
| CHIPUSDT | 45 | RED | 26 | No |
| CIBRUSDT | 3 | GREEN | 3 | No |
| CKBUSDT | 35 | GREEN | 20 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 30 | RED | 10 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 39 | RED | 14 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 15 | RED | 9 | No |
| CRVUSDT | 47 | GREEN | 10 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 47 | RED | 24 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 28 | RED | 23 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 42 | GREEN | 13 | No |
| DATAUSDT | 12 | RED | 8 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 26 | GREEN | 7 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 47 | RED | 33 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 47 | RED | 13 | No |
| DYMUSDT | 8 | RED | 16 | No |
| EDGEUSDT | 20 | GREEN | 24 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 31 | GREEN | 11 | No |
| ELICEUSDT | 19 | RED | 4 | No |
| ELSAUSDT | 46 | GREEN | 25 | Yes |
| ENAUSDT | 47 | GREEN | 35 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 42 | RED | 7 | No |
| ERAUSDT | 43 | RED | 22 | No |
| ESPUSDT | 27 | GREEN | 12 | No |
| ETCUSDT | 47 | RED | 15 | No |
| ETHFIUSDT | 47 | GREEN | 20 | No |
| ETHUSDT | 47 | RED | 34 | No |
| EULUSDT | 31 | RED | 10 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 47 | RED | 28 | No |
| FARTCOINUSDT | 47 | RED | 34 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 47 | GREEN | 16 | No |
| FFUSDT | 40 | RED | 29 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 35 | GREEN | 32 | No |
| FILUSDT | 47 | GREEN | 29 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 42 | RED | 14 | No |
| FLUIDUSDT | 5 | RED | 24 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| FORMUSDT | 2 | RED | 5 | No |
| FRAXUSDT | 4 | RED | 31 | No |
| GALAUSDT | 47 | RED | 16 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 13 | RED | 14 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 23 | RED | 7 | No |
| GRAMUSDT | 47 | RED | 18 | No |
| GRASSUSDT | 47 | RED | 12 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 42 | GREEN | 23 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 42 | RED | 8 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 47 | RED | 26 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 36 | RED | 14 | No |
| HYPEUSDT | 47 | GREEN | 30 | No |
| ICNTUSDT | 47 | GREEN | 31 | No |
| ICPUSDT | 47 | GREEN | 13 | No |
| IDOLUSDT | 47 | RED | 33 | No |
| IMXUSDT | 2 | RED | 11 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 47 | GREEN | 33 | Yes |
| INJUSDT | 47 | RED | 24 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 22 | RED | 20 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 16 | RED | 19 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 22 | GREEN | 3 | No |
| JCTUSDT | 45 | GREEN | 10 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 14 | GREEN | 20 | No |
| JSTUSDT | 18 | GREEN | 9 | No |
| JTOUSDT | 46 | RED | 13 | No |
| JUPUSDT | 47 | RED | 18 | No |
| KAIAUSDT | 23 | RED | 24 | No |
| KAITOUSDT | 46 | GREEN | 15 | No |
| KASUSDT | 47 | RED | 20 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 13 | RED | 18 | No |
| KITEUSDT | 37 | RED | 28 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 47 | GREEN | 27 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 47 | RED | 12 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 47 | RED | 30 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 47 | RED | 21 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 34 | RED | 21 | No |
| LTCUSDT | 47 | RED | 30 | No |
| LUMIAUSDT | 8 | GREEN | 29 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 41 | RED | 22 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 31 | GREEN | 26 | No |
| MARSCOINUSDT | 47 | RED | 18 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 36 | GREEN | 9 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 27 | RED | 26 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 34 | GREEN | 9 | No |
| MEUSDT | 31 | GREEN | 16 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 7 | GREEN | 21 | No |
| MMTUSDT | 47 | GREEN | 19 | No |
| MONUSDT | 47 | RED | 11 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 43 | RED | 11 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 43 | GREEN | 24 | No |
| MUSDT | 29 | RED | 11 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 42 | GREEN | 4 | No |
| NEARUSDT | 47 | RED | 29 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 31 | RED | 4 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 43 | GREEN | 12 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 13 | RED | 9 | No |
| NOTUSDT | 4 | GREEN | 8 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 3 | GREEN | 3 | No |
| ONDOUSDT | 47 | RED | 27 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 41 | GREEN | 9 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 47 | RED | 10 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 37 | GREEN | 8 | No |
| OUSDT | 38 | GREEN | 30 | No |
| PARTIUSDT | 21 | GREEN | 20 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 44 | GREEN | 23 | No |
| PENGUUSDT | 47 | GREEN | 22 | No |
| PEOPLEUSDT | 29 | RED | 14 | No |
| PEPEUSDT | 47 | RED | 33 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 47 | GREEN | 31 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 47 | RED | 22 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 34 | RED | 7 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 44 | GREEN | 9 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 47 | RED | 32 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 45 | GREEN | 33 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 44 | RED | 19 | No |
| PROSUSDT | 32 | RED | 30 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 47 | GREEN | 24 | No |
| PYTHUSDT | 47 | GREEN | 12 | No |
| QNTUSDT | 47 | GREEN | 19 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 20 | GREEN | 12 | No |
| RAVEUSDT | 43 | RED | 25 | No |
| RAYUSDT | 47 | RED | 17 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 1 | RED | 23 | No |
| RENDERUSDT | 47 | GREEN | 26 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 17 | RED | 19 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 47 | RED | 27 | No |
| ROBOUSDT | 5 | RED | 5 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 40 | RED | 9 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 47 | RED | 26 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 32 | RED | 21 | No |
| SEIUSDT | 47 | RED | 15 | No |
| SENTUSDT | 34 | GREEN | 28 | No |
| SHELLUSDT | 18 | GREEN | 22 | No |
| SHIBUSDT | 47 | RED | 20 | No |
| SIRENUSDT | 23 | RED | 5 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 47 | RED | 29 | No |
| SKYUSDT | 38 | RED | 16 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 47 | RED | 35 | No |
| SOMIUSDT | 8 | GREEN | 6 | No |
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
| STRKUSDT | 47 | RED | 33 | No |
| STXUSDT | 46 | RED | 10 | No |
| SUIUSDT | 47 | RED | 29 | No |
| SUSDT | 23 | GREEN | 7 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 31 | GREEN | 27 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 29 | RED | 22 | No |
| TAIKOUSDT | 8 | RED | 33 | No |
| TAOUSDT | 47 | GREEN | 31 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 47 | RED | 17 | No |
| TLMUSDT | 10 | RED | 6 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 6 | GREEN | 13 | No |
| TRBUSDT | 34 | GREEN | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 47 | RED | 30 | No |
| TRUSTUSDT | 18 | RED | 24 | No |
| TRXUSDT | 47 | RED | 25 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 39 | GREEN | 20 | No |
| UBUSDT | 37 | RED | 15 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 40 | RED | 26 | No |
| UNIUSDT | 47 | GREEN | 24 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 17 | GREEN | 1 | No |
| USELESSUSDT | 47 | RED | 29 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 31 | GREEN | 12 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 47 | RED | 16 | No |
| VTHOUSDT | 2 | RED | 30 | No |
| VVVUSDT | 47 | GREEN | 29 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 47 | RED | 17 | No |
| WLDUSDT | 47 | GREEN | 23 | No |
| WLFIUSDT | 47 | RED | 17 | No |
| WOOUSDT | 23 | RED | 37 | No |
| WUSDT | 17 | RED | 15 | No |
| XANUSDT | 23 | GREEN | 11 | No |
| XLMUSDT | 47 | GREEN | 24 | No |
| XMRUSDT | 47 | GREEN | 28 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 47 | GREEN | 18 | No |
| XRPUSDT | 47 | RED | 34 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 26 | RED | 14 | No |
| ZBTUSDT | 8 | RED | 8 | No |
| ZECUSDT | 47 | RED | 33 | No |
| ZENUSDT | 37 | RED | 14 | No |
| ZESTUSDT | 16 | RED | 20 | No |
| ZETAUSDT | 35 | GREEN | 30 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 40 | GREEN | 9 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 47 | GREEN | 21 | No |
| 牛来USDT | 43 | RED | 8 | No |
| 龙虾USDT | 46 | RED | 5 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4696 |
| $1m–$10m 24h futures turnover | 50 | 4993 |
| $10m–$100m 24h futures turnover | 17 | 1249 |
| $100m+ 24h futures turnover | 4 | 547 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7794; negative outcomes: 14982; flat: 0
- Win rate among scored outcomes: 34.2%
- Gross positive outcomes: 62683.189664 USDT
- Gross negative outcomes: 101975.290447 USDT
- Total estimated net after trading fees: -39292.100783 USDT
- Profit factor (gross gains / gross losses): 0.615
- Average winning outcome: 8.042493 USDT
- Average losing outcome: -6.806521 USDT
- Mean estimated net result: -30.24 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2451 | 877 | 1574 | -17.30 |
| breakout | 3477 | 1079 | 2398 | -26.75 |
| ema_volume | 16848 | 5838 | 11010 | -32.85 |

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
