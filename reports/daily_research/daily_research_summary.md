# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-18T18:05:40.953899+00:00
- Session ended UTC: not recorded
- Collector cycles: 4
- Distinct symbols observed: 217
- Current Bitget turnover-watchlist contracts: 120
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2610
- Watch-only RSI conditions (no entry): 3383
- Two-snapshot order-book shadow outcomes: 24007
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 13558
- Checks meeting 40+ same-colour candles: 13

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 808
- Breakout-based trend starts found: 12672 (LONG: 6719; SHORT: 5953)
- Average direction-matching candle share in first hour: 28.4%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 808
- Complete trend events with early-window measurements: 12672

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12672 | 42.6% | 6000/12672 (47.3%) | -0.0122% |
| 10 | 12672 | 35.0% | 6101/12672 (48.1%) | -0.0027% |
| 15 | 12672 | 32.6% | 6020/12672 (47.5%) | -0.0083% |
| 20 | 12672 | 31.3% | 6018/12672 (47.5%) | -0.0090% |
| 30 | 12672 | 29.8% | 6091/12672 (48.1%) | -0.0141% |
| 60 | 12672 | 28.4% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 25
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| SAPIENUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.9594% | 1.2531% | 3.21% | 2.977x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MMTUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.7055% | 10.228% | 8.2779% | 0.92x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| METUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6828% | 1.1222% | 1.9679% | 5.982x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8227% | 0.4043% | -0.2311% | 0.391x | 5/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| FFUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.27% | -1.1155% | -1.1639% | 0.232x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| SYNUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3271% | 1.483% | 1.3006% | 2.494x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| KASUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5464% | 0.3636% | 0.2633% | 3.426x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SANDUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | 0.3078% | 0.4452% | 0.4796% | 2.43x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4409% | 0.5618% | -0.0735% | 1.289x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| LUMIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.378% | 0.8178% | 0.0959% | 2.255x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XPINUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2499% | 0.6551% | 0.8111% | 2.632x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| UNITASUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5747% | 1.1561% | 2.3568% | 1.573x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.53% | 0.708% | 0.1376% | 5.037x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ONEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.0777% | 4.322% | 9.2431% | 3.473x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| AVNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2294% | 0.2471% | 0.7939% | 10.487x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2807% | 0.2888% | 0.4336% | 2.309x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2873% | 0.2873% | 0.4661% | 3.194x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.0005% | -1.4725% | -1.6092% | 3.154x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| LINKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.259% | 0.1941% | 0.547% | 2.023x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| UNIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2661% | 0.2176% | 0.1664% | 2.977x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6705% | 0.5557% | 0.3037% | 3.993x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BANKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2538% | 0.3387% | 0.4224% | 4.156x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1538% | -0.3499% | 0.3661% | 11.049x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SHIBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2799% | 0.3735% | 0.2161% | 0.014x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| STXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.9875% | 0.9875% | -0.0828% | 1.619x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ORDIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3935% | 0.9231% | 0.6666% | 4.153x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ENSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2996% | 0.3664% | 0.1904% | 1.92x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1209% | -0.4817% | -1.8393% | 0.655x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| CRVUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3044% | 0.2281% | 0.4207% | 0.115x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETCUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0626% | 0.1463% | -0.0174% | 1.8x | 2/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| JTOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2584% | 0.3881% | 0.0118% | 11.841x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LSKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3192% | 0.4796% | 0.3367% | 0.195x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| VIRTUALUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4539% | 0.9474% | 0.6663% | 0.339x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GENIUSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1807% | -1.3296% | -0.265% | 0.183x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ARKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1548% | -0.1548% | -0.3095% | 1.61x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| KITEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3711% | 0.6356% | 0.4444% | 0.654x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2869% | 0.431% | -0.2729% | 29.13x | 1/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| KAITOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4444% | 0.3552% | 0.3365% | 0.645x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000BONKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3079% | 0.4625% | 0.2808% | 0.106x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| NIGHTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.384% | 0.3248% | 0.3713% | 0.589x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000BONKUSDT | 62 | GREEN | 13 | No |
| 1000SATSUSDT | 43 | GREEN | 13 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 62 | GREEN | 31 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 62 | GREEN | 23 | No |
| AEONUSDT | 35 | RED | 24 | No |
| AEROUSDT | 62 | GREEN | 18 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 62 | GREEN | 29 | No |
| AKTUSDT | 10 | GREEN | 11 | No |
| ALGOUSDT | 62 | GREEN | 31 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 62 | GREEN | 30 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 50 | GREEN | 19 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 48 | GREEN | 27 | No |
| APTUSDT | 62 | GREEN | 33 | No |
| ARBUSDT | 62 | GREEN | 33 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 62 | GREEN | 11 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 23 | RED | 16 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 53 | GREEN | 7 | No |
| ARXUSDT | 52 | RED | 34 | No |
| ASTERUSDT | 62 | GREEN | 12 | No |
| ATOMUSDT | 62 | GREEN | 16 | No |
| ATUSDT | 40 | GREEN | 14 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 62 | GREEN | 31 | No |
| AVNTUSDT | 9 | GREEN | 12 | No |
| AWEUSDT | 10 | GREEN | 10 | No |
| AXISUSDT | 35 | GREEN | 25 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 28 | GREEN | 10 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 41 | GREEN | 10 | No |
| BANUSDT | 36 | GREEN | 17 | No |
| BARDUSDT | 39 | GREEN | 8 | No |
| BASEDUSDT | 26 | RED | 20 | No |
| BATUSDT | 31 | GREEN | 21 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 62 | RED | 30 | No |
| BEAMUSDT | 55 | RED | 13 | No |
| BEATUSDT | 60 | GREEN | 30 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 62 | GREEN | 10 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 37 | GREEN | 15 | No |
| BIOUSDT | 23 | RED | 16 | No |
| BIRBUSDT | 41 | RED | 6 | No |
| BLESSUSDT | 62 | RED | 36 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 62 | GREEN | 32 | No |
| BOMEUSDT | 32 | GREEN | 31 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 46 | GREEN | 23 | No |
| BSBUSDT | 50 | GREEN | 21 | No |
| BSVUSDT | 29 | GREEN | 1 | No |
| BTCUSDT | 62 | GREEN | 31 | Yes |
| BTWUSDT | 62 | GREEN | 30 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 43 | RED | 27 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 56 | GREEN | 12 | No |
| CFXUSDT | 39 | GREEN | 17 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 60 | GREEN | 21 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 50 | RED | 16 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 34 | RED | 8 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 39 | GREEN | 14 | No |
| COOKIEUSDT | 20 | GREEN | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 53 | GREEN | 23 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 27 | RED | 3 | No |
| CRVUSDT | 62 | GREEN | 17 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 62 | GREEN | 10 | No |
| CUSDT | 4 | RED | 14 | No |
| CVCUSDT | 9 | GREEN | 4 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 39 | GREEN | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 57 | GREEN | 14 | No |
| DATAUSDT | 18 | GREEN | 6 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 41 | GREEN | 7 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 62 | GREEN | 31 | No |
| DOGSUSDT | 20 | GREEN | 11 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 62 | GREEN | 11 | No |
| DYMUSDT | 26 | GREEN | 11 | No |
| EDGEUSDT | 35 | GREEN | 29 | No |
| EGLDUSDT | 35 | GREEN | 30 | No |
| EIGENUSDT | 45 | RED | 24 | No |
| ELICEUSDT | 29 | RED | 6 | No |
| ELSAUSDT | 57 | GREEN | 24 | Yes |
| ENAUSDT | 62 | GREEN | 33 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 57 | GREEN | 16 | No |
| ERAUSDT | 49 | RED | 24 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 62 | GREEN | 17 | No |
| ETHFIUSDT | 62 | GREEN | 13 | No |
| ETHUSDT | 62 | GREEN | 33 | No |
| EULUSDT | 41 | GREEN | 7 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 62 | GREEN | 32 | No |
| FARTCOINUSDT | 62 | GREEN | 31 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 62 | GREEN | 17 | No |
| FFUSDT | 55 | GREEN | 29 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 50 | RED | 31 | No |
| FILUSDT | 62 | GREEN | 30 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 57 | RED | 24 | No |
| FLUIDUSDT | 13 | RED | 5 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 33 | RED | 21 | No |
| FORMUSDT | 4 | GREEN | 8 | No |
| FRAXUSDT | 19 | GREEN | 30 | No |
| GALAUSDT | 62 | GREEN | 20 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 14 | RED | 10 | No |
| GIGGLEUSDT | 24 | RED | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 29 | RED | 4 | No |
| GRAMUSDT | 62 | GREEN | 23 | No |
| GRASSUSDT | 62 | GREEN | 26 | No |
| GRIFFAINUSDT | 9 | GREEN | 3 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 58 | GREEN | 5 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 57 | GREEN | 8 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 62 | GREEN | 27 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 47 | GREEN | 15 | No |
| HYPEUSDT | 62 | GREEN | 33 | No |
| ICNTUSDT | 62 | RED | 31 | No |
| ICPUSDT | 62 | GREEN | 20 | No |
| IDOLUSDT | 62 | GREEN | 19 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 15 | GREEN | 12 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 62 | RED | 30 | Yes |
| INJUSDT | 62 | GREEN | 30 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 22 | RED | 16 | No |
| IOTXUSDT | 31 | RED | 11 | No |
| IOUSDT | 9 | GREEN | 8 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 36 | GREEN | 7 | No |
| JCTUSDT | 53 | GREEN | 13 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 25 | GREEN | 6 | No |
| JSTUSDT | 25 | GREEN | 8 | No |
| JTOUSDT | 61 | GREEN | 26 | No |
| JUPUSDT | 62 | GREEN | 16 | No |
| KAIAUSDT | 38 | RED | 11 | No |
| KAITOUSDT | 61 | GREEN | 15 | No |
| KASUSDT | 62 | GREEN | 14 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 41 | GREEN | 11 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 52 | GREEN | 24 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 62 | GREEN | 27 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 62 | RED | 9 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 62 | GREEN | 30 | No |
| LISTAUSDT | 33 | GREEN | 32 | No |
| LITUSDT | 62 | GREEN | 23 | No |
| LPTUSDT | 26 | GREEN | 6 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 49 | GREEN | 10 | No |
| LTCUSDT | 62 | GREEN | 27 | No |
| LUMIAUSDT | 23 | GREEN | 19 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 52 | RED | 13 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 46 | GREEN | 21 | No |
| MARSCOINUSDT | 62 | GREEN | 29 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 42 | RED | 15 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 42 | GREEN | 22 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 49 | GREEN | 25 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 22 | RED | 9 | No |
| MMTUSDT | 62 | GREEN | 37 | No |
| MONUSDT | 62 | GREEN | 24 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 58 | GREEN | 12 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 58 | GREEN | 10 | No |
| MUSDT | 41 | GREEN | 11 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 51 | GREEN | 19 | No |
| NEARUSDT | 62 | GREEN | 31 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 47 | GREEN | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 58 | RED | 8 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 30 | GREEN | 23 | No |
| NOTUSDT | 18 | GREEN | 35 | No |
| NTSKUSDT | 17 | RED | 7 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 13 | GREEN | 8 | No |
| ONDOUSDT | 62 | GREEN | 29 | No |
| ONEUSDT | 34 | GREEN | 35 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 56 | GREEN | 7 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 62 | GREEN | 17 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 52 | GREEN | 19 | No |
| OUSDT | 53 | GREEN | 33 | Yes |
| PARTIUSDT | 37 | GREEN | 8 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 59 | GREEN | 17 | No |
| PENGUUSDT | 62 | GREEN | 19 | No |
| PEOPLEUSDT | 41 | GREEN | 21 | No |
| PEPEUSDT | 62 | GREEN | 32 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 62 | RED | 32 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 62 | GREEN | 20 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 49 | GREEN | 16 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 59 | GREEN | 11 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 62 | GREEN | 30 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 60 | GREEN | 32 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 59 | GREEN | 27 | No |
| PROSUSDT | 48 | GREEN | 27 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 62 | GREEN | 33 | No |
| PYTHUSDT | 62 | GREEN | 19 | No |
| QNTUSDT | 62 | GREEN | 28 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 49 | RED | 18 | No |
| RAYUSDT | 62 | GREEN | 16 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 19 | GREEN | 8 | No |
| RENDERUSDT | 62 | GREEN | 24 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 32 | GREEN | 25 | No |
| REZUSDT | 10 | GREEN | 10 | No |
| RIVERUSDT | 62 | RED | 29 | No |
| ROBOUSDT | 15 | GREEN | 16 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 55 | GREEN | 12 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 62 | GREEN | 27 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 47 | GREEN | 19 | No |
| SEIUSDT | 62 | GREEN | 14 | No |
| SENTUSDT | 49 | GREEN | 22 | No |
| SHELLUSDT | 33 | GREEN | 14 | No |
| SHIBUSDT | 62 | GREEN | 19 | No |
| SIRENUSDT | 37 | GREEN | 34 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 9 | RED | 15 | No |
| SKYAIUSDT | 62 | GREEN | 27 | No |
| SKYUSDT | 52 | RED | 17 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 62 | GREEN | 34 | No |
| SOMIUSDT | 25 | RED | 6 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 32 | GREEN | 27 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 46 | RED | 27 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 46 | GREEN | 25 | No |
| STRKUSDT | 62 | GREEN | 36 | No |
| STXUSDT | 62 | GREEN | 22 | No |
| SUIUSDT | 62 | RED | 30 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 25 | RED | 4 | No |
| SYNUSDT | 46 | GREEN | 32 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 44 | RED | 10 | No |
| TAIKOUSDT | 23 | GREEN | 15 | No |
| TAOUSDT | 62 | GREEN | 31 | No |
| THETAUSDT | 23 | RED | 9 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 62 | GREEN | 15 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 39 | GREEN | 17 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 62 | GREEN | 31 | No |
| TRUSTUSDT | 33 | GREEN | 15 | No |
| TRXUSDT | 62 | GREEN | 7 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 58 | GREEN | 25 | No |
| UBUSDT | 52 | RED | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 56 | GREEN | 19 | No |
| UNIUSDT | 62 | GREEN | 30 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 28 | RED | 4 | No |
| USELESSUSDT | 62 | GREEN | 26 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 46 | RED | 15 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 62 | GREEN | 20 | No |
| VTHOUSDT | 15 | GREEN | 24 | No |
| VVVUSDT | 62 | RED | 27 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 62 | GREEN | 27 | No |
| WLDUSDT | 62 | GREEN | 32 | No |
| WLFIUSDT | 62 | GREEN | 14 | No |
| WOOUSDT | 40 | GREEN | 5 | No |
| WUSDT | 33 | GREEN | 15 | No |
| XANUSDT | 37 | GREEN | 4 | No |
| XLMUSDT | 62 | RED | 28 | No |
| XMRUSDT | 62 | GREEN | 33 | No |
| XPINUSDT | 20 | GREEN | 14 | No |
| XPLUSDT | 62 | GREEN | 28 | No |
| XRPUSDT | 62 | RED | 29 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 41 | GREEN | 22 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 62 | RED | 31 | No |
| ZENUSDT | 51 | GREEN | 17 | No |
| ZESTUSDT | 27 | GREEN | 17 | No |
| ZETAUSDT | 50 | GREEN | 24 | No |
| ZILUSDT | 9 | GREEN | 29 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 55 | GREEN | 10 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 62 | GREEN | 18 | No |
| 牛来USDT | 58 | GREEN | 12 | No |
| 龙虾USDT | 62 | GREEN | 9 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4553 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 17 | 1508 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 8276; negative outcomes: 15731; flat: 0
- Win rate among scored outcomes: 34.5%
- Gross positive outcomes: 27319.077272 USDT
- Gross negative outcomes: 61484.475641 USDT
- Total estimated net after trading fees: -34165.398369 USDT
- Profit factor (gross gains / gross losses): 0.444
- Average winning outcome: 3.301000 USDT
- Average losing outcome: -3.908491 USDT
- Mean estimated net result: -25.08 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2353 | 685 | 1668 | -43.78 |
| breakout | 3969 | 1433 | 2536 | -17.21 |
| ema_volume | 17685 | 6158 | 11527 | -24.36 |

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
