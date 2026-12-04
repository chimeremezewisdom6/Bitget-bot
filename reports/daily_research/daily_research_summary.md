# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-04T22:30:52.537423+00:00
- Session ended UTC: not recorded
- Collector cycles: 2
- Distinct symbols observed: 291
- Current Bitget turnover-watchlist contracts: 126
- Market observation rows: 6000
- Candidate signals eligible for entry evaluation: 1344
- Watch-only RSI conditions (no entry): 1825
- Two-snapshot order-book shadow outcomes: 7575
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 2921
- Checks meeting 40+ same-colour candles: 0

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 872
- Breakout-based trend starts found: 13702 (LONG: 5774; SHORT: 7928)
- Average direction-matching candle share in first hour: 32.6%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 871
- Complete trend events with early-window measurements: 13626

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 13626 | 45.6% | 7032/13626 (51.6%) | 0.0831% |
| 10 | 13626 | 38.2% | 7098/13626 (52.1%) | 0.1041% |
| 15 | 13626 | 35.8% | 7175/13626 (52.7%) | 0.1106% |
| 20 | 13626 | 34.8% | 7042/13626 (51.7%) | 0.0902% |
| 30 | 13626 | 33.6% | 6976/13626 (51.2%) | 0.0700% |
| 60 | 13626 | 32.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 283
- LONG/SHORT ignition candidates (score at least 4/7): 198
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| PIEVERSEUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -0.7255% | -1.0719% | 0.3707% | 2.418x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| RAYUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -5.2991% | -7.7874% | 3.3346% | 1.829x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| FIGHTUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 5.6466% | 6.4161% | 2.9359% | 29.857x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BILLUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -8.1252% | -8.8838% | 0.3833% | 13.234x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| BTCUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -2.8498% | -4.5196% | -8.0543% | 6.69x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| ETHUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -4.5554% | -6.0304% | -2.2685% | 9.599x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| XRPUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -4.298% | -5.617% | -2.3662% | 10.493x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| HYPEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -2.7803% | -3.6308% | -0.2672% | 20.297x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| NEARUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -7.1161% | -7.1658% | 0.0392% | 18.734x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.6989% | -7.8386% | -1.2971% | 19.52x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| PEPEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.9325% | -7.4775% | -1.7067% | 12.897x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| DOGEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.0107% | -6.6959% | -15.8588% | 15.824x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SUIUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.5931% | -7.3312% | -10.8769% | 10.576x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| MMTUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.5828% | -7.567% | -11.8337% | 8.529x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| ELSAUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -3.5536% | -4.3198% | -3.7214% | 7.872x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ADAUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.6879% | -7.3263% | -2.1715% | 15.381x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ARIAUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -2.6451% | -3.7865% | -4.2744% | 13.672x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| WLDUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -7.215% | -8.8374% | -2.3285% | 6.867x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| PUMPUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.7234% | -7.8992% | -7.1296% | 27.587x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| UNIUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -7.2253% | -8.1014% | -1.2363% | 15.525x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| BNBUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.3616% | -7.6925% | -10.5864% | 13.01x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ARBUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.9216% | -7.8303% | -2.4737% | 7.163x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| LINKUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -4.6754% | -6.3179% | -1.9959% | 17.104x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| INJUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.8294% | -6.6024% | -1.4382% | 6.476x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| TAOUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.7225% | -7.3201% | -10.0275% | 15.31x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| APTUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.1732% | -7.9877% | -9.6914% | 18.905x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| AVAXUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.3417% | -6.8283% | -3.5804% | 7.233x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ONDOUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.1723% | -7.7017% | -12.2339% | 29.595x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| TRUMPUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.4084% | -7.8723% | -10.542% | 23.954x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| AAVEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -7.5803% | -9.0674% | -1.7954% | 27.932x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| LTCUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.3549% | -7.8755% | -1.0879% | 20.76x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| QNTUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -4.2844% | -5.5045% | -6.0263% | 2.583x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| BCHUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -4.6697% | -5.9704% | -9.5701% | 9.042x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| XLMUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -4.7036% | -5.5814% | -1.0784% | 14.062x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| FILUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -7.336% | -9.5686% | -14.0817% | 10.358x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| FARTCOINUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -7.9398% | -9.8294% | -14.4713% | 11.423x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SHIBUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -5.4557% | -7.2401% | -2.4647% | 12.134x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ZROUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -7.4299% | -8.0572% | -14.7699% | 17.027x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| RENDERUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -6.3103% | -7.9451% | -1.942% | 5.089x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| DOSUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -10.1813% | -12.2126% | -1.7215% | 42.263x | 1/4 | NO_CLEAR_OI_CONFIRMATION |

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
| 1000BONKUSDT | 14 | RED | 27 | No |
| 1000SATSUSDT | 4 | RED | 17 | No |
| 1MBABYDOGEUSDT | 2 | RED | 20 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 14 | RED | 38 | No |
| ACEUSDT | 12 | RED | 33 | No |
| ACTUSDT | 2 | RED | 31 | No |
| ACUUSDT | 9 | RED | 4 | No |
| ADAUSDT | 14 | RED | 32 | No |
| AEONUSDT | 13 | GREEN | 15 | No |
| AEROUSDT | 14 | RED | 22 | No |
| AGLDUSDT | 1 | RED | 5 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 14 | RED | 32 | No |
| ALGOUSDT | 14 | GREEN | 31 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 14 | RED | 24 | No |
| ALTUSDT | 4 | RED | 11 | No |
| AMDLUSDT | 14 | RED | 16 | No |
| APEUSDT | 2 | RED | 22 | No |
| APRUSDT | 14 | RED | 27 | No |
| APTUSDT | 14 | RED | 35 | No |
| ARBUSDT | 14 | RED | 33 | No |
| ARIAUSDT | 14 | RED | 29 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARTYUSDT | 2 | GREEN | 5 | No |
| ARUSDT | 14 | RED | 27 | No |
| ARXUSDT | 12 | RED | 15 | No |
| ASTERUSDT | 14 | RED | 28 | No |
| ATOMUSDT | 14 | RED | 23 | No |
| ATUSDT | 12 | RED | 21 | No |
| AVAXUSDT | 14 | RED | 32 | No |
| AXISUSDT | 13 | RED | 24 | No |
| AXSUSDT | 2 | RED | 17 | No |
| BABYUSDT | 12 | GREEN | 21 | No |
| BANKUSDT | 14 | RED | 25 | No |
| BARDUSDT | 11 | RED | 11 | No |
| BASEDUSDT | 2 | RED | 22 | No |
| BATUSDT | 5 | RED | 13 | No |
| BCHUSDT | 14 | RED | 35 | No |
| BEAMUSDT | 14 | RED | 11 | No |
| BEATUSDT | 14 | RED | 36 | No |
| BERAUSDT | 7 | RED | 14 | No |
| BGBUSDT | 14 | RED | 30 | No |
| BIGTIMEUSDT | 7 | RED | 29 | No |
| BILLUSDT | 2 | RED | 33 | No |
| BLESSUSDT | 14 | RED | 32 | No |
| BLURUSDT | 12 | GREEN | 22 | No |
| BNBUSDT | 14 | RED | 35 | No |
| BOMEUSDT | 14 | RED | 25 | No |
| BREVUSDT | 13 | RED | 15 | No |
| BRUSDT | 8 | RED | 34 | No |
| BSBUSDT | 2 | RED | 25 | No |
| BTCUSDT | 14 | RED | 39 | No |
| BTWUSDT | 14 | RED | 32 | No |
| BUSDT | 8 | RED | 16 | No |
| CAKEUSDT | 5 | RED | 26 | No |
| CAPUSDT | 9 | GREEN | 10 | No |
| CFGUSDT | 13 | RED | 15 | No |
| CFXUSDT | 2 | RED | 12 | No |
| CHIPUSDT | 14 | RED | 19 | No |
| CKBUSDT | 2 | GREEN | 27 | No |
| CLSUSDT | 12 | RED | 3 | No |
| COAIUSDT | 2 | RED | 22 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 13 | RED | 25 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CRVUSDT | 14 | RED | 30 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTUSDT | 14 | RED | 29 | No |
| CUSDT | 2 | RED | 6 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 14 | RED | 27 | No |
| DASHUSDT | 9 | RED | 28 | No |
| DEXEUSDT | 14 | RED | 20 | No |
| DGAIUSDT | 12 | RED | 21 | No |
| DOGEUSDT | 14 | RED | 38 | No |
| DOODUSDT | 5 | RED | 8 | No |
| DOSUSDT | 14 | RED | 28 | No |
| DOTUSDT | 14 | RED | 23 | No |
| EDGEUSDT | 7 | GREEN | 6 | No |
| EGLDUSDT | 6 | RED | 9 | No |
| EIGENUSDT | 11 | RED | 19 | No |
| ELICEUSDT | 9 | RED | 8 | No |
| ELSAUSDT | 14 | RED | 31 | No |
| ENAUSDT | 14 | RED | 32 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 12 | RED | 20 | No |
| ERAUSDT | 14 | RED | 22 | No |
| ETCUSDT | 14 | RED | 37 | No |
| ETHFIUSDT | 14 | RED | 21 | No |
| ETHUSDT | 14 | RED | 36 | No |
| EULUSDT | 2 | RED | 14 | No |
| EURUSDUSDT | 1 | GREEN | 4 | No |
| EVAAUSDT | 14 | RED | 31 | No |
| FARTCOINUSDT | 14 | RED | 35 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 14 | RED | 30 | No |
| FFUSDT | 8 | RED | 9 | No |
| FIGHTUSDT | 2 | GREEN | 36 | No |
| FILUSDT | 14 | RED | 36 | No |
| FLOCKUSDT | 8 | GREEN | 9 | No |
| FLOKIUSDT | 14 | RED | 28 | No |
| FLUIDUSDT | 3 | RED | 12 | No |
| FOLKSUSDT | 7 | RED | 20 | No |
| GALAUSDT | 14 | RED | 31 | No |
| GASUSDT | 2 | RED | 7 | No |
| GPSUSDT | 9 | GREEN | 5 | No |
| GRAMUSDT | 14 | RED | 28 | No |
| GRASSUSDT | 14 | RED | 21 | No |
| GRTUSDT | 5 | RED | 7 | No |
| GRVTUSDT | 12 | GREEN | 6 | No |
| GWEIUSDT | 12 | RED | 5 | No |
| HAEDALUSDT | 2 | RED | 16 | No |
| HBARUSDT | 14 | RED | 35 | No |
| HOMEUSDT | 2 | RED | 27 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 14 | RED | 18 | No |
| HUSDT | 12 | RED | 21 | No |
| HYPEUSDT | 14 | RED | 37 | No |
| ICNTUSDT | 14 | RED | 20 | No |
| ICPUSDT | 14 | RED | 31 | No |
| IDOLUSDT | 14 | RED | 36 | No |
| INFYUSDT | 3 | RED | 2 | No |
| INITUSDT | 14 | RED | 28 | No |
| INJUSDT | 14 | RED | 32 | No |
| INXUSDT | 12 | GREEN | 15 | No |
| IOSTUSDT | 10 | RED | 16 | No |
| IRYSUSDT | 14 | RED | 32 | No |
| JASMYUSDT | 2 | GREEN | 13 | No |
| JCTUSDT | 14 | RED | 32 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JTOUSDT | 13 | RED | 25 | No |
| JUPUSDT | 14 | RED | 25 | No |
| KAIAUSDT | 3 | RED | 16 | No |
| KAITOUSDT | 14 | RED | 22 | No |
| KASUSDT | 14 | RED | 29 | No |
| KAVAUSDT | 9 | RED | 12 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 9 | GREEN | 18 | No |
| KITEUSDT | 14 | RED | 12 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 14 | RED | 34 | No |
| LAUSDT | 8 | GREEN | 17 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 14 | RED | 25 | No |
| LINKUSDT | 14 | RED | 35 | No |
| LISTAUSDT | 12 | GREEN | 35 | No |
| LITUSDT | 14 | RED | 22 | No |
| LSKUSDT | 14 | RED | 20 | No |
| LTCUSDT | 14 | RED | 35 | No |
| LUNCUSDT | 14 | RED | 9 | No |
| LYNUSDT | 1 | RED | 19 | No |
| MAGICUSDT | 11 | GREEN | 14 | No |
| MAGMAUSDT | 12 | RED | 27 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 8 | RED | 25 | No |
| MARSCOINUSDT | 14 | RED | 35 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 14 | RED | 16 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 2 | RED | 31 | No |
| METUSDT | 7 | RED | 4 | No |
| MEUSDT | 12 | RED | 22 | No |
| MMTUSDT | 14 | RED | 30 | No |
| MONUSDT | 14 | RED | 20 | No |
| MOODENGUSDT | 4 | RED | 25 | No |
| MORPHOUSDT | 10 | RED | 31 | No |
| MOVEUSDT | 6 | RED | 19 | No |
| MOVRUSDT | 5 | RED | 16 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 14 | RED | 20 | No |
| MUSDT | 2 | RED | 12 | No |
| MYXUSDT | 13 | RED | 25 | No |
| NAORISUSDT | 14 | RED | 17 | No |
| NEARUSDT | 14 | GREEN | 31 | No |
| NEMUSDT | 10 | RED | 7 | No |
| NIGHTUSDT | 14 | RED | 30 | No |
| NILUSDT | 10 | GREEN | 12 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| ONDOUSDT | 14 | RED | 33 | No |
| ONEUSDT | 10 | GREEN | 15 | No |
| ONGUSDT | 13 | RED | 23 | No |
| OPGUSDT | 10 | RED | 19 | No |
| OPUSDT | 14 | RED | 25 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 14 | RED | 28 | No |
| OUSDT | 5 | RED | 20 | No |
| PARTIUSDT | 2 | RED | 26 | No |
| PBRUSDT | 8 | RED | 5 | No |
| PENDLEUSDT | 14 | RED | 31 | No |
| PENGUUSDT | 14 | RED | 28 | No |
| PEOPLEUSDT | 13 | RED | 33 | No |
| PEPEUSDT | 14 | RED | 37 | No |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 14 | RED | 30 | No |
| PIPPINUSDT | 13 | RED | 26 | No |
| PIUSDT | 14 | RED | 27 | No |
| PIXELUSDT | 1 | GREEN | 22 | No |
| PLUMEUSDT | 14 | RED | 13 | No |
| PNUTUSDT | 5 | RED | 22 | No |
| POLUSDT | 14 | RED | 23 | No |
| PONSUSDT | 14 | RED | 35 | No |
| POPCATUSDT | 4 | RED | 36 | No |
| POWERUSDT | 10 | GREEN | 12 | No |
| PROMUSDT | 14 | RED | 15 | No |
| PROSUSDT | 9 | GREEN | 11 | No |
| PUMPUSDT | 14 | RED | 35 | No |
| PYTHUSDT | 14 | RED | 25 | No |
| QNTUSDT | 14 | RED | 34 | No |
| QUSDT | 11 | RED | 31 | No |
| RAREUSDT | 14 | RED | 14 | No |
| RAVEUSDT | 12 | RED | 27 | No |
| RAYUSDT | 14 | RED | 29 | No |
| RENDERUSDT | 14 | RED | 35 | No |
| REUSDT | 12 | GREEN | 6 | No |
| RIVERUSDT | 14 | RED | 28 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 7 | RED | 20 | No |
| SAHARAUSDT | 14 | RED | 18 | No |
| SANDUSDT | 14 | RED | 27 | No |
| SAPIENUSDT | 9 | RED | 12 | No |
| SEIUSDT | 14 | RED | 34 | No |
| SENTUSDT | 5 | GREEN | 13 | No |
| SHELLUSDT | 4 | RED | 12 | No |
| SHIBUSDT | 14 | RED | 33 | No |
| SIRENUSDT | 6 | RED | 31 | No |
| SKYAIUSDT | 13 | RED | 30 | No |
| SKYUSDT | 13 | RED | 24 | No |
| SLXUSDT | 5 | GREEN | 28 | No |
| SOLUSDT | 14 | RED | 37 | No |
| SOONUSDT | 10 | RED | 13 | No |
| SOPHUSDT | 2 | GREEN | 9 | No |
| SPACEUSDT | 11 | RED | 28 | No |
| SPKUSDT | 11 | RED | 26 | No |
| SPXUSDT | 5 | GREEN | 7 | No |
| SQDUSDT | 9 | RED | 14 | No |
| SSVUSDT | 4 | RED | 28 | No |
| STABLEUSDT | 2 | RED | 32 | No |
| STONKUSDT | 5 | RED | 32 | No |
| STRKUSDT | 14 | RED | 31 | No |
| STXUSDT | 14 | RED | 21 | No |
| SUIUSDT | 14 | RED | 33 | No |
| SUSDT | 2 | RED | 16 | No |
| SUSHIUSDT | 2 | RED | 6 | No |
| SYNUSDT | 4 | RED | 14 | No |
| TAGUSDT | 2 | GREEN | 16 | No |
| TAOUSDT | 14 | RED | 37 | No |
| TIAUSDT | 14 | RED | 31 | No |
| TRBUSDT | 8 | RED | 32 | No |
| TRUMPUSDT | 14 | RED | 29 | No |
| TRXUSDT | 14 | RED | 25 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 13 | RED | 20 | No |
| UAIUSDT | 14 | RED | 21 | No |
| UBUSDT | 5 | RED | 13 | No |
| UNITASUSDT | 12 | RED | 18 | No |
| UNIUSDT | 14 | RED | 36 | No |
| USDBRLUSDT | 14 | RED | 10 | No |
| USDJPYUSDT | 11 | GREEN | 5 | No |
| USELESSUSDT | 14 | RED | 28 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 2 | RED | 12 | No |
| VANAUSDT | 2 | GREEN | 27 | No |
| VELVETUSDT | 14 | RED | 28 | No |
| VETUSDT | 1 | GREEN | 24 | No |
| VIRTUALUSDT | 14 | RED | 25 | No |
| VVVUSDT | 14 | RED | 31 | No |
| WAXPUSDT | 4 | RED | 20 | No |
| WIFUSDT | 14 | RED | 31 | No |
| WLDUSDT | 14 | RED | 33 | No |
| WLFIUSDT | 14 | GREEN | 25 | No |
| WUSDT | 2 | RED | 28 | No |
| XANUSDT | 2 | RED | 34 | No |
| XLMUSDT | 14 | RED | 36 | No |
| XMRUSDT | 14 | RED | 36 | No |
| XPLUSDT | 14 | RED | 29 | No |
| XRPUSDT | 14 | RED | 33 | No |
| XVGUSDT | 5 | GREEN | 14 | No |
| ZBTUSDT | 2 | RED | 17 | No |
| ZECUSDT | 14 | RED | 31 | No |
| ZENUSDT | 10 | RED | 17 | No |
| ZESTUSDT | 5 | RED | 9 | No |
| ZKUSDT | 7 | RED | 19 | No |
| ZROUSDT | 14 | RED | 32 | No |
| 牛来USDT | 14 | RED | 24 | No |
| 龙虾USDT | 13 | RED | 23 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 538 |
| $1m–$10m 24h futures turnover | 50 | 557 |
| $10m–$100m 24h futures turnover | 20 | 272 |
| $100m+ 24h futures turnover | 6 | 92 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 2915; negative outcomes: 4660; flat: 0
- Win rate among scored outcomes: 38.5%
- Gross positive outcomes: 25550.225682 USDT
- Gross negative outcomes: 40975.564312 USDT
- Total estimated net after trading fees: -15425.338630 USDT
- Profit factor (gross gains / gross losses): 0.624
- Average winning outcome: 8.765086 USDT
- Average losing outcome: -8.793040 USDT
- Mean estimated net result: -36.51 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 1218 | 579 | 639 | -3.11 |
| breakout | 699 | 130 | 569 | -90.22 |
| ema_volume | 5658 | 2206 | 3452 | -37.06 |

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
