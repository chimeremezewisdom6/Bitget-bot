# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-15T16:26:47.472192+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 344
- Current Bitget turnover-watchlist contracts: 121
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2749
- Watch-only RSI conditions (no entry): 4500
- Two-snapshot order-book shadow outcomes: 22751
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 9698
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 817
- Breakout-based trend starts found: 12679 (LONG: 6030; SHORT: 6649)
- Average direction-matching candle share in first hour: 26.2%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 817
- Complete trend events with early-window measurements: 12679

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12679 | 41.0% | 5965/12679 (47.0%) | -0.0172% |
| 10 | 12679 | 32.9% | 6060/12679 (47.8%) | -0.0127% |
| 15 | 12679 | 30.2% | 6025/12679 (47.5%) | -0.0122% |
| 20 | 12679 | 28.9% | 5956/12679 (47.0%) | -0.0132% |
| 30 | 12679 | 27.5% | 5907/12679 (46.6%) | -0.0135% |
| 60 | 12679 | 26.2% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 272
- LONG/SHORT ignition candidates (score at least 4/7): 19
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| GRVTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7737% | 1.4649% | -2.1291% | 2.782x | 5/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ZBTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.35% | 0.7649% | 0.8406% | 2.395x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| POWRUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4535% | -0.3028% | -0.433% | 21.109x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| API3USDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1335% | -0.2001% | -0.0667% | 5.095x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| AAVEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3341% | -0.3686% | -0.3819% | 1.621x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| BLESSUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.5853% | -2.3499% | -1.0473% | 4.58x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| KAITOUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.679% | -0.4859% | 0.6892% | 1.857x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FLOCKUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5707% | -0.3676% | -0.4897% | 4.285x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ZROUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.8612% | -0.5281% | -0.3068% | 1.338x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| MANTRAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6187% | -0.4648% | 0.025% | 2.093x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| CHIPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4742% | -0.5921% | -0.5406% | 1.87x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| MAGMAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4705% | -0.4143% | -0.5851% | 1.604x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| ZECUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.344% | -0.6479% | -0.5427% | 5.722x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| PONSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4437% | -0.4794% | -0.2219% | 1.62x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| KAIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3286% | 0.5488% | 0.5159% | 0.561x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ALLOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2842% | 0.3348% | 0.6818% | 0.22x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| BILLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.8941% | -0.5787% | -0.004% | 2.525x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| APRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2604% | 0.2082% | -0.1372% | 2.091x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| EIGENUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4739% | -0.3165% | 0.1759% | 0.78x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| STONKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1162% | 0.3827% | 0.3559% | 2.025x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| WIFUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6993% | -0.6% | -0.1633% | 1.102x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ETHFIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2879% | -0.2304% | -0.3526% | 1.605x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| CTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1257% | 0.4344% | 0.2516% | 0.17x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SENTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3067% | 0.1312% | 0.3302% | 1.634x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BSBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4616% | 0.7939% | 0.7432% | 0.319x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| OGUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5075% | 0.3356% | 1.1209% | 1.169x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3839% | -0.2882% | 0.2394% | 0.304x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000SATSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3448% | -0.3448% | 0.3997% | 0.067x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ELSAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3608% | 0.6859% | 0.5317% | 0.18x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| UAIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6498% | 0.5047% | 0.4521% | 9.001x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2569% | -0.5078% | -0.4992% | 8.23x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| TAIKOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3941% | -0.6291% | -0.6086% | 0.214x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| NEARUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4111% | -0.4912% | -0.4125% | 1.232x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| ENAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3364% | -0.8821% | -1.1544% | 1.448x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| WLDUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.418% | -0.418% | -0.0101% | 0.081x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| ARBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4737% | -0.6477% | -0.7275% | 6.756x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| JOEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4215% | -0.2346% | 0.8181% | 0.418x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| TNSRUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1441% | 0.2894% | 0.4954% | 2.53x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1934% | 0.163% | -0.239% | 1.172x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| PUMPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4286% | -0.5565% | -0.3927% | 0.201x | 1/3 | NO_CLEAR_OI_CONFIRMATION |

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
| AXISUSDT | LONG | 2026-12-11 01:21 | 36 | 23 | 1 | 36 / 60 | 60.0% | 6.0073%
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

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 10 | RED | 11 | No |
| 1000BONKUSDT | 45 | RED | 5 | No |
| 1000SATSUSDT | 35 | RED | 8 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 45 | RED | 28 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 33 | GREEN | 18 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 45 | RED | 18 | No |
| AEONUSDT | 21 | RED | 8 | No |
| AEROUSDT | 45 | RED | 11 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 45 | GREEN | 24 | No |
| ALGOUSDT | 45 | RED | 29 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 45 | GREEN | 28 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 40 | RED | 15 | No |
| APEUSDT | 31 | GREEN | 6 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 39 | GREEN | 20 | No |
| APTUSDT | 45 | RED | 28 | No |
| ARBUSDT | 45 | RED | 31 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 45 | RED | 24 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 6 | RED | 35 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 42 | GREEN | 3 | No |
| ARXUSDT | 34 | RED | 18 | No |
| ASTERUSDT | 45 | GREEN | 10 | No |
| ATOMUSDT | 45 | GREEN | 9 | No |
| ATUSDT | 23 | RED | 20 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 45 | RED | 26 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 9 | RED | 8 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 33 | RED | 4 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 24 | GREEN | 30 | No |
| BANUSDT | 17 | GREEN | 7 | No |
| BARDUSDT | 22 | GREEN | 7 | No |
| BASEDUSDT | 9 | RED | 29 | No |
| BATUSDT | 18 | GREEN | 12 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 45 | RED | 28 | No |
| BEAMUSDT | 38 | GREEN | 3 | No |
| BEATUSDT | 43 | GREEN | 16 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 45 | RED | 7 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 28 | GREEN | 6 | No |
| BILLUSDT | 23 | GREEN | 13 | No |
| BIOUSDT | 9 | RED | 13 | No |
| BIRBUSDT | 24 | GREEN | 15 | No |
| BLESSUSDT | 45 | RED | 36 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 45 | GREEN | 31 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 29 | RED | 27 | No |
| BSBUSDT | 33 | GREEN | 17 | No |
| BSVUSDT | 17 | GREEN | 3 | No |
| BTCUSDT | 45 | GREEN | 30 | Yes |
| BTWUSDT | 45 | RED | 32 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 26 | GREEN | 15 | No |
| CCUSDT | 3 | GREEN | 13 | No |
| CFGUSDT | 39 | GREEN | 30 | No |
| CFXUSDT | 22 | GREEN | 8 | No |
| CHILLGUYUSDT | 2 | GREEN | 16 | No |
| CHIPUSDT | 43 | RED | 23 | No |
| CIBRUSDT | 1 | RED | 6 | No |
| CKBUSDT | 33 | RED | 22 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 30 | RED | 10 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 39 | RED | 14 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 15 | RED | 9 | No |
| CRVUSDT | 45 | RED | 20 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 45 | GREEN | 18 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 26 | RED | 9 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 40 | GREEN | 12 | No |
| DATAUSDT | 10 | GREEN | 10 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 24 | GREEN | 4 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 45 | RED | 27 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 45 | RED | 12 | No |
| DYMUSDT | 7 | RED | 11 | No |
| EDGEUSDT | 18 | RED | 23 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 31 | GREEN | 11 | No |
| ELICEUSDT | 19 | RED | 4 | No |
| ELSAUSDT | 44 | RED | 23 | Yes |
| ENAUSDT | 45 | RED | 33 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 40 | GREEN | 3 | No |
| ERAUSDT | 41 | RED | 17 | No |
| ESPUSDT | 25 | GREEN | 27 | No |
| ETCUSDT | 45 | RED | 20 | No |
| ETHFIUSDT | 45 | RED | 16 | No |
| ETHUSDT | 45 | RED | 32 | No |
| EULUSDT | 31 | RED | 10 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 45 | GREEN | 29 | No |
| FARTCOINUSDT | 45 | RED | 26 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 45 | RED | 14 | No |
| FFUSDT | 38 | GREEN | 19 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 33 | GREEN | 31 | No |
| FILUSDT | 45 | RED | 29 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 40 | GREEN | 13 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| FORMUSDT | 2 | RED | 5 | No |
| FRAXUSDT | 2 | GREEN | 30 | No |
| GALAUSDT | 45 | RED | 16 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 11 | RED | 20 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 21 | GREEN | 8 | No |
| GRAMUSDT | 45 | RED | 16 | No |
| GRASSUSDT | 45 | GREEN | 13 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 40 | GREEN | 22 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 40 | RED | 3 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 45 | GREEN | 21 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 34 | GREEN | 7 | No |
| HYPEUSDT | 45 | RED | 32 | No |
| ICNTUSDT | 45 | RED | 29 | No |
| ICPUSDT | 45 | RED | 23 | No |
| IDOLUSDT | 45 | GREEN | 25 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 45 | GREEN | 34 | Yes |
| INJUSDT | 45 | RED | 27 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 14 | RED | 16 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 22 | GREEN | 3 | No |
| JCTUSDT | 45 | GREEN | 10 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 12 | GREEN | 12 | No |
| JSTUSDT | 16 | RED | 8 | No |
| JTOUSDT | 44 | GREEN | 20 | No |
| JUPUSDT | 45 | RED | 19 | No |
| KAIAUSDT | 21 | GREEN | 20 | No |
| KAITOUSDT | 44 | GREEN | 15 | No |
| KASUSDT | 45 | RED | 9 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 11 | GREEN | 10 | No |
| KITEUSDT | 35 | RED | 14 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 45 | RED | 24 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 45 | GREEN | 3 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 45 | RED | 31 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 45 | GREEN | 25 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 32 | GREEN | 20 | No |
| LTCUSDT | 45 | RED | 29 | No |
| LUMIAUSDT | 6 | GREEN | 21 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 30 | GREEN | 14 | No |
| MAGMAUSDT | 39 | GREEN | 25 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 29 | RED | 15 | No |
| MARSCOINUSDT | 45 | RED | 11 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 34 | RED | 7 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 25 | GREEN | 29 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 32 | RED | 20 | No |
| MEUSDT | 29 | GREEN | 14 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 5 | RED | 24 | No |
| MMTUSDT | 45 | RED | 14 | No |
| MONUSDT | 45 | RED | 19 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 41 | GREEN | 7 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 41 | RED | 9 | No |
| MUSDT | 27 | GREEN | 14 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 42 | GREEN | 4 | No |
| NEARUSDT | 45 | GREEN | 29 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 29 | GREEN | 10 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 41 | RED | 11 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 13 | RED | 9 | No |
| NOTUSDT | 4 | GREEN | 8 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 3 | GREEN | 3 | No |
| ONDOUSDT | 45 | RED | 24 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 39 | GREEN | 13 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 45 | RED | 15 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 35 | GREEN | 6 | No |
| OUSDT | 36 | RED | 35 | No |
| PARTIUSDT | 19 | RED | 18 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 42 | RED | 28 | No |
| PENGUUSDT | 45 | GREEN | 18 | No |
| PEOPLEUSDT | 27 | RED | 9 | No |
| PEPEUSDT | 45 | GREEN | 35 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 45 | RED | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 45 | GREEN | 19 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 32 | GREEN | 7 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 42 | RED | 9 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 45 | GREEN | 29 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 43 | GREEN | 36 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 42 | RED | 8 | No |
| PROSUSDT | 31 | GREEN | 6 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 45 | GREEN | 23 | No |
| PYTHUSDT | 45 | RED | 20 | No |
| QNTUSDT | 45 | RED | 21 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 18 | GREEN | 29 | No |
| RAVEUSDT | 41 | RED | 16 | No |
| RAYUSDT | 45 | RED | 6 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| RENDERUSDT | 45 | RED | 25 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 15 | RED | 6 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 45 | GREEN | 26 | No |
| ROBOUSDT | 5 | RED | 5 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 38 | RED | 7 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 45 | GREEN | 24 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 30 | RED | 21 | No |
| SEIUSDT | 45 | RED | 14 | No |
| SENTUSDT | 32 | RED | 20 | No |
| SHELLUSDT | 16 | GREEN | 26 | No |
| SHIBUSDT | 45 | RED | 17 | No |
| SIRENUSDT | 23 | RED | 5 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 45 | RED | 19 | No |
| SKYUSDT | 38 | RED | 16 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 45 | GREEN | 30 | No |
| SOMIUSDT | 6 | GREEN | 8 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 36 | RED | 6 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 31 | GREEN | 16 | No |
| STRKUSDT | 45 | GREEN | 34 | No |
| STXUSDT | 44 | RED | 16 | No |
| SUIUSDT | 45 | RED | 30 | No |
| SUSDT | 23 | GREEN | 7 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 29 | RED | 22 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 27 | GREEN | 14 | No |
| TAIKOUSDT | 6 | RED | 28 | No |
| TAOUSDT | 45 | RED | 30 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 45 | GREEN | 10 | No |
| TLMUSDT | 8 | GREEN | 10 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 4 | RED | 17 | No |
| TRBUSDT | 34 | GREEN | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 45 | GREEN | 31 | No |
| TRUSTUSDT | 16 | RED | 18 | No |
| TRXUSDT | 45 | RED | 9 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 39 | GREEN | 20 | No |
| UBUSDT | 35 | GREEN | 10 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 38 | RED | 15 | No |
| UNIUSDT | 45 | RED | 26 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 15 | RED | 3 | No |
| USELESSUSDT | 45 | GREEN | 22 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 31 | GREEN | 12 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 45 | GREEN | 6 | No |
| VVVUSDT | 45 | GREEN | 26 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 45 | GREEN | 29 | No |
| WLDUSDT | 45 | RED | 29 | No |
| WLFIUSDT | 45 | GREEN | 9 | No |
| WOOUSDT | 21 | RED | 13 | No |
| WUSDT | 15 | GREEN | 14 | No |
| XANUSDT | 23 | GREEN | 11 | No |
| XLMUSDT | 45 | RED | 27 | No |
| XMRUSDT | 45 | RED | 30 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 45 | GREEN | 16 | No |
| XRPUSDT | 45 | GREEN | 31 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 24 | RED | 13 | No |
| ZBTUSDT | 6 | GREEN | 12 | No |
| ZECUSDT | 45 | RED | 32 | No |
| ZENUSDT | 37 | RED | 14 | No |
| ZESTUSDT | 14 | GREEN | 10 | No |
| ZETAUSDT | 33 | GREEN | 24 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 38 | RED | 10 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 45 | GREEN | 14 | No |
| 牛来USDT | 41 | GREEN | 4 | No |
| 龙虾USDT | 45 | GREEN | 3 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4700 |
| $1m–$10m 24h futures turnover | 50 | 4997 |
| $10m–$100m 24h futures turnover | 17 | 1239 |
| $100m+ 24h futures turnover | 4 | 551 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7974; negative outcomes: 14777; flat: 0
- Win rate among scored outcomes: 35.0%
- Gross positive outcomes: 62475.798971 USDT
- Gross negative outcomes: 97874.821981 USDT
- Total estimated net after trading fees: -35399.023010 USDT
- Profit factor (gross gains / gross losses): 0.638
- Average winning outcome: 7.834938 USDT
- Average losing outcome: -6.623457 USDT
- Mean estimated net result: -27.03 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2519 | 925 | 1594 | -16.08 |
| breakout | 3348 | 1070 | 2278 | -23.73 |
| ema_volume | 16884 | 5979 | 10905 | -29.32 |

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
