# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2027-01-02T02:20:48.727340+00:00
- Session ended UTC: not recorded
- Collector cycles: 169
- Distinct symbols observed: 212
- Current Bitget turnover-watchlist contracts: 123
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2530
- Watch-only RSI conditions (no entry): 4418
- Two-snapshot order-book shadow outcomes: 23052
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 52
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 810
- Breakout-based trend starts found: 12679 (LONG: 6214; SHORT: 6465)
- Average direction-matching candle share in first hour: 27.4%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 810
- Complete trend events with early-window measurements: 12679

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12679 | 41.0% | 6304/12679 (49.7%) | 0.1079% |
| 10 | 12679 | 33.8% | 6295/12679 (49.6%) | 0.1010% |
| 15 | 12679 | 31.3% | 6232/12679 (49.2%) | 0.0877% |
| 20 | 12679 | 30.1% | 6200/12679 (48.9%) | 0.0698% |
| 30 | 12679 | 28.7% | 6207/12679 (49.0%) | 0.0599% |
| 60 | 12679 | 27.4% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 21
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| FRAXUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.9025% | -0.7911% | 0.7614% | 1.698x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| CAPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3154% | 0.4327% | 0.4947% | 0.31x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ENJUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 2.2001% | 2.8466% | 5.1287% | 0.673x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FARTCOINUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.8591% | -0.6536% | 0.9714% | 0.278x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| FETUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5926% | -0.4451% | 0.4144% | 1.525x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| AEROUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4926% | -0.3836% | 0.9113% | 0.471x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| CVCUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4566% | -0.4566% | -0.0922% | 5.58x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| AXISUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.481% | -0.9277% | -0.2177% | 8.744x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| BEAMUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2481% | -0.8323% | -0.6964% | 0.187x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| SPACEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4191% | 0.2091% | 1.0733% | 1.998x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XTZUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6448% | -0.5379% | -0.5546% | 0.251x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| SOLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4969% | -0.4168% | 0.0063% | 1.674x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| BANUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.3852% | 2.3892% | 1.3416% | 0.814x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| HYPEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.0018% | -0.7936% | -1.1532% | 0.625x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| TAOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4315% | -0.3621% | -0.3308% | 0.254x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ALGOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7036% | -0.7696% | 0.1988% | 0.926x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| UNIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6181% | -0.2757% | 0.2238% | 1.817x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5598% | -0.2919% | 0.3938% | 1.446x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| XLMUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.5293% | -0.2359% | -0.416% | 0.359x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| FLUIDUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -2.7821% | -1.7188% | 11.2234% | 2.516x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| LITUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.4501% | -0.2453% | 0.6547% | 0.317x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| KAITOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4111% | -0.5133% | 2.5301% | 0.289x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| JTOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6369% | -0.0641% | 0.6183% | 0.046x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| MARSCOINUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.5201% | -0.2029% | 0.604% | 1.645x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| KAIAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1674% | -0.1674% | 0.4696% | 0.08x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SPKUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2729% | 0.8922% | 0.8912% | 0.099x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XMRUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3172% | -0.4814% | -0.3536% | 0.55x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| ROBOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.615% | -0.615% | 0.9693% | 1.585x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUSTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4463% | -0.7094% | 1.5306% | 0.501x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ZENUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.1921% | 1.1683% | 2.8036% | 0.854x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1325% | -0.2299% | 0.5891% | 0.487x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| YBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.0147% | 0.6048% | 0.7844% | 2.62x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MORPHOUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.8516% | -0.8662% | 0.8978% | 0.613x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| PYTHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.7776% | -0.4181% | 0.3094% | 0.39x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CKBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6667% | -0.9967% | -0.7758% | 3.343x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| MANTRAUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4699% | -0.2825% | 0.5198% | 0.462x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FLOKIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.4448% | -0.3709% | -0.1401% | 0.067x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| SENTUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.9516% | -1.4409% | -1.4918% | 0.739x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| ETHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.6512% | -0.4834% | 0.0237% | 1.344x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5035% | -0.2664% | -0.1966% | 0.983x | 0/5 | NO_CLEAR_OI_CONFIRMATION |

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
| 1000000MOGUSDT | 14 | GREEN | 2 | No |
| 1000BONKUSDT | 84 | RED | 9 | No |
| 1000SATSUSDT | 29 | GREEN | 3 | No |
| 1000XECUSDT | 10 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 15 | GREEN | 4 | No |
| 1MCHEEMSUSDT | 10 | RED | 35 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 83 | RED | 30 | Yes |
| ACHUSDT | 25 | GREEN | 6 | No |
| ACTUSDT | 13 | GREEN | 18 | No |
| ACUUSDT | 20 | RED | 22 | Yes |
| ADAUSDT | 83 | RED | 16 | No |
| AEONUSDT | 45 | GREEN | 8 | No |
| AEROUSDT | 83 | RED | 9 | No |
| AEVOUSDT | 30 | GREEN | 12 | No |
| AIOUSDT | 35 | GREEN | 13 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 83 | GREEN | 20 | No |
| AKTUSDT | 21 | GREEN | 6 | No |
| ALGOUSDT | 83 | RED | 27 | No |
| ALLOUSDT | 83 | RED | 16 | No |
| ALTUSDT | 10 | RED | 8 | No |
| AMDLUSDT | 43 | RED | 5 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 9 | RED | 10 | No |
| API3USDT | 12 | RED | 10 | No |
| APRUSDT | 80 | RED | 22 | No |
| APTUSDT | 83 | GREEN | 26 | No |
| ARBUSDT | 83 | RED | 29 | No |
| ARCUSDT | 20 | GREEN | 7 | No |
| ARIAUSDT | 28 | RED | 17 | No |
| ARKMUSDT | 15 | RED | 16 | No |
| ARKUSDT | 18 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 15 | GREEN | 2 | No |
| ARUSDT | 85 | RED | 4 | No |
| ARXUSDT | 74 | GREEN | 20 | No |
| ASRUSDT | 5 | GREEN | 10 | No |
| ASTERUSDT | 83 | RED | 15 | No |
| ASTRUSDT | 10 | RED | 5 | No |
| ATHUSDT | 30 | RED | 16 | No |
| ATOMUSDT | 83 | RED | 22 | No |
| ATUSDT | 78 | RED | 8 | No |
| AUCTIONUSDT | 20 | GREEN | 2 | No |
| AVAXUSDT | 83 | GREEN | 26 | No |
| AVNTUSDT | 30 | GREEN | 32 | No |
| AWEUSDT | 23 | GREEN | 11 | No |
| AXISUSDT | 80 | GREEN | 16 | No |
| AXLUSDT | 14 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| B2USDT | 44 | RED | 15 | No |
| BABYUSDT | 34 | GREEN | 8 | No |
| BANANAS31USDT | 15 | GREEN | 11 | No |
| BANANAUSDT | 30 | GREEN | 30 | No |
| BANKUSDT | 83 | GREEN | 18 | No |
| BANUSDT | 64 | RED | 34 | No |
| BARDUSDT | 83 | RED | 28 | No |
| BASEDUSDT | 78 | GREEN | 8 | No |
| BATUSDT | 60 | GREEN | 12 | No |
| BBUSDT | 10 | GREEN | 10 | No |
| BCHUSDT | 83 | RED | 31 | No |
| BEAMUSDT | 73 | GREEN | 22 | No |
| BEATUSDT | 79 | GREEN | 17 | No |
| BERAUSDT | 61 | GREEN | 13 | No |
| BGBUSDT | 83 | RED | 6 | No |
| BICOUSDT | 20 | GREEN | 24 | No |
| BIGTIMEUSDT | 62 | GREEN | 22 | No |
| BILLUSDT | 69 | GREEN | 20 | No |
| BIOUSDT | 75 | RED | 16 | No |
| BIRBUSDT | 83 | RED | 12 | No |
| BLESSUSDT | 83 | GREEN | 27 | No |
| BLURUSDT | 25 | GREEN | 31 | No |
| BNBUSDT | 83 | GREEN | 31 | No |
| BOMEUSDT | 45 | GREEN | 25 | No |
| BREVUSDT | 45 | GREEN | 5 | No |
| BROCCOLIUSDT | 5 | RED | 11 | No |
| BRUSDT | 57 | GREEN | 4 | No |
| BSBUSDT | 59 | RED | 11 | No |
| BSVUSDT | 27 | GREEN | 3 | No |
| BTCUSDT | 83 | GREEN | 33 | No |
| BTWUSDT | 83 | GREEN | 31 | No |
| C98USDT | 15 | GREEN | 21 | No |
| CAKEUSDT | 12 | RED | 4 | No |
| CAPUSDT | 83 | RED | 22 | Yes |
| CARVUSDT | 5 | RED | 9 | No |
| CATIUSDT | 50 | GREEN | 12 | No |
| CCUSDT | 50 | RED | 25 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CETUSUSDT | 25 | GREEN | 6 | No |
| CFGUSDT | 83 | RED | 12 | No |
| CFXUSDT | 78 | RED | 6 | No |
| CHIPUSDT | 83 | RED | 17 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 4 | GREEN | 5 | No |
| CKBUSDT | 83 | GREEN | 12 | No |
| CLSUSDT | 24 | RED | 8 | No |
| COAIUSDT | 20 | RED | 5 | No |
| COMPUSDT | 55 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 35 | RED | 11 | No |
| CPUSDT | 35 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 53 | GREEN | 17 | No |
| CRVUSDT | 83 | RED | 14 | No |
| CTRUSDT | 30 | GREEN | 3 | No |
| CTUSDT | 83 | RED | 9 | No |
| CUSDT | 5 | GREEN | 6 | No |
| CVCUSDT | 20 | RED | 10 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 68 | GREEN | 9 | No |
| DASHUSDT | 84 | GREEN | 12 | No |
| DATAUSDT | 34 | GREEN | 6 | No |
| DEEPUSDT | 5 | RED | 6 | No |
| DEXEUSDT | 18 | GREEN | 7 | No |
| DGAIUSDT | 35 | GREEN | 9 | No |
| DIAUSDT | 45 | RED | 16 | No |
| DOGEUSDT | 83 | GREEN | 29 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 15 | RED | 8 | No |
| DOSUSDT | 56 | RED | 5 | No |
| DOTUSDT | 83 | RED | 10 | No |
| DRIFTUSDT | 15 | RED | 6 | No |
| DYDXUSDT | 10 | RED | 7 | No |
| DYMUSDT | 49 | RED | 6 | No |
| EDGEUSDT | 83 | RED | 14 | No |
| EGLDUSDT | 85 | RED | 16 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 85 | RED | 8 | No |
| ELICEUSDT | 25 | RED | 4 | No |
| ELSAUSDT | 54 | GREEN | 3 | No |
| ENAUSDT | 83 | RED | 33 | No |
| ENJUSDT | 20 | GREEN | 21 | No |
| ENSOUSDT | 25 | GREEN | 9 | No |
| ENSUSDT | 44 | RED | 6 | No |
| ERAUSDT | 32 | GREEN | 9 | No |
| ESPUSDT | 25 | RED | 12 | No |
| ETCUSDT | 83 | GREEN | 12 | No |
| ETHFIUSDT | 83 | RED | 15 | No |
| ETHUSDT | 83 | GREEN | 31 | No |
| EULUSDT | 75 | RED | 28 | No |
| EVAAUSDT | 83 | GREEN | 24 | No |
| FARTCOINUSDT | 83 | RED | 30 | No |
| FCXUSDT | 10 | GREEN | 2 | No |
| FETUSDT | 83 | RED | 14 | No |
| FFUSDT | 83 | GREEN | 16 | No |
| FIGHTUSDT | 83 | RED | 30 | No |
| FILUSDT | 83 | GREEN | 30 | No |
| FLOCKUSDT | 10 | GREEN | 3 | No |
| FLOKIUSDT | 72 | RED | 14 | No |
| FLUIDUSDT | 33 | RED | 19 | No |
| FLUXUSDT | 25 | RED | 4 | No |
| FOGOUSDT | 65 | RED | 20 | No |
| FOLKSUSDT | 35 | GREEN | 15 | No |
| FORMUSDT | 47 | RED | 14 | No |
| FRAXUSDT | 83 | GREEN | 25 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 84 | RED | 13 | No |
| GENIUSUSDT | 65 | GREEN | 10 | No |
| GIGGLEUSDT | 34 | GREEN | 15 | No |
| GMTUSDT | 5 | RED | 5 | No |
| GPSUSDT | 44 | GREEN | 18 | No |
| GRAMUSDT | 83 | GREEN | 6 | No |
| GRASSUSDT | 83 | RED | 19 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 25 | RED | 14 | No |
| GRVTUSDT | 58 | GREEN | 11 | No |
| GUSDT | 35 | RED | 23 | No |
| GWEIUSDT | 79 | RED | 10 | No |
| HAEDALUSDT | 55 | RED | 16 | No |
| HBARUSDT | 83 | GREEN | 26 | No |
| HOLOUSDT | 20 | RED | 21 | No |
| HOMEUSDT | 65 | GREEN | 31 | No |
| HUMAUSDT | 40 | GREEN | 25 | No |
| HUSDT | 29 | RED | 9 | No |
| HYPERUSDT | 25 | GREEN | 23 | No |
| HYPEUSDT | 83 | RED | 32 | No |
| ICNTUSDT | 83 | RED | 28 | No |
| ICPUSDT | 83 | GREEN | 15 | No |
| IDOLUSDT | 68 | GREEN | 16 | No |
| IDUSDT | 35 | RED | 13 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 32 | RED | 7 | No |
| INFYUSDT | 15 | RED | 7 | No |
| INITUSDT | 83 | GREEN | 34 | No |
| INJUSDT | 83 | RED | 29 | No |
| INUSDT | 25 | GREEN | 23 | No |
| INXUSDT | 3 | RED | 4 | No |
| IOSTUSDT | 4 | GREEN | 16 | No |
| IOTAUSDT | 10 | GREEN | 16 | No |
| IOTXUSDT | 39 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 75 | RED | 15 | No |
| JASMYUSDT | 70 | RED | 9 | No |
| JCTUSDT | 70 | GREEN | 10 | No |
| JOEUSDT | 34 | RED | 11 | No |
| JSTUSDT | 60 | RED | 6 | No |
| JTOUSDT | 84 | GREEN | 15 | No |
| JUPUSDT | 83 | RED | 14 | No |
| KAIAUSDT | 83 | GREEN | 6 | No |
| KAITOUSDT | 63 | GREEN | 10 | No |
| KASUSDT | 83 | GREEN | 8 | No |
| KATUSDT | 35 | GREEN | 10 | No |
| KAVAUSDT | 45 | GREEN | 16 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 60 | RED | 21 | No |
| KITEUSDT | 78 | RED | 12 | No |
| KMNOUSDT | 55 | GREEN | 17 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 78 | GREEN | 12 | No |
| LAUSDT | 15 | GREEN | 13 | No |
| LAYERUSDT | 25 | GREEN | 28 | No |
| LDOUSDT | 83 | RED | 10 | No |
| LINKUSDT | 83 | GREEN | 24 | No |
| LISTAUSDT | 55 | RED | 4 | No |
| LITUSDT | 83 | RED | 16 | No |
| LPTUSDT | 35 | GREEN | 11 | No |
| LQTYUSDT | 1 | GREEN | 10 | No |
| LSKUSDT | 83 | GREEN | 7 | No |
| LTCUSDT | 83 | GREEN | 25 | No |
| LUMIAUSDT | 38 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 28 | GREEN | 4 | No |
| MAGICUSDT | 40 | GREEN | 18 | No |
| MAGMAUSDT | 78 | GREEN | 32 | No |
| MANAUSDT | 10 | GREEN | 11 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 78 | RED | 14 | No |
| MARSCOINUSDT | 83 | RED | 23 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 59 | GREEN | 4 | No |
| MEMEUSDT | 79 | RED | 26 | No |
| METISUSDT | 20 | GREEN | 8 | No |
| METUSDT | 64 | RED | 17 | No |
| MEUSDT | 30 | GREEN | 12 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 35 | RED | 17 | No |
| MIRAUSDT | 64 | GREEN | 27 | No |
| MMTUSDT | 83 | RED | 11 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 83 | RED | 22 | No |
| MOODENGUSDT | 2 | GREEN | 12 | No |
| MORPHOUSDT | 83 | RED | 11 | No |
| MOVEUSDT | 60 | GREEN | 18 | No |
| MUBARAKUSDT | 73 | RED | 24 | No |
| MUSDT | 34 | GREEN | 29 | No |
| MYXUSDT | 20 | GREEN | 23 | No |
| NAORISUSDT | 60 | RED | 5 | No |
| NEARUSDT | 83 | RED | 32 | No |
| NEMUSDT | 43 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 84 | RED | 18 | No |
| NILUSDT | 20 | GREEN | 5 | No |
| NMRUSDT | 40 | RED | 17 | No |
| NOTUSDT | 80 | RED | 24 | No |
| NTSKUSDT | 50 | RED | 4 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 22 | RED | 5 | No |
| ONDOUSDT | 83 | RED | 24 | No |
| ONEUSDT | 15 | GREEN | 32 | No |
| ONGUSDT | 10 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 77 | GREEN | 24 | No |
| OPNUSDT | 15 | RED | 22 | No |
| OPUSDT | 83 | RED | 30 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 64 | RED | 5 | No |
| OUSDT | 83 | GREEN | 26 | Yes |
| PARTIUSDT | 48 | RED | 12 | No |
| PBRUSDT | 18 | GREEN | 24 | No |
| PENDLEUSDT | 83 | RED | 21 | No |
| PENGUUSDT | 83 | GREEN | 25 | No |
| PEOPLEUSDT | 55 | GREEN | 13 | No |
| PEPEUSDT | 83 | RED | 35 | No |
| PHAUSDT | 51 | GREEN | 17 | No |
| PIEVERSEUSDT | 83 | GREEN | 28 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 83 | GREEN | 28 | No |
| PIXELUSDT | 30 | GREEN | 2 | No |
| PLUMEUSDT | 69 | GREEN | 10 | No |
| POLUSDT | 84 | RED | 10 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 83 | GREEN | 28 | Yes |
| POPCATUSDT | 20 | RED | 31 | No |
| POWERUSDT | 83 | GREEN | 33 | No |
| POWRUSDT | 25 | RED | 28 | No |
| PRLUSDT | 50 | GREEN | 23 | No |
| PROMUSDT | 84 | RED | 9 | No |
| PROSUSDT | 54 | RED | 10 | No |
| PROVEUSDT | 30 | RED | 16 | No |
| PUMPUSDT | 83 | RED | 33 | No |
| PYTHUSDT | 84 | GREEN | 9 | No |
| QNTUSDT | 83 | RED | 23 | No |
| QUSDT | 70 | RED | 11 | No |
| RAREUSDT | 13 | RED | 4 | No |
| RAVEUSDT | 73 | RED | 12 | No |
| RAYUSDT | 84 | RED | 13 | No |
| RECALLUSDT | 49 | GREEN | 12 | No |
| REDUSDT | 48 | RED | 29 | No |
| RENDERUSDT | 83 | GREEN | 19 | No |
| RESOLVUSDT | 65 | GREEN | 11 | No |
| REUSDT | 58 | GREEN | 23 | No |
| REZUSDT | 30 | RED | 10 | No |
| RIVERUSDT | 83 | GREEN | 31 | No |
| ROBOUSDT | 75 | RED | 12 | No |
| RUNEUSDT | 84 | GREEN | 19 | No |
| RVNUSDT | 28 | GREEN | 5 | No |
| SAFEUSDT | 10 | RED | 9 | No |
| SAHARAUSDT | 40 | GREEN | 29 | No |
| SANDUSDT | 73 | RED | 12 | No |
| SAPIENUSDT | 68 | RED | 3 | No |
| SEIUSDT | 83 | GREEN | 15 | No |
| SENTUSDT | 79 | RED | 23 | No |
| SHELLUSDT | 53 | GREEN | 22 | No |
| SHIBUSDT | 83 | GREEN | 17 | No |
| SIRENUSDT | 65 | RED | 10 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 83 | RED | 32 | No |
| SKYUSDT | 80 | RED | 15 | No |
| SLXUSDT | 5 | GREEN | 10 | No |
| SOLUSDT | 83 | GREEN | 32 | No |
| SOMIUSDT | 54 | GREEN | 11 | No |
| SONICUSDT | 13 | GREEN | 6 | No |
| SOONUSDT | 45 | RED | 6 | No |
| SPACEUSDT | 45 | GREEN | 16 | No |
| SPELLUSDT | 10 | RED | 12 | No |
| SPKUSDT | 56 | RED | 12 | No |
| SPXUSDT | 40 | GREEN | 4 | No |
| SQDUSDT | 10 | RED | 5 | No |
| SSVUSDT | 5 | GREEN | 8 | No |
| STONKUSDT | 74 | RED | 13 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 83 | RED | 30 | Yes |
| STXUSDT | 83 | RED | 10 | No |
| SUIUSDT | 83 | GREEN | 28 | No |
| SUPERUSDT | 35 | RED | 16 | No |
| SUSDT | 5 | GREEN | 21 | No |
| SUSHIUSDT | 10 | RED | 8 | No |
| SYNUSDT | 58 | RED | 13 | No |
| SYRUPUSDT | 45 | GREEN | 5 | No |
| TAGUSDT | 54 | GREEN | 6 | No |
| TAIKOUSDT | 33 | RED | 17 | No |
| TAOUSDT | 83 | GREEN | 33 | No |
| THETAUSDT | 20 | GREEN | 4 | No |
| THEUSDT | 15 | RED | 13 | No |
| TIAUSDT | 83 | RED | 17 | No |
| TLMUSDT | 25 | GREEN | 20 | No |
| TNSRUSDT | 45 | RED | 19 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 29 | GREEN | 1 | No |
| TRBUSDT | 75 | RED | 10 | No |
| TRIAUSDT | 25 | GREEN | 33 | No |
| TRUMPUSDT | 83 | GREEN | 29 | No |
| TRUSTUSDT | 83 | RED | 19 | No |
| TRXUSDT | 83 | RED | 14 | No |
| TURBOUSDT | 15 | RED | 32 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 15 | GREEN | 8 | No |
| UAIUSDT | 49 | RED | 6 | No |
| UBUSDT | 43 | RED | 26 | No |
| UMAUSDT | 15 | GREEN | 7 | No |
| UNITASUSDT | 68 | GREEN | 10 | No |
| UNIUSDT | 83 | RED | 29 | No |
| USDJPYUSDT | 36 | GREEN | 5 | No |
| USELESSUSDT | 83 | GREEN | 22 | No |
| USUALUSDT | 30 | GREEN | 8 | No |
| USUSDT | 20 | GREEN | 27 | No |
| VANAUSDT | 54 | RED | 8 | No |
| VELVETUSDT | 25 | RED | 33 | No |
| VETUSDT | 70 | RED | 6 | No |
| VIRTUALUSDT | 84 | RED | 10 | No |
| VTHOUSDT | 53 | RED | 23 | No |
| VVVUSDT | 83 | RED | 31 | No |
| WAXPUSDT | 10 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 50 | RED | 11 | No |
| WIFUSDT | 83 | GREEN | 20 | No |
| WLDUSDT | 83 | RED | 26 | No |
| WLFIUSDT | 83 | GREEN | 13 | No |
| WOOUSDT | 23 | RED | 18 | No |
| WUSDT | 83 | RED | 26 | No |
| XAIUSDT | 20 | RED | 24 | No |
| XANUSDT | 40 | RED | 10 | No |
| XLMUSDT | 83 | GREEN | 26 | No |
| XMRUSDT | 83 | RED | 15 | No |
| XPINUSDT | 10 | GREEN | 12 | No |
| XPLUSDT | 83 | RED | 18 | No |
| XRPUSDT | 83 | GREEN | 31 | No |
| XTZUSDT | 50 | RED | 17 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 25 | RED | 10 | No |
| ZAMAUSDT | 60 | RED | 17 | No |
| ZBTUSDT | 24 | RED | 2 | No |
| ZECUSDT | 83 | RED | 33 | No |
| ZENUSDT | 65 | RED | 13 | No |
| ZESTUSDT | 30 | RED | 10 | No |
| ZETAUSDT | 78 | GREEN | 12 | No |
| ZILUSDT | 80 | RED | 14 | No |
| ZKCUSDT | 20 | RED | 4 | No |
| ZKPUSDT | 20 | RED | 4 | No |
| ZKUSDT | 83 | RED | 19 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 83 | GREEN | 25 | No |
| ZRXUSDT | 10 | GREEN | 27 | No |
| 牛来USDT | 70 | GREEN | 13 | No |
| 龙虾USDT | 79 | RED | 10 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 5000 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 18 | 1800 |
| $100m+ 24h futures turnover | 5 | 500 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 5963; negative outcomes: 17089; flat: 0
- Win rate among scored outcomes: 25.9%
- Gross positive outcomes: 19087.318165 USDT
- Gross negative outcomes: 63907.085590 USDT
- Total estimated net after trading fees: -44819.767425 USDT
- Profit factor (gross gains / gross losses): 0.299
- Average winning outcome: 3.200959 USDT
- Average losing outcome: -3.739662 USDT
- Mean estimated net result: -34.63 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3822 | 1008 | 2814 | -39.52 |
| breakout | 2778 | 736 | 2042 | -30.76 |
| ema_volume | 16452 | 4219 | 12233 | -34.14 |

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
