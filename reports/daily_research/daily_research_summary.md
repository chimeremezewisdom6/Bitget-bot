# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2027-01-02T02:20:48.727340+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 225
- Current Bitget turnover-watchlist contracts: 123
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2550
- Watch-only RSI conditions (no entry): 4110
- Two-snapshot order-book shadow outcomes: 23340
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 52
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 810
- Breakout-based trend starts found: 12684 (LONG: 6225; SHORT: 6459)
- Average direction-matching candle share in first hour: 27.6%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 810
- Complete trend events with early-window measurements: 12684

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12684 | 41.2% | 6280/12684 (49.5%) | 0.1067% |
| 10 | 12684 | 34.0% | 6268/12684 (49.4%) | 0.0999% |
| 15 | 12684 | 31.4% | 6216/12684 (49.0%) | 0.0863% |
| 20 | 12684 | 30.3% | 6187/12684 (48.8%) | 0.0693% |
| 30 | 12684 | 28.9% | 6211/12684 (49.0%) | 0.0611% |
| 60 | 12684 | 27.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 204
- LONG/SHORT ignition candidates (score at least 4/7): 15
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| TRIAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.9555% | 1.067% | 0.9151% | 0.491x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SPKUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2058% | -0.2742% | -0.0699% | 2.395x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| MAGMAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 2.1526% | 2.628% | 2.855% | 3.56x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VIRTUALUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4112% | -0.3367% | 0.0574% | 3.218x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| UBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1031% | -0.9538% | -1.0295% | 0.174x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| ARXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3565% | 0.7583% | 0.8744% | 0.059x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| REZUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2144% | -0.6829% | -0.7505% | 7.734x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| YBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2389% | -0.5064% | -0.3026% | 0.996x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| PUMPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1717% | -0.2858% | 0.2794% | 0.675x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| POWERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8337% | 2.646% | 2.2025% | 5.722x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1025% | -0.0111% | 0.0721% | 1.744x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1707% | 0.3142% | 0.2208% | 0.113x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TRXUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.0739% | -0.1301% | 0.2094% | 2.954x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.346% | 0.5548% | 0.687% | 0.527x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PROVEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2107% | -0.5252% | -0.2275% | 2.709x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| MARSCOINUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2199% | -0.6024% | 2.3193% | 0.01x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1886% | -0.6316% | -0.304% | 0.64x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| LITUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2167% | -0.3247% | -0.396% | 10.797x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| CETUSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5018% | -0.9279% | -0.646% | 0.757x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| 1MCHEEMSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.7297% | -0.8618% | -0.2579% | 2.413x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| JTOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1241% | -0.4944% | -0.4635% | 47.335x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| GRVTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0391% | 0.6621% | 1.1413% | 2.465x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3667% | -0.6789% | -0.5851% | 6.627x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ZENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2262% | -0.2262% | -0.2559% | 0.331x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| AXISUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2517% | 0.5793% | 0.1704% | 27.537x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EDGEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3186% | -0.7253% | -0.225% | 0.657x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| LABUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2484% | -0.7415% | -0.4278% | 4.445x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| HUMAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1895% | -0.5663% | 1.1773% | 0.086x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| FOGOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4938% | -0.9828% | -0.236% | 2.129x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| BEAMUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.6301% | 0.6261% | 15.676x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| EULUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1553% | -0.3564% | -0.2994% | 1.722x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| MOVEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1135% | 0.7151% | -0.4993% | 8.706x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| GENIUSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5352% | -0.5352% | 1.0739% | 1436.388x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| RAVEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3469% | -0.489% | 0.3% | 0.487x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BANUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3369% | 2.0648% | 2.2369% | 0.276x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| DOGEUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1366% | 0.0683% | 0.1106% | 2.056x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| USUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4302% | -1.9638% | -1.1953% | 3.123x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| VVVUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.1404% | -0.1831% | 1.5608% | 0.531x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| MINAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3144% | -0.7046% | -1.0155% | 1.518x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| HBARUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1437% | 0.0718% | -0.1336% | 0.369x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| BANANAUSDT | LONG | 2026-12-30 04:25 | 43 | 17 | 0 | 43 / 60 | 71.67% | 58.2727%
| HOMEUSDT | SHORT | 2026-12-31 11:56 | 18 | 42 | 0 | 42 / 60 | 70.0% | 10.1263%
| WLDUSDT | SHORT | 2026-12-31 14:05 | 15 | 42 | 3 | 42 / 60 | 70.0% | 5.6692%
| YBUSDT | SHORT | 2026-12-30 08:48 | 18 | 41 | 1 | 41 / 60 | 68.33% | 6.528%
| PUMPUSDT | LONG | 2026-12-31 11:46 | 41 | 16 | 3 | 41 / 60 | 68.33% | 5.1191%
| ETHUSDT | SHORT | 2026-12-31 15:20 | 20 | 40 | 0 | 40 / 60 | 66.67% | 1.5047%
| TRIAUSDT | LONG | 2026-12-31 13:21 | 40 | 18 | 2 | 40 / 60 | 66.67% | 17.1713%
| ZECUSDT | LONG | 2027-01-01 16:07 | 40 | 20 | 0 | 40 / 60 | 66.67% | 1.7279%
| REDUSDT | LONG | 2026-12-30 08:49 | 39 | 21 | 0 | 39 / 60 | 65.0% | 30.9829%
| FIGHTUSDT | SHORT | 2026-12-30 11:04 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.0399%
| ROBOUSDT | LONG | 2026-12-30 04:21 | 39 | 19 | 2 | 39 / 60 | 65.0% | 8.2684%
| SOLUSDT | LONG | 2026-12-31 11:10 | 39 | 21 | 0 | 39 / 60 | 65.0% | 0.9045%
| HOMEUSDT | SHORT | 2026-12-31 08:02 | 21 | 39 | 0 | 39 / 60 | 65.0% | 3.256%
| SUIUSDT | SHORT | 2026-12-31 13:54 | 18 | 39 | 3 | 39 / 60 | 65.0% | 1.6028%
| INITUSDT | LONG | 2026-12-31 08:39 | 39 | 20 | 1 | 39 / 60 | 65.0% | 1.8937%
| BICOUSDT | LONG | 2027-01-01 09:33 | 39 | 19 | 2 | 39 / 60 | 65.0% | 28.8%
| MAGMAUSDT | LONG | 2026-12-30 15:10 | 38 | 22 | 0 | 38 / 60 | 63.33% | 34.4052%
| BANANAUSDT | SHORT | 2026-12-30 08:40 | 22 | 38 | 0 | 38 / 60 | 63.33% | 7.4126%
| RIVERUSDT | SHORT | 2026-12-30 15:50 | 21 | 38 | 1 | 38 / 60 | 63.33% | 3.8053%
| AVNTUSDT | LONG | 2026-12-30 02:20 | 38 | 20 | 2 | 38 / 60 | 63.33% | 8.7298%
| STONKUSDT | LONG | 2026-12-30 06:22 | 38 | 21 | 1 | 38 / 60 | 63.33% | 6.9363%
| SOLUSDT | SHORT | 2026-12-31 15:04 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.3553%
| XRPUSDT | SHORT | 2026-12-31 14:20 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.1766%
| STRKUSDT | LONG | 2026-12-31 23:03 | 38 | 22 | 0 | 38 / 60 | 63.33% | -0.7669%
| MINAUSDT | LONG | 2026-12-31 06:16 | 38 | 22 | 0 | 38 / 60 | 63.33% | 15.8158%
| PEPEUSDT | SHORT | 2026-12-31 13:54 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.852%
| BTWUSDT | LONG | 2026-12-31 15:22 | 38 | 21 | 1 | 38 / 60 | 63.33% | 8.0269%
| ZAMAUSDT | LONG | 2026-12-31 05:46 | 38 | 22 | 0 | 38 / 60 | 63.33% | 1.7237%
| PONSUSDT | LONG | 2027-01-01 13:23 | 38 | 20 | 2 | 38 / 60 | 63.33% | 2.5674%
| ARIAUSDT | SHORT | 2026-12-29 15:23 | 21 | 37 | 2 | 37 / 60 | 61.67% | 8.0012%
| NEARUSDT | SHORT | 2026-12-30 03:18 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.9438%
| HYPEUSDT | SHORT | 2026-12-30 06:59 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.6107%
| SKYAIUSDT | SHORT | 2026-12-30 05:17 | 21 | 37 | 2 | 37 / 60 | 61.67% | 6.563%
| SKYAIUSDT | LONG | 2026-12-30 08:19 | 37 | 23 | 0 | 37 / 60 | 61.67% | 15.1499%
| RIVERUSDT | LONG | 2026-12-30 14:01 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.6434%
| ICNTUSDT | SHORT | 2026-12-30 09:22 | 19 | 37 | 4 | 37 / 60 | 61.67% | 9.4992%
| INITUSDT | SHORT | 2026-12-30 02:17 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.106%
| BTCUSDT | SHORT | 2026-12-31 15:41 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.7355%
| HYPEUSDT | LONG | 2026-12-31 09:51 | 37 | 22 | 1 | 37 / 60 | 61.67% | 1.3748%
| TAOUSDT | LONG | 2026-12-31 09:48 | 37 | 22 | 1 | 37 / 60 | 61.67% | 1.5372%
| RIVERUSDT | SHORT | 2026-12-31 17:40 | 23 | 37 | 0 | 37 / 60 | 61.67% | 11.6727%
| SKYAIUSDT | SHORT | 2026-12-31 18:27 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.0589%
| C98USDT | LONG | 2026-12-31 23:40 | 37 | 23 | 0 | 37 / 60 | 61.67% | 19.2261%
| ARBUSDT | SHORT | 2026-12-31 14:28 | 23 | 37 | 0 | 37 / 60 | 61.67% | 2.0002%
| LINKUSDT | SHORT | 2026-12-31 15:19 | 21 | 37 | 2 | 37 / 60 | 61.67% | 2.3356%
| XLMUSDT | SHORT | 2026-12-31 15:35 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.5486%
| OUSDT | LONG | 2026-12-31 13:33 | 37 | 20 | 3 | 37 / 60 | 61.67% | 7.4257%
| BANUSDT | SHORT | 2026-12-31 16:13 | 22 | 37 | 1 | 37 / 60 | 61.67% | 8.2484%
| ZAMAUSDT | LONG | 2026-12-31 03:55 | 37 | 20 | 3 | 37 / 60 | 61.67% | 4.5124%
| HUMAUSDT | LONG | 2027-01-01 05:47 | 37 | 20 | 3 | 37 / 60 | 61.67% | 3.4804%
| ETHUSDT | SHORT | 2027-01-01 22:42 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.5391%
| ENAUSDT | SHORT | 2027-01-01 04:39 | 21 | 37 | 2 | 37 / 60 | 61.67% | 0.9296%
| STRKUSDT | SHORT | 2027-01-01 13:29 | 23 | 37 | 0 | 37 / 60 | 61.67% | 5.2558%
| USUSDT | LONG | 2027-01-01 10:40 | 37 | 23 | 0 | 37 / 60 | 61.67% | 7.1375%
| USUSDT | LONG | 2027-01-01 14:22 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.0257%
| BTWUSDT | SHORT | 2027-01-01 06:30 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.7673%
| SKYAIUSDT | LONG | 2027-01-01 22:06 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.0%
| AAVEUSDT | SHORT | 2027-01-01 20:09 | 19 | 37 | 4 | 37 / 60 | 61.67% | 2.1245%
| HUMAUSDT | LONG | 2027-01-01 05:47 | 37 | 20 | 3 | 37 / 60 | 61.67% | 3.4804%
| ETHUSDT | SHORT | 2026-12-30 16:46 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.2703%
| ETHUSDT | LONG | 2026-12-30 23:37 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.5084%
| MAGMAUSDT | LONG | 2026-12-30 16:37 | 36 | 24 | 0 | 36 / 60 | 60.0% | 10.5594%
| MAGMAUSDT | SHORT | 2026-12-30 18:03 | 24 | 36 | 0 | 36 / 60 | 60.0% | 18.0955%
| SOLUSDT | LONG | 2026-12-30 23:37 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.8638%
| BANANAUSDT | LONG | 2026-12-30 03:20 | 36 | 24 | 0 | 36 / 60 | 60.0% | 13.1905%
| BANANAUSDT | LONG | 2026-12-30 15:23 | 36 | 24 | 0 | 36 / 60 | 60.0% | 13.7334%
| HOMEUSDT | SHORT | 2026-12-30 11:01 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.1096%
| HOMEUSDT | SHORT | 2026-12-30 18:04 | 23 | 36 | 1 | 36 / 60 | 60.0% | 3.8368%
| ALGOUSDT | SHORT | 2026-12-30 11:46 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.0394%
| FIGHTUSDT | SHORT | 2026-12-30 07:52 | 24 | 36 | 0 | 36 / 60 | 60.0% | -3.2932%
| AIOUSDT | LONG | 2026-12-30 08:06 | 36 | 24 | 0 | 36 / 60 | 60.0% | 3.433%
| AIOUSDT | LONG | 2026-12-30 15:29 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.3988%
| XLMUSDT | LONG | 2026-12-30 21:30 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.1513%
| BEATUSDT | LONG | 2026-12-30 17:04 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.2761%
| ZAMAUSDT | LONG | 2026-12-30 09:50 | 36 | 24 | 0 | 36 / 60 | 60.0% | -1.2965%
| FILUSDT | LONG | 2026-12-30 05:07 | 36 | 19 | 5 | 36 / 60 | 60.0% | 1.8395%
| MAGICUSDT | LONG | 2026-12-30 10:35 | 36 | 24 | 0 | 36 / 60 | 60.0% | -1.4066%
| PONSUSDT | LONG | 2026-12-30 23:56 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.0906%
| HAEDALUSDT | LONG | 2026-12-30 04:07 | 36 | 21 | 3 | 36 / 60 | 60.0% | 8.4856%
| ETHUSDT | SHORT | 2026-12-31 08:11 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.0269%
| MAGMAUSDT | SHORT | 2026-12-31 15:39 | 24 | 36 | 0 | 36 / 60 | 60.0% | 26.5087%
| HYPEUSDT | LONG | 2026-12-31 18:30 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.7627%
| HOMEUSDT | SHORT | 2026-12-31 23:32 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.1139%
| ENJUSDT | LONG | 2026-12-31 13:35 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.9642%
| ENAUSDT | SHORT | 2026-12-31 06:05 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.0808%
| PEPEUSDT | SHORT | 2026-12-31 05:20 | 21 | 36 | 3 | 36 / 60 | 60.0% | 0.8865%
| BTWUSDT | SHORT | 2026-12-31 13:11 | 23 | 36 | 1 | 36 / 60 | 60.0% | -0.0592%
| ALGOUSDT | SHORT | 2026-12-31 05:35 | 21 | 36 | 3 | 36 / 60 | 60.0% | 2.4525%
| BNBUSDT | SHORT | 2026-12-31 15:50 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.4102%
| HBARUSDT | SHORT | 2026-12-31 16:07 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.0465%
| FLUIDUSDT | LONG | 2026-12-31 14:37 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.8562%
| INITUSDT | SHORT | 2026-12-31 12:08 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.6259%
| ICNTUSDT | SHORT | 2026-12-31 05:22 | 22 | 36 | 2 | 36 / 60 | 60.0% | 4.8519%
| ICNTUSDT | LONG | 2026-12-31 15:47 | 36 | 24 | 0 | 36 / 60 | 60.0% | 7.9448%
| ATOMUSDT | LONG | 2026-12-31 07:36 | 36 | 20 | 4 | 36 / 60 | 60.0% | 3.3303%
| AEROUSDT | LONG | 2026-12-31 10:23 | 36 | 19 | 5 | 36 / 60 | 60.0% | 3.4029%
| ZECUSDT | SHORT | 2027-01-01 20:22 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.7107%
| SOLUSDT | LONG | 2027-01-01 08:36 | 36 | 22 | 2 | 36 / 60 | 60.0% | 0.3286%
| NEARUSDT | LONG | 2027-01-01 09:44 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.4711%
| HOMEUSDT | SHORT | 2027-01-01 07:17 | 24 | 36 | 0 | 36 / 60 | 60.0% | 3.9799%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 30 | RED | 11 | No |
| 1000000MOGUSDT | 17 | GREEN | 2 | No |
| 1000BONKUSDT | 83 | GREEN | 10 | No |
| 1000SATSUSDT | 33 | GREEN | 3 | No |
| 1000XECUSDT | 10 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 12 | GREEN | 8 | No |
| 1MCHEEMSUSDT | 7 | RED | 29 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 83 | GREEN | 29 | Yes |
| ACHUSDT | 25 | GREEN | 6 | No |
| ACTUSDT | 16 | GREEN | 18 | No |
| ACUUSDT | 17 | RED | 18 | Yes |
| ADAUSDT | 83 | GREEN | 20 | No |
| AEONUSDT | 40 | GREEN | 8 | No |
| AEROUSDT | 83 | GREEN | 10 | No |
| AEVOUSDT | 30 | GREEN | 12 | No |
| AIOUSDT | 32 | GREEN | 8 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 81 | RED | 18 | No |
| AKTUSDT | 21 | GREEN | 6 | No |
| ALGOUSDT | 83 | RED | 29 | No |
| ALLOUSDT | 83 | GREEN | 15 | No |
| ALTUSDT | 10 | RED | 8 | No |
| AMDLUSDT | 46 | GREEN | 3 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 13 | RED | 10 | No |
| API3USDT | 12 | RED | 10 | No |
| APRUSDT | 77 | RED | 20 | No |
| APTUSDT | 83 | GREEN | 30 | No |
| ARBUSDT | 83 | GREEN | 25 | No |
| ARCUSDT | 16 | GREEN | 11 | No |
| ARIAUSDT | 31 | RED | 17 | No |
| ARKMUSDT | 15 | RED | 16 | No |
| ARKUSDT | 21 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 15 | GREEN | 2 | No |
| ARUSDT | 82 | GREEN | 5 | No |
| ARXUSDT | 74 | GREEN | 17 | No |
| ASTERUSDT | 83 | GREEN | 17 | No |
| ASTRUSDT | 7 | GREEN | 8 | No |
| ATHUSDT | 27 | RED | 19 | No |
| ATOMUSDT | 83 | RED | 22 | No |
| ATUSDT | 81 | RED | 8 | No |
| AUCTIONUSDT | 20 | GREEN | 2 | No |
| AVAXUSDT | 83 | GREEN | 27 | No |
| AVNTUSDT | 27 | GREEN | 31 | No |
| AWEUSDT | 23 | GREEN | 11 | No |
| AXISUSDT | 77 | GREEN | 18 | No |
| AXLUSDT | 17 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| B2USDT | 50 | RED | 15 | No |
| BABYUSDT | 39 | GREEN | 8 | No |
| BANANAS31USDT | 12 | GREEN | 8 | No |
| BANANAUSDT | 27 | GREEN | 33 | No |
| BANKUSDT | 83 | GREEN | 17 | No |
| BANUSDT | 67 | GREEN | 32 | No |
| BARDUSDT | 83 | GREEN | 31 | No |
| BASEDUSDT | 81 | GREEN | 8 | No |
| BATUSDT | 62 | GREEN | 12 | No |
| BBUSDT | 10 | GREEN | 10 | No |
| BCHUSDT | 83 | RED | 28 | No |
| BEAMUSDT | 73 | GREEN | 28 | No |
| BEATUSDT | 78 | GREEN | 19 | No |
| BERAUSDT | 61 | GREEN | 13 | No |
| BGBUSDT | 83 | GREEN | 11 | No |
| BICOUSDT | 17 | GREEN | 25 | No |
| BIGTIMEUSDT | 61 | GREEN | 25 | No |
| BILLUSDT | 71 | GREEN | 20 | No |
| BIOUSDT | 72 | GREEN | 15 | No |
| BIRBUSDT | 83 | RED | 14 | No |
| BLESSUSDT | 83 | RED | 28 | No |
| BLURUSDT | 25 | GREEN | 31 | No |
| BNBUSDT | 83 | GREEN | 34 | No |
| BOMEUSDT | 45 | GREEN | 25 | No |
| BREVUSDT | 45 | GREEN | 5 | No |
| BRUSDT | 60 | GREEN | 4 | No |
| BSBUSDT | 61 | RED | 11 | No |
| BSVUSDT | 29 | GREEN | 3 | No |
| BTCUSDT | 83 | GREEN | 39 | No |
| BTWUSDT | 83 | GREEN | 31 | No |
| C98USDT | 12 | GREEN | 25 | No |
| CAKEUSDT | 12 | RED | 4 | No |
| CAPUSDT | 83 | RED | 23 | Yes |
| CARVUSDT | 5 | RED | 9 | No |
| CATIUSDT | 45 | GREEN | 5 | No |
| CCUSDT | 51 | RED | 25 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CETUSUSDT | 22 | GREEN | 7 | No |
| CFGUSDT | 83 | GREEN | 8 | No |
| CFXUSDT | 78 | GREEN | 9 | No |
| CHILLGUYUSDT | 4 | RED | 10 | No |
| CHIPUSDT | 83 | GREEN | 13 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 7 | GREEN | 5 | No |
| CKBUSDT | 83 | GREEN | 15 | No |
| CLSUSDT | 30 | RED | 8 | No |
| COAIUSDT | 20 | RED | 5 | No |
| COMPUSDT | 55 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 32 | GREEN | 12 | No |
| CPUSDT | 35 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 48 | RED | 8 | No |
| CRVUSDT | 83 | GREEN | 18 | No |
| CTRUSDT | 30 | GREEN | 3 | No |
| CTUSDT | 83 | RED | 11 | No |
| CUSDT | 5 | GREEN | 6 | No |
| CVCUSDT | 17 | GREEN | 13 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 71 | GREEN | 9 | No |
| DASHUSDT | 83 | GREEN | 12 | No |
| DATAUSDT | 36 | GREEN | 6 | No |
| DEEPUSDT | 5 | RED | 6 | No |
| DEXEUSDT | 21 | GREEN | 7 | No |
| DGAIUSDT | 30 | RED | 8 | No |
| DIAUSDT | 45 | RED | 16 | No |
| DOGEUSDT | 83 | GREEN | 32 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 15 | RED | 8 | No |
| DOSUSDT | 56 | RED | 5 | No |
| DOTUSDT | 83 | GREEN | 13 | No |
| DRIFTUSDT | 15 | RED | 6 | No |
| DYDXUSDT | 7 | GREEN | 5 | No |
| DYMUSDT | 55 | RED | 6 | No |
| EDGEUSDT | 83 | RED | 15 | No |
| EGLDUSDT | 82 | RED | 15 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 82 | GREEN | 8 | No |
| ELICEUSDT | 25 | RED | 4 | No |
| ELSAUSDT | 57 | GREEN | 3 | No |
| ENAUSDT | 83 | RED | 33 | No |
| ENJUSDT | 17 | GREEN | 24 | No |
| ENSOUSDT | 25 | GREEN | 9 | No |
| ENSUSDT | 46 | RED | 6 | No |
| ERAUSDT | 35 | GREEN | 9 | No |
| ESPUSDT | 23 | GREEN | 19 | No |
| ETCUSDT | 83 | GREEN | 16 | No |
| ETHFIUSDT | 83 | GREEN | 15 | No |
| ETHUSDT | 83 | GREEN | 34 | No |
| EULUSDT | 72 | GREEN | 26 | No |
| EVAAUSDT | 83 | GREEN | 29 | No |
| FARTCOINUSDT | 83 | RED | 27 | No |
| FCXUSDT | 10 | GREEN | 2 | No |
| FETUSDT | 83 | GREEN | 13 | No |
| FFUSDT | 83 | GREEN | 23 | No |
| FIGHTUSDT | 83 | GREEN | 28 | No |
| FILUSDT | 83 | GREEN | 35 | No |
| FLOCKUSDT | 10 | GREEN | 3 | No |
| FLOKIUSDT | 73 | GREEN | 15 | No |
| FLUIDUSDT | 35 | RED | 18 | No |
| FLUXUSDT | 25 | RED | 4 | No |
| FOGOUSDT | 62 | RED | 17 | No |
| FOLKSUSDT | 35 | GREEN | 15 | No |
| FORMUSDT | 47 | RED | 14 | No |
| FRAXUSDT | 83 | GREEN | 26 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 83 | GREEN | 14 | No |
| GENIUSUSDT | 62 | RED | 10 | No |
| GIGGLEUSDT | 36 | GREEN | 15 | No |
| GMTUSDT | 5 | RED | 5 | No |
| GPSUSDT | 46 | GREEN | 18 | No |
| GRAMUSDT | 83 | GREEN | 8 | No |
| GRASSUSDT | 83 | GREEN | 18 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 25 | RED | 14 | No |
| GRVTUSDT | 59 | GREEN | 15 | No |
| GUSDT | 31 | RED | 25 | No |
| GWEIUSDT | 78 | RED | 12 | No |
| HAEDALUSDT | 52 | GREEN | 17 | No |
| HBARUSDT | 83 | GREEN | 32 | No |
| HOLOUSDT | 20 | RED | 21 | No |
| HOMEUSDT | 62 | RED | 30 | No |
| HUMAUSDT | 37 | GREEN | 25 | No |
| HUSDT | 32 | RED | 9 | No |
| HYPERUSDT | 25 | GREEN | 23 | No |
| HYPEUSDT | 83 | GREEN | 29 | No |
| ICNTUSDT | 83 | RED | 29 | No |
| ICPUSDT | 83 | GREEN | 18 | No |
| IDOLUSDT | 71 | GREEN | 16 | No |
| IDUSDT | 35 | RED | 13 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 37 | RED | 7 | No |
| INFYUSDT | 15 | RED | 7 | No |
| INITUSDT | 83 | GREEN | 32 | No |
| INJUSDT | 83 | RED | 26 | No |
| INUSDT | 25 | GREEN | 23 | No |
| INXUSDT | 3 | RED | 4 | No |
| IOSTUSDT | 9 | GREEN | 16 | No |
| IOTAUSDT | 10 | GREEN | 16 | No |
| IOTXUSDT | 41 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 72 | RED | 13 | No |
| JASMYUSDT | 65 | GREEN | 15 | No |
| JCTUSDT | 74 | GREEN | 10 | No |
| JOEUSDT | 36 | RED | 11 | No |
| JSTUSDT | 63 | RED | 6 | No |
| JTOUSDT | 83 | GREEN | 17 | No |
| JUPUSDT | 83 | GREEN | 17 | No |
| KAIAUSDT | 83 | GREEN | 8 | No |
| KAITOUSDT | 63 | GREEN | 10 | No |
| KASUSDT | 83 | GREEN | 12 | No |
| KATUSDT | 30 | GREEN | 14 | No |
| KAVAUSDT | 40 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 59 | RED | 20 | No |
| KITEUSDT | 81 | RED | 12 | No |
| KMNOUSDT | 52 | GREEN | 20 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 78 | GREEN | 16 | No |
| LAUSDT | 15 | GREEN | 13 | No |
| LAYERUSDT | 22 | GREEN | 28 | No |
| LDOUSDT | 83 | RED | 10 | No |
| LINKUSDT | 83 | GREEN | 28 | No |
| LISTAUSDT | 55 | RED | 4 | No |
| LITUSDT | 83 | RED | 17 | No |
| LPTUSDT | 35 | GREEN | 11 | No |
| LQTYUSDT | 1 | GREEN | 10 | No |
| LSKUSDT | 83 | GREEN | 10 | No |
| LTCUSDT | 83 | GREEN | 29 | No |
| LUMIAUSDT | 41 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 27 | GREEN | 4 | No |
| MAGICUSDT | 40 | GREEN | 18 | No |
| MAGMAUSDT | 78 | GREEN | 37 | No |
| MANAUSDT | 10 | GREEN | 11 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 78 | GREEN | 13 | No |
| MARSCOINUSDT | 83 | GREEN | 21 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 61 | GREEN | 4 | No |
| MEMEUSDT | 79 | RED | 25 | No |
| METISUSDT | 20 | GREEN | 8 | No |
| METUSDT | 63 | RED | 15 | No |
| MEUSDT | 31 | GREEN | 12 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 32 | GREEN | 16 | No |
| MIRAUSDT | 67 | GREEN | 27 | No |
| MMTUSDT | 83 | GREEN | 11 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 83 | RED | 22 | No |
| MOODENGUSDT | 8 | GREEN | 12 | No |
| MORPHOUSDT | 83 | RED | 10 | No |
| MOVEUSDT | 57 | GREEN | 17 | No |
| MUBARAKUSDT | 76 | RED | 24 | No |
| MUSDT | 34 | GREEN | 29 | No |
| MYXUSDT | 20 | GREEN | 23 | No |
| NAORISUSDT | 57 | GREEN | 7 | No |
| NEARUSDT | 83 | RED | 37 | No |
| NEMUSDT | 47 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 84 | RED | 14 | No |
| NILUSDT | 20 | GREEN | 5 | No |
| NMRUSDT | 43 | RED | 17 | No |
| NOTUSDT | 80 | RED | 24 | No |
| NTSKUSDT | 50 | RED | 4 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 17 | RED | 9 | No |
| ONDOUSDT | 83 | GREEN | 22 | No |
| ONEUSDT | 15 | GREEN | 32 | No |
| ONGUSDT | 10 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 80 | GREEN | 24 | No |
| OPNUSDT | 15 | RED | 22 | No |
| OPUSDT | 83 | GREEN | 29 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 66 | RED | 5 | No |
| OUSDT | 83 | GREEN | 26 | Yes |
| PARTIUSDT | 53 | RED | 12 | No |
| PBRUSDT | 20 | GREEN | 4 | No |
| PENDLEUSDT | 83 | GREEN | 19 | No |
| PENGUUSDT | 83 | GREEN | 29 | No |
| PEOPLEUSDT | 55 | GREEN | 20 | No |
| PEPEUSDT | 83 | RED | 33 | No |
| PHAUSDT | 51 | GREEN | 17 | No |
| PIEVERSEUSDT | 83 | GREEN | 28 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 83 | GREEN | 34 | No |
| PIXELUSDT | 30 | GREEN | 2 | No |
| PLUMEUSDT | 69 | GREEN | 9 | No |
| POLUSDT | 84 | GREEN | 12 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 83 | GREEN | 31 | Yes |
| POPCATUSDT | 17 | RED | 30 | No |
| POWERUSDT | 83 | GREEN | 37 | No |
| POWRUSDT | 25 | RED | 28 | No |
| PRLUSDT | 47 | GREEN | 20 | No |
| PROMUSDT | 84 | GREEN | 10 | No |
| PROSUSDT | 58 | RED | 10 | No |
| PROVEUSDT | 27 | RED | 13 | No |
| PUMPUSDT | 83 | GREEN | 29 | No |
| PYTHUSDT | 83 | GREEN | 15 | No |
| QNTUSDT | 83 | RED | 25 | No |
| QUSDT | 67 | RED | 10 | No |
| RAREUSDT | 17 | RED | 4 | No |
| RAVEUSDT | 73 | GREEN | 16 | No |
| RAYUSDT | 84 | RED | 12 | No |
| RECALLUSDT | 45 | GREEN | 7 | No |
| REDUSDT | 51 | RED | 32 | No |
| RENDERUSDT | 83 | GREEN | 25 | No |
| RESOLVUSDT | 62 | GREEN | 13 | No |
| REUSDT | 61 | GREEN | 23 | No |
| REZUSDT | 27 | GREEN | 8 | No |
| RIVERUSDT | 83 | RED | 30 | No |
| ROBOUSDT | 72 | RED | 11 | No |
| RUNEUSDT | 84 | GREEN | 20 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAFEUSDT | 10 | RED | 9 | No |
| SAHARAUSDT | 40 | GREEN | 29 | No |
| SANDUSDT | 76 | RED | 12 | No |
| SAPIENUSDT | 71 | RED | 3 | No |
| SEIUSDT | 83 | GREEN | 19 | No |
| SENTUSDT | 79 | RED | 25 | No |
| SHELLUSDT | 56 | GREEN | 22 | No |
| SHIBUSDT | 83 | GREEN | 24 | No |
| SIRENUSDT | 65 | RED | 10 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 83 | GREEN | 33 | No |
| SKYUSDT | 80 | RED | 15 | No |
| SLXUSDT | 5 | GREEN | 10 | No |
| SOLUSDT | 83 | GREEN | 36 | No |
| SOMIUSDT | 56 | RED | 12 | No |
| SONICUSDT | 13 | GREEN | 6 | No |
| SOONUSDT | 45 | RED | 6 | No |
| SPACEUSDT | 40 | RED | 19 | No |
| SPELLUSDT | 7 | GREEN | 14 | No |
| SPKUSDT | 58 | RED | 10 | No |
| SPXUSDT | 37 | GREEN | 5 | No |
| SQDUSDT | 10 | RED | 5 | No |
| SSVUSDT | 5 | GREEN | 8 | No |
| STONKUSDT | 80 | RED | 13 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 83 | GREEN | 32 | Yes |
| STXUSDT | 85 | GREEN | 13 | No |
| SUIUSDT | 83 | GREEN | 29 | No |
| SUPERUSDT | 35 | RED | 16 | No |
| SUSDT | 5 | GREEN | 21 | No |
| SUSHIUSDT | 10 | RED | 8 | No |
| SYNUSDT | 61 | RED | 13 | No |
| SYRUPUSDT | 42 | RED | 2 | No |
| TAGUSDT | 53 | GREEN | 7 | No |
| TAIKOUSDT | 36 | RED | 17 | No |
| TAOUSDT | 83 | GREEN | 39 | No |
| THETAUSDT | 20 | GREEN | 4 | No |
| THEUSDT | 15 | RED | 13 | No |
| TIAUSDT | 83 | GREEN | 17 | No |
| TLMUSDT | 25 | GREEN | 23 | No |
| TNSRUSDT | 42 | RED | 16 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 32 | GREEN | 1 | No |
| TRBUSDT | 70 | GREEN | 7 | No |
| TRIAUSDT | 22 | GREEN | 32 | No |
| TRUMPUSDT | 83 | GREEN | 32 | No |
| TRUSTUSDT | 83 | GREEN | 18 | No |
| TRXUSDT | 83 | RED | 13 | No |
| TURBOUSDT | 12 | RED | 29 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 55 | RED | 6 | No |
| UBUSDT | 43 | RED | 25 | No |
| UMAUSDT | 15 | GREEN | 7 | No |
| UNITASUSDT | 72 | GREEN | 10 | No |
| UNIUSDT | 83 | GREEN | 25 | No |
| USDJPYUSDT | 37 | GREEN | 5 | No |
| USELESSUSDT | 83 | GREEN | 26 | No |
| USUALUSDT | 30 | GREEN | 8 | No |
| USUSDT | 17 | RED | 29 | No |
| VANAUSDT | 60 | RED | 8 | No |
| VELVETUSDT | 25 | RED | 33 | No |
| VETUSDT | 70 | RED | 6 | No |
| VIRTUALUSDT | 84 | GREEN | 9 | No |
| VTHOUSDT | 55 | GREEN | 26 | No |
| VVVUSDT | 83 | RED | 31 | No |
| WAXPUSDT | 10 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 50 | RED | 11 | No |
| WIFUSDT | 83 | GREEN | 25 | No |
| WLDUSDT | 83 | RED | 24 | No |
| WLFIUSDT | 83 | GREEN | 10 | No |
| WOOUSDT | 28 | RED | 18 | No |
| WUSDT | 84 | GREEN | 28 | No |
| XAIUSDT | 20 | RED | 24 | No |
| XANUSDT | 37 | RED | 9 | No |
| XLMUSDT | 83 | GREEN | 28 | No |
| XMRUSDT | 83 | GREEN | 19 | No |
| XPINUSDT | 10 | GREEN | 12 | No |
| XPLUSDT | 83 | GREEN | 18 | No |
| XRPUSDT | 83 | GREEN | 34 | No |
| XTZUSDT | 47 | RED | 13 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 22 | GREEN | 8 | No |
| ZAMAUSDT | 59 | GREEN | 20 | No |
| ZBTUSDT | 29 | RED | 2 | No |
| ZECUSDT | 83 | GREEN | 30 | No |
| ZENUSDT | 62 | GREEN | 15 | No |
| ZESTUSDT | 32 | RED | 10 | No |
| ZETAUSDT | 81 | GREEN | 12 | No |
| ZILUSDT | 77 | GREEN | 13 | No |
| ZKCUSDT | 20 | RED | 4 | No |
| ZKPUSDT | 17 | RED | 4 | No |
| ZKUSDT | 83 | RED | 19 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 83 | RED | 28 | No |
| ZRXUSDT | 10 | GREEN | 27 | No |
| 牛来USDT | 72 | GREEN | 13 | No |
| 龙虾USDT | 79 | GREEN | 11 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4427 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 18 | 1604 |
| $100m+ 24h futures turnover | 5 | 500 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7695; negative outcomes: 15645; flat: 0
- Win rate among scored outcomes: 33.0%
- Gross positive outcomes: 31133.646632 USDT
- Gross negative outcomes: 63502.122672 USDT
- Total estimated net after trading fees: -32368.476040 USDT
- Profit factor (gross gains / gross losses): 0.490
- Average winning outcome: 4.045958 USDT
- Average losing outcome: -4.058940 USDT
- Mean estimated net result: -24.18 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3210 | 1320 | 1890 | -1.52 |
| breakout | 2109 | 418 | 1691 | -54.66 |
| ema_volume | 18021 | 5957 | 12064 | -24.65 |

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
