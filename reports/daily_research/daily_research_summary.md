# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-18T18:05:40.953899+00:00
- Session ended UTC: not recorded
- Collector cycles: 79
- Distinct symbols observed: 217
- Current Bitget turnover-watchlist contracts: 120
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2637
- Watch-only RSI conditions (no entry): 4655
- Two-snapshot order-book shadow outcomes: 22708
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 13821
- Checks meeting 40+ same-colour candles: 13

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 808
- Breakout-based trend starts found: 12678 (LONG: 6740; SHORT: 5938)
- Average direction-matching candle share in first hour: 28.2%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 808
- Complete trend events with early-window measurements: 12678

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12678 | 42.5% | 6014/12678 (47.4%) | -0.0098% |
| 10 | 12678 | 34.8% | 6116/12678 (48.2%) | -0.0005% |
| 15 | 12678 | 32.4% | 6036/12678 (47.6%) | -0.0066% |
| 20 | 12678 | 31.1% | 6032/12678 (47.6%) | -0.0083% |
| 30 | 12678 | 29.6% | 6092/12678 (48.1%) | -0.0130% |
| 60 | 12678 | 28.2% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 158
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| XPLUSDT | LONG | 8 / 7 | IGNITION_CANDIDATE | 1.5286% | 1.2435% | 0.5842% | 3.275x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ATOMUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.7535% | 0.7535% | 0.7324% | 4.803x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SANDUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.5684% | 1.4991% | 3.1617% | 36.11x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ORDIUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.4608% | 1.5957% | 1.5111% | 8.259x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| 牛来USDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 2.7254% | 2.205% | 3.2451% | 1.653x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.6802% | 1.8942% | 2.134% | 19.718x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.7885% | 0.8453% | 0.5157% | 24.313x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.0374% | 1.0717% | 1.2856% | 28.274x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| RAYUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.3078% | 0.8134% | 1.8333% | 10.786x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BTCUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.0659% | 1.0736% | 1.0027% | 19.767x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 2.2762% | 2.1714% | 1.58% | 36.22x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SOLUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 2.0368% | 2.4905% | 2.3253% | 21.015x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.0867% | 1.0213% | 1.0525% | 21.197x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 2.1798% | 1.9926% | 2.0805% | 37.261x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.5317% | 0.4713% | 0.3587% | 11.815x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.327% | 4.4416% | 3.7046% | 1.915x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| NEARUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.2964% | 0.9788% | 1.1475% | 15.013x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| DOGEUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.3924% | 1.5823% | 1.565% | 21.997x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SUIUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.3315% | 1.2462% | 1.232% | 13.193x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FLOKIUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.894% | 0.7653% | 0.2842% | 2.965x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| UNIUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.3281% | 0.9122% | 1.2767% | 4.159x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.0473% | 1.1589% | 1.136% | 7.557x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.2009% | 1.0538% | 2.3353% | 16.719x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.8294% | 1.3578% | 1.3874% | 26.447x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SIRENUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.9865% | 1.6245% | 1.4503% | 3.122x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AVAXUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.2531% | 1.203% | 1.5441% | 55.686x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HBARUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.9257% | 0.8833% | 2.4121% | 30.233x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XLMUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.1094% | 0.8873% | 1.0492% | 15.279x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUMPUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.3528% | 1.9495% | 1.2622% | 4.0x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BCHUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.1193% | 1.1476% | 3.2089% | 120.965x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.7414% | 1.6364% | 1.4699% | 10.905x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 2.0021% | 2.5673% | 3.6312% | 7.082x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CFXUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.136% | 0.8414% | 0.7811% | 5.285x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LABUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.3951% | 1.4457% | 1.5302% | 10.677x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XMRUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8796% | 0.5075% | 0.7522% | 25.202x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.919% | 1.1404% | 2.029% | 10.172x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.3392% | 1.1394% | 1.4503% | 5.869x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ETCUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.2557% | 1.0269% | 0.329% | 36.885x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| IOTAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.1661% | 0.9631% | 0.9756% | 5.61x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.0926% | 1.0926% | 1.5362% | 472.478x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |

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
| ARUSDT | 53 | GREEN | 7 | No |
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
| BATUSDT | 31 | GREEN | 21 | No |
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
| BOMEUSDT | 32 | GREEN | 31 | No |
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
| COAIUSDT | 15 | RED | 5 | No |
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
| DATAUSDT | 18 | GREEN | 6 | No |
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
| FLUIDUSDT | 17 | GREEN | 13 | No |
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
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 23 | RED | 9 | No |
| MMTUSDT | 63 | GREEN | 35 | No |
| MONUSDT | 63 | RED | 26 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 59 | GREEN | 10 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 59 | GREEN | 11 | No |
| MUSDT | 41 | GREEN | 11 | No |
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
| PEOPLEUSDT | 41 | GREEN | 21 | No |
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
| SONICUSDT | 8 | RED | 7 | No |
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
| VETUSDT | 15 | RED | 9 | No |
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
| Under $1m 24h futures turnover | 50 | 4861 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 17 | 1658 |
| $100m+ 24h futures turnover | 3 | 300 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 4966; negative outcomes: 17742; flat: 0
- Win rate among scored outcomes: 21.9%
- Gross positive outcomes: 13714.087234 USDT
- Gross negative outcomes: 61809.081925 USDT
- Total estimated net after trading fees: -48094.994691 USDT
- Profit factor (gross gains / gross losses): 0.222
- Average winning outcome: 2.761596 USDT
- Average losing outcome: -3.483772 USDT
- Mean estimated net result: -37.94 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2970 | 642 | 2328 | -32.41 |
| breakout | 3693 | 660 | 3033 | -50.07 |
| ema_volume | 16045 | 3664 | 12381 | -36.17 |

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
