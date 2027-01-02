# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2027-01-02T02:20:48.727340+00:00
- Session ended UTC: not recorded
- Collector cycles: 4
- Distinct symbols observed: 228
- Current Bitget turnover-watchlist contracts: 123
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2553
- Watch-only RSI conditions (no entry): 4131
- Two-snapshot order-book shadow outcomes: 23316
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 52
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 810
- Breakout-based trend starts found: 12683 (LONG: 6224; SHORT: 6459)
- Average direction-matching candle share in first hour: 27.5%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 810
- Complete trend events with early-window measurements: 12683

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12683 | 41.1% | 6278/12683 (49.5%) | 0.1065% |
| 10 | 12683 | 33.9% | 6272/12683 (49.5%) | 0.0995% |
| 15 | 12683 | 31.4% | 6216/12683 (49.0%) | 0.0863% |
| 20 | 12683 | 30.2% | 6193/12683 (48.8%) | 0.0694% |
| 30 | 12683 | 28.8% | 6215/12683 (49.0%) | 0.0611% |
| 60 | 12683 | 27.5% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 208
- LONG/SHORT ignition candidates (score at least 4/7): 18
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| BANANAUSDT | SHORT | 7 / 7 | IGNITION_CANDIDATE | -2.0676% | -1.5638% | 0.8819% | 2.706x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| INITUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4969% | 0.6672% | 0.9447% | 0.782x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4796% | 0.4703% | 0.4001% | 0.262x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ATOMUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3172% | 0.249% | 0.4461% | 3.113x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AIOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.6431% | 0.9316% | 0.83% | 11.111x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| 1MCHEEMSUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.8428% | -1.1326% | 4.784% | 28.767x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ARXUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5271% | 1.0977% | 0.5129% | 14.599x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BEAMUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.7156% | -0.1799% | 1.6559% | 6.866x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| BARDUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.68% | -0.9451% | -0.1713% | 3.085x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| MONUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8092% | 0.5767% | 0.0949% | 2.956x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GRASSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2627% | 0.7184% | 1.1093% | 0.215x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PROMUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1702% | -0.6494% | -0.5691% | 0.464x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| YBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3563% | 0.9409% | 1.2011% | 4.956x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ALLOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3481% | -0.2001% | -0.2143% | 2.67x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| SKYAIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.7658% | 1.9079% | 0.2993% | 1.209x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| OUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.0417% | 0.4834% | -0.8364% | 0.655x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| XPLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5732% | 0.6176% | 0.0488% | 1.043x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ASRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6907% | 0.5518% | 0.4632% | 9.013x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KMNOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1119% | -0.6678% | -0.3165% | 2.485x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| SEIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3871% | 0.0351% | -0.3807% | 14.766x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| EVAAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2587% | 0.3625% | -0.3984% | 2.057x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BANKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2489% | 0.2489% | 0.4139% | 0.473x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| DASHUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3771% | 0.1882% | -0.1412% | 0.305x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ASTRUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1198% | -0.1198% | -0.5064% | 2.667x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| HUMAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1898% | 0.0% | 0.1354% | 0.034x | 4/1 | NO_CLEAR_OI_CONFIRMATION |
| CFGUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2662% | -1.5575% | -5.4227% | 18.203x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| EGLDUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4337% | 0.173% | 0.2166% | 1.706x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BIOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4695% | -0.7026% | 0.8039% | 0.409x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BANANAS31USDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1406% | 0.1582% | 1.3253% | 0.014x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MAGMAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4266% | 0.808% | 1.5791% | 1.567x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| ENAUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.3033% | 0.1852% | 0.2882% | 0.284x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PEPEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0117% | -0.1599% | 1.18% | 0.103x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.5443% | 0.4867% | 0.5101% | 0.479x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VVVUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6385% | 0.0469% | -0.6679% | 0.155x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| XLMUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0871% | 0.1064% | 0.0521% | 0.557x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0111% | 0.3782% | -0.3767% | 3.072x | 1/4 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| CVCUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0% | 0.2094% | 0.6586% | 1.658x | 0/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PRLUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4267% | 3.2164% | 8.0794% | 0.382x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| OGUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.7637% | 0.4745% | unavailable | 637.802x | 1/1 | OI_HISTORY_UNAVAILABLE |
| GWEIUSDT | LONG | 2 / 7 | NO_STRONG_IGNITION | 0.1413% | 0.2122% | -0.3713% | 2.153x | 1/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |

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
| 1000000MOGUSDT | 15 | GREEN | 2 | No |
| 1000BONKUSDT | 84 | RED | 9 | No |
| 1000SATSUSDT | 30 | GREEN | 3 | No |
| 1000XECUSDT | 10 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 13 | RED | 7 | No |
| 1MCHEEMSUSDT | 9 | RED | 33 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 83 | RED | 30 | Yes |
| ACHUSDT | 25 | GREEN | 6 | No |
| ACTUSDT | 15 | GREEN | 18 | No |
| ACUUSDT | 19 | RED | 19 | Yes |
| ADAUSDT | 83 | GREEN | 17 | No |
| AEONUSDT | 41 | GREEN | 5 | No |
| AEROUSDT | 84 | RED | 9 | No |
| AEVOUSDT | 30 | GREEN | 12 | No |
| AIOUSDT | 34 | GREEN | 11 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 80 | RED | 18 | No |
| AKTUSDT | 21 | GREEN | 6 | No |
| ALGOUSDT | 83 | RED | 27 | No |
| ALLOUSDT | 83 | RED | 16 | No |
| ALTUSDT | 10 | RED | 8 | No |
| AMDLUSDT | 43 | RED | 5 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 10 | RED | 10 | No |
| API3USDT | 12 | RED | 10 | No |
| APRUSDT | 79 | RED | 22 | No |
| APTUSDT | 83 | GREEN | 27 | No |
| ARBUSDT | 83 | RED | 27 | No |
| ARCUSDT | 18 | GREEN | 12 | No |
| ARIAUSDT | 30 | RED | 17 | No |
| ARKMUSDT | 15 | RED | 16 | No |
| ARKUSDT | 19 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 15 | GREEN | 2 | No |
| ARUSDT | 84 | RED | 4 | No |
| ARXUSDT | 74 | GREEN | 18 | No |
| ASRUSDT | 1 | GREEN | 9 | No |
| ASTERUSDT | 84 | GREEN | 15 | No |
| ASTRUSDT | 9 | GREEN | 4 | No |
| ATHUSDT | 29 | RED | 17 | No |
| ATOMUSDT | 84 | GREEN | 22 | No |
| ATUSDT | 80 | RED | 8 | No |
| AUCTIONUSDT | 20 | GREEN | 2 | No |
| AVAXUSDT | 83 | GREEN | 28 | No |
| AVNTUSDT | 29 | GREEN | 32 | No |
| AWEUSDT | 23 | GREEN | 11 | No |
| AXISUSDT | 79 | GREEN | 17 | No |
| AXLUSDT | 15 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| B2USDT | 45 | RED | 15 | No |
| BABYUSDT | 35 | GREEN | 8 | No |
| BANANAS31USDT | 14 | GREEN | 10 | No |
| BANANAUSDT | 29 | GREEN | 31 | No |
| BANKUSDT | 83 | GREEN | 17 | No |
| BANUSDT | 64 | RED | 33 | No |
| BARDUSDT | 83 | GREEN | 28 | No |
| BASEDUSDT | 79 | GREEN | 8 | No |
| BATUSDT | 60 | GREEN | 12 | No |
| BBUSDT | 10 | GREEN | 10 | No |
| BCHUSDT | 84 | RED | 29 | No |
| BEAMUSDT | 74 | GREEN | 23 | No |
| BEATUSDT | 79 | GREEN | 17 | No |
| BERAUSDT | 61 | GREEN | 13 | No |
| BGBUSDT | 84 | GREEN | 6 | No |
| BICOUSDT | 19 | RED | 25 | No |
| BIGTIMEUSDT | 61 | GREEN | 24 | No |
| BILLUSDT | 70 | GREEN | 20 | No |
| BIOUSDT | 74 | RED | 16 | No |
| BIRBUSDT | 84 | RED | 13 | No |
| BLESSUSDT | 84 | GREEN | 27 | No |
| BLURUSDT | 25 | GREEN | 31 | No |
| BNBUSDT | 83 | GREEN | 31 | No |
| BOMEUSDT | 45 | GREEN | 25 | No |
| BREVUSDT | 45 | GREEN | 5 | No |
| BRUSDT | 58 | GREEN | 4 | No |
| BSBUSDT | 60 | RED | 11 | No |
| BSVUSDT | 27 | GREEN | 3 | No |
| BTCUSDT | 83 | GREEN | 34 | No |
| BTWUSDT | 83 | GREEN | 30 | No |
| C98USDT | 14 | GREEN | 21 | No |
| CAKEUSDT | 12 | RED | 4 | No |
| CAPUSDT | 84 | GREEN | 23 | Yes |
| CARVUSDT | 5 | RED | 9 | No |
| CATIUSDT | 45 | GREEN | 5 | No |
| CCUSDT | 50 | RED | 25 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CETUSUSDT | 24 | GREEN | 5 | No |
| CFGUSDT | 83 | RED | 13 | No |
| CFXUSDT | 78 | GREEN | 6 | No |
| CHIPUSDT | 84 | RED | 17 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 5 | GREEN | 5 | No |
| CKBUSDT | 84 | GREEN | 11 | No |
| CLSUSDT | 25 | RED | 8 | No |
| COAIUSDT | 20 | RED | 5 | No |
| COMPUSDT | 55 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 34 | RED | 12 | No |
| CPUSDT | 35 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 48 | RED | 8 | No |
| CRVUSDT | 84 | GREEN | 15 | No |
| CTRUSDT | 30 | GREEN | 3 | No |
| CTUSDT | 84 | RED | 9 | No |
| CUSDT | 5 | GREEN | 6 | No |
| CVCUSDT | 19 | GREEN | 10 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 70 | GREEN | 9 | No |
| DASHUSDT | 84 | GREEN | 12 | No |
| DATAUSDT | 35 | GREEN | 6 | No |
| DEEPUSDT | 5 | RED | 6 | No |
| DEXEUSDT | 20 | GREEN | 7 | No |
| DGAIUSDT | 30 | RED | 8 | No |
| DIAUSDT | 45 | RED | 16 | No |
| DOGEUSDT | 83 | GREEN | 31 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 15 | RED | 8 | No |
| DOSUSDT | 56 | RED | 5 | No |
| DOTUSDT | 83 | GREEN | 11 | No |
| DRIFTUSDT | 15 | RED | 6 | No |
| DYDXUSDT | 9 | RED | 8 | No |
| DYMUSDT | 50 | RED | 6 | No |
| EDGEUSDT | 84 | RED | 14 | No |
| EGLDUSDT | 84 | RED | 17 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 84 | RED | 8 | No |
| ELICEUSDT | 25 | RED | 4 | No |
| ELSAUSDT | 56 | GREEN | 3 | No |
| ENAUSDT | 83 | RED | 32 | No |
| ENJUSDT | 19 | GREEN | 21 | No |
| ENSOUSDT | 25 | GREEN | 9 | No |
| ENSUSDT | 45 | RED | 6 | No |
| ERAUSDT | 34 | GREEN | 9 | No |
| ESPUSDT | 21 | GREEN | 7 | No |
| ETCUSDT | 84 | GREEN | 13 | No |
| ETHFIUSDT | 84 | RED | 15 | No |
| ETHUSDT | 83 | GREEN | 32 | No |
| EULUSDT | 74 | GREEN | 25 | No |
| EVAAUSDT | 83 | GREEN | 27 | No |
| FARTCOINUSDT | 83 | RED | 28 | No |
| FCXUSDT | 10 | GREEN | 2 | No |
| FETUSDT | 83 | RED | 14 | No |
| FFUSDT | 83 | GREEN | 18 | No |
| FIGHTUSDT | 83 | GREEN | 28 | No |
| FILUSDT | 83 | GREEN | 31 | No |
| FLOCKUSDT | 10 | GREEN | 3 | No |
| FLOKIUSDT | 73 | RED | 13 | No |
| FLUIDUSDT | 34 | RED | 19 | No |
| FLUXUSDT | 25 | RED | 4 | No |
| FOGOUSDT | 64 | RED | 19 | No |
| FOLKSUSDT | 35 | GREEN | 15 | No |
| FORMUSDT | 47 | RED | 14 | No |
| FRAXUSDT | 83 | RED | 27 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 84 | GREEN | 12 | No |
| GENIUSUSDT | 64 | GREEN | 8 | No |
| GIGGLEUSDT | 35 | GREEN | 15 | No |
| GMTUSDT | 5 | RED | 5 | No |
| GPSUSDT | 45 | GREEN | 18 | No |
| GRAMUSDT | 84 | GREEN | 6 | No |
| GRASSUSDT | 84 | GREEN | 18 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 25 | RED | 14 | No |
| GRVTUSDT | 59 | GREEN | 14 | No |
| GUSDT | 33 | RED | 27 | No |
| GWEIUSDT | 79 | RED | 12 | No |
| HAEDALUSDT | 54 | RED | 17 | No |
| HBARUSDT | 83 | GREEN | 28 | No |
| HOLOUSDT | 20 | RED | 21 | No |
| HOMEUSDT | 64 | GREEN | 30 | No |
| HUMAUSDT | 39 | GREEN | 26 | No |
| HUSDT | 30 | RED | 9 | No |
| HYPERUSDT | 25 | GREEN | 23 | No |
| HYPEUSDT | 83 | RED | 32 | No |
| ICNTUSDT | 83 | RED | 28 | No |
| ICPUSDT | 83 | GREEN | 16 | No |
| IDOLUSDT | 69 | GREEN | 16 | No |
| IDUSDT | 35 | RED | 13 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 7 | No |
| INFYUSDT | 15 | RED | 7 | No |
| INITUSDT | 83 | GREEN | 34 | No |
| INJUSDT | 84 | RED | 28 | No |
| INUSDT | 25 | GREEN | 23 | No |
| INXUSDT | 3 | RED | 4 | No |
| IOSTUSDT | 5 | GREEN | 16 | No |
| IOTAUSDT | 10 | GREEN | 16 | No |
| IOTXUSDT | 40 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 74 | RED | 14 | No |
| JASMYUSDT | 65 | GREEN | 15 | No |
| JCTUSDT | 71 | GREEN | 10 | No |
| JOEUSDT | 35 | RED | 11 | No |
| JSTUSDT | 60 | RED | 6 | No |
| JTOUSDT | 84 | GREEN | 16 | No |
| JUPUSDT | 84 | GREEN | 14 | No |
| KAIAUSDT | 83 | GREEN | 7 | No |
| KAITOUSDT | 64 | GREEN | 12 | No |
| KASUSDT | 84 | GREEN | 8 | No |
| KATUSDT | 30 | GREEN | 14 | No |
| KAVAUSDT | 40 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 59 | RED | 20 | No |
| KITEUSDT | 80 | RED | 12 | No |
| KMNOUSDT | 54 | GREEN | 19 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 79 | GREEN | 12 | No |
| LAUSDT | 15 | GREEN | 13 | No |
| LAYERUSDT | 24 | GREEN | 29 | No |
| LDOUSDT | 84 | RED | 10 | No |
| LINKUSDT | 83 | GREEN | 25 | No |
| LISTAUSDT | 55 | RED | 4 | No |
| LITUSDT | 84 | RED | 16 | No |
| LPTUSDT | 35 | GREEN | 11 | No |
| LQTYUSDT | 1 | GREEN | 10 | No |
| LSKUSDT | 83 | GREEN | 7 | No |
| LTCUSDT | 83 | GREEN | 27 | No |
| LUMIAUSDT | 39 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 28 | GREEN | 4 | No |
| MAGICUSDT | 40 | GREEN | 18 | No |
| MAGMAUSDT | 79 | GREEN | 35 | No |
| MANAUSDT | 10 | GREEN | 11 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 79 | RED | 13 | No |
| MARSCOINUSDT | 84 | RED | 22 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 60 | GREEN | 4 | No |
| MEMEUSDT | 80 | RED | 24 | No |
| METISUSDT | 20 | GREEN | 8 | No |
| METUSDT | 64 | RED | 18 | No |
| MEUSDT | 30 | GREEN | 12 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 34 | RED | 16 | No |
| MIRAUSDT | 66 | GREEN | 27 | No |
| MMTUSDT | 84 | RED | 12 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 84 | RED | 21 | No |
| MOODENGUSDT | 3 | GREEN | 12 | No |
| MORPHOUSDT | 84 | RED | 11 | No |
| MOVEUSDT | 59 | GREEN | 19 | No |
| MUBARAKUSDT | 75 | RED | 24 | No |
| MUSDT | 34 | RED | 29 | No |
| MYXUSDT | 20 | GREEN | 23 | No |
| NAORISUSDT | 59 | RED | 6 | No |
| NEARUSDT | 83 | RED | 34 | No |
| NEMUSDT | 45 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 84 | RED | 16 | No |
| NILUSDT | 20 | GREEN | 5 | No |
| NMRUSDT | 40 | RED | 17 | No |
| NOTUSDT | 80 | RED | 24 | No |
| NTSKUSDT | 50 | RED | 4 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 18 | RED | 3 | No |
| ONDOUSDT | 83 | RED | 23 | No |
| ONEUSDT | 15 | GREEN | 32 | No |
| ONGUSDT | 10 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 79 | GREEN | 24 | No |
| OPNUSDT | 15 | RED | 22 | No |
| OPUSDT | 84 | RED | 27 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 65 | RED | 5 | No |
| OUSDT | 83 | GREEN | 27 | Yes |
| PARTIUSDT | 50 | RED | 12 | No |
| PBRUSDT | 14 | GREEN | 4 | No |
| PENDLEUSDT | 84 | RED | 21 | No |
| PENGUUSDT | 84 | GREEN | 27 | No |
| PEOPLEUSDT | 54 | GREEN | 15 | No |
| PEPEUSDT | 83 | RED | 34 | No |
| PHAUSDT | 51 | GREEN | 17 | No |
| PIEVERSEUSDT | 83 | GREEN | 29 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 84 | GREEN | 30 | No |
| PIXELUSDT | 30 | GREEN | 2 | No |
| PLUMEUSDT | 69 | GREEN | 10 | No |
| POLUSDT | 84 | GREEN | 11 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 83 | GREEN | 28 | Yes |
| POPCATUSDT | 19 | RED | 31 | No |
| POWERUSDT | 83 | GREEN | 35 | No |
| POWRUSDT | 25 | RED | 28 | No |
| PRLUSDT | 49 | GREEN | 22 | No |
| PROMUSDT | 84 | GREEN | 9 | No |
| PROSUSDT | 55 | RED | 10 | No |
| PROVEUSDT | 29 | RED | 15 | No |
| PUMPUSDT | 83 | RED | 32 | No |
| PYTHUSDT | 84 | GREEN | 11 | No |
| QNTUSDT | 84 | RED | 23 | No |
| QUSDT | 69 | RED | 11 | No |
| RAREUSDT | 15 | RED | 4 | No |
| RAVEUSDT | 74 | RED | 13 | No |
| RAYUSDT | 84 | RED | 13 | No |
| RECALLUSDT | 45 | GREEN | 7 | No |
| REDUSDT | 49 | RED | 32 | No |
| RENDERUSDT | 84 | GREEN | 22 | No |
| RESOLVUSDT | 64 | GREEN | 12 | No |
| REUSDT | 60 | GREEN | 23 | No |
| REZUSDT | 29 | RED | 10 | No |
| RIVERUSDT | 83 | RED | 30 | No |
| ROBOUSDT | 74 | RED | 12 | No |
| RUNEUSDT | 84 | GREEN | 19 | No |
| RVNUSDT | 30 | GREEN | 5 | No |
| SAFEUSDT | 10 | RED | 9 | No |
| SAHARAUSDT | 40 | GREEN | 29 | No |
| SANDUSDT | 75 | RED | 12 | No |
| SAPIENUSDT | 70 | RED | 3 | No |
| SEIUSDT | 84 | GREEN | 18 | No |
| SENTUSDT | 79 | RED | 23 | No |
| SHELLUSDT | 55 | GREEN | 22 | No |
| SHIBUSDT | 84 | GREEN | 19 | No |
| SIRENUSDT | 65 | RED | 10 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 84 | RED | 31 | No |
| SKYUSDT | 80 | RED | 15 | No |
| SLXUSDT | 5 | GREEN | 10 | No |
| SOLUSDT | 83 | GREEN | 34 | No |
| SOMIUSDT | 54 | GREEN | 12 | No |
| SONICUSDT | 13 | GREEN | 6 | No |
| SOONUSDT | 45 | RED | 6 | No |
| SPACEUSDT | 40 | RED | 19 | No |
| SPELLUSDT | 9 | GREEN | 12 | No |
| SPKUSDT | 56 | RED | 13 | No |
| SPXUSDT | 39 | GREEN | 4 | No |
| SQDUSDT | 10 | RED | 5 | No |
| SSVUSDT | 5 | GREEN | 8 | No |
| STONKUSDT | 75 | RED | 13 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 83 | GREEN | 29 | Yes |
| STXUSDT | 84 | RED | 10 | No |
| SUIUSDT | 83 | GREEN | 29 | No |
| SUPERUSDT | 35 | RED | 16 | No |
| SUSDT | 5 | GREEN | 21 | No |
| SUSHIUSDT | 10 | RED | 8 | No |
| SYNUSDT | 60 | RED | 13 | No |
| SYRUPUSDT | 43 | RED | 3 | No |
| TAGUSDT | 54 | GREEN | 6 | No |
| TAIKOUSDT | 35 | RED | 17 | No |
| TAOUSDT | 83 | GREEN | 36 | No |
| THETAUSDT | 20 | GREEN | 4 | No |
| THEUSDT | 15 | RED | 13 | No |
| TIAUSDT | 84 | GREEN | 17 | No |
| TLMUSDT | 24 | GREEN | 22 | No |
| TNSRUSDT | 44 | RED | 18 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 30 | GREEN | 1 | No |
| TRBUSDT | 70 | GREEN | 7 | No |
| TRIAUSDT | 24 | GREEN | 33 | No |
| TRUMPUSDT | 83 | GREEN | 30 | No |
| TRUSTUSDT | 84 | RED | 19 | No |
| TRXUSDT | 84 | RED | 13 | No |
| TURBOUSDT | 14 | RED | 30 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 50 | RED | 6 | No |
| UBUSDT | 44 | RED | 25 | No |
| UMAUSDT | 15 | GREEN | 7 | No |
| UNITASUSDT | 70 | GREEN | 10 | No |
| UNIUSDT | 83 | RED | 27 | No |
| USDJPYUSDT | 36 | GREEN | 5 | No |
| USELESSUSDT | 84 | GREEN | 23 | No |
| USUALUSDT | 30 | GREEN | 8 | No |
| USUSDT | 19 | RED | 28 | No |
| VANAUSDT | 55 | RED | 8 | No |
| VELVETUSDT | 25 | RED | 33 | No |
| VETUSDT | 70 | RED | 6 | No |
| VIRTUALUSDT | 84 | RED | 10 | No |
| VTHOUSDT | 53 | RED | 23 | No |
| VVVUSDT | 83 | GREEN | 30 | No |
| WAXPUSDT | 10 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 50 | RED | 11 | No |
| WIFUSDT | 83 | GREEN | 22 | No |
| WLDUSDT | 83 | RED | 25 | No |
| WLFIUSDT | 84 | GREEN | 13 | No |
| WOOUSDT | 25 | RED | 18 | No |
| WUSDT | 84 | GREEN | 26 | No |
| XAIUSDT | 20 | RED | 24 | No |
| XANUSDT | 39 | RED | 9 | No |
| XLMUSDT | 83 | GREEN | 28 | No |
| XMRUSDT | 84 | RED | 15 | No |
| XPINUSDT | 10 | GREEN | 12 | No |
| XPLUSDT | 84 | GREEN | 20 | No |
| XRPUSDT | 83 | GREEN | 33 | No |
| XTZUSDT | 49 | RED | 16 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 24 | RED | 10 | No |
| ZAMAUSDT | 59 | RED | 19 | No |
| ZBTUSDT | 25 | RED | 2 | No |
| ZECUSDT | 83 | RED | 33 | No |
| ZENUSDT | 64 | RED | 14 | No |
| ZESTUSDT | 31 | RED | 10 | No |
| ZETAUSDT | 80 | GREEN | 12 | No |
| ZILUSDT | 79 | RED | 13 | No |
| ZKCUSDT | 20 | RED | 4 | No |
| ZKPUSDT | 19 | RED | 4 | No |
| ZKUSDT | 84 | RED | 19 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 84 | GREEN | 25 | No |
| ZRXUSDT | 10 | GREEN | 27 | No |
| 牛来USDT | 70 | GREEN | 13 | No |
| 龙虾USDT | 79 | RED | 10 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4441 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 18 | 1608 |
| $100m+ 24h futures turnover | 5 | 500 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7701; negative outcomes: 15615; flat: 0
- Win rate among scored outcomes: 33.0%
- Gross positive outcomes: 31090.618339 USDT
- Gross negative outcomes: 63351.648742 USDT
- Total estimated net after trading fees: -32261.030403 USDT
- Profit factor (gross gains / gross losses): 0.491
- Average winning outcome: 4.037218 USDT
- Average losing outcome: -4.057102 USDT
- Mean estimated net result: -24.12 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3231 | 1324 | 1907 | -1.87 |
| breakout | 2049 | 406 | 1643 | -56.02 |
| ema_volume | 18036 | 5971 | 12065 | -24.48 |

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
