# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-29T00:05:55.507611+00:00
- Session ended UTC: not recorded
- Collector cycles: 126
- Distinct symbols observed: 218
- Current Bitget turnover-watchlist contracts: 117
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2674
- Watch-only RSI conditions (no entry): 3950
- Two-snapshot order-book shadow outcomes: 23376
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 52
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 15

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 828
- Breakout-based trend starts found: 12685 (LONG: 6073; SHORT: 6612)
- Average direction-matching candle share in first hour: 23.4%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 828
- Complete trend events with early-window measurements: 12685

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12685 | 38.5% | 5571/12685 (43.9%) | -0.0423% |
| 10 | 12685 | 30.3% | 5687/12685 (44.8%) | -0.0309% |
| 15 | 12685 | 27.6% | 5693/12685 (44.9%) | -0.0286% |
| 20 | 12685 | 26.1% | 5721/12685 (45.1%) | -0.0220% |
| 30 | 12685 | 24.7% | 5837/12685 (46.0%) | 0.0017% |
| 60 | 12685 | 23.4% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 38
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| HUMAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3795% | 0.3414% | 0.4694% | 0.348x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FOLKSUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.9279% | -0.2441% | 0.4781% | 31.447x | 0/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3998% | 0.7603% | 1.0538% | 0.56x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2946% | 0.1962% | 0.6469% | 338.653x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BANANAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 5.1775% | 5.7976% | -3.239% | 0.873x | 5/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ICPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3559% | 0.3559% | 0.6816% | 4.037x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| MEMEUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3817% | -0.3817% | 0.6656% | 1.586x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| RENDERUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4973% | 0.4259% | 0.3902% | 0.62x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TIAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3412% | 0.6846% | 0.3124% | 1.008x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CFGUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6107% | 0.6107% | 0.6404% | 1.556x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| KASUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4975% | 0.543% | 0.1789% | 2.399x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GRAMUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2753% | 0.2462% | 0.3295% | 0.122x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.0581% | 0.469% | -0.5442% | 3.552x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| NMRUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6255% | 1.0962% | 0.5274% | 4.902x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KAITOUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3714% | 0.2783% | 0.4909% | 0.102x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| LSKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1794% | 0.1794% | 0.1595% | 2.072x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ASTERUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.179% | 0.2047% | 0.1859% | 1.577x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.8815% | 1.035% | 1.1079% | 1.346x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| STONKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.334% | -0.1673% | 0.3375% | 5.389x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| SPACEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.4028% | 0.998% | -0.6343% | 0.4x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ZETAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5181% | 0.5181% | 0.5921% | 0.689x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CYSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3489% | 0.5996% | 0.4593% | 0.207x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BERAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.203% | 0.8996% | -0.2399% | 7.95x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| SANDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5486% | 0.2919% | 2.9585% | 0.268x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1239% | 0.4975% | 0.4673% | 7.063x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3892% | 0.4643% | -0.2693% | 0.571x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| HOMEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2904% | -1.21% | -0.8066% | 0.639x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| UNIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1937% | 0.2369% | 0.1983% | 1.713x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2528% | 0.3289% | 0.3866% | 0.737x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.416% | 0.2076% | 0.3654% | 1.425x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| APTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4322% | 0.3703% | 0.3401% | 0.766x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| TRUMPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3078% | 0.2675% | 0.2799% | 0.138x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.651% | 0.5251% | -0.01% | 0.115x | 4/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| HUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 2.1277% | 1.6471% | 2.0133% | 7.405x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SAHARAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.6742% | 0.6239% | -0.5121% | 2.995x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| CRVUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4637% | 0.3861% | -0.1649% | 1.51x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| CHIPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.557% | 0.557% | 0.507% | 23.885x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZILUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6104% | -1.1134% | 0.2301% | 209.677x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BEATUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.37% | 0.4397% | 0.4907% | 0.576x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MARSCOINUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2168% | 0.3528% | -0.2569% | 2.02x | 2/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| BLESSUSDT | LONG | 2026-12-28 14:20 | 42 | 15 | 3 | 42 / 60 | 70.0% | 7.9581%
| INITUSDT | LONG | 2026-12-26 16:42 | 41 | 19 | 0 | 41 / 60 | 68.33% | 8.9418%
| ZECUSDT | SHORT | 2026-12-27 20:00 | 19 | 41 | 0 | 41 / 60 | 68.33% | 2.1745%
| MAGMAUSDT | LONG | 2026-12-28 15:24 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.4665%
| FRAXUSDT | LONG | 2026-12-28 15:45 | 40 | 20 | 0 | 40 / 60 | 66.67% | 19.6589%
| CATIUSDT | LONG | 2026-12-28 11:22 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.2337%
| EVAAUSDT | LONG | 2026-12-26 11:31 | 39 | 19 | 2 | 39 / 60 | 65.0% | 1.5837%
| ENAUSDT | SHORT | 2026-12-27 20:37 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.749%
| SKYAIUSDT | LONG | 2026-12-28 02:07 | 39 | 20 | 1 | 39 / 60 | 65.0% | -1.1707%
| AKEUSDT | LONG | 2026-12-28 11:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 10.2276%
| ARXUSDT | SHORT | 2026-12-28 13:55 | 18 | 39 | 3 | 39 / 60 | 65.0% | 4.4225%
| TAOUSDT | LONG | 2026-12-26 18:23 | 38 | 22 | 0 | 38 / 60 | 63.33% | 5.287%
| MEUSDT | LONG | 2026-12-26 01:08 | 38 | 19 | 3 | 38 / 60 | 63.33% | 4.2949%
| FRAXUSDT | LONG | 2026-12-26 15:25 | 38 | 19 | 3 | 38 / 60 | 63.33% | 1.3834%
| PEPEUSDT | SHORT | 2026-12-27 20:42 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.0737%
| IDUSDT | LONG | 2026-12-27 07:37 | 38 | 16 | 6 | 38 / 60 | 63.33% | 0.4418%
| BLESSUSDT | LONG | 2026-12-27 06:21 | 38 | 21 | 1 | 38 / 60 | 63.33% | 4.8095%
| FRAXUSDT | LONG | 2026-12-28 22:10 | 38 | 22 | 0 | 38 / 60 | 63.33% | 5.8211%
| OUSDT | LONG | 2026-12-28 22:32 | 38 | 15 | 7 | 38 / 60 | 63.33% | 2.7632%
| FIGHTUSDT | SHORT | 2026-12-28 23:04 | 20 | 38 | 2 | 38 / 60 | 63.33% | 3.5895%
| ELSAUSDT | LONG | 2026-12-28 05:45 | 38 | 20 | 2 | 38 / 60 | 63.33% | 13.4632%
| PENDLEUSDT | LONG | 2026-12-28 21:05 | 38 | 20 | 2 | 38 / 60 | 63.33% | 2.2093%
| IDOLUSDT | SHORT | 2026-12-28 06:59 | 22 | 38 | 0 | 38 / 60 | 63.33% | 4.3548%
| BTCUSDT | SHORT | 2026-12-26 21:19 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.1584%
| IDOLUSDT | LONG | 2026-12-26 19:16 | 37 | 21 | 2 | 37 / 60 | 61.67% | 5.9579%
| PIEVERSEUSDT | LONG | 2026-12-26 15:17 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.9693%
| FIGHTUSDT | SHORT | 2026-12-26 10:25 | 22 | 37 | 1 | 37 / 60 | 61.67% | 0.8454%
| NEARUSDT | SHORT | 2026-12-27 00:37 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.3488%
| INITUSDT | SHORT | 2026-12-27 03:59 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.0121%
| SAHARAUSDT | SHORT | 2026-12-27 03:45 | 23 | 37 | 0 | 37 / 60 | 61.67% | 2.2402%
| SAHARAUSDT | SHORT | 2026-12-27 15:31 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.081%
| USELESSUSDT | SHORT | 2026-12-27 20:16 | 22 | 37 | 1 | 37 / 60 | 61.67% | 2.5106%
| FRAXUSDT | LONG | 2026-12-28 14:44 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.4534%
| BTWUSDT | SHORT | 2026-12-28 15:00 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.8945%
| BANUSDT | LONG | 2026-12-28 07:38 | 37 | 22 | 1 | 37 / 60 | 61.67% | 6.9116%
| INITUSDT | SHORT | 2026-12-28 16:03 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.8349%
| AAVEUSDT | LONG | 2026-12-28 22:42 | 37 | 16 | 7 | 37 / 60 | 61.67% | 3.324%
| BLESSUSDT | SHORT | 2026-12-28 18:57 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.2023%
| ARXUSDT | SHORT | 2026-12-28 14:55 | 20 | 37 | 3 | 37 / 60 | 61.67% | 2.7803%
| SOLUSDT | SHORT | 2026-12-26 00:04 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.1193%
| TAOUSDT | SHORT | 2026-12-26 03:56 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.7617%
| IDOLUSDT | LONG | 2026-12-26 06:52 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.6828%
| SOLUSDT | SHORT | 2026-12-27 20:40 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.0467%
| ZECUSDT | LONG | 2026-12-27 03:10 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.5091%
| HYPEUSDT | LONG | 2026-12-27 13:26 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.3412%
| TAOUSDT | LONG | 2026-12-27 13:12 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.0533%
| PEPEUSDT | LONG | 2026-12-27 05:29 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.305%
| BTWUSDT | LONG | 2026-12-27 12:11 | 36 | 24 | 0 | 36 / 60 | 60.0% | -0.4051%
| RIVERUSDT | LONG | 2026-12-27 14:07 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.5936%
| UNIUSDT | SHORT | 2026-12-27 00:34 | 19 | 36 | 5 | 36 / 60 | 60.0% | 0.5332%
| BLESSUSDT | LONG | 2026-12-27 19:46 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.6706%
| PIEVERSEUSDT | SHORT | 2026-12-27 12:04 | 24 | 36 | 0 | 36 / 60 | 60.0% | 1.1604%
| PIPPINUSDT | LONG | 2026-12-27 14:02 | 36 | 22 | 2 | 36 / 60 | 60.0% | 5.8047%
| BNBUSDT | LONG | 2026-12-27 14:36 | 36 | 23 | 1 | 36 / 60 | 60.0% | -0.1467%
| BEATUSDT | SHORT | 2026-12-27 17:48 | 20 | 36 | 4 | 36 / 60 | 60.0% | 6.5366%
| FIGHTUSDT | SHORT | 2026-12-27 05:32 | 20 | 36 | 4 | 36 / 60 | 60.0% | 1.4632%
| BTCUSDT | SHORT | 2026-12-28 01:25 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.7035%
| SOLUSDT | SHORT | 2026-12-28 01:48 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.2905%
| SOLUSDT | LONG | 2026-12-28 22:42 | 36 | 24 | 0 | 36 / 60 | 60.0% | 0.9228%
| HOMEUSDT | LONG | 2026-12-28 08:32 | 36 | 23 | 1 | 36 / 60 | 60.0% | 0.9693%
| BANKUSDT | LONG | 2026-12-28 09:25 | 36 | 23 | 1 | 36 / 60 | 60.0% | 7.3045%
| BANKUSDT | SHORT | 2026-12-28 16:47 | 22 | 36 | 2 | 36 / 60 | 60.0% | -3.04%
| ENAUSDT | SHORT | 2026-12-28 01:51 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.7754%
| ENAUSDT | SHORT | 2026-12-28 06:30 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.9677%
| BANUSDT | LONG | 2026-12-28 08:42 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.4615%
| STRKUSDT | SHORT | 2026-12-28 13:25 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.5066%
| USELESSUSDT | SHORT | 2026-12-28 07:10 | 22 | 36 | 2 | 36 / 60 | 60.0% | 0.9912%
| ETHUSDT | LONG | 2026-12-26 07:11 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.5896%
| ZECUSDT | SHORT | 2026-12-26 02:39 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.6423%
| SOLUSDT | SHORT | 2026-12-26 02:39 | 23 | 35 | 2 | 35 / 60 | 58.33% | 0.9818%
| SOLUSDT | SHORT | 2026-12-26 19:06 | 23 | 35 | 2 | 35 / 60 | 58.33% | -0.2025%
| MOVEUSDT | SHORT | 2026-12-26 20:34 | 21 | 35 | 4 | 35 / 60 | 58.33% | 0.8703%
| HYPEUSDT | SHORT | 2026-12-26 03:55 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.3176%
| HYPEUSDT | LONG | 2026-12-26 13:31 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.0129%
| HOMEUSDT | SHORT | 2026-12-26 00:08 | 24 | 35 | 1 | 35 / 60 | 58.33% | 2.2377%
| TAOUSDT | LONG | 2026-12-26 00:32 | 35 | 25 | 0 | 35 / 60 | 58.33% | 2.4662%
| TAOUSDT | LONG | 2026-12-26 13:03 | 35 | 24 | 1 | 35 / 60 | 58.33% | 1.2841%
| CATIUSDT | SHORT | 2026-12-26 13:41 | 24 | 35 | 1 | 35 / 60 | 58.33% | 2.6824%
| IDOLUSDT | SHORT | 2026-12-26 15:35 | 24 | 35 | 1 | 35 / 60 | 58.33% | 12.9106%
| RIVERUSDT | SHORT | 2026-12-26 18:31 | 24 | 35 | 1 | 35 / 60 | 58.33% | 1.2872%
| CHIPUSDT | LONG | 2026-12-26 12:37 | 35 | 24 | 1 | 35 / 60 | 58.33% | 1.5655%
| BTCUSDT | LONG | 2026-12-27 08:23 | 35 | 25 | 0 | 35 / 60 | 58.33% | 0.3026%
| ZECUSDT | SHORT | 2026-12-27 10:05 | 25 | 35 | 0 | 35 / 60 | 58.33% | -0.1586%
| BIGTIMEUSDT | LONG | 2026-12-27 01:45 | 35 | 25 | 0 | 35 / 60 | 58.33% | 10.9536%
| HYPEUSDT | SHORT | 2026-12-27 20:22 | 25 | 35 | 0 | 35 / 60 | 58.33% | 0.4381%
| TAOUSDT | SHORT | 2026-12-27 20:36 | 22 | 35 | 3 | 35 / 60 | 58.33% | 1.5221%
| BTWUSDT | SHORT | 2026-12-27 15:03 | 25 | 35 | 0 | 35 / 60 | 58.33% | 2.0124%
| ENAUSDT | LONG | 2026-12-27 08:18 | 35 | 24 | 1 | 35 / 60 | 58.33% | 0.9552%
| PUMPUSDT | SHORT | 2026-12-27 19:09 | 20 | 35 | 5 | 35 / 60 | 58.33% | 2.1156%
| INITUSDT | LONG | 2026-12-27 16:37 | 35 | 25 | 0 | 35 / 60 | 58.33% | -1.3989%
| SAHARAUSDT | LONG | 2026-12-27 07:14 | 35 | 23 | 2 | 35 / 60 | 58.33% | 2.4161%
| RIVERUSDT | LONG | 2026-12-27 04:05 | 35 | 23 | 2 | 35 / 60 | 58.33% | 1.3632%
| UNIUSDT | SHORT | 2026-12-27 20:43 | 23 | 35 | 2 | 35 / 60 | 58.33% | 1.4471%
| BLESSUSDT | SHORT | 2026-12-27 01:41 | 23 | 35 | 2 | 35 / 60 | 58.33% | 0.7712%
| ARBUSDT | SHORT | 2026-12-27 20:39 | 23 | 35 | 2 | 35 / 60 | 58.33% | 1.5611%
| BEATUSDT | LONG | 2026-12-27 05:17 | 35 | 24 | 1 | 35 / 60 | 58.33% | 2.2535%
| VVVUSDT | SHORT | 2026-12-27 11:11 | 17 | 35 | 8 | 35 / 60 | 58.33% | 0.6075%
| SPACEUSDT | LONG | 2026-12-28 19:05 | 35 | 24 | 1 | 35 / 60 | 58.33% | 8.6338%
| HUMAUSDT | LONG | 2026-12-28 17:26 | 35 | 23 | 2 | 35 / 60 | 58.33% | 4.4496%
| HUMAUSDT | LONG | 2026-12-28 19:47 | 35 | 25 | 0 | 35 / 60 | 58.33% | 4.2999%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 32 | RED | 11 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 86 | GREEN | 15 | No |
| 1000SATSUSDT | 51 | GREEN | 3 | No |
| 1000XECUSDT | 11 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 5 | GREEN | 4 | No |
| 1MCHEEMSUSDT | 8 | RED | 13 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 86 | GREEN | 34 | Yes |
| ACEUSDT | 6 | GREEN | 16 | No |
| ACHUSDT | 10 | RED | 22 | No |
| ACTUSDT | 26 | GREEN | 20 | No |
| ACUUSDT | 1 | RED | 12 | No |
| ADAUSDT | 86 | RED | 24 | No |
| AEONUSDT | 46 | GREEN | 8 | No |
| AEROUSDT | 86 | RED | 14 | No |
| AEVOUSDT | 26 | RED | 25 | No |
| AGLDUSDT | 3 | RED | 9 | No |
| AIOUSDT | 10 | GREEN | 10 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 86 | GREEN | 25 | No |
| AKTUSDT | 15 | RED | 17 | No |
| ALGOUSDT | 86 | GREEN | 30 | No |
| ALLOUSDT | 86 | RED | 25 | No |
| ALTUSDT | 13 | RED | 8 | No |
| AMDLUSDT | 52 | GREEN | 16 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 31 | RED | 10 | No |
| API3USDT | 16 | RED | 10 | No |
| APRUSDT | 72 | RED | 18 | No |
| APTUSDT | 86 | RED | 28 | No |
| ARBUSDT | 86 | RED | 30 | Yes |
| ARCUSDT | 16 | GREEN | 11 | No |
| ARIAUSDT | 36 | GREEN | 10 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 35 | GREEN | 2 | Yes |
| ARUSDT | 81 | GREEN | 15 | No |
| ARXUSDT | 66 | RED | 30 | No |
| ASTERUSDT | 86 | GREEN | 16 | No |
| ATHUSDT | 10 | GREEN | 5 | No |
| ATOMUSDT | 86 | RED | 28 | No |
| ATUSDT | 79 | GREEN | 14 | No |
| AUCTIONUSDT | 22 | GREEN | 2 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 86 | GREEN | 27 | No |
| AVNTUSDT | 10 | GREEN | 12 | No |
| AWEUSDT | 24 | GREEN | 11 | No |
| AXISUSDT | 73 | GREEN | 20 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| AZTECUSDT | 8 | GREEN | 6 | No |
| B2USDT | 49 | GREEN | 6 | No |
| BABYUSDT | 57 | GREEN | 8 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANANAUSDT | 10 | GREEN | 15 | No |
| BANKUSDT | 70 | GREEN | 28 | No |
| BANUSDT | 62 | GREEN | 30 | No |
| BARDUSDT | 79 | RED | 28 | No |
| BASEDUSDT | 72 | RED | 9 | No |
| BATUSDT | 66 | GREEN | 14 | No |
| BBUSDT | 25 | GREEN | 10 | No |
| BCHUSDT | 86 | GREEN | 30 | No |
| BEAMUSDT | 77 | GREEN | 6 | No |
| BEATUSDT | 79 | RED | 22 | No |
| BERAUSDT | 55 | RED | 13 | No |
| BGBUSDT | 86 | RED | 22 | No |
| BICOUSDT | 18 | GREEN | 6 | No |
| BIGTIMEUSDT | 53 | RED | 32 | No |
| BILLUSDT | 71 | GREEN | 12 | No |
| BIOUSDT | 64 | GREEN | 14 | No |
| BIRBUSDT | 82 | RED | 20 | No |
| BLESSUSDT | 86 | GREEN | 29 | No |
| BLURUSDT | 23 | GREEN | 3 | No |
| BNBUSDT | 86 | GREEN | 31 | No |
| BOMEUSDT | 30 | GREEN | 6 | No |
| BREVUSDT | 32 | RED | 16 | No |
| BRUSDT | 61 | GREEN | 18 | No |
| BSBUSDT | 76 | GREEN | 3 | No |
| BSVUSDT | 37 | GREEN | 3 | No |
| BTCUSDT | 86 | RED | 30 | No |
| BTWUSDT | 86 | GREEN | 38 | Yes |
| CAKEUSDT | 13 | RED | 4 | No |
| CAPUSDT | 85 | RED | 23 | Yes |
| CATIUSDT | 30 | GREEN | 21 | No |
| CCUSDT | 41 | RED | 12 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CFGUSDT | 80 | GREEN | 10 | No |
| CFXUSDT | 80 | RED | 14 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 84 | GREEN | 18 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 86 | RED | 14 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 37 | RED | 8 | No |
| COAIUSDT | 20 | RED | 11 | No |
| COMPUSDT | 70 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 15 | GREEN | 4 | No |
| CPUSDT | 49 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 53 | RED | 10 | No |
| CRVUSDT | 86 | GREEN | 22 | No |
| CTRUSDT | 32 | GREEN | 3 | No |
| CTUSDT | 86 | GREEN | 11 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 67 | GREEN | 13 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 86 | RED | 16 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 10 | RED | 6 | No |
| DEXEUSDT | 25 | GREEN | 7 | No |
| DGAIUSDT | 28 | GREEN | 7 | No |
| DIAUSDT | 35 | GREEN | 18 | No |
| DOGEUSDT | 86 | RED | 28 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 25 | RED | 8 | No |
| DOSUSDT | 45 | GREEN | 12 | No |
| DOTUSDT | 86 | RED | 21 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 57 | GREEN | 10 | No |
| EDGEUSDT | 79 | RED | 17 | No |
| EGLDUSDT | 65 | RED | 27 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 72 | RED | 10 | No |
| ELICEUSDT | 30 | GREEN | 3 | No |
| ELSAUSDT | 61 | RED | 14 | No |
| ENAUSDT | 86 | RED | 32 | No |
| ENSOUSDT | 20 | RED | 8 | No |
| ENSUSDT | 63 | RED | 6 | No |
| ERAUSDT | 47 | GREEN | 17 | No |
| ESPUSDT | 29 | GREEN | 3 | No |
| ETCUSDT | 86 | RED | 19 | No |
| ETHFIUSDT | 86 | RED | 21 | No |
| ETHUSDT | 86 | RED | 30 | No |
| EULUSDT | 71 | RED | 12 | No |
| EURUSDUSDT | 2 | RED | 7 | No |
| EVAAUSDT | 86 | RED | 30 | No |
| FARTCOINUSDT | 86 | RED | 28 | No |
| FETUSDT | 86 | RED | 15 | No |
| FFUSDT | 86 | RED | 30 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 86 | RED | 37 | No |
| FILUSDT | 86 | RED | 28 | No |
| FLOCKUSDT | 12 | GREEN | 3 | No |
| FLOKIUSDT | 85 | GREEN | 17 | No |
| FLUIDUSDT | 20 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 47 | GREEN | 26 | No |
| FOLKSUSDT | 33 | RED | 7 | No |
| FORMUSDT | 49 | RED | 14 | No |
| FRAXUSDT | 70 | RED | 38 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 86 | RED | 8 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 40 | GREEN | 6 | No |
| GIGGLEUSDT | 39 | GREEN | 7 | No |
| GMTUSDT | 8 | RED | 5 | No |
| GPSUSDT | 55 | GREEN | 18 | No |
| GRAMUSDT | 86 | RED | 17 | No |
| GRASSUSDT | 86 | RED | 15 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 26 | RED | 14 | No |
| GRVTUSDT | 57 | RED | 23 | No |
| GUSDT | 36 | RED | 9 | No |
| GWEIUSDT | 76 | GREEN | 23 | No |
| HAEDALUSDT | 38 | RED | 15 | No |
| HBARUSDT | 86 | RED | 30 | No |
| HOLOUSDT | 17 | RED | 25 | No |
| HOMEUSDT | 51 | RED | 32 | No |
| HUMAUSDT | 26 | GREEN | 28 | No |
| HUSDT | 42 | RED | 20 | No |
| HYPERUSDT | 15 | GREEN | 21 | No |
| HYPEUSDT | 86 | GREEN | 29 | No |
| ICNTUSDT | 86 | RED | 33 | No |
| ICPUSDT | 86 | RED | 21 | No |
| IDOLUSDT | 86 | RED | 22 | No |
| IDUSDT | 20 | RED | 14 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 26 | RED | 7 | No |
| INITUSDT | 86 | RED | 31 | Yes |
| INJUSDT | 86 | GREEN | 27 | No |
| INUSDT | 35 | GREEN | 23 | No |
| INXUSDT | 6 | RED | 4 | No |
| IOSTUSDT | 10 | GREEN | 16 | No |
| IOTAUSDT | 12 | GREEN | 16 | No |
| IOTXUSDT | 57 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 58 | GREEN | 15 | No |
| JASMYUSDT | 67 | RED | 12 | No |
| JCTUSDT | 81 | GREEN | 12 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JOEUSDT | 50 | RED | 11 | No |
| JSTUSDT | 61 | RED | 13 | No |
| JTOUSDT | 86 | RED | 29 | No |
| JUPUSDT | 86 | GREEN | 20 | No |
| KAIAUSDT | 78 | GREEN | 16 | No |
| KAITOUSDT | 65 | RED | 14 | No |
| KASUSDT | 86 | RED | 20 | No |
| KATUSDT | 36 | GREEN | 14 | No |
| KAVAUSDT | 43 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 45 | GREEN | 9 | No |
| KITEUSDT | 81 | GREEN | 9 | No |
| KMNOUSDT | 35 | GREEN | 10 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 81 | RED | 15 | No |
| LAUSDT | 21 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 86 | GREEN | 21 | No |
| LINEAUSDT | 18 | RED | 7 | No |
| LINKUSDT | 86 | RED | 33 | No |
| LISTAUSDT | 57 | RED | 4 | No |
| LITUSDT | 86 | RED | 18 | No |
| LPTUSDT | 41 | GREEN | 11 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 73 | GREEN | 14 | No |
| LTCUSDT | 86 | RED | 30 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 15 | GREEN | 13 | No |
| LYNUSDT | 8 | GREEN | 31 | No |
| MAGICUSDT | 30 | GREEN | 4 | No |
| MAGMAUSDT | 77 | GREEN | 32 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 76 | RED | 18 | No |
| MARSCOINUSDT | 86 | RED | 19 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 63 | GREEN | 5 | No |
| MEMEUSDT | 74 | RED | 20 | No |
| METISUSDT | 7 | RED | 6 | No |
| METUSDT | 58 | RED | 15 | No |
| MEUSDT | 32 | GREEN | 9 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 22 | RED | 6 | No |
| MIRAUSDT | 63 | RED | 15 | No |
| MMTUSDT | 86 | GREEN | 16 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 86 | GREEN | 16 | No |
| MOODENGUSDT | 13 | GREEN | 12 | No |
| MORPHOUSDT | 86 | GREEN | 19 | No |
| MOVEUSDT | 42 | GREEN | 27 | No |
| MOVRUSDT | 11 | RED | 20 | No |
| MUBARAKUSDT | 82 | RED | 19 | No |
| MUSDT | 34 | RED | 9 | No |
| MYXUSDT | 20 | GREEN | 5 | No |
| NAORISUSDT | 55 | GREEN | 7 | No |
| NEARUSDT | 86 | RED | 31 | No |
| NEMUSDT | 65 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 82 | RED | 19 | No |
| NILUSDT | 13 | GREEN | 18 | No |
| NMRUSDT | 46 | GREEN | 23 | No |
| NOTUSDT | 69 | GREEN | 16 | No |
| NTSKUSDT | 38 | GREEN | 5 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 86 | RED | 24 | No |
| ONEUSDT | 17 | GREEN | 32 | No |
| ONGUSDT | 12 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 82 | RED | 17 | No |
| OPNUSDT | 12 | RED | 27 | No |
| OPUSDT | 86 | RED | 32 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 76 | RED | 5 | No |
| OUSDT | 86 | GREEN | 31 | Yes |
| PARTIUSDT | 63 | RED | 12 | No |
| PBRUSDT | 22 | GREEN | 4 | No |
| PENDLEUSDT | 83 | GREEN | 37 | No |
| PENGUUSDT | 86 | RED | 21 | No |
| PEOPLEUSDT | 35 | GREEN | 5 | No |
| PEPEUSDT | 86 | RED | 31 | Yes |
| PHAUSDT | 41 | RED | 11 | No |
| PIEVERSEUSDT | 86 | GREEN | 29 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 86 | RED | 25 | No |
| PIXELUSDT | 25 | GREEN | 10 | No |
| PLUMEUSDT | 63 | GREEN | 13 | No |
| PNUTUSDT | 9 | RED | 28 | No |
| POLUSDT | 83 | RED | 19 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 86 | RED | 32 | No |
| POWERUSDT | 86 | RED | 27 | No |
| POWRUSDT | 20 | GREEN | 10 | No |
| PRLUSDT | 32 | RED | 7 | No |
| PROMUSDT | 83 | RED | 15 | No |
| PROSUSDT | 71 | RED | 10 | No |
| PROVEUSDT | 17 | GREEN | 1 | No |
| PUMPUSDT | 86 | RED | 36 | No |
| PYTHUSDT | 86 | RED | 19 | No |
| QNTUSDT | 86 | RED | 27 | No |
| QUSDT | 64 | GREEN | 6 | No |
| RAREUSDT | 20 | RED | 4 | No |
| RAVEUSDT | 74 | GREEN | 11 | No |
| RAYUSDT | 86 | RED | 21 | No |
| RECALLUSDT | 32 | RED | 11 | No |
| REDUSDT | 35 | RED | 3 | No |
| RENDERUSDT | 86 | RED | 29 | No |
| RESOLVUSDT | 59 | RED | 14 | No |
| REUSDT | 56 | RED | 14 | No |
| REZUSDT | 25 | GREEN | 15 | No |
| RIVERUSDT | 86 | GREEN | 30 | No |
| ROBOUSDT | 60 | GREEN | 32 | No |
| RUNEUSDT | 86 | RED | 26 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAHARAUSDT | 31 | RED | 26 | No |
| SANDUSDT | 81 | RED | 27 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 88 | GREEN | 9 | No |
| SEIUSDT | 86 | GREEN | 22 | No |
| SENTUSDT | 80 | RED | 23 | No |
| SHELLUSDT | 60 | RED | 11 | No |
| SHIBUSDT | 86 | RED | 25 | No |
| SIRENUSDT | 69 | RED | 10 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 86 | RED | 36 | No |
| SKYUSDT | 76 | RED | 17 | No |
| SLXUSDT | 12 | GREEN | 10 | No |
| SOLUSDT | 86 | RED | 33 | No |
| SOMIUSDT | 46 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 48 | GREEN | 5 | No |
| SOPHUSDT | 7 | RED | 8 | No |
| SPACEUSDT | 38 | GREEN | 23 | No |
| SPKUSDT | 54 | GREEN | 19 | No |
| SPXUSDT | 30 | GREEN | 5 | No |
| SQDUSDT | 21 | RED | 5 | No |
| SSVUSDT | 7 | GREEN | 8 | No |
| STABLEUSDT | 7 | GREEN | 17 | No |
| STONKUSDT | 78 | RED | 21 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 86 | GREEN | 34 | Yes |
| STXUSDT | 86 | RED | 16 | No |
| SUIUSDT | 86 | GREEN | 29 | No |
| SUPERUSDT | 20 | RED | 19 | No |
| SUSDT | 13 | GREEN | 21 | No |
| SUSHIUSDT | 15 | RED | 8 | No |
| SYNUSDT | 60 | GREEN | 21 | No |
| SYRUPUSDT | 36 | GREEN | 3 | No |
| TAGUSDT | 60 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 86 | GREEN | 30 | No |
| THETAUSDT | 13 | GREEN | 9 | No |
| THEUSDT | 16 | RED | 13 | No |
| TIAUSDT | 86 | GREEN | 19 | No |
| TLMUSDT | 22 | RED | 9 | No |
| TNSRUSDT | 39 | RED | 18 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 37 | GREEN | 1 | No |
| TRBUSDT | 68 | GREEN | 11 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 7 | No |
| TRUMPUSDT | 86 | RED | 30 | No |
| TRUSTUSDT | 84 | GREEN | 29 | No |
| TRXUSDT | 86 | RED | 23 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 67 | RED | 6 | No |
| UBUSDT | 54 | RED | 19 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 85 | GREEN | 10 | No |
| UNIUSDT | 86 | GREEN | 29 | No |
| USDBRLUSDT | 5 | RED | 4 | No |
| USDJPYUSDT | 28 | RED | 4 | No |
| USELESSUSDT | 86 | RED | 30 | No |
| USUALUSDT | 25 | RED | 7 | No |
| USUSDT | 14 | RED | 24 | No |
| VANAUSDT | 76 | RED | 8 | No |
| VELVETUSDT | 33 | RED | 33 | No |
| VETUSDT | 55 | GREEN | 8 | No |
| VIRTUALUSDT | 86 | GREEN | 15 | No |
| VTHOUSDT | 40 | RED | 31 | No |
| VVVUSDT | 86 | RED | 31 | No |
| WAXPUSDT | 11 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 58 | RED | 11 | No |
| WIFUSDT | 86 | RED | 19 | No |
| WLDUSDT | 86 | GREEN | 28 | No |
| WLFIUSDT | 86 | GREEN | 14 | No |
| WOOUSDT | 41 | RED | 18 | No |
| WUSDT | 74 | RED | 27 | No |
| XAIUSDT | 10 | RED | 24 | No |
| XANUSDT | 33 | GREEN | 5 | No |
| XLMUSDT | 86 | RED | 30 | No |
| XMRUSDT | 86 | GREEN | 18 | No |
| XPINUSDT | 16 | GREEN | 12 | No |
| XPLUSDT | 86 | GREEN | 24 | No |
| XRPUSDT | 86 | RED | 31 | No |
| XTZUSDT | 35 | RED | 18 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 52 | GREEN | 21 | No |
| ZBTUSDT | 34 | RED | 2 | No |
| ZECUSDT | 86 | RED | 31 | No |
| ZENUSDT | 59 | GREEN | 6 | No |
| ZESTUSDT | 43 | RED | 10 | No |
| ZETAUSDT | 86 | RED | 25 | No |
| ZILUSDT | 60 | RED | 14 | No |
| ZKCUSDT | 25 | RED | 4 | No |
| ZKPUSDT | 9 | RED | 2 | No |
| ZKUSDT | 86 | RED | 30 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 86 | RED | 25 | No |
| ZRXUSDT | 5 | GREEN | 34 | No |
| 牛来USDT | 82 | GREEN | 14 | No |
| 龙虾USDT | 81 | RED | 11 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 5000 |
| $1m–$10m 24h futures turnover | 50 | 4996 |
| $10m–$100m 24h futures turnover | 13 | 1296 |
| $100m+ 24h futures turnover | 4 | 400 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6732; negative outcomes: 16644; flat: 0
- Win rate among scored outcomes: 28.8%
- Gross positive outcomes: 26902.028714 USDT
- Gross negative outcomes: 54151.863955 USDT
- Total estimated net after trading fees: -27249.835241 USDT
- Profit factor (gross gains / gross losses): 0.497
- Average winning outcome: 3.996142 USDT
- Average losing outcome: -3.253537 USDT
- Mean estimated net result: -20.10 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3858 | 1230 | 2628 | -11.27 |
| breakout | 2286 | 517 | 1769 | -35.81 |
| ema_volume | 17232 | 4985 | 12247 | -19.99 |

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
