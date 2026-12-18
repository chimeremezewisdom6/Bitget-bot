# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-18T18:05:40.953899+00:00
- Session ended UTC: not recorded
- Collector cycles: 1
- Distinct symbols observed: 217
- Current Bitget turnover-watchlist contracts: 120
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2531
- Watch-only RSI conditions (no entry): 3227
- Two-snapshot order-book shadow outcomes: 24242
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 12958
- Checks meeting 40+ same-colour candles: 13

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 808
- Breakout-based trend starts found: 12673 (LONG: 6717; SHORT: 5956)
- Average direction-matching candle share in first hour: 28.5%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 808
- Complete trend events with early-window measurements: 12673

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12673 | 42.7% | 6003/12673 (47.4%) | -0.0120% |
| 10 | 12673 | 35.0% | 6102/12673 (48.1%) | -0.0025% |
| 15 | 12673 | 32.6% | 6025/12673 (47.5%) | -0.0078% |
| 20 | 12673 | 31.3% | 6020/12673 (47.5%) | -0.0085% |
| 30 | 12673 | 29.8% | 6094/12673 (48.1%) | -0.0137% |
| 60 | 12673 | 28.5% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 28
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| POWERUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 7.3401% | 7.4065% | 7.4629% | 4.303x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NEMUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2725% | 0.414% | 0.4046% | 2.501x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BSBUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3447% | 0.5428% | 0.491% | 1.054x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3651% | 0.4971% | 0.6151% | 2.738x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6021% | 0.4437% | 0.4182% | 2.282x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SOONUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9013% | 3.6574% | 3.408% | 0.892x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ATOMUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2021% | 0.2341% | 0.262% | 0.136x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYAIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9933% | 1.7176% | 1.3713% | 0.304x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9716% | 1.7784% | -0.0002% | 4.089x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ICNTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4597% | -1.1225% | -1.052% | 3.665x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| FILUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4114% | 0.6415% | 0.8803% | 1.464x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| INJUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3677% | 0.5526% | 0.5615% | 1.072x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BASEDUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1928% | 0.5277% | 0.6586% | 6.233x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FFUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7492% | 0.6897% | 0.2904% | 0.976x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| DOTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3436% | 0.5164% | 0.4653% | 8.802x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZROUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6162% | 0.5255% | 0.3638% | 0.005x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| WIFUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1753% | 0.3512% | 0.5868% | 0.95x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| USDJPYUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.0371% | -0.068% | -0.0321% | 1.513x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ALLOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 2.1637% | 1.3952% | 1.068% | 1.37x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| EGLDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5684% | 0.8961% | 1.4839% | 11.753x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LINKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2725% | 0.2985% | 0.2306% | 1.782x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EVAAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.8211% | 2.6727% | 1.8646% | 2.206x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PROMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.4199% | 1.4225% | 1.4136% | 1.978x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BANUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.1462% | 0.5303% | 1.3131% | 4.002x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NMRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3558% | 0.1937% | 0.093% | 1.694x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CFXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3223% | 0.387% | 1.0041% | 13.778x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XMRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2696% | 0.9639% | 0.8497% | 0.687x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| XPLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2743% | 0.5896% | 2.2457% | 0.296x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BEATUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.4222% | 0.6966% | 1.3359% | 1.77x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| AXISUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2349% | 0.5181% | 2.2438% | 0.06x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2121% | 0.425% | 0.3676% | 0.072x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CFGUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5161% | 0.5545% | -0.6897% | 8.319x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| DYMUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.1247% | 1.0844% | 2.979x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| IOTXUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2721% | -0.6026% | -0.3671% | 1.07x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| RAYUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4934% | 0.262% | 1.4893% | 0.593x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2011% | 0.3742% | -0.0197% | 17.246x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| B2USDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0219% | 0.4407% | 0.5163% | 1.851x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MANTRAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.7634% | 0.9946% | 1.5939% | 3.176x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WOOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3373% | -0.3373% | -0.8637% | 6.619x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| DEXEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2195% | -0.4381% | -0.2538% | 1.554x | 0/1 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ARTYUSDT | SHORT | 2026-12-15 01:00 | 13 | 44 | 3 | 44 / 60 | 73.33% | 10.8874%
| BLESSUSDT | LONG | 2026-12-18 00:10 | 42 | 18 | 0 | 42 / 60 | 70.0% | 33.7396%
| BRUSDT | LONG | 2026-12-16 15:34 | 41 | 18 | 1 | 41 / 60 | 68.33% | 5.7974%
| AKEUSDT | LONG | 2026-12-17 14:54 | 41 | 17 | 2 | 41 / 60 | 68.33% | 4.5082%
| BTCUSDT | SHORT | 2026-12-16 05:35 | 20 | 40 | 0 | 40 / 60 | 66.67% | 1.3127%
| HYPEUSDT | SHORT | 2026-12-16 12:49 | 19 | 40 | 1 | 40 / 60 | 66.67% | 2.5417%
| PIEVERSEUSDT | SHORT | 2026-12-17 01:29 | 20 | 40 | 0 | 40 / 60 | 66.67% | 3.8974%
| ARXUSDT | LONG | 2026-12-17 11:08 | 40 | 20 | 0 | 40 / 60 | 66.67% | 3.9338%
| ALGOUSDT | SHORT | 2026-12-18 13:24 | 19 | 40 | 1 | 40 / 60 | 66.67% | 2.8922%
| PIEVERSEUSDT | LONG | 2026-12-17 19:16 | 40 | 20 | 0 | 40 / 60 | 66.67% | 3.5166%
| BANUSDT | SHORT | 2026-12-18 09:37 | 19 | 40 | 1 | 40 / 60 | 66.67% | 12.1867%
| LISTAUSDT | LONG | 2026-12-18 07:03 | 39 | 20 | 1 | 39 / 60 | 65.0% | 0.741%
| FRAXUSDT | LONG | 2026-12-17 21:34 | 39 | 21 | 0 | 39 / 60 | 65.0% | 5.254%
| ZECUSDT | SHORT | 2026-12-16 06:54 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.0966%
| OUSDT | SHORT | 2026-12-16 08:03 | 22 | 38 | 0 | 38 / 60 | 63.33% | 10.4742%
| ENAUSDT | SHORT | 2026-12-16 15:38 | 20 | 38 | 2 | 38 / 60 | 63.33% | 3.3208%
| SUIUSDT | SHORT | 2026-12-16 05:32 | 15 | 38 | 7 | 38 / 60 | 63.33% | 1.1549%
| CFXUSDT | LONG | 2026-12-16 13:00 | 38 | 22 | 0 | 38 / 60 | 63.33% | -1.2279%
| BLESSUSDT | SHORT | 2026-12-16 13:41 | 19 | 38 | 3 | 38 / 60 | 63.33% | 6.9144%
| STRKUSDT | SHORT | 2026-12-17 00:21 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.4503%
| GRVTUSDT | SHORT | 2026-12-17 00:08 | 22 | 38 | 0 | 38 / 60 | 63.33% | 11.1465%
| BTCUSDT | SHORT | 2026-12-17 23:07 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.7722%
| ETHUSDT | SHORT | 2026-12-18 12:06 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3533%
| STRKUSDT | LONG | 2026-12-18 17:01 | 38 | 22 | 0 | 38 / 60 | 63.33% | 0.3827%
| BANUSDT | LONG | 2026-12-18 05:05 | 38 | 21 | 1 | 38 / 60 | 63.33% | 2.3363%
| ZESTUSDT | LONG | 2026-12-15 09:13 | 37 | 21 | 2 | 37 / 60 | 61.67% | 1.793%
| ETHUSDT | SHORT | 2026-12-16 05:52 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.0%
| FRAXUSDT | SHORT | 2026-12-16 03:37 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.9167%
| ZECUSDT | SHORT | 2026-12-15 23:19 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.6609%
| HYPEUSDT | LONG | 2026-12-16 03:03 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.4322%
| HYPEUSDT | SHORT | 2026-12-16 06:09 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.7283%
| TAOUSDT | LONG | 2026-12-16 02:36 | 37 | 22 | 1 | 37 / 60 | 61.67% | 3.7206%
| IDOLUSDT | LONG | 2026-12-16 10:58 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.7395%
| XMRUSDT | LONG | 2026-12-16 02:05 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.926%
| ZECUSDT | SHORT | 2026-12-17 08:01 | 23 | 37 | 0 | 37 / 60 | 61.67% | -0.147%
| OUSDT | SHORT | 2026-12-17 03:40 | 23 | 37 | 0 | 37 / 60 | 61.67% | 10.6024%
| OUSDT | SHORT | 2026-12-17 14:58 | 23 | 37 | 0 | 37 / 60 | 61.67% | 6.7571%
| INITUSDT | LONG | 2026-12-17 04:06 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.6275%
| CAPUSDT | SHORT | 2026-12-17 11:41 | 23 | 37 | 0 | 37 / 60 | 61.67% | 7.2283%
| STRKUSDT | LONG | 2026-12-17 05:39 | 37 | 22 | 1 | 37 / 60 | 61.67% | 1.0601%
| VVVUSDT | LONG | 2026-12-16 18:36 | 37 | 20 | 3 | 37 / 60 | 61.67% | 3.4368%
| ZECUSDT | SHORT | 2026-12-18 08:04 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.0104%
| HYPEUSDT | LONG | 2026-12-18 03:31 | 37 | 21 | 2 | 37 / 60 | 61.67% | 0.3556%
| RIVERUSDT | LONG | 2026-12-18 07:38 | 37 | 20 | 3 | 37 / 60 | 61.67% | -0.8621%
| AKEUSDT | LONG | 2026-12-18 16:07 | 37 | 23 | 0 | 37 / 60 | 61.67% | 3.3032%
| PIEVERSEUSDT | LONG | 2026-12-18 08:01 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.8881%
| EVAAUSDT | LONG | 2026-12-18 12:01 | 37 | 19 | 4 | 37 / 60 | 61.67% | 4.782%
| BANUSDT | SHORT | 2026-12-18 10:45 | 21 | 37 | 2 | 37 / 60 | 61.67% | 3.4946%
| PIUSDT | LONG | 2026-12-18 14:19 | 37 | 22 | 1 | 37 / 60 | 61.67% | 2.1784%
| NMRUSDT | LONG | 2026-12-18 08:06 | 37 | 21 | 2 | 37 / 60 | 61.67% | 0.6319%
| FFUSDT | LONG | 2026-12-18 15:07 | 37 | 20 | 3 | 37 / 60 | 61.67% | 9.516%
| PROSUSDT | LONG | 2026-12-18 16:02 | 37 | 19 | 4 | 37 / 60 | 61.67% | 4.797%
| SKYAIUSDT | LONG | 2026-12-18 15:08 | 37 | 18 | 5 | 37 / 60 | 61.67% | 6.4535%
| BIGTIMEUSDT | LONG | 2026-12-15 00:01 | 36 | 21 | 3 | 36 / 60 | 60.0% | 7.4016%
| ZAMAUSDT | LONG | 2026-12-15 08:25 | 36 | 20 | 4 | 36 / 60 | 60.0% | -0.6491%
| BTCUSDT | SHORT | 2026-12-16 13:40 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.61%
| ETHUSDT | SHORT | 2026-12-16 13:40 | 23 | 36 | 1 | 36 / 60 | 60.0% | 1.8253%
| SOLUSDT | SHORT | 2026-12-16 05:55 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.8159%
| SOLUSDT | SHORT | 2026-12-16 13:40 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.5511%
| ZECUSDT | SHORT | 2026-12-16 08:08 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.5418%
| POWERUSDT | LONG | 2026-12-16 00:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.8837%
| POWERUSDT | LONG | 2026-12-16 04:13 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.4735%
| BTWUSDT | SHORT | 2026-12-16 12:46 | 24 | 36 | 0 | 36 / 60 | 60.0% | 6.0667%
| APTUSDT | SHORT | 2026-12-16 06:16 | 18 | 36 | 6 | 36 / 60 | 60.0% | 1.0335%
| ARBUSDT | LONG | 2026-12-16 01:52 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.2921%
| FFUSDT | LONG | 2026-12-16 15:37 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.0478%
| IDOLUSDT | SHORT | 2026-12-16 08:57 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.3137%
| XMRUSDT | SHORT | 2026-12-16 15:30 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.9158%
| TAIKOUSDT | LONG | 2026-12-16 02:41 | 36 | 22 | 2 | 36 / 60 | 60.0% | 2.5695%
| BTCUSDT | LONG | 2026-12-17 16:26 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.3945%
| ZECUSDT | LONG | 2026-12-16 18:38 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.5246%
| HYPEUSDT | LONG | 2026-12-17 01:37 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.4609%
| POWERUSDT | LONG | 2026-12-17 09:04 | 36 | 24 | 0 | 36 / 60 | 60.0% | 9.828%
| NEARUSDT | LONG | 2026-12-17 03:37 | 36 | 22 | 2 | 36 / 60 | 60.0% | 0.5021%
| FARTCOINUSDT | LONG | 2026-12-17 13:11 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.0525%
| BASEDUSDT | SHORT | 2026-12-16 20:32 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.1642%
| AAVEUSDT | LONG | 2026-12-16 23:42 | 36 | 21 | 3 | 36 / 60 | 60.0% | 2.1289%
| AAVEUSDT | LONG | 2026-12-17 05:38 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.0404%
| PIEVERSEUSDT | SHORT | 2026-12-17 11:22 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.6393%
| FILUSDT | LONG | 2026-12-17 16:04 | 36 | 23 | 1 | 36 / 60 | 60.0% | 7.7968%
| BLESSUSDT | SHORT | 2026-12-17 06:22 | 21 | 36 | 3 | 36 / 60 | 60.0% | 6.1074%
| XMRUSDT | SHORT | 2026-12-16 21:14 | 22 | 36 | 2 | 36 / 60 | 60.0% | 1.4136%
| XMRUSDT | SHORT | 2026-12-17 04:55 | 22 | 36 | 2 | 36 / 60 | 60.0% | 0.7442%
| AKEUSDT | LONG | 2026-12-17 15:55 | 36 | 24 | 0 | 36 / 60 | 60.0% | 5.5187%
| IDOLUSDT | LONG | 2026-12-17 12:40 | 36 | 19 | 5 | 36 / 60 | 60.0% | 4.3026%
| BTCUSDT | LONG | 2026-12-18 06:01 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.0439%
| ETHUSDT | SHORT | 2026-12-17 23:14 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.7664%
| HYPEUSDT | SHORT | 2026-12-18 02:16 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.6181%
| OUSDT | LONG | 2026-12-17 19:13 | 36 | 24 | 0 | 36 / 60 | 60.0% | 11.4693%
| LISTAUSDT | LONG | 2026-12-18 10:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.9988%
| LISTAUSDT | LONG | 2026-12-18 16:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | -2.4998%
| ENAUSDT | SHORT | 2026-12-18 09:07 | 23 | 36 | 1 | 36 / 60 | 60.0% | 1.4449%
| FRAXUSDT | LONG | 2026-12-18 03:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.4235%
| NEARUSDT | SHORT | 2026-12-18 13:16 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4616%
| SIRENUSDT | LONG | 2026-12-17 21:26 | 36 | 19 | 5 | 36 / 60 | 60.0% | 7.4038%
| BCHUSDT | SHORT | 2026-12-18 12:50 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.1317%
| PONSUSDT | SHORT | 2026-12-17 19:48 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.2094%
| PONSUSDT | SHORT | 2026-12-17 23:00 | 21 | 36 | 3 | 36 / 60 | 60.0% | 3.9275%
| PONSUSDT | SHORT | 2026-12-18 05:56 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.0102%
| XMRUSDT | LONG | 2026-12-18 15:49 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.734%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 23 | GREEN | 8 | No |
| 1000BONKUSDT | 59 | RED | 11 | No |
| 1000SATSUSDT | 43 | GREEN | 13 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 59 | RED | 33 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 59 | RED | 19 | No |
| AEONUSDT | 32 | RED | 25 | No |
| AEROUSDT | 59 | GREEN | 16 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 59 | GREEN | 29 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 59 | GREEN | 33 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 59 | GREEN | 29 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 50 | GREEN | 19 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 45 | GREEN | 23 | No |
| APTUSDT | 59 | GREEN | 31 | No |
| ARBUSDT | 59 | GREEN | 32 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 59 | RED | 13 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 20 | RED | 18 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 53 | GREEN | 7 | No |
| ARXUSDT | 49 | RED | 33 | No |
| ASTERUSDT | 59 | GREEN | 12 | No |
| ATOMUSDT | 59 | GREEN | 12 | No |
| ATUSDT | 37 | GREEN | 18 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 59 | RED | 27 | No |
| AVNTUSDT | 6 | GREEN | 12 | No |
| AWEUSDT | 7 | GREEN | 8 | No |
| AXISUSDT | 32 | GREEN | 27 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 25 | GREEN | 12 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 38 | GREEN | 14 | No |
| BANUSDT | 33 | GREEN | 17 | No |
| BARDUSDT | 36 | GREEN | 11 | No |
| BASEDUSDT | 23 | GREEN | 23 | No |
| BATUSDT | 31 | GREEN | 21 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 59 | RED | 32 | No |
| BEAMUSDT | 52 | GREEN | 15 | No |
| BEATUSDT | 57 | GREEN | 33 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 59 | GREEN | 8 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 37 | GREEN | 15 | No |
| BIOUSDT | 20 | GREEN | 16 | No |
| BIRBUSDT | 38 | RED | 8 | No |
| BLESSUSDT | 59 | RED | 32 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 59 | GREEN | 30 | No |
| BOMEUSDT | 32 | GREEN | 31 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 43 | RED | 24 | No |
| BSBUSDT | 47 | GREEN | 25 | No |
| BSVUSDT | 26 | GREEN | 1 | No |
| BTCUSDT | 59 | GREEN | 31 | Yes |
| BTWUSDT | 59 | RED | 32 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 40 | GREEN | 27 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 53 | GREEN | 14 | No |
| CFXUSDT | 36 | GREEN | 15 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 57 | GREEN | 25 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 47 | RED | 19 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 34 | RED | 8 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 36 | GREEN | 12 | No |
| COOKIEUSDT | 17 | GREEN | 3 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 50 | GREEN | 26 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 24 | RED | 4 | No |
| CRVUSDT | 59 | GREEN | 16 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 59 | RED | 11 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 6 | GREEN | 6 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 39 | GREEN | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 54 | GREEN | 13 | No |
| DATAUSDT | 18 | GREEN | 6 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 38 | GREEN | 6 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 59 | RED | 28 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 59 | GREEN | 8 | No |
| DYMUSDT | 23 | GREEN | 12 | No |
| EDGEUSDT | 32 | GREEN | 25 | No |
| EGLDUSDT | 32 | GREEN | 30 | No |
| EIGENUSDT | 42 | RED | 24 | No |
| ELICEUSDT | 29 | RED | 6 | No |
| ELSAUSDT | 57 | GREEN | 24 | Yes |
| ENAUSDT | 59 | RED | 30 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 54 | GREEN | 14 | No |
| ERAUSDT | 49 | RED | 24 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 59 | RED | 18 | No |
| ETHFIUSDT | 59 | RED | 14 | No |
| ETHUSDT | 59 | RED | 31 | No |
| EULUSDT | 41 | GREEN | 7 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 59 | GREEN | 34 | No |
| FARTCOINUSDT | 59 | GREEN | 28 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 59 | RED | 18 | No |
| FFUSDT | 52 | GREEN | 30 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 47 | RED | 31 | No |
| FILUSDT | 59 | GREEN | 29 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 54 | RED | 24 | No |
| FLUIDUSDT | 13 | RED | 5 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 4 | GREEN | 8 | No |
| FRAXUSDT | 16 | GREEN | 30 | No |
| GALAUSDT | 59 | GREEN | 15 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 11 | GREEN | 12 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 29 | RED | 4 | No |
| GRAMUSDT | 59 | GREEN | 22 | No |
| GRASSUSDT | 59 | GREEN | 24 | No |
| GRIFFAINUSDT | 6 | GREEN | 5 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 55 | GREEN | 9 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 54 | GREEN | 9 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 59 | RED | 27 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 59 | GREEN | 32 | No |
| ICNTUSDT | 59 | RED | 31 | No |
| ICPUSDT | 59 | GREEN | 18 | No |
| IDOLUSDT | 59 | GREEN | 21 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 15 | GREEN | 12 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 59 | GREEN | 32 | Yes |
| INJUSDT | 59 | GREEN | 27 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 19 | GREEN | 14 | No |
| IOTXUSDT | 28 | RED | 14 | No |
| IOUSDT | 6 | GREEN | 10 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 33 | GREEN | 9 | No |
| JCTUSDT | 53 | GREEN | 13 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 25 | GREEN | 8 | No |
| JTOUSDT | 58 | GREEN | 23 | No |
| JUPUSDT | 59 | RED | 16 | No |
| KAIAUSDT | 35 | RED | 12 | No |
| KAITOUSDT | 58 | GREEN | 16 | No |
| KASUSDT | 59 | GREEN | 12 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 38 | GREEN | 11 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 49 | GREEN | 26 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 59 | GREEN | 28 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 59 | RED | 11 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 59 | RED | 30 | No |
| LISTAUSDT | 30 | GREEN | 32 | No |
| LITUSDT | 59 | GREEN | 24 | No |
| LPTUSDT | 26 | GREEN | 6 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 46 | RED | 13 | No |
| LTCUSDT | 59 | GREEN | 30 | No |
| LUMIAUSDT | 20 | GREEN | 18 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 52 | RED | 13 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 43 | GREEN | 19 | No |
| MARSCOINUSDT | 59 | GREEN | 28 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 42 | RED | 15 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 39 | GREEN | 19 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 46 | GREEN | 21 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 19 | RED | 11 | No |
| MMTUSDT | 59 | GREEN | 35 | No |
| MONUSDT | 59 | GREEN | 29 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 55 | GREEN | 10 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 55 | GREEN | 10 | No |
| MUSDT | 41 | GREEN | 11 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 48 | RED | 14 | No |
| NEARUSDT | 59 | RED | 31 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 44 | GREEN | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 55 | RED | 8 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 27 | GREEN | 26 | No |
| NOTUSDT | 15 | GREEN | 36 | No |
| NTSKUSDT | 14 | RED | 8 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 13 | GREEN | 8 | No |
| ONDOUSDT | 59 | GREEN | 27 | No |
| ONEUSDT | 31 | GREEN | 33 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 53 | GREEN | 2 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 59 | GREEN | 15 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 49 | GREEN | 15 | No |
| OUSDT | 50 | GREEN | 33 | Yes |
| PARTIUSDT | 34 | GREEN | 12 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 56 | GREEN | 19 | No |
| PENGUUSDT | 59 | RED | 21 | No |
| PEOPLEUSDT | 41 | GREEN | 21 | No |
| PEPEUSDT | 59 | GREEN | 33 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 59 | RED | 34 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 59 | RED | 21 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 46 | GREEN | 16 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 56 | GREEN | 14 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 59 | RED | 31 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 57 | GREEN | 32 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 56 | GREEN | 33 | No |
| PROSUSDT | 45 | RED | 25 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 59 | GREEN | 33 | No |
| PYTHUSDT | 59 | GREEN | 20 | No |
| QNTUSDT | 59 | GREEN | 28 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 49 | RED | 18 | No |
| RAYUSDT | 59 | GREEN | 16 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 16 | GREEN | 5 | No |
| RENDERUSDT | 59 | RED | 28 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 29 | GREEN | 26 | No |
| REZUSDT | 10 | GREEN | 10 | No |
| RIVERUSDT | 59 | GREEN | 28 | No |
| ROBOUSDT | 15 | GREEN | 16 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 52 | GREEN | 13 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 59 | RED | 26 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 44 | GREEN | 16 | No |
| SEIUSDT | 59 | RED | 12 | No |
| SENTUSDT | 46 | GREEN | 25 | No |
| SHELLUSDT | 30 | GREEN | 12 | No |
| SHIBUSDT | 59 | GREEN | 18 | No |
| SIRENUSDT | 34 | GREEN | 30 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 6 | RED | 15 | No |
| SKYAIUSDT | 59 | GREEN | 30 | No |
| SKYUSDT | 49 | RED | 21 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 59 | GREEN | 34 | No |
| SOMIUSDT | 22 | RED | 6 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 29 | GREEN | 29 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 46 | RED | 27 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 46 | GREEN | 25 | No |
| STRKUSDT | 59 | GREEN | 37 | No |
| STXUSDT | 59 | GREEN | 23 | No |
| SUIUSDT | 59 | RED | 30 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 43 | GREEN | 33 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 41 | RED | 10 | No |
| TAIKOUSDT | 20 | GREEN | 17 | No |
| TAOUSDT | 59 | RED | 32 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 59 | RED | 18 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 39 | GREEN | 17 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 59 | GREEN | 30 | No |
| TRUSTUSDT | 30 | GREEN | 18 | No |
| TRXUSDT | 59 | GREEN | 5 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 55 | GREEN | 22 | No |
| UBUSDT | 49 | RED | 16 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 53 | RED | 18 | No |
| UNIUSDT | 59 | RED | 30 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 25 | RED | 4 | No |
| USELESSUSDT | 59 | GREEN | 26 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 46 | RED | 15 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 59 | GREEN | 16 | No |
| VTHOUSDT | 15 | GREEN | 24 | No |
| VVVUSDT | 59 | RED | 27 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 59 | GREEN | 24 | No |
| WLDUSDT | 59 | GREEN | 30 | No |
| WLFIUSDT | 59 | GREEN | 10 | No |
| WOOUSDT | 37 | RED | 6 | No |
| WUSDT | 30 | GREEN | 15 | No |
| XANUSDT | 34 | GREEN | 6 | No |
| XLMUSDT | 59 | RED | 32 | No |
| XMRUSDT | 59 | GREEN | 30 | No |
| XPINUSDT | 17 | GREEN | 9 | No |
| XPLUSDT | 59 | GREEN | 27 | No |
| XRPUSDT | 59 | RED | 32 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 38 | GREEN | 20 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 59 | GREEN | 30 | No |
| ZENUSDT | 48 | RED | 15 | No |
| ZESTUSDT | 27 | GREEN | 17 | No |
| ZETAUSDT | 47 | RED | 24 | No |
| ZILUSDT | 6 | GREEN | 30 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 52 | GREEN | 10 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 59 | RED | 19 | No |
| 牛来USDT | 55 | RED | 13 | No |
| 龙虾USDT | 59 | GREEN | 9 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4544 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 17 | 1502 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 8331; negative outcomes: 15911; flat: 0
- Win rate among scored outcomes: 34.4%
- Gross positive outcomes: 27602.405938 USDT
- Gross negative outcomes: 62262.922706 USDT
- Total estimated net after trading fees: -34660.516768 USDT
- Profit factor (gross gains / gross losses): 0.443
- Average winning outcome: 3.313216 USDT
- Average losing outcome: -3.913200 USDT
- Mean estimated net result: -25.21 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2390 | 700 | 1690 | -43.44 |
| breakout | 3996 | 1434 | 2562 | -17.10 |
| ema_volume | 17856 | 6197 | 11659 | -24.59 |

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
