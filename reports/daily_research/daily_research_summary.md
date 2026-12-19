# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-18T18:05:40.953899+00:00
- Session ended UTC: not recorded
- Collector cycles: 136
- Distinct symbols observed: 219
- Current Bitget turnover-watchlist contracts: 120
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2575
- Watch-only RSI conditions (no entry): 3987
- Two-snapshot order-book shadow outcomes: 23438
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 13865
- Checks meeting 40+ same-colour candles: 13

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 808
- Breakout-based trend starts found: 12675 (LONG: 6752; SHORT: 5923)
- Average direction-matching candle share in first hour: 28.1%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 808
- Complete trend events with early-window measurements: 12675

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12675 | 42.4% | 6017/12675 (47.5%) | -0.0086% |
| 10 | 12675 | 34.7% | 6115/12675 (48.2%) | 0.0004% |
| 15 | 12675 | 32.3% | 6037/12675 (47.6%) | -0.0049% |
| 20 | 12675 | 31.0% | 6028/12675 (47.6%) | -0.0064% |
| 30 | 12675 | 29.5% | 6098/12675 (48.1%) | -0.0109% |
| 60 | 12675 | 28.1% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 45
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| KITEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.539% | 0.539% | 0.7909% | 5.499x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PYTHUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7935% | 0.9584% | 1.9099% | 0.61x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| IOUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6536% | 0.3911% | 0.4153% | 5.17x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5043% | 0.8073% | 0.3475% | 6.603x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NEARUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6412% | 0.6577% | 0.6791% | 1.877x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8873% | 1.3566% | 0.9967% | 1.224x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BCHUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.5112% | 0.6737% | 0.5989% | 0.318x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6724% | 1.1917% | 1.7067% | 1.952x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FFUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6566% | 1.6253% | 1.4611% | 1.5x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4346% | -0.8654% | -1.514% | 3.423x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| ZROUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.9731% | 1.316% | 1.5862% | 6.076x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4981% | 0.5607% | -0.2762% | 6.735x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| JUPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4392% | 0.3413% | 0.2661% | 0.1x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| UNITASUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -2.82% | -4.2735% | 1.698% | 3.825x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SOONUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3179% | -0.3179% | -0.1821% | 5.149x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| SUIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4106% | 0.3776% | -0.1988% | 0.674x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| POWERUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.6353% | -2.3269% | -2.6013% | 3.257x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| PIEVERSEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5214% | -0.2483% | -0.2202% | 0.601x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| FETUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5587% | 0.7839% | 0.4638% | 3.355x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BASEDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | -0.4152% | -0.2426% | 0.8307% | 3.152x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000BONKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.248% | 0.3476% | 0.341% | 1.594x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYAIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 2.4503% | 3.721% | 3.3266% | 2.9x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ORDIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2151% | 0.5611% | 0.9853% | 2.293x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.2736% | 3.7578% | 3.6672% | 1.891x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7176% | 0.8468% | 0.7536% | 1.719x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4678% | 0.2041% | 0.3504% | 0.222x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| WUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1439% | 0.2882% | 0.3916% | 2.616x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| IDOLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4111% | 0.4111% | 0.3557% | 187.859x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1412% | 0.4451% | 1.5864% | 1.4x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CFGUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6128% | 0.3333% | 0.3166% | 57.179x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| JCTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6944% | 1.6355% | 1.4589% | 2.929x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| DATAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.64% | 0.9631% | 0.9323% | 2.971x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6791% | 0.8541% | 0.5283% | 3.397x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 2.3903% | 3.6464% | 8.0772% | 1.098x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LINKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3393% | 0.3141% | 0.3944% | 2.369x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| UNIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5208% | 0.3164% | -0.176% | 0.583x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| FLOKIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2502% | 0.3129% | 0.2759% | 0.782x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FIGHTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2618% | 0.9971% | 1.0938% | 3.831x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5952% | 0.4545% | 0.6747% | 0.32x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XLMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3983% | 0.2569% | 0.2984% | 1.003x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |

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
| BEATUSDT | LONG | 2026-12-17 20:34 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.5%
| MAGMAUSDT | LONG | 2026-12-15 13:00 | 35 | 22 | 3 | 35 / 60 | 58.33% | -0.1056%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 63 | GREEN | 13 | No |
| 1000SATSUSDT | 48 | GREEN | 10 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 63 | GREEN | 32 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 63 | GREEN | 24 | No |
| AEONUSDT | 36 | RED | 23 | No |
| AEROUSDT | 63 | GREEN | 18 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 63 | RED | 29 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 63 | GREEN | 31 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 63 | GREEN | 30 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 55 | GREEN | 13 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 49 | GREEN | 27 | No |
| APTUSDT | 63 | GREEN | 32 | No |
| ARBUSDT | 63 | GREEN | 30 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 63 | GREEN | 10 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 24 | RED | 17 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 58 | GREEN | 22 | No |
| ARXUSDT | 53 | RED | 32 | No |
| ASTERUSDT | 63 | GREEN | 12 | No |
| ATOMUSDT | 63 | GREEN | 16 | No |
| ATUSDT | 41 | RED | 14 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 63 | GREEN | 29 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 11 | GREEN | 10 | No |
| AXISUSDT | 36 | GREEN | 24 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 29 | GREEN | 9 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 42 | RED | 11 | No |
| BANUSDT | 37 | RED | 17 | No |
| BARDUSDT | 40 | GREEN | 8 | No |
| BASEDUSDT | 27 | GREEN | 21 | No |
| BATUSDT | 36 | RED | 18 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 63 | GREEN | 29 | No |
| BEAMUSDT | 56 | RED | 13 | No |
| BEATUSDT | 61 | GREEN | 29 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 63 | GREEN | 10 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 37 | GREEN | 15 | No |
| BIOUSDT | 24 | RED | 16 | No |
| BIRBUSDT | 42 | RED | 5 | No |
| BLESSUSDT | 63 | RED | 36 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 63 | GREEN | 32 | No |
| BOMEUSDT | 37 | RED | 26 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 47 | GREEN | 22 | No |
| BSBUSDT | 51 | RED | 19 | No |
| BSVUSDT | 30 | GREEN | 1 | No |
| BTCUSDT | 63 | GREEN | 30 | Yes |
| BTWUSDT | 63 | GREEN | 32 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 44 | RED | 27 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 57 | GREEN | 10 | No |
| CFXUSDT | 40 | GREEN | 17 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 61 | GREEN | 20 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 51 | RED | 15 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 34 | RED | 8 | No |
| COAIUSDT | 20 | RED | 9 | No |
| COMPUSDT | 40 | GREEN | 12 | No |
| COOKIEUSDT | 21 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 54 | GREEN | 22 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 28 | GREEN | 3 | No |
| CRVUSDT | 63 | GREEN | 17 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 63 | GREEN | 9 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 39 | GREEN | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 58 | GREEN | 13 | No |
| DATAUSDT | 23 | RED | 22 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 42 | GREEN | 7 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 63 | GREEN | 32 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 63 | GREEN | 13 | No |
| DYMUSDT | 27 | GREEN | 11 | No |
| EDGEUSDT | 36 | GREEN | 28 | No |
| EGLDUSDT | 36 | GREEN | 31 | No |
| EIGENUSDT | 46 | RED | 24 | No |
| ELICEUSDT | 29 | RED | 6 | No |
| ELSAUSDT | 62 | RED | 11 | Yes |
| ENAUSDT | 63 | GREEN | 32 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 58 | GREEN | 16 | No |
| ERAUSDT | 49 | RED | 24 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 63 | RED | 17 | No |
| ETHFIUSDT | 63 | GREEN | 11 | No |
| ETHUSDT | 63 | GREEN | 33 | No |
| EULUSDT | 41 | GREEN | 7 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 63 | GREEN | 32 | No |
| FARTCOINUSDT | 63 | GREEN | 30 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 63 | GREEN | 16 | No |
| FFUSDT | 56 | GREEN | 29 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 51 | RED | 32 | No |
| FILUSDT | 63 | GREEN | 29 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 58 | RED | 24 | No |
| FLUIDUSDT | 18 | GREEN | 19 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 4 | GREEN | 8 | No |
| FRAXUSDT | 20 | RED | 31 | No |
| GALAUSDT | 63 | GREEN | 21 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 15 | RED | 10 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 29 | RED | 4 | No |
| GRAMUSDT | 63 | GREEN | 22 | No |
| GRASSUSDT | 63 | GREEN | 24 | No |
| GRIFFAINUSDT | 10 | RED | 3 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 59 | GREEN | 5 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 58 | GREEN | 9 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 63 | GREEN | 26 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 63 | GREEN | 34 | No |
| ICNTUSDT | 63 | RED | 29 | No |
| ICPUSDT | 63 | GREEN | 20 | No |
| IDOLUSDT | 63 | GREEN | 19 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 15 | GREEN | 12 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 63 | RED | 30 | Yes |
| INJUSDT | 63 | GREEN | 28 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 23 | GREEN | 16 | No |
| IOTXUSDT | 32 | RED | 12 | No |
| IOUSDT | 10 | GREEN | 9 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 37 | GREEN | 8 | No |
| JCTUSDT | 58 | GREEN | 22 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 30 | GREEN | 17 | No |
| JTOUSDT | 62 | GREEN | 24 | No |
| JUPUSDT | 63 | GREEN | 15 | No |
| KAIAUSDT | 39 | GREEN | 11 | No |
| KAITOUSDT | 62 | GREEN | 12 | No |
| KASUSDT | 63 | GREEN | 15 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 42 | GREEN | 11 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 53 | RED | 24 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 63 | GREEN | 26 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 63 | RED | 9 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 63 | GREEN | 30 | No |
| LISTAUSDT | 34 | GREEN | 34 | No |
| LITUSDT | 63 | RED | 24 | No |
| LPTUSDT | 26 | GREEN | 6 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 50 | GREEN | 11 | No |
| LTCUSDT | 63 | GREEN | 25 | No |
| LUMIAUSDT | 24 | GREEN | 18 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 52 | RED | 13 | No |
| MANTAUSDT | 9 | GREEN | 3 | No |
| MANTRAUSDT | 47 | GREEN | 20 | No |
| MARSCOINUSDT | 63 | GREEN | 28 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 47 | RED | 12 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 43 | GREEN | 23 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 50 | GREEN | 28 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 17 | GREEN | 14 | No |
| MIRAUSDT | 23 | RED | 9 | No |
| MMTUSDT | 63 | GREEN | 35 | No |
| MONUSDT | 63 | RED | 26 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 59 | GREEN | 10 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 59 | GREEN | 11 | No |
| MUSDT | 43 | GREEN | 9 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 52 | GREEN | 18 | No |
| NEARUSDT | 63 | GREEN | 30 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 48 | GREEN | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 59 | GREEN | 7 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 31 | GREEN | 23 | No |
| NOTUSDT | 19 | GREEN | 32 | No |
| NTSKUSDT | 18 | RED | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 13 | GREEN | 8 | No |
| ONDOUSDT | 63 | GREEN | 29 | No |
| ONEUSDT | 35 | GREEN | 32 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 57 | GREEN | 7 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 63 | GREEN | 16 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 53 | GREEN | 19 | No |
| OUSDT | 54 | GREEN | 34 | Yes |
| PARTIUSDT | 38 | GREEN | 10 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 60 | GREEN | 18 | No |
| PENGUUSDT | 63 | GREEN | 18 | No |
| PEOPLEUSDT | 46 | RED | 13 | No |
| PEPEUSDT | 63 | GREEN | 30 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 63 | RED | 31 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 63 | GREEN | 19 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 50 | GREEN | 16 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 60 | GREEN | 10 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 63 | GREEN | 31 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 61 | GREEN | 34 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 60 | GREEN | 26 | No |
| PROSUSDT | 49 | GREEN | 25 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 63 | GREEN | 33 | No |
| PYTHUSDT | 63 | GREEN | 17 | No |
| QNTUSDT | 63 | GREEN | 24 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 49 | RED | 18 | No |
| RAYUSDT | 63 | GREEN | 16 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 20 | GREEN | 8 | No |
| RENDERUSDT | 63 | GREEN | 23 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 33 | GREEN | 23 | No |
| REZUSDT | 10 | GREEN | 10 | No |
| RIVERUSDT | 63 | RED | 29 | No |
| ROBOUSDT | 15 | GREEN | 16 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 56 | RED | 12 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 63 | GREEN | 25 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 48 | GREEN | 23 | No |
| SEIUSDT | 63 | GREEN | 14 | No |
| SENTUSDT | 50 | GREEN | 21 | No |
| SHELLUSDT | 34 | GREEN | 14 | No |
| SHIBUSDT | 63 | GREEN | 18 | No |
| SIRENUSDT | 38 | GREEN | 32 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 10 | GREEN | 11 | No |
| SKYAIUSDT | 63 | GREEN | 27 | No |
| SKYUSDT | 53 | RED | 16 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 63 | GREEN | 33 | No |
| SOMIUSDT | 26 | RED | 5 | No |
| SONICUSDT | 9 | RED | 8 | No |
| SOONUSDT | 33 | GREEN | 29 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 46 | RED | 27 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 51 | RED | 11 | No |
| STRKUSDT | 63 | GREEN | 35 | No |
| STXUSDT | 63 | GREEN | 21 | No |
| SUIUSDT | 63 | RED | 30 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 47 | GREEN | 32 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 45 | RED | 10 | No |
| TAIKOUSDT | 24 | GREEN | 16 | No |
| TAOUSDT | 63 | GREEN | 30 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 63 | GREEN | 15 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 39 | GREEN | 17 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 63 | GREEN | 28 | No |
| TRUSTUSDT | 34 | RED | 14 | No |
| TRXUSDT | 63 | GREEN | 8 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 59 | GREEN | 23 | No |
| UBUSDT | 53 | RED | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 57 | GREEN | 19 | No |
| UNIUSDT | 63 | GREEN | 28 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 29 | RED | 3 | No |
| USELESSUSDT | 63 | GREEN | 25 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 51 | RED | 6 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 20 | RED | 14 | No |
| VIRTUALUSDT | 63 | GREEN | 20 | No |
| VTHOUSDT | 15 | GREEN | 24 | No |
| VVVUSDT | 63 | RED | 26 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 63 | GREEN | 24 | No |
| WLDUSDT | 63 | GREEN | 29 | No |
| WLFIUSDT | 63 | GREEN | 12 | No |
| WOOUSDT | 41 | GREEN | 5 | No |
| WUSDT | 34 | GREEN | 16 | No |
| XANUSDT | 38 | GREEN | 4 | No |
| XLMUSDT | 63 | RED | 29 | No |
| XMRUSDT | 63 | GREEN | 31 | No |
| XPINUSDT | 21 | GREEN | 12 | No |
| XPLUSDT | 63 | GREEN | 26 | No |
| XRPUSDT | 63 | GREEN | 28 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 42 | GREEN | 22 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 63 | RED | 32 | No |
| ZENUSDT | 52 | GREEN | 16 | No |
| ZESTUSDT | 27 | GREEN | 17 | No |
| ZETAUSDT | 51 | GREEN | 23 | No |
| ZILUSDT | 10 | GREEN | 29 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 56 | GREEN | 9 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 63 | GREEN | 17 | No |
| 牛来USDT | 59 | RED | 13 | No |
| 龙虾USDT | 63 | GREEN | 8 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4941 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 17 | 1700 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7260; negative outcomes: 16178; flat: 0
- Win rate among scored outcomes: 31.0%
- Gross positive outcomes: 24657.007719 USDT
- Gross negative outcomes: 52463.047886 USDT
- Total estimated net after trading fees: -27806.040167 USDT
- Profit factor (gross gains / gross losses): 0.470
- Average winning outcome: 3.396282 USDT
- Average losing outcome: -3.242864 USDT
- Mean estimated net result: -20.57 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2148 | 404 | 1744 | -43.28 |
| breakout | 4872 | 1848 | 3024 | -8.52 |
| ema_volume | 16418 | 5008 | 11410 | -21.17 |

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
