# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-04T22:30:52.537423+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 291
- Current Bitget turnover-watchlist contracts: 126
- Market observation rows: 6200
- Candidate signals eligible for entry evaluation: 1557
- Watch-only RSI conditions (no entry): 1892
- Two-snapshot order-book shadow outcomes: 9867
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 3121
- Checks meeting 40+ same-colour candles: 2

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 874
- Breakout-based trend starts found: 13732 (LONG: 5781; SHORT: 7951)
- Average direction-matching candle share in first hour: 32.5%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 873
- Complete trend events with early-window measurements: 13656

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 13656 | 45.6% | 7045/13656 (51.6%) | 0.0823% |
| 10 | 13656 | 38.2% | 7113/13656 (52.1%) | 0.1036% |
| 15 | 13656 | 35.7% | 7188/13656 (52.6%) | 0.1101% |
| 20 | 13656 | 34.8% | 7057/13656 (51.7%) | 0.0897% |
| 30 | 13656 | 33.6% | 6990/13656 (51.2%) | 0.0696% |
| 60 | 13656 | 32.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 283
- LONG/SHORT ignition candidates (score at least 4/7): 140
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| TIAUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -5.9865% | -5.6684% | 2.7077% | 1.756x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -9.4228% | -9.7306% | 2.2101% | 8.435x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| HUMAUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -5.1653% | -5.3608% | 1.5469% | 1.617x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -5.2316% | -4.5554% | 1.2417% | 1.884x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| CPUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -7.297% | -8.1163% | 6.1039% | 6.494x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| PEOPLEUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -5.5541% | -5.6297% | 0.641% | 2.987x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| TRBUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -4.3855% | -4.6928% | 0.5248% | 7.446x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| MOVRUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -6.4674% | -6.6534% | 5.021% | 1.724x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| SSVUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -5.4933% | -4.9356% | 0.7546% | 1.79x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| BASEDUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -6.4942% | -5.5849% | 0.8012% | 5.705x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| BTCUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.499% | -6.0116% | -5.7525% | 1.82x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| NEARUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.2941% | -5.7095% | 2.1633% | 1.448x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.7481% | -6.0889% | 1.9631% | 1.448x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.5062% | -6.003% | 0.376% | 0.777x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.2665% | -6.3651% | -3.9566% | 1.539x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| CYSUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -10.3383% | -10.6742% | 0.7246% | 2.331x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| UNIUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.5707% | -5.6732% | 2.3647% | 0.944x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.1496% | -6.687% | -4.0265% | 1.503x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| INJUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.3208% | -5.102% | 2.7415% | 0.887x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| APTUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.3086% | -6.162% | -0.8477% | 1.516x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| VVVUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -2.9593% | -3.2433% | 0.8853% | 1.117x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| SHIBUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -4.9696% | -4.8409% | 2.4479% | 0.818x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| MUBARAKUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -3.5946% | -4.3586% | 1.3114% | 2.094x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ICNTUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.5411% | -6.8182% | 0.5682% | 8.293x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.8614% | -7.2034% | 0.6584% | 1.396x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| CRVUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.0629% | -6.422% | 1.5757% | 0.665x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| APRUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.4229% | -6.9897% | -5.0419% | 1.681x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| CTUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.1525% | -7.618% | -10.6813% | 1.876x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| SANDUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.7313% | -5.6962% | -3.107% | 2.872x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| OPUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.5118% | -5.6604% | -3.9772% | 1.514x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| ORDIUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.6137% | -5.793% | 1.8987% | 2.25x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| BREVUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -4.9245% | -5.386% | 1.48% | 0.554x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| CFGUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.929% | -9.4608% | -18.1093% | 18.074x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| ENSUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.0074% | -4.9724% | 1.2925% | 1.548x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.0641% | -5.2432% | -3.7468% | 2.007x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| BOMEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.125% | -6.6918% | -3.6586% | 3.682x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| BEAMUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -2.6349% | -3.3022% | -0.6908% | 8.612x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ONGUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -4.8427% | -5.4008% | 1.5023% | 0.945x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| EGLDUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.0086% | -5.8219% | 3.2396% | 0.267x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| MEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.0214% | -5.1691% | -0.3867% | 3.739x | 0/5 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| EVAAUSDT | SHORT | 2026-11-24 03:44 | 19 | 41 | 0 | 41 / 60 | 68.33% | -1.3488%
| EVAAUSDT | SHORT | 2026-12-04 17:09 | 18 | 41 | 1 | 41 / 60 | 68.33% | 42.2713%
| BEATUSDT | SHORT | 2026-12-04 14:27 | 18 | 41 | 1 | 41 / 60 | 68.33% | 4.7247%
| SKYUSDT | SHORT | 2026-11-23 07:49 | 17 | 40 | 3 | 40 / 60 | 66.67% | 6.3317%
| SOLUSDT | LONG | 2026-11-24 22:04 | 40 | 20 | 0 | 40 / 60 | 66.67% | 0.3963%
| PROSUSDT | LONG | 2026-11-25 06:48 | 40 | 20 | 0 | 40 / 60 | 66.67% | 11.0494%
| ETHUSDT | SHORT | 2026-12-03 23:58 | 19 | 40 | 1 | 40 / 60 | 66.67% | 0.2422%
| PARTIUSDT | SHORT | 2026-12-04 18:10 | 19 | 40 | 1 | 40 / 60 | 66.67% | 19.6536%
| PROMUSDT | LONG | 2026-11-23 14:10 | 39 | 21 | 0 | 39 / 60 | 65.0% | 12.4267%
| PROMUSDT | LONG | 2026-11-23 14:10 | 39 | 21 | 0 | 39 / 60 | 65.0% | 12.4267%
| EVAAUSDT | SHORT | 2026-11-25 01:53 | 20 | 39 | 1 | 39 / 60 | 65.0% | 3.5352%
| PONSUSDT | LONG | 2026-11-25 16:54 | 39 | 21 | 0 | 39 / 60 | 65.0% | 5.3471%
| EVAAUSDT | SHORT | 2026-12-04 19:39 | 21 | 39 | 0 | 39 / 60 | 65.0% | 30.4195%
| CYSUSDT | LONG | 2026-11-23 16:29 | 38 | 22 | 0 | 38 / 60 | 63.33% | 10.4336%
| CYSUSDT | LONG | 2026-11-23 16:29 | 38 | 22 | 0 | 38 / 60 | 63.33% | 10.4336%
| XMRUSDT | LONG | 2026-11-24 03:37 | 38 | 18 | 4 | 38 / 60 | 63.33% | 1.7838%
| LABUSDT | LONG | 2026-11-23 13:56 | 38 | 22 | 0 | 38 / 60 | 63.33% | 4.0981%
| UAIUSDT | LONG | 2026-11-23 13:57 | 38 | 22 | 0 | 38 / 60 | 63.33% | 3.1938%
| INITUSDT | SHORT | 2026-11-25 18:23 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.2657%
| CYSUSDT | LONG | 2026-11-25 01:58 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.6903%
| BTCUSDT | SHORT | 2026-12-04 14:15 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.9979%
| SOLUSDT | SHORT | 2026-12-04 14:36 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.3994%
| HYPEUSDT | SHORT | 2026-12-04 14:38 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.2274%
| HYPEUSDT | LONG | 2026-11-23 08:05 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.6854%
| ENAUSDT | SHORT | 2026-11-23 01:45 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.0189%
| TAOUSDT | SHORT | 2026-11-23 01:07 | 19 | 37 | 4 | 37 / 60 | 61.67% | 0.3284%
| TAOUSDT | SHORT | 2026-11-23 12:21 | 20 | 37 | 3 | 37 / 60 | 61.67% | 0.7265%
| BCHUSDT | LONG | 2026-11-23 14:25 | 37 | 23 | 0 | 37 / 60 | 61.67% | -0.2928%
| PONSUSDT | LONG | 2026-11-23 04:47 | 37 | 23 | 0 | 37 / 60 | 61.67% | 0.1246%
| BTWUSDT | SHORT | 2026-11-23 08:48 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.2253%
| MUBARAKUSDT | LONG | 2026-11-23 07:48 | 37 | 18 | 5 | 37 / 60 | 61.67% | 6.7039%
| TRXUSDT | LONG | 2026-11-23 13:50 | 37 | 21 | 2 | 37 / 60 | 61.67% | 1.037%
| LISTAUSDT | LONG | 2026-11-23 14:02 | 37 | 15 | 8 | 37 / 60 | 61.67% | 10.7115%
| HYPEUSDT | SHORT | 2026-11-24 09:54 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.499%
| EVAAUSDT | SHORT | 2026-11-24 02:34 | 23 | 37 | 0 | 37 / 60 | 61.67% | 13.2311%
| EVAAUSDT | LONG | 2026-11-24 04:48 | 37 | 23 | 0 | 37 / 60 | 61.67% | -1.2676%
| LISTAUSDT | LONG | 2026-11-23 14:02 | 37 | 15 | 8 | 37 / 60 | 61.67% | 10.7115%
| FARTCOINUSDT | LONG | 2026-11-23 13:55 | 37 | 23 | 0 | 37 / 60 | 61.67% | 6.6959%
| HYPEUSDT | LONG | 2026-11-25 16:25 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.3505%
| EVAAUSDT | LONG | 2026-11-25 09:38 | 37 | 23 | 0 | 37 / 60 | 61.67% | 8.8695%
| BLESSUSDT | SHORT | 2026-11-25 16:12 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.6164%
| PIEVERSEUSDT | SHORT | 2026-11-25 07:39 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.4411%
| OPGUSDT | LONG | 2026-11-25 15:33 | 37 | 20 | 3 | 37 / 60 | 61.67% | 2.6731%
| TAOUSDT | LONG | 2026-11-25 16:56 | 37 | 22 | 1 | 37 / 60 | 61.67% | 3.3353%
| BCHUSDT | LONG | 2026-11-25 16:57 | 37 | 22 | 1 | 37 / 60 | 61.67% | 2.486%
| FILUSDT | LONG | 2026-11-25 16:25 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.6985%
| ZECUSDT | LONG | 2026-12-04 18:22 | 37 | 23 | 0 | 37 / 60 | 61.67% | 2.345%
| EVAAUSDT | LONG | 2026-12-03 23:49 | 37 | 23 | 0 | 37 / 60 | 61.67% | -1.8758%
| STRKUSDT | LONG | 2026-12-04 10:19 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.8037%
| ALGOUSDT | LONG | 2026-12-04 00:23 | 37 | 23 | 0 | 37 / 60 | 61.67% | 3.449%
| BIGTIMEUSDT | LONG | 2026-12-04 03:38 | 37 | 20 | 3 | 37 / 60 | 61.67% | 12.7545%
| FIGHTUSDT | SHORT | 2026-12-04 00:00 | 23 | 37 | 0 | 37 / 60 | 61.67% | 4.0039%
| BLESSUSDT | LONG | 2026-12-04 14:13 | 37 | 23 | 0 | 37 / 60 | 61.67% | 3.3837%
| XMRUSDT | SHORT | 2026-12-04 14:15 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.4089%
| FARTCOINUSDT | SHORT | 2026-12-04 17:35 | 21 | 37 | 2 | 37 / 60 | 61.67% | 3.1994%
| VANAUSDT | SHORT | 2026-12-04 06:57 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.5047%
| BTCUSDT | SHORT | 2026-11-23 17:41 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.2298%
| SOLUSDT | SHORT | 2026-11-23 01:47 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.461%
| HYPEUSDT | LONG | 2026-11-23 13:26 | 36 | 24 | 0 | 36 / 60 | 60.0% | 7.9029%
| EVAAUSDT | SHORT | 2026-11-23 15:25 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.4704%
| PROMUSDT | LONG | 2026-11-23 09:56 | 36 | 24 | 0 | 36 / 60 | 60.0% | 20.2309%
| ARIAUSDT | SHORT | 2026-11-23 14:41 | 24 | 36 | 0 | 36 / 60 | 60.0% | 4.8708%
| QNTUSDT | LONG | 2026-11-23 08:08 | 36 | 22 | 2 | 36 / 60 | 60.0% | 2.0614%
| FILUSDT | LONG | 2026-11-23 05:14 | 36 | 20 | 4 | 36 / 60 | 60.0% | 1.3266%
| RENDERUSDT | SHORT | 2026-11-23 15:09 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4643%
| LSKUSDT | LONG | 2026-11-23 13:59 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.6173%
| HBARUSDT | SHORT | 2026-11-23 18:29 | 18 | 36 | 6 | 36 / 60 | 60.0% | 1.3016%
| FLOCKUSDT | SHORT | 2026-11-23 17:41 | 22 | 36 | 2 | 36 / 60 | 60.0% | 9.635%
| BTCUSDT | SHORT | 2026-11-23 17:41 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.2298%
| ETHUSDT | SHORT | 2026-11-24 01:50 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.0024%
| ETHUSDT | LONG | 2026-11-24 04:08 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.3842%
| HYPEUSDT | LONG | 2026-11-23 13:55 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.7575%
| PEPEUSDT | LONG | 2026-11-24 00:19 | 36 | 22 | 2 | 36 / 60 | 60.0% | 1.288%
| PEPEUSDT | SHORT | 2026-11-24 02:22 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.3615%
| EVAAUSDT | SHORT | 2026-11-23 15:25 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.4704%
| RENDERUSDT | SHORT | 2026-11-23 15:09 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4643%
| FARTCOINUSDT | SHORT | 2026-11-24 07:35 | 19 | 36 | 5 | 36 / 60 | 60.0% | 1.2365%
| PROSUSDT | LONG | 2026-11-24 11:02 | 36 | 23 | 1 | 36 / 60 | 60.0% | 5.4634%
| HBARUSDT | SHORT | 2026-11-23 18:29 | 18 | 36 | 6 | 36 / 60 | 60.0% | 1.3016%
| FLOCKUSDT | SHORT | 2026-11-23 17:41 | 22 | 36 | 2 | 36 / 60 | 60.0% | 9.635%
| LSKUSDT | LONG | 2026-11-23 13:59 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.6173%
| DGAIUSDT | LONG | 2026-11-24 11:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 1.3522%
| USELESSUSDT | LONG | 2026-11-24 00:15 | 36 | 21 | 3 | 36 / 60 | 60.0% | 1.7788%
| TRXUSDT | LONG | 2026-11-23 13:55 | 36 | 22 | 2 | 36 / 60 | 60.0% | 0.9622%
| INITUSDT | SHORT | 2026-11-23 19:57 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.2959%
| MAGMAUSDT | SHORT | 2026-11-24 01:06 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.2651%
| MYXUSDT | LONG | 2026-11-23 13:55 | 36 | 23 | 1 | 36 / 60 | 60.0% | 6.5704%
| MANTAUSDT | LONG | 2026-11-25 07:53 | 36 | 13 | 11 | 36 / 60 | 60.0% | 9.0723%
| ETHUSDT | SHORT | 2026-11-24 23:11 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.4291%
| ZECUSDT | LONG | 2026-11-25 03:20 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.2881%
| HYPEUSDT | SHORT | 2026-11-25 00:00 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.238%
| HYPEUSDT | SHORT | 2026-11-25 13:45 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.6024%
| PEPEUSDT | SHORT | 2026-11-25 12:37 | 23 | 36 | 1 | 36 / 60 | 60.0% | 2.2481%
| LISTAUSDT | LONG | 2026-11-25 06:54 | 36 | 24 | 0 | 36 / 60 | 60.0% | 8.6771%
| PIEVERSEUSDT | SHORT | 2026-11-25 00:42 | 24 | 36 | 0 | 36 / 60 | 60.0% | 2.3168%
| BNBUSDT | LONG | 2026-11-25 16:21 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.7472%
| SKYAIUSDT | LONG | 2026-11-25 03:49 | 36 | 24 | 0 | 36 / 60 | 60.0% | 4.4003%
| SKYAIUSDT | LONG | 2026-11-25 05:04 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.2892%
| BTWUSDT | LONG | 2026-11-25 05:46 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.0053%
| BTWUSDT | LONG | 2026-11-25 06:49 | 36 | 24 | 0 | 36 / 60 | 60.0% | 5.9231%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 11 | GREEN | 21 | No |
| 1000BONKUSDT | 15 | RED | 29 | No |
| 1000SATSUSDT | 5 | RED | 22 | No |
| 1MBABYDOGEUSDT | 3 | RED | 24 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 15 | RED | 36 | No |
| ACEUSDT | 12 | RED | 33 | No |
| ACTUSDT | 3 | RED | 30 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 15 | RED | 31 | No |
| AEONUSDT | 14 | RED | 17 | No |
| AEROUSDT | 15 | RED | 25 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 15 | RED | 34 | No |
| ALGOUSDT | 15 | GREEN | 30 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 15 | RED | 24 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 15 | RED | 18 | No |
| APEUSDT | 3 | RED | 27 | No |
| APRUSDT | 15 | RED | 32 | No |
| APTUSDT | 15 | RED | 35 | No |
| ARBUSDT | 15 | RED | 35 | No |
| ARIAUSDT | 15 | RED | 35 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 15 | RED | 31 | No |
| ARXUSDT | 12 | RED | 15 | No |
| ASTERUSDT | 15 | RED | 28 | No |
| ATOMUSDT | 15 | RED | 26 | No |
| ATUSDT | 12 | RED | 21 | No |
| AVAXUSDT | 15 | RED | 31 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 3 | RED | 23 | No |
| BABYUSDT | 12 | GREEN | 21 | No |
| BANKUSDT | 15 | RED | 30 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 3 | RED | 26 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 15 | RED | 35 | No |
| BEAMUSDT | 14 | RED | 11 | No |
| BEATUSDT | 15 | RED | 37 | No |
| BERAUSDT | 8 | RED | 25 | No |
| BGBUSDT | 15 | RED | 37 | No |
| BIGTIMEUSDT | 8 | RED | 32 | No |
| BILLUSDT | 3 | RED | 33 | No |
| BLESSUSDT | 15 | RED | 37 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 15 | RED | 35 | No |
| BOMEUSDT | 15 | RED | 30 | No |
| BREVUSDT | 14 | RED | 23 | No |
| BRUSDT | 9 | RED | 37 | No |
| BSBUSDT | 3 | RED | 27 | No |
| BTCUSDT | 15 | RED | 41 | Yes |
| BTWUSDT | 15 | RED | 31 | No |
| BUSDT | 9 | RED | 20 | No |
| CAKEUSDT | 6 | RED | 29 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 13 | RED | 15 | No |
| CFXUSDT | 3 | RED | 22 | No |
| CHIPUSDT | 15 | RED | 22 | No |
| CKBUSDT | 3 | RED | 30 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 3 | RED | 28 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 14 | RED | 27 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CRVUSDT | 15 | RED | 34 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 15 | RED | 33 | No |
| CUSDT | 3 | RED | 13 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 15 | RED | 29 | No |
| DASHUSDT | 10 | RED | 29 | No |
| DEXEUSDT | 15 | RED | 25 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 15 | RED | 36 | No |
| DOODUSDT | 5 | RED | 8 | No |
| DOSUSDT | 15 | RED | 34 | No |
| DOTUSDT | 15 | RED | 27 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 7 | RED | 34 | No |
| EIGENUSDT | 12 | RED | 22 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 15 | RED | 32 | No |
| ENAUSDT | 15 | RED | 33 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 13 | RED | 22 | No |
| ERAUSDT | 15 | RED | 25 | No |
| ETCUSDT | 15 | RED | 37 | No |
| ETHFIUSDT | 15 | RED | 24 | No |
| ETHUSDT | 15 | RED | 37 | No |
| EULUSDT | 3 | RED | 19 | No |
| EURUSDUSDT | 1 | GREEN | 4 | No |
| EVAAUSDT | 15 | RED | 35 | No |
| FARTCOINUSDT | 15 | RED | 34 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 15 | RED | 32 | No |
| FFUSDT | 9 | RED | 18 | No |
| FIGHTUSDT | 3 | GREEN | 36 | No |
| FILUSDT | 15 | RED | 35 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 15 | RED | 33 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 8 | RED | 26 | No |
| GALAUSDT | 15 | RED | 31 | No |
| GASUSDT | 3 | RED | 16 | No |
| GPSUSDT | 9 | GREEN | 5 | No |
| GRAMUSDT | 15 | RED | 30 | No |
| GRASSUSDT | 15 | RED | 26 | No |
| GRTUSDT | 5 | RED | 7 | No |
| GRVTUSDT | 12 | GREEN | 6 | No |
| GWEIUSDT | 12 | RED | 5 | No |
| HAEDALUSDT | 3 | RED | 24 | No |
| HBARUSDT | 15 | RED | 36 | No |
| HOMEUSDT | 3 | RED | 30 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 15 | RED | 25 | No |
| HUSDT | 13 | RED | 27 | No |
| HYPEUSDT | 15 | RED | 35 | No |
| ICNTUSDT | 15 | RED | 26 | No |
| ICPUSDT | 15 | RED | 33 | No |
| IDOLUSDT | 15 | RED | 37 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 15 | RED | 30 | No |
| INJUSDT | 15 | RED | 33 | No |
| INXUSDT | 12 | GREEN | 15 | No |
| IOSTUSDT | 10 | RED | 16 | No |
| IRYSUSDT | 15 | RED | 33 | No |
| JASMYUSDT | 3 | RED | 26 | No |
| JCTUSDT | 15 | RED | 31 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JTOUSDT | 14 | RED | 30 | No |
| JUPUSDT | 15 | RED | 27 | No |
| KAIAUSDT | 4 | RED | 24 | No |
| KAITOUSDT | 15 | RED | 25 | No |
| KASUSDT | 15 | RED | 29 | No |
| KAVAUSDT | 9 | RED | 12 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 14 | RED | 12 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 15 | RED | 35 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 15 | RED | 29 | No |
| LINKUSDT | 15 | RED | 37 | No |
| LISTAUSDT | 12 | GREEN | 35 | No |
| LITUSDT | 15 | RED | 24 | No |
| LSKUSDT | 15 | RED | 23 | No |
| LTCUSDT | 15 | RED | 35 | No |
| LUNCUSDT | 15 | RED | 15 | No |
| LYNUSDT | 2 | RED | 21 | No |
| MAGICUSDT | 11 | GREEN | 14 | No |
| MAGMAUSDT | 13 | RED | 30 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 9 | RED | 33 | No |
| MARSCOINUSDT | 15 | RED | 37 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 15 | RED | 23 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 3 | RED | 32 | No |
| METUSDT | 7 | RED | 4 | No |
| MEUSDT | 13 | RED | 27 | No |
| MMTUSDT | 15 | RED | 33 | No |
| MONUSDT | 15 | RED | 26 | No |
| MOODENGUSDT | 4 | RED | 25 | No |
| MORPHOUSDT | 11 | RED | 32 | No |
| MOVEUSDT | 7 | RED | 25 | No |
| MOVRUSDT | 6 | RED | 24 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 15 | RED | 25 | No |
| MUSDT | 2 | RED | 12 | No |
| MYXUSDT | 14 | RED | 30 | No |
| NAORISUSDT | 15 | RED | 25 | No |
| NEARUSDT | 15 | RED | 32 | No |
| NEMUSDT | 11 | GREEN | 4 | No |
| NIGHTUSDT | 15 | RED | 30 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 15 | RED | 33 | No |
| ONEUSDT | 11 | RED | 25 | No |
| ONGUSDT | 14 | RED | 27 | No |
| OPGUSDT | 11 | RED | 25 | No |
| OPUSDT | 15 | RED | 29 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 15 | RED | 32 | No |
| OUSDT | 6 | RED | 24 | No |
| PARTIUSDT | 3 | RED | 34 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 15 | RED | 34 | No |
| PENGUUSDT | 15 | RED | 32 | No |
| PEOPLEUSDT | 14 | RED | 34 | No |
| PEPEUSDT | 15 | RED | 34 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 15 | RED | 32 | No |
| PIPPINUSDT | 14 | RED | 33 | No |
| PIUSDT | 15 | RED | 28 | No |
| PIXELUSDT | 1 | GREEN | 22 | No |
| PLUMEUSDT | 15 | RED | 22 | No |
| PNUTUSDT | 5 | RED | 22 | No |
| POLUSDT | 15 | RED | 27 | No |
| PONSUSDT | 15 | RED | 36 | No |
| POPCATUSDT | 5 | RED | 38 | No |
| POWERUSDT | 10 | GREEN | 12 | No |
| PROMUSDT | 15 | RED | 20 | No |
| PROSUSDT | 10 | RED | 23 | No |
| PUMPUSDT | 15 | RED | 35 | No |
| PYTHUSDT | 15 | RED | 27 | No |
| QNTUSDT | 15 | RED | 36 | No |
| QUSDT | 12 | RED | 31 | No |
| RAREUSDT | 15 | RED | 23 | No |
| RAVEUSDT | 13 | RED | 30 | No |
| RAYUSDT | 15 | RED | 31 | No |
| RENDERUSDT | 15 | RED | 36 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 15 | RED | 31 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 8 | RED | 25 | No |
| SAHARAUSDT | 15 | RED | 25 | No |
| SANDUSDT | 15 | RED | 31 | No |
| SAPIENUSDT | 9 | RED | 12 | No |
| SEIUSDT | 15 | RED | 36 | No |
| SENTUSDT | 5 | GREEN | 13 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 15 | RED | 34 | No |
| SIRENUSDT | 7 | RED | 29 | No |
| SKYAIUSDT | 14 | RED | 36 | No |
| SKYUSDT | 13 | RED | 24 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SOLUSDT | 15 | RED | 32 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 2 | GREEN | 9 | No |
| SPACEUSDT | 12 | RED | 30 | No |
| SPKUSDT | 12 | RED | 30 | No |
| SPXUSDT | 5 | GREEN | 7 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 5 | RED | 31 | No |
| STABLEUSDT | 3 | RED | 30 | No |
| STONKUSDT | 6 | RED | 30 | No |
| STRKUSDT | 15 | RED | 33 | No |
| STXUSDT | 15 | RED | 22 | No |
| SUIUSDT | 15 | RED | 33 | No |
| SUSDT | 3 | RED | 20 | No |
| SUSHIUSDT | 3 | RED | 16 | No |
| SYNUSDT | 5 | RED | 23 | No |
| TAGUSDT | 3 | RED | 26 | No |
| TAOUSDT | 15 | RED | 37 | No |
| TIAUSDT | 15 | RED | 33 | No |
| TRBUSDT | 9 | RED | 31 | No |
| TRUMPUSDT | 15 | RED | 31 | No |
| TRXUSDT | 15 | RED | 28 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 14 | RED | 26 | No |
| UAIUSDT | 15 | RED | 30 | No |
| UBUSDT | 5 | RED | 13 | No |
| UNITASUSDT | 12 | RED | 18 | No |
| UNIUSDT | 15 | RED | 37 | No |
| USDBRLUSDT | 15 | GREEN | 9 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 15 | RED | 30 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 3 | GREEN | 29 | No |
| VELVETUSDT | 15 | RED | 31 | No |
| VETUSDT | 2 | RED | 27 | No |
| VIRTUALUSDT | 15 | RED | 30 | No |
| VVVUSDT | 15 | RED | 31 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 15 | RED | 31 | No |
| WLDUSDT | 15 | RED | 35 | No |
| WLFIUSDT | 15 | RED | 31 | No |
| WUSDT | 3 | RED | 30 | No |
| XANUSDT | 3 | RED | 38 | No |
| XLMUSDT | 15 | RED | 36 | No |
| XMRUSDT | 15 | RED | 38 | No |
| XPLUSDT | 15 | RED | 32 | No |
| XRPUSDT | 15 | RED | 40 | Yes |
| XVGUSDT | 5 | GREEN | 14 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 15 | RED | 33 | No |
| ZENUSDT | 11 | RED | 22 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZKUSDT | 8 | RED | 24 | No |
| ZROUSDT | 15 | RED | 36 | No |
| 牛来USDT | 15 | RED | 30 | No |
| 龙虾USDT | 14 | RED | 29 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 588 |
| $1m–$10m 24h futures turnover | 50 | 607 |
| $10m–$100m 24h futures turnover | 20 | 292 |
| $100m+ 24h futures turnover | 6 | 98 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5021; negative outcomes: 4846; flat: 0
- Win rate among scored outcomes: 50.9%
- Gross positive outcomes: 82340.681114 USDT
- Gross negative outcomes: 45004.878433 USDT
- Total estimated net after trading fees: 37335.802681 USDT
- Profit factor (gross gains / gross losses): 1.830
- Average winning outcome: 16.399259 USDT
- Average losing outcome: -9.287016 USDT
- Mean estimated net result: 73.50 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2286 | 1569 | 717 | 209.36 |
| breakout | 720 | 142 | 578 | -98.69 |
| ema_volume | 6861 | 3310 | 3551 | 46.30 |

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
