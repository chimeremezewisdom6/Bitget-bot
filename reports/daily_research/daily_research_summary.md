# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-14T05:13:40.182078+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 330
- Current Bitget turnover-watchlist contracts: 115
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2754
- Watch-only RSI conditions (no entry): 4419
- Two-snapshot order-book shadow outcomes: 22827
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 8898
- Checks meeting 40+ same-colour candles: 10

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 810
- Breakout-based trend starts found: 12680 (LONG: 6285; SHORT: 6395)
- Average direction-matching candle share in first hour: 26.3%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 810
- Complete trend events with early-window measurements: 12680

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12680 | 41.0% | 6065/12680 (47.8%) | -0.0129% |
| 10 | 12680 | 33.1% | 6122/12680 (48.3%) | -0.0145% |
| 15 | 12680 | 30.4% | 6138/12680 (48.4%) | -0.0107% |
| 20 | 12680 | 29.0% | 6089/12680 (48.0%) | -0.0153% |
| 30 | 12680 | 27.6% | 6020/12680 (47.5%) | -0.0101% |
| 60 | 12680 | 26.3% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 268
- LONG/SHORT ignition candidates (score at least 4/7): 32
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| MAGMAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3492% | 0.6015% | 0.5634% | 2.645x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PIUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.249% | -1.1728% | 0.2374% | 1.495x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| ACTUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8228% | 0.3058% | 0.5311% | 0.422x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARIAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.7245% | -1.1255% | -0.8022% | 2.525x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| MORPHOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4517% | 0.6156% | 0.6089% | 0.041x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| API3USDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1335% | -0.2001% | -0.0667% | 5.095x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| IDOLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2688% | 0.684% | 0.4689% | 0.296x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| VANAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3591% | 0.2808% | -1.1058% | 3.022x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ALGOUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.391% | -0.5172% | -0.3281% | 0.921x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| XLMUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3556% | -0.3958% | -0.2027% | 0.208x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| POWRUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4535% | -0.3028% | -0.433% | 21.109x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ETCUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1429% | -0.3057% | -0.1257% | 1.387x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| KATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3888% | 0.3888% | -1.5043% | 141.021x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ELSAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.1891% | -2.0727% | -2.5382% | 0.482x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| EULUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6729% | 0.2681% | -0.0047% | 0.308x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| RENDERUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3343% | -0.1582% | 0.5761% | 13.187x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| BANUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7143% | -1.3428% | -1.461% | 0.487x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| XPINUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2013% | -0.1869% | 0.2699% | 0.147x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ZAMAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2223% | 0.8671% | 0.8107% | 0.387x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BTWUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7896% | 1.1674% | 0.2834% | 1.024x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SKYAIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2653% | 1.8024% | 1.3047% | 3.208x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| APTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2933% | -0.5559% | 0.8068% | 0.106x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5434% | -0.3298% | 0.0867% | 0.317x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1007% | 1.1529% | 1.4229% | 2.438x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| HBARUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3509% | -0.3097% | -0.2592% | 0.036x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| INJUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4063% | -0.0611% | 0.2802% | 4.772x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| MOVRUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3622% | -2.7635% | -7.7463% | 2.638x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| QNTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3298% | -0.1694% | -0.1437% | 4.464x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| MANTRAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.5468% | 4.6215% | 9.1944% | 2.429x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CLANKERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.5135% | 0.8593% | 3.9134% | 0.363x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| AUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.7845% | 0.656% | -0.2512% | 3.911x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| DEEPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1037% | 0.2077% | 1.1385% | 1.542x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BLURUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.597% | 0.597% | 0.0202% | 1.864x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5792% | -0.3772% | 0.4236% | 0.008x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BERAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2994% | -0.4484% | -0.6541% | 4.789x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| OPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1587% | 0.1592% | 0.3325% | 9.863x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1224% | 0.2868% | 0.7644% | 9.12x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| SAPIENUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.283% | 1.9175% | 5.703% | 0.555x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| COMPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4417% | -0.3537% | -0.2653% | 74.316x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| CHIPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7411% | -0.7411% | -1.8705% | 50.992x | 0/3 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ACTUSDT | LONG | 2026-12-11 05:03 | 43 | 16 | 1 | 43 / 60 | 71.67% | 6.1173%
| EVAAUSDT | LONG | 2026-12-11 04:31 | 42 | 18 | 0 | 42 / 60 | 70.0% | 37.6629%
| PEPEUSDT | LONG | 2026-12-11 16:54 | 42 | 17 | 1 | 42 / 60 | 70.0% | 3.2304%
| NMRUSDT | LONG | 2026-12-09 14:08 | 41 | 15 | 4 | 41 / 60 | 68.33% | 1.3812%
| INITUSDT | LONG | 2026-12-13 13:39 | 41 | 19 | 0 | 41 / 60 | 68.33% | 18.1201%
| BTWUSDT | SHORT | 2026-12-13 21:09 | 19 | 41 | 0 | 41 / 60 | 68.33% | 3.9293%
| XLMUSDT | SHORT | 2026-12-11 13:29 | 19 | 40 | 1 | 40 / 60 | 66.67% | 1.5224%
| BARDUSDT | LONG | 2026-12-11 08:42 | 40 | 14 | 6 | 40 / 60 | 66.67% | 28.6458%
| DOODUSDT | LONG | 2026-12-12 09:05 | 40 | 18 | 2 | 40 / 60 | 66.67% | 9.2671%
| BTWUSDT | LONG | 2026-12-12 09:30 | 40 | 20 | 0 | 40 / 60 | 66.67% | 10.7805%
| POWERUSDT | LONG | 2026-12-12 10:58 | 40 | 20 | 0 | 40 / 60 | 66.67% | 8.1785%
| DOODUSDT | LONG | 2026-12-12 09:05 | 40 | 18 | 2 | 40 / 60 | 66.67% | 9.2671%
| ARIAUSDT | SHORT | 2026-12-12 17:28 | 17 | 40 | 3 | 40 / 60 | 66.67% | 3.5372%
| INITUSDT | SHORT | 2026-12-14 02:44 | 20 | 40 | 0 | 40 / 60 | 66.67% | 16.2409%
| STRKUSDT | LONG | 2026-12-14 02:07 | 40 | 20 | 0 | 40 / 60 | 66.67% | 4.5535%
| SKYAIUSDT | LONG | 2026-12-13 14:25 | 40 | 19 | 1 | 40 / 60 | 66.67% | 9.5991%
| ACTUSDT | SHORT | 2026-12-11 08:18 | 19 | 39 | 2 | 39 / 60 | 65.0% | 6.5979%
| TNSRUSDT | LONG | 2026-12-13 00:04 | 39 | 18 | 3 | 39 / 60 | 65.0% | 21.2102%
| INITUSDT | LONG | 2026-12-13 11:12 | 39 | 20 | 1 | 39 / 60 | 65.0% | 4.1267%
| BCHUSDT | SHORT | 2026-12-10 08:10 | 20 | 38 | 2 | 38 / 60 | 63.33% | 1.224%
| RIVERUSDT | LONG | 2026-12-11 13:36 | 38 | 20 | 2 | 38 / 60 | 63.33% | 13.8249%
| PROSUSDT | LONG | 2026-12-11 10:50 | 38 | 22 | 0 | 38 / 60 | 63.33% | -2.2158%
| MARSCOINUSDT | LONG | 2026-12-11 10:45 | 38 | 19 | 3 | 38 / 60 | 63.33% | 13.9024%
| ALLOUSDT | LONG | 2026-12-11 10:02 | 38 | 18 | 4 | 38 / 60 | 63.33% | 2.6582%
| ELSAUSDT | LONG | 2026-12-11 08:36 | 38 | 19 | 3 | 38 / 60 | 63.33% | 4.3356%
| PIEVERSEUSDT | SHORT | 2026-12-12 11:04 | 21 | 38 | 1 | 38 / 60 | 63.33% | 2.5983%
| SKYAIUSDT | LONG | 2026-12-12 09:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 4.7373%
| KITEUSDT | SHORT | 2026-12-12 03:16 | 21 | 38 | 1 | 38 / 60 | 63.33% | 10.2006%
| INITUSDT | LONG | 2026-12-12 17:56 | 38 | 20 | 2 | 38 / 60 | 63.33% | 3.7847%
| BTCUSDT | SHORT | 2026-12-14 03:20 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3155%
| INITUSDT | SHORT | 2026-12-14 01:08 | 22 | 38 | 0 | 38 / 60 | 63.33% | 6.7659%
| SKYAIUSDT | SHORT | 2026-12-13 07:33 | 20 | 38 | 2 | 38 / 60 | 63.33% | 4.3586%
| BCHUSDT | LONG | 2026-12-09 12:36 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.3198%
| CAPUSDT | LONG | 2026-12-09 12:24 | 37 | 20 | 3 | 37 / 60 | 61.67% | 5.2347%
| ICNTUSDT | SHORT | 2026-12-09 13:08 | 19 | 37 | 4 | 37 / 60 | 61.67% | 2.6392%
| XMRUSDT | LONG | 2026-12-09 21:25 | 37 | 15 | 8 | 37 / 60 | 61.67% | 0.9546%
| SHELLUSDT | SHORT | 2026-12-11 09:20 | 22 | 37 | 1 | 37 / 60 | 61.67% | 6.4896%
| SHELLUSDT | LONG | 2026-12-11 15:22 | 37 | 22 | 1 | 37 / 60 | 61.67% | 13.198%
| TAGUSDT | LONG | 2026-12-11 04:11 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.2262%
| OPNUSDT | LONG | 2026-12-11 08:07 | 37 | 15 | 8 | 37 / 60 | 61.67% | 8.2413%
| UBUSDT | SHORT | 2026-12-12 05:39 | 22 | 37 | 1 | 37 / 60 | 61.67% | 10.881%
| ETHUSDT | SHORT | 2026-12-14 03:23 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.1675%
| INITUSDT | LONG | 2026-12-13 12:39 | 37 | 23 | 0 | 37 / 60 | 61.67% | 7.0699%
| NEARUSDT | SHORT | 2026-12-13 06:22 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.1748%
| ENAUSDT | LONG | 2026-12-14 01:41 | 37 | 21 | 2 | 37 / 60 | 61.67% | 3.0125%
| SKYAIUSDT | LONG | 2026-12-14 02:18 | 37 | 17 | 6 | 37 / 60 | 61.67% | 2.0838%
| SAPIENUSDT | LONG | 2026-12-14 02:15 | 37 | 22 | 1 | 37 / 60 | 61.67% | 4.4427%
| CAPUSDT | LONG | 2026-12-09 15:44 | 36 | 23 | 1 | 36 / 60 | 60.0% | 3.6766%
| BLESSUSDT | SHORT | 2026-12-09 16:02 | 22 | 36 | 2 | 36 / 60 | 60.0% | 4.511%
| XMRUSDT | LONG | 2026-12-09 14:13 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.9738%
| ZESTUSDT | LONG | 2026-12-09 13:59 | 36 | 21 | 3 | 36 / 60 | 60.0% | 4.2461%
| ETHUSDT | SHORT | 2026-12-11 05:21 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.6744%
| SOLUSDT | LONG | 2026-12-11 00:38 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.5693%
| ATUSDT | LONG | 2026-12-11 07:30 | 36 | 21 | 3 | 36 / 60 | 60.0% | 30.4433%
| WOOUSDT | SHORT | 2026-12-11 06:33 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.963%
| XLMUSDT | LONG | 2026-12-11 03:41 | 36 | 20 | 4 | 36 / 60 | 60.0% | 3.4586%
| CAPUSDT | LONG | 2026-12-11 13:27 | 36 | 19 | 5 | 36 / 60 | 60.0% | 3.5809%
| LINKUSDT | LONG | 2026-12-11 16:57 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.3805%
| TAOUSDT | LONG | 2026-12-11 16:56 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.7644%
| TAGUSDT | LONG | 2026-12-11 05:20 | 36 | 23 | 1 | 36 / 60 | 60.0% | 10.8569%
| SYNUSDT | LONG | 2026-12-11 12:08 | 36 | 21 | 3 | 36 / 60 | 60.0% | 9.7386%
| FFUSDT | LONG | 2026-12-11 13:04 | 36 | 24 | 0 | 36 / 60 | 60.0% | 6.0022%
| BLESSUSDT | LONG | 2026-12-11 06:03 | 36 | 22 | 2 | 36 / 60 | 60.0% | 2.0882%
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
| BLESSUSDT | SHORT | 2026-12-10 07:49 | 23 | 35 | 2 | 35 / 60 | 58.33% | 4.9937%
| ARIAUSDT | SHORT | 2026-12-10 01:49 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.6897%
| IDOLUSDT | LONG | 2026-12-09 18:11 | 35 | 25 | 0 | 35 / 60 | 58.33% | 1.9666%
| SHELLUSDT | LONG | 2026-12-10 14:40 | 35 | 25 | 0 | 35 / 60 | 58.33% | 8.5572%
| SHELLUSDT | SHORT | 2026-12-11 00:00 | 22 | 35 | 3 | 35 / 60 | 58.33% | 4.0259%
| BTWUSDT | LONG | 2026-12-11 02:23 | 35 | 25 | 0 | 35 / 60 | 58.33% | 9.7403%
| EVAAUSDT | LONG | 2026-12-11 00:52 | 35 | 23 | 2 | 35 / 60 | 58.33% | 2.6773%
| NEARUSDT | SHORT | 2026-12-10 22:37 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.2257%
| NEARUSDT | LONG | 2026-12-11 00:15 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.7231%
| NEARUSDT | LONG | 2026-12-11 08:29 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.4924%
| SHELLUSDT | SHORT | 2026-12-11 00:00 | 22 | 35 | 3 | 35 / 60 | 58.33% | 4.0259%
| ALGOUSDT | SHORT | 2026-12-10 22:30 | 23 | 35 | 2 | 35 / 60 | 58.33% | 3.0909%
| ALGOUSDT | LONG | 2026-12-11 14:23 | 35 | 22 | 3 | 35 / 60 | 58.33% | 3.7773%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 6 | GREEN | 21 | No |
| 1000BONKUSDT | 41 | RED | 7 | No |
| 1000SATSUSDT | 31 | GREEN | 12 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 41 | RED | 32 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 29 | GREEN | 31 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 41 | GREEN | 26 | No |
| AEONUSDT | 20 | GREEN | 3 | No |
| AEROUSDT | 41 | GREEN | 8 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 41 | RED | 28 | No |
| ALGOUSDT | 41 | RED | 30 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 41 | RED | 32 | No |
| ALTUSDT | 5 | RED | 4 | No |
| AMDLUSDT | 39 | GREEN | 11 | No |
| APEUSDT | 29 | RED | 7 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 36 | GREEN | 7 | No |
| APTUSDT | 41 | GREEN | 27 | No |
| ARBUSDT | 41 | GREEN | 32 | No |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 41 | RED | 23 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 4 | RED | 6 | No |
| ARTYUSDT | 18 | GREEN | 20 | No |
| ARUSDT | 40 | GREEN | 4 | No |
| ARXUSDT | 33 | RED | 16 | No |
| ASTERUSDT | 41 | GREEN | 8 | No |
| ATOMUSDT | 41 | GREEN | 13 | No |
| ATUSDT | 19 | GREEN | 23 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 8 | RED | 21 | No |
| AVAXUSDT | 41 | GREEN | 26 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 25 | GREEN | 17 | No |
| AXLUSDT | 5 | GREEN | 12 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 9 | GREEN | 14 | No |
| BABYUSDT | 30 | RED | 10 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 22 | RED | 13 | No |
| BANUSDT | 15 | RED | 13 | No |
| BARDUSDT | 18 | RED | 13 | No |
| BASEDUSDT | 5 | RED | 28 | No |
| BATUSDT | 14 | RED | 6 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 41 | RED | 28 | No |
| BEAMUSDT | 34 | RED | 7 | No |
| BEATUSDT | 39 | GREEN | 12 | No |
| BERAUSDT | 29 | GREEN | 13 | No |
| BGBUSDT | 41 | RED | 17 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 25 | GREEN | 18 | No |
| BILLUSDT | 21 | GREEN | 10 | No |
| BIOUSDT | 6 | GREEN | 1 | No |
| BIRBUSDT | 20 | GREEN | 31 | No |
| BLESSUSDT | 41 | GREEN | 29 | No |
| BLURUSDT | 14 | GREEN | 5 | No |
| BNBUSDT | 41 | RED | 28 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 25 | GREEN | 15 | No |
| BSBUSDT | 29 | GREEN | 13 | No |
| BSVUSDT | 15 | RED | 2 | No |
| BTCUSDT | 41 | GREEN | 31 | Yes |
| BTWUSDT | 41 | GREEN | 32 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 22 | RED | 13 | No |
| CCUSDT | 1 | GREEN | 4 | No |
| CFGUSDT | 36 | GREEN | 4 | No |
| CFXUSDT | 18 | GREEN | 32 | No |
| CHILLGUYUSDT | 2 | GREEN | 16 | No |
| CHIPUSDT | 39 | RED | 6 | No |
| CKBUSDT | 29 | RED | 25 | No |
| CLANKERUSDT | 2 | GREEN | 27 | No |
| CLSUSDT | 19 | RED | 3 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 29 | GREEN | 3 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 39 | RED | 14 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 11 | RED | 3 | No |
| CRVUSDT | 41 | GREEN | 14 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 41 | GREEN | 8 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 22 | RED | 16 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 36 | RED | 8 | No |
| DATAUSDT | 6 | GREEN | 18 | No |
| DEEPUSDT | 13 | RED | 17 | No |
| DEXEUSDT | 22 | RED | 9 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 41 | GREEN | 28 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 14 | RED | 16 | No |
| DOSUSDT | 25 | RED | 12 | No |
| DOTUSDT | 41 | RED | 11 | No |
| DYMUSDT | 5 | GREEN | 13 | No |
| EDGEUSDT | 16 | RED | 5 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 27 | RED | 8 | No |
| ELICEUSDT | 19 | RED | 4 | No |
| ELSAUSDT | 40 | RED | 30 | Yes |
| ENAUSDT | 41 | RED | 35 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 36 | RED | 16 | No |
| ERAUSDT | 37 | RED | 10 | No |
| ESPUSDT | 22 | GREEN | 8 | No |
| ETCUSDT | 41 | RED | 23 | No |
| ETHFIUSDT | 41 | GREEN | 19 | No |
| ETHUSDT | 41 | GREEN | 33 | No |
| EULUSDT | 29 | GREEN | 8 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 41 | GREEN | 36 | No |
| FARTCOINUSDT | 41 | GREEN | 21 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 41 | GREEN | 9 | No |
| FFUSDT | 34 | GREEN | 22 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 29 | GREEN | 30 | No |
| FILUSDT | 41 | GREEN | 22 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 37 | GREEN | 21 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| FORMUSDT | 2 | RED | 5 | No |
| GALAUSDT | 41 | RED | 13 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 7 | GREEN | 17 | No |
| GMTUSDT | 2 | GREEN | 11 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 18 | GREEN | 8 | No |
| GRAMUSDT | 41 | GREEN | 10 | No |
| GRASSUSDT | 41 | RED | 18 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 39 | RED | 4 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 36 | GREEN | 9 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 41 | GREEN | 20 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 32 | GREEN | 12 | No |
| HYPEUSDT | 41 | GREEN | 34 | No |
| ICNTUSDT | 41 | GREEN | 29 | No |
| ICPUSDT | 41 | RED | 15 | No |
| IDOLUSDT | 41 | RED | 33 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 41 | GREEN | 35 | Yes |
| INJUSDT | 41 | GREEN | 21 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 20 | GREEN | 15 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 10 | GREEN | 22 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 22 | GREEN | 3 | No |
| JCTUSDT | 41 | RED | 13 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 8 | RED | 24 | No |
| JSTUSDT | 14 | RED | 11 | No |
| JTOUSDT | 40 | GREEN | 30 | No |
| JUPUSDT | 41 | GREEN | 15 | No |
| KAIAUSDT | 17 | GREEN | 21 | No |
| KAITOUSDT | 40 | GREEN | 7 | No |
| KASUSDT | 41 | RED | 19 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 31 | GREEN | 18 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 41 | GREEN | 25 | No |
| LAUSDT | 11 | RED | 7 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 41 | RED | 6 | No |
| LINEAUSDT | 21 | RED | 14 | No |
| LINKUSDT | 41 | GREEN | 32 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 41 | GREEN | 16 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 30 | GREEN | 6 | No |
| LTCUSDT | 41 | RED | 32 | No |
| LUMIAUSDT | 2 | RED | 7 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 16 | RED | 9 | No |
| MAGICUSDT | 26 | GREEN | 28 | No |
| MAGMAUSDT | 35 | GREEN | 6 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 25 | GREEN | 34 | No |
| MARSCOINUSDT | 41 | GREEN | 13 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 32 | GREEN | 8 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 22 | GREEN | 15 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 29 | GREEN | 10 | No |
| MEUSDT | 25 | GREEN | 21 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 1 | RED | 31 | No |
| MMTUSDT | 41 | GREEN | 14 | No |
| MONUSDT | 41 | GREEN | 32 | No |
| MOODENGUSDT | 21 | RED | 11 | No |
| MORPHOUSDT | 37 | GREEN | 6 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 37 | RED | 12 | No |
| MUSDT | 26 | GREEN | 3 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 38 | GREEN | 13 | No |
| NEARUSDT | 41 | RED | 34 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 26 | RED | 6 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 39 | GREEN | 14 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 13 | RED | 9 | No |
| NOTUSDT | 4 | GREEN | 8 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 3 | GREEN | 3 | No |
| ONDOUSDT | 41 | RED | 19 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 35 | GREEN | 11 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 41 | GREEN | 9 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 32 | GREEN | 7 | No |
| OUSDT | 32 | GREEN | 35 | No |
| PARTIUSDT | 16 | GREEN | 16 | No |
| PBRUSDT | 10 | RED | 11 | No |
| PENDLEUSDT | 38 | GREEN | 7 | No |
| PENGUUSDT | 41 | GREEN | 15 | No |
| PEOPLEUSDT | 26 | GREEN | 14 | No |
| PEPEUSDT | 41 | GREEN | 35 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 41 | GREEN | 38 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 41 | RED | 31 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 30 | GREEN | 7 | No |
| PNUTUSDT | 18 | GREEN | 13 | No |
| POLUSDT | 38 | RED | 8 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 41 | GREEN | 30 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 39 | GREEN | 33 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 38 | GREEN | 11 | No |
| PROSUSDT | 27 | GREEN | 19 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 41 | GREEN | 24 | No |
| PYTHUSDT | 41 | GREEN | 11 | No |
| QNTUSDT | 41 | RED | 14 | No |
| QUSDT | 36 | RED | 9 | No |
| RAREUSDT | 17 | RED | 26 | No |
| RAVEUSDT | 37 | GREEN | 17 | No |
| RAYUSDT | 41 | RED | 11 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| RENDERUSDT | 41 | RED | 17 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 12 | GREEN | 6 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 41 | RED | 30 | No |
| ROBOUSDT | 5 | RED | 5 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 34 | RED | 7 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 41 | GREEN | 17 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 26 | GREEN | 31 | No |
| SEIUSDT | 41 | GREEN | 12 | No |
| SENTUSDT | 28 | GREEN | 21 | No |
| SHELLUSDT | 12 | GREEN | 30 | No |
| SHIBUSDT | 41 | GREEN | 14 | No |
| SIRENUSDT | 21 | GREEN | 7 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 41 | GREEN | 34 | No |
| SKYUSDT | 37 | GREEN | 9 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 41 | RED | 31 | No |
| SOMIUSDT | 6 | GREEN | 8 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 34 | GREEN | 17 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 18 | GREEN | 18 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 31 | GREEN | 16 | No |
| STRKUSDT | 41 | RED | 34 | No |
| STXUSDT | 41 | RED | 14 | No |
| SUIUSDT | 41 | GREEN | 30 | No |
| SUSDT | 23 | GREEN | 7 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 25 | GREEN | 12 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 23 | GREEN | 8 | No |
| TAIKOUSDT | 2 | GREEN | 32 | No |
| TAOUSDT | 41 | GREEN | 29 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 41 | RED | 19 | No |
| TLMUSDT | 7 | RED | 6 | No |
| TNSRUSDT | 5 | RED | 17 | No |
| TRBUSDT | 30 | RED | 11 | No |
| TREEUSDT | 4 | RED | 12 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 41 | RED | 28 | No |
| TRUSTUSDT | 12 | RED | 26 | No |
| TRXUSDT | 41 | GREEN | 9 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 39 | GREEN | 20 | No |
| UBUSDT | 31 | RED | 16 | No |
| UMAUSDT | 9 | GREEN | 15 | No |
| UNITASUSDT | 35 | GREEN | 8 | No |
| UNIUSDT | 41 | RED | 27 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 13 | RED | 4 | No |
| USELESSUSDT | 41 | GREEN | 19 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 29 | GREEN | 18 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 41 | GREEN | 6 | No |
| VVVUSDT | 41 | GREEN | 24 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 4 | GREEN | 3 | No |
| WIFUSDT | 41 | GREEN | 16 | No |
| WLDUSDT | 41 | GREEN | 22 | No |
| WLFIUSDT | 41 | GREEN | 21 | No |
| WOOUSDT | 19 | GREEN | 19 | No |
| WUSDT | 14 | RED | 9 | No |
| XANUSDT | 22 | RED | 12 | No |
| XLMUSDT | 41 | RED | 33 | No |
| XMRUSDT | 41 | RED | 30 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 41 | GREEN | 28 | No |
| XRPUSDT | 41 | GREEN | 30 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 20 | GREEN | 23 | No |
| ZBTUSDT | 4 | RED | 2 | No |
| ZECUSDT | 41 | GREEN | 34 | No |
| ZENUSDT | 35 | GREEN | 6 | No |
| ZESTUSDT | 12 | GREEN | 12 | No |
| ZETAUSDT | 29 | RED | 27 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 6 | GREEN | 8 | No |
| ZKUSDT | 34 | RED | 8 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 41 | GREEN | 19 | No |
| 牛来USDT | 39 | RED | 2 | No |
| 龙虾USDT | 41 | GREEN | 10 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4699 |
| $1m–$10m 24h futures turnover | 50 | 4997 |
| $10m–$100m 24h futures turnover | 13 | 1227 |
| $100m+ 24h futures turnover | 2 | 563 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7729; negative outcomes: 15098; flat: 0
- Win rate among scored outcomes: 33.9%
- Gross positive outcomes: 54278.769703 USDT
- Gross negative outcomes: 94865.559571 USDT
- Total estimated net after trading fees: -40586.789868 USDT
- Profit factor (gross gains / gross losses): 0.572
- Average winning outcome: 7.022742 USDT
- Average losing outcome: -6.283320 USDT
- Mean estimated net result: -31.18 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2589 | 880 | 1709 | -37.16 |
| breakout | 3366 | 1066 | 2300 | -23.84 |
| ema_volume | 16872 | 5783 | 11089 | -31.73 |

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
