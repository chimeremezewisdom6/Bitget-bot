# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2027-01-02T02:20:48.727340+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 225
- Current Bitget turnover-watchlist contracts: 123
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2538
- Watch-only RSI conditions (no entry): 4101
- Two-snapshot order-book shadow outcomes: 23361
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
- LONG/SHORT ignition candidates (score at least 4/7): 14
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| PEPEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1978% | -0.2935% | 1.1016% | 20.634x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| TRIAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.182% | 2.1529% | 1.0009% | 4.273x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.189% | -0.4455% | -0.6951% | 2.325x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| MANTRAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5545% | -0.6464% | -0.3773% | 50.945x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| 1MCHEEMSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7244% | -0.3997% | -0.7617% | 0.899x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| NAORISUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3915% | -0.5028% | -0.1012% | 0.158x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ALLOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3481% | -0.2001% | -0.2143% | 2.67x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| POWERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3016% | 2.0083% | 2.2025% | 0.58x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| INJUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5078% | -0.634% | -0.4625% | 2.063x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| TRUMPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1435% | -0.3438% | -0.0152% | 1.509x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| ACUUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.3385% | -0.9956% | -0.2277% | 0.96x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| OPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2997% | -0.5646% | -0.6751% | 5.093x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| CHIPUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5929% | -0.5929% | -0.286% | 4.653x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| ARCUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4301% | 0.3582% | 0.7008% | 2174.403x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| KMNOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5011% | -0.1676% | -0.244% | 0.55x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ETHFIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1006% | -0.6006% | -0.8649% | 9.248x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| MARSCOINUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3857% | -0.5501% | -0.9096% | 0.753x | 2/2 | NO_CLEAR_OI_CONFIRMATION |
| SEIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4205% | -0.3856% | -0.3807% | 5.349x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| EVAAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4139% | -0.4654% | -0.3984% | 1.544x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| COWUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.0748% | 0.6024% | 0.4411% | 4.597x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CETUSUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.8646% | -1.362% | -1.3042% | 1.685x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| DASHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3445% | -0.1882% | -0.1412% | 2.17x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| PENDLEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.245% | -0.6155% | -0.6899% | 0.885x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| 龙虾USDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1784% | -0.1939% | 0.1392% | 4.117x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BIRBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9342% | -1.0303% | 1.681% | 0.526x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3727% | -0.6196% | -3.1536% | 0.02x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| MEMEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4084% | -1.1618% | -1.718% | 1.887x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| KASUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.383% | -0.383% | 0.052% | 51.991x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GRVTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | 0.0783% | 0.1254% | 0.9817% | 3.123x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ROBOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2774% | -0.317% | -0.5787% | 1.746x | 1/1 | NO_CLEAR_OI_CONFIRMATION |
| ARXUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1028% | 0.5777% | 0.7934% | 0.534x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ASTERUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1302% | -0.2341% | -0.4267% | 5.326x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| SPKUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4811% | -0.6859% | -0.1357% | 7.832x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| TRUSTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5417% | -0.9806% | -1.0749% | 0.807x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| PYTHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7838% | -1.0512% | -0.0465% | 13.86x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| PEOPLEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4451% | -0.3712% | -0.3115% | 2.408x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| FOGOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4136% | -1.0682% | -1.0662% | 48.657x | 3/2 | NO_CLEAR_OI_CONFIRMATION |
| XTZUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9719% | -1.0787% | -1.4546% | 13.201x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| EULUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2799% | -0.2799% | -0.2994% | 1.937x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| BIOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4684% | -0.4684% | 0.8039% | 0.664x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |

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
| 1000000MOGUSDT | 16 | GREEN | 2 | No |
| 1000BONKUSDT | 83 | RED | 9 | No |
| 1000SATSUSDT | 33 | GREEN | 3 | No |
| 1000XECUSDT | 10 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 13 | RED | 7 | No |
| 1MCHEEMSUSDT | 8 | RED | 30 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 83 | RED | 30 | Yes |
| ACHUSDT | 25 | GREEN | 6 | No |
| ACTUSDT | 15 | GREEN | 18 | No |
| ACUUSDT | 18 | RED | 20 | Yes |
| ADAUSDT | 83 | GREEN | 18 | No |
| AEONUSDT | 40 | GREEN | 8 | No |
| AEROUSDT | 83 | RED | 10 | No |
| AEVOUSDT | 30 | GREEN | 12 | No |
| AIOUSDT | 33 | GREEN | 8 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 80 | RED | 18 | No |
| AKTUSDT | 21 | GREEN | 6 | No |
| ALGOUSDT | 83 | RED | 29 | No |
| ALLOUSDT | 83 | RED | 16 | No |
| ALTUSDT | 10 | RED | 8 | No |
| AMDLUSDT | 47 | RED | 5 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 12 | RED | 10 | No |
| API3USDT | 12 | RED | 10 | No |
| APRUSDT | 78 | RED | 22 | No |
| APTUSDT | 83 | GREEN | 27 | No |
| ARBUSDT | 83 | RED | 28 | No |
| ARCUSDT | 17 | GREEN | 12 | No |
| ARIAUSDT | 30 | RED | 17 | No |
| ARKMUSDT | 15 | RED | 16 | No |
| ARKUSDT | 20 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 15 | GREEN | 2 | No |
| ARUSDT | 83 | RED | 4 | No |
| ARXUSDT | 74 | GREEN | 16 | No |
| ASTERUSDT | 83 | RED | 15 | No |
| ASTRUSDT | 8 | RED | 7 | No |
| ATHUSDT | 28 | RED | 21 | No |
| ATOMUSDT | 83 | RED | 24 | No |
| ATUSDT | 80 | RED | 8 | No |
| AUCTIONUSDT | 20 | GREEN | 2 | No |
| AVAXUSDT | 83 | GREEN | 26 | No |
| AVNTUSDT | 28 | GREEN | 32 | No |
| AWEUSDT | 23 | GREEN | 11 | No |
| AXISUSDT | 78 | GREEN | 14 | No |
| AXLUSDT | 16 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| B2USDT | 50 | RED | 15 | No |
| BABYUSDT | 38 | GREEN | 8 | No |
| BANANAS31USDT | 13 | GREEN | 9 | No |
| BANANAUSDT | 28 | GREEN | 33 | No |
| BANKUSDT | 83 | GREEN | 17 | No |
| BANUSDT | 68 | GREEN | 30 | No |
| BARDUSDT | 83 | GREEN | 29 | No |
| BASEDUSDT | 80 | GREEN | 8 | No |
| BATUSDT | 61 | GREEN | 12 | No |
| BBUSDT | 10 | GREEN | 10 | No |
| BCHUSDT | 83 | RED | 30 | No |
| BEAMUSDT | 73 | GREEN | 25 | No |
| BEATUSDT | 78 | RED | 18 | No |
| BERAUSDT | 61 | GREEN | 13 | No |
| BGBUSDT | 83 | GREEN | 8 | No |
| BICOUSDT | 18 | RED | 25 | No |
| BIGTIMEUSDT | 61 | GREEN | 23 | No |
| BILLUSDT | 70 | GREEN | 20 | No |
| BIOUSDT | 73 | RED | 15 | No |
| BIRBUSDT | 83 | RED | 14 | No |
| BLESSUSDT | 83 | RED | 28 | No |
| BLURUSDT | 25 | GREEN | 31 | No |
| BNBUSDT | 83 | GREEN | 31 | No |
| BOMEUSDT | 45 | GREEN | 25 | No |
| BREVUSDT | 45 | GREEN | 5 | No |
| BRUSDT | 59 | GREEN | 4 | No |
| BSBUSDT | 60 | RED | 11 | No |
| BSVUSDT | 28 | GREEN | 3 | No |
| BTCUSDT | 83 | GREEN | 35 | No |
| BTWUSDT | 83 | GREEN | 30 | No |
| C98USDT | 13 | GREEN | 22 | No |
| CAKEUSDT | 12 | RED | 4 | No |
| CAPUSDT | 83 | GREEN | 22 | Yes |
| CARVUSDT | 5 | RED | 9 | No |
| CATIUSDT | 45 | GREEN | 5 | No |
| CCUSDT | 50 | RED | 25 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CETUSUSDT | 23 | GREEN | 6 | No |
| CFGUSDT | 83 | RED | 10 | No |
| CFXUSDT | 78 | GREEN | 7 | No |
| CHILLGUYUSDT | 3 | RED | 10 | No |
| CHIPUSDT | 83 | RED | 15 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 6 | GREEN | 5 | No |
| CKBUSDT | 83 | GREEN | 12 | No |
| CLSUSDT | 30 | RED | 8 | No |
| COAIUSDT | 20 | RED | 5 | No |
| COMPUSDT | 55 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 33 | GREEN | 11 | No |
| CPUSDT | 35 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 48 | RED | 8 | No |
| CRVUSDT | 83 | RED | 15 | No |
| CTRUSDT | 30 | GREEN | 3 | No |
| CTUSDT | 83 | RED | 10 | No |
| CUSDT | 5 | GREEN | 6 | No |
| CVCUSDT | 18 | GREEN | 11 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 70 | GREEN | 9 | No |
| DASHUSDT | 83 | GREEN | 11 | No |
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
| DYDXUSDT | 8 | RED | 7 | No |
| DYMUSDT | 54 | RED | 6 | No |
| EDGEUSDT | 83 | RED | 17 | No |
| EGLDUSDT | 83 | RED | 18 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 83 | RED | 7 | No |
| ELICEUSDT | 25 | RED | 4 | No |
| ELSAUSDT | 56 | GREEN | 3 | No |
| ENAUSDT | 83 | RED | 35 | No |
| ENJUSDT | 18 | GREEN | 22 | No |
| ENSOUSDT | 25 | GREEN | 9 | No |
| ENSUSDT | 45 | RED | 6 | No |
| ERAUSDT | 34 | GREEN | 9 | No |
| ESPUSDT | 22 | GREEN | 19 | No |
| ETCUSDT | 83 | GREEN | 13 | No |
| ETHFIUSDT | 83 | RED | 15 | No |
| ETHUSDT | 83 | GREEN | 32 | No |
| EULUSDT | 73 | RED | 27 | No |
| EVAAUSDT | 83 | GREEN | 26 | No |
| FARTCOINUSDT | 83 | RED | 29 | No |
| FCXUSDT | 10 | GREEN | 2 | No |
| FETUSDT | 83 | RED | 14 | No |
| FFUSDT | 83 | GREEN | 21 | No |
| FIGHTUSDT | 83 | GREEN | 28 | No |
| FILUSDT | 83 | GREEN | 32 | No |
| FLOCKUSDT | 10 | GREEN | 3 | No |
| FLOKIUSDT | 73 | RED | 13 | No |
| FLUIDUSDT | 35 | RED | 18 | No |
| FLUXUSDT | 25 | RED | 4 | No |
| FOGOUSDT | 63 | RED | 20 | No |
| FOLKSUSDT | 35 | GREEN | 15 | No |
| FORMUSDT | 47 | RED | 14 | No |
| FRAXUSDT | 83 | RED | 26 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 83 | GREEN | 13 | No |
| GENIUSUSDT | 63 | RED | 10 | No |
| GIGGLEUSDT | 35 | GREEN | 15 | No |
| GMTUSDT | 5 | RED | 5 | No |
| GPSUSDT | 45 | GREEN | 18 | No |
| GRAMUSDT | 83 | GREEN | 6 | No |
| GRASSUSDT | 83 | RED | 18 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 25 | RED | 14 | No |
| GRVTUSDT | 59 | GREEN | 15 | No |
| GUSDT | 32 | RED | 29 | No |
| GWEIUSDT | 78 | RED | 11 | No |
| HAEDALUSDT | 53 | RED | 18 | No |
| HBARUSDT | 83 | GREEN | 28 | No |
| HOLOUSDT | 20 | RED | 21 | No |
| HOMEUSDT | 63 | GREEN | 29 | No |
| HUMAUSDT | 38 | GREEN | 23 | No |
| HUSDT | 31 | RED | 9 | No |
| HYPERUSDT | 25 | GREEN | 23 | No |
| HYPEUSDT | 83 | RED | 31 | No |
| ICNTUSDT | 83 | RED | 29 | No |
| ICPUSDT | 83 | GREEN | 14 | No |
| IDOLUSDT | 70 | GREEN | 16 | No |
| IDUSDT | 35 | RED | 13 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 36 | RED | 7 | No |
| INFYUSDT | 15 | RED | 7 | No |
| INITUSDT | 83 | GREEN | 32 | No |
| INJUSDT | 83 | RED | 28 | No |
| INUSDT | 25 | GREEN | 23 | No |
| INXUSDT | 3 | RED | 4 | No |
| IOSTUSDT | 8 | GREEN | 16 | No |
| IOTAUSDT | 10 | GREEN | 16 | No |
| IOTXUSDT | 40 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 73 | RED | 15 | No |
| JASMYUSDT | 65 | GREEN | 15 | No |
| JCTUSDT | 74 | GREEN | 10 | No |
| JOEUSDT | 35 | RED | 11 | No |
| JSTUSDT | 62 | RED | 6 | No |
| JTOUSDT | 83 | GREEN | 16 | No |
| JUPUSDT | 83 | GREEN | 14 | No |
| KAIAUSDT | 83 | GREEN | 8 | No |
| KAITOUSDT | 63 | GREEN | 9 | No |
| KASUSDT | 83 | GREEN | 9 | No |
| KATUSDT | 30 | GREEN | 14 | No |
| KAVAUSDT | 40 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 59 | RED | 20 | No |
| KITEUSDT | 80 | RED | 12 | No |
| KMNOUSDT | 53 | GREEN | 18 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 78 | GREEN | 15 | No |
| LAUSDT | 15 | GREEN | 13 | No |
| LAYERUSDT | 23 | GREEN | 30 | No |
| LDOUSDT | 83 | RED | 12 | No |
| LINKUSDT | 83 | GREEN | 25 | No |
| LISTAUSDT | 55 | RED | 4 | No |
| LITUSDT | 83 | RED | 18 | No |
| LPTUSDT | 35 | GREEN | 11 | No |
| LQTYUSDT | 1 | GREEN | 10 | No |
| LSKUSDT | 83 | GREEN | 7 | No |
| LTCUSDT | 83 | GREEN | 27 | No |
| LUMIAUSDT | 40 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 28 | GREEN | 4 | No |
| MAGICUSDT | 40 | GREEN | 18 | No |
| MAGMAUSDT | 78 | GREEN | 37 | No |
| MANAUSDT | 10 | GREEN | 11 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 78 | RED | 13 | No |
| MARSCOINUSDT | 83 | RED | 23 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 60 | GREEN | 4 | No |
| MEMEUSDT | 79 | RED | 27 | No |
| METISUSDT | 20 | GREEN | 8 | No |
| METUSDT | 63 | RED | 18 | No |
| MEUSDT | 30 | GREEN | 12 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 33 | RED | 17 | No |
| MIRAUSDT | 66 | GREEN | 27 | No |
| MMTUSDT | 83 | RED | 13 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 83 | RED | 23 | No |
| MOODENGUSDT | 8 | GREEN | 12 | No |
| MORPHOUSDT | 83 | RED | 11 | No |
| MOVEUSDT | 58 | GREEN | 17 | No |
| MUBARAKUSDT | 75 | RED | 24 | No |
| MUSDT | 34 | RED | 29 | No |
| MYXUSDT | 20 | GREEN | 23 | No |
| NAORISUSDT | 58 | GREEN | 6 | No |
| NEARUSDT | 83 | RED | 38 | No |
| NEMUSDT | 46 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 84 | RED | 16 | No |
| NILUSDT | 20 | GREEN | 5 | No |
| NMRUSDT | 43 | RED | 17 | No |
| NOTUSDT | 80 | RED | 24 | No |
| NTSKUSDT | 50 | RED | 4 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 17 | RED | 9 | No |
| ONDOUSDT | 83 | RED | 24 | No |
| ONEUSDT | 15 | GREEN | 32 | No |
| ONGUSDT | 10 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 79 | GREEN | 24 | No |
| OPNUSDT | 15 | RED | 22 | No |
| OPUSDT | 83 | RED | 27 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 65 | RED | 5 | No |
| OUSDT | 83 | GREEN | 25 | Yes |
| PARTIUSDT | 52 | RED | 12 | No |
| PBRUSDT | 20 | GREEN | 4 | No |
| PENDLEUSDT | 83 | RED | 23 | No |
| PENGUUSDT | 83 | GREEN | 25 | No |
| PEOPLEUSDT | 55 | GREEN | 17 | No |
| PEPEUSDT | 83 | RED | 35 | No |
| PHAUSDT | 51 | GREEN | 17 | No |
| PIEVERSEUSDT | 83 | GREEN | 29 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 83 | GREEN | 31 | No |
| PIXELUSDT | 30 | GREEN | 2 | No |
| PLUMEUSDT | 69 | GREEN | 8 | No |
| POLUSDT | 84 | GREEN | 10 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 83 | GREEN | 29 | Yes |
| POPCATUSDT | 18 | RED | 31 | No |
| POWERUSDT | 83 | GREEN | 36 | No |
| POWRUSDT | 25 | RED | 28 | No |
| PRLUSDT | 48 | GREEN | 21 | No |
| PROMUSDT | 84 | GREEN | 10 | No |
| PROSUSDT | 57 | RED | 10 | No |
| PROVEUSDT | 28 | RED | 16 | No |
| PUMPUSDT | 83 | RED | 31 | No |
| PYTHUSDT | 83 | GREEN | 11 | No |
| QNTUSDT | 83 | RED | 25 | No |
| QUSDT | 68 | RED | 11 | No |
| RAREUSDT | 16 | RED | 4 | No |
| RAVEUSDT | 73 | RED | 15 | No |
| RAYUSDT | 84 | RED | 14 | No |
| RECALLUSDT | 45 | GREEN | 7 | No |
| REDUSDT | 51 | RED | 34 | No |
| RENDERUSDT | 83 | GREEN | 22 | No |
| RESOLVUSDT | 63 | GREEN | 10 | No |
| REUSDT | 60 | GREEN | 23 | No |
| REZUSDT | 28 | RED | 9 | No |
| RIVERUSDT | 83 | GREEN | 31 | No |
| ROBOUSDT | 73 | RED | 12 | No |
| RUNEUSDT | 84 | GREEN | 17 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAFEUSDT | 10 | RED | 9 | No |
| SAHARAUSDT | 40 | GREEN | 29 | No |
| SANDUSDT | 75 | RED | 12 | No |
| SAPIENUSDT | 70 | RED | 3 | No |
| SEIUSDT | 83 | GREEN | 16 | No |
| SENTUSDT | 79 | RED | 25 | No |
| SHELLUSDT | 55 | GREEN | 22 | No |
| SHIBUSDT | 83 | GREEN | 21 | No |
| SIRENUSDT | 65 | RED | 10 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 83 | GREEN | 32 | No |
| SKYUSDT | 80 | RED | 15 | No |
| SLXUSDT | 5 | GREEN | 10 | No |
| SOLUSDT | 83 | GREEN | 33 | No |
| SOMIUSDT | 56 | RED | 12 | No |
| SONICUSDT | 13 | GREEN | 6 | No |
| SOONUSDT | 45 | RED | 6 | No |
| SPACEUSDT | 40 | RED | 19 | No |
| SPELLUSDT | 8 | RED | 14 | No |
| SPKUSDT | 59 | RED | 13 | No |
| SPXUSDT | 38 | GREEN | 5 | No |
| SQDUSDT | 10 | RED | 5 | No |
| SSVUSDT | 5 | GREEN | 8 | No |
| STONKUSDT | 80 | RED | 13 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 83 | GREEN | 30 | Yes |
| STXUSDT | 85 | RED | 11 | No |
| SUIUSDT | 83 | GREEN | 27 | No |
| SUPERUSDT | 35 | RED | 16 | No |
| SUSDT | 5 | GREEN | 21 | No |
| SUSHIUSDT | 10 | RED | 8 | No |
| SYNUSDT | 60 | RED | 13 | No |
| SYRUPUSDT | 43 | RED | 3 | No |
| TAGUSDT | 53 | GREEN | 7 | No |
| TAIKOUSDT | 35 | RED | 17 | No |
| TAOUSDT | 83 | GREEN | 37 | No |
| THETAUSDT | 20 | GREEN | 4 | No |
| THEUSDT | 15 | RED | 13 | No |
| TIAUSDT | 83 | GREEN | 16 | No |
| TLMUSDT | 25 | GREEN | 22 | No |
| TNSRUSDT | 43 | RED | 18 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 31 | GREEN | 1 | No |
| TRBUSDT | 70 | GREEN | 7 | No |
| TRIAUSDT | 23 | GREEN | 34 | No |
| TRUMPUSDT | 83 | GREEN | 30 | No |
| TRUSTUSDT | 83 | RED | 18 | No |
| TRXUSDT | 83 | RED | 14 | No |
| TURBOUSDT | 13 | RED | 30 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 55 | RED | 6 | No |
| UBUSDT | 43 | RED | 26 | No |
| UMAUSDT | 15 | GREEN | 7 | No |
| UNITASUSDT | 71 | GREEN | 10 | No |
| UNIUSDT | 83 | RED | 27 | No |
| USDJPYUSDT | 36 | GREEN | 5 | No |
| USELESSUSDT | 83 | GREEN | 23 | No |
| USUALUSDT | 30 | GREEN | 8 | No |
| USUSDT | 18 | RED | 28 | No |
| VANAUSDT | 60 | RED | 8 | No |
| VELVETUSDT | 25 | RED | 33 | No |
| VETUSDT | 70 | RED | 6 | No |
| VIRTUALUSDT | 84 | RED | 11 | No |
| VTHOUSDT | 55 | RED | 24 | No |
| VVVUSDT | 83 | RED | 32 | No |
| WAXPUSDT | 10 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 50 | RED | 11 | No |
| WIFUSDT | 83 | GREEN | 21 | No |
| WLDUSDT | 83 | RED | 28 | No |
| WLFIUSDT | 83 | RED | 11 | No |
| WOOUSDT | 27 | RED | 18 | No |
| WUSDT | 84 | GREEN | 24 | No |
| XAIUSDT | 20 | RED | 24 | No |
| XANUSDT | 38 | RED | 9 | No |
| XLMUSDT | 83 | GREEN | 27 | No |
| XMRUSDT | 83 | GREEN | 15 | No |
| XPINUSDT | 10 | GREEN | 12 | No |
| XPLUSDT | 83 | RED | 19 | No |
| XRPUSDT | 83 | GREEN | 33 | No |
| XTZUSDT | 48 | RED | 15 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 23 | RED | 12 | No |
| ZAMAUSDT | 59 | RED | 21 | No |
| ZBTUSDT | 28 | RED | 2 | No |
| ZECUSDT | 83 | RED | 33 | No |
| ZENUSDT | 63 | RED | 15 | No |
| ZESTUSDT | 31 | RED | 10 | No |
| ZETAUSDT | 80 | GREEN | 12 | No |
| ZILUSDT | 78 | RED | 14 | No |
| ZKCUSDT | 20 | RED | 4 | No |
| ZKPUSDT | 18 | RED | 4 | No |
| ZKUSDT | 83 | RED | 20 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 83 | RED | 29 | No |
| ZRXUSDT | 10 | GREEN | 27 | No |
| 牛来USDT | 71 | GREEN | 13 | No |
| 龙虾USDT | 80 | GREEN | 9 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4434 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 18 | 1606 |
| $100m+ 24h futures turnover | 5 | 500 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7707; negative outcomes: 15654; flat: 0
- Win rate among scored outcomes: 33.0%
- Gross positive outcomes: 31112.250021 USDT
- Gross negative outcomes: 63468.247532 USDT
- Total estimated net after trading fees: -32355.997511 USDT
- Profit factor (gross gains / gross losses): 0.490
- Average winning outcome: 4.036882 USDT
- Average losing outcome: -4.054443 USDT
- Mean estimated net result: -24.14 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3234 | 1327 | 1907 | -1.85 |
| breakout | 2085 | 409 | 1676 | -55.29 |
| ema_volume | 18042 | 5971 | 12071 | -24.54 |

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
