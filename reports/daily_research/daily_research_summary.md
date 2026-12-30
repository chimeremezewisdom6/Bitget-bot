# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-30T00:40:40.476145+00:00
- Session ended UTC: not recorded
- Collector cycles: 54
- Distinct symbols observed: 210
- Current Bitget turnover-watchlist contracts: 119
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2662
- Watch-only RSI conditions (no entry): 4053
- Two-snapshot order-book shadow outcomes: 23285
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 52
- 60-minute same-colour candle checks: 20000
- Checks meeting 40+ same-colour candles: 14

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 827
- Breakout-based trend starts found: 12677 (LONG: 6098; SHORT: 6579)
- Average direction-matching candle share in first hour: 24.9%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 827
- Complete trend events with early-window measurements: 12677

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12677 | 39.8% | 5570/12677 (43.9%) | -0.0268% |
| 10 | 12677 | 31.6% | 5729/12677 (45.2%) | -0.0150% |
| 15 | 12677 | 28.8% | 5712/12677 (45.1%) | -0.0078% |
| 20 | 12677 | 27.5% | 5774/12677 (45.5%) | -0.0071% |
| 30 | 12677 | 26.1% | 5919/12677 (46.7%) | 0.0171% |
| 60 | 12677 | 24.9% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 59
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| ETHUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.3662% | 0.4554% | 0.4355% | 7.549x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BNBUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.2418% | 0.2506% | -0.0373% | 4.017x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| LINKUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.2985% | 0.4211% | 0.4172% | 1.538x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| AVAXUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.2911% | 0.3093% | 0.4621% | 6.888x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BEATUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 2.2737% | 2.3641% | 2.4957% | 4.818x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.4674% | 0.384% | 0.5995% | 0.972x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MANTRAUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.1727% | 0.6071% | 0.4337% | 5.601x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BTCUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3634% | 0.4336% | 0.5557% | 2.302x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZECUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.8861% | 0.8723% | 1.6052% | 10.415x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SOLUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2979% | 0.3539% | 0.1798% | 6.176x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XRPUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.294% | 0.4013% | 0.4598% | 2.592x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FRAXUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -2.1642% | -3.9664% | 2.4882% | 1.784x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| AAVEUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3675% | 0.513% | 0.5734% | 0.727x | 5/0 | NEW_POSITION_BUILDING_AGGREGATE |
| INJUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.2212% | 0.3221% | 0.227% | 3.818x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.263% | -0.263% | -1.1075% | 2.712x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| BCHUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.3123% | 0.3178% | 0.0182% | 2.678x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SHIBUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.262% | 0.262% | 0.3664% | 13.267x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| CCUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.479% | 1.1033% | 0.7375% | 0.014x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PHAUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5992% | 0.5992% | 1.9919% | 1.077x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| KAITOUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4625% | 0.3697% | 0.3329% | 3.496x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AVNTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.6534% | -1.6132% | 0.5983% | 0.585x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| RENDERUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1734% | 0.204% | 0.056% | 6.494x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARIAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5038% | -0.5734% | 0.009% | 4.366x | 0/5 | NEW_POSITION_BUILDING_AGGREGATE |
| DOGEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3045% | 0.3482% | 0.3462% | 2.332x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| FIGHTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -2.9537% | -4.3838% | -4.4167% | 3.913x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| TRUSTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.346% | -0.7581% | 0.2754% | 1.239x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| WLDUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4198% | 0.2935% | -0.0928% | 1.832x | 2/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ARBUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1803% | 0.2015% | 0.0182% | 12.082x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BLESSUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.6705% | -0.9196% | -0.7018% | 2.106x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| SAHARAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1831% | 0.0784% | -0.5514% | 1.834x | 1/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| AEROUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.21% | 0.21% | 0.2894% | 878.613x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1383% | 0.173% | -0.0773% | 3.961x | 1/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| KASUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3307% | -0.3307% | 0.0679% | 16.268x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| STXUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1162% | 0.2327% | 0.1144% | 0.947x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BILLUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.86% | -0.7717% | -1.3703% | 23.673x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| 1000BONKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2103% | 0.1576% | 0.0645% | 10.299x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| YBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3036% | -2.2329% | -2.5612% | 0.985x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| DASHUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2734% | 0.3763% | 0.147% | 2.586x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| STONKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2988% | 0.4093% | -0.021% | 40.309x | 3/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MUBARAKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3255% | -0.2443% | -0.0294% | 2.232x | 0/4 | NO_CLEAR_OI_CONFIRMATION |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| POWERUSDT | SHORT | 2026-12-29 04:48 | 16 | 44 | 0 | 44 / 60 | 73.33% | -7.2171%
| FRAXUSDT | SHORT | 2026-12-29 05:24 | 17 | 43 | 0 | 43 / 60 | 71.67% | 34.7799%
| BLESSUSDT | LONG | 2026-12-28 14:20 | 42 | 15 | 3 | 42 / 60 | 70.0% | 7.9581%
| ZECUSDT | SHORT | 2026-12-27 20:00 | 19 | 41 | 0 | 41 / 60 | 68.33% | 2.1745%
| MAGMAUSDT | LONG | 2026-12-28 15:24 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.4665%
| FRAXUSDT | LONG | 2026-12-28 15:45 | 40 | 20 | 0 | 40 / 60 | 66.67% | 19.6589%
| CATIUSDT | LONG | 2026-12-28 11:22 | 40 | 20 | 0 | 40 / 60 | 66.67% | 5.2337%
| BTCUSDT | SHORT | 2026-12-29 10:11 | 20 | 40 | 0 | 40 / 60 | 66.67% | 0.6455%
| MAGMAUSDT | LONG | 2026-12-29 10:22 | 40 | 20 | 0 | 40 / 60 | 66.67% | 19.7205%
| ENAUSDT | SHORT | 2026-12-27 20:37 | 21 | 39 | 0 | 39 / 60 | 65.0% | 1.749%
| SKYAIUSDT | LONG | 2026-12-28 02:07 | 39 | 20 | 1 | 39 / 60 | 65.0% | -1.1707%
| AKEUSDT | LONG | 2026-12-28 11:16 | 39 | 21 | 0 | 39 / 60 | 65.0% | 10.2276%
| ARXUSDT | SHORT | 2026-12-28 13:55 | 18 | 39 | 3 | 39 / 60 | 65.0% | 4.4225%
| RIVERUSDT | LONG | 2026-12-29 20:35 | 39 | 21 | 0 | 39 / 60 | 65.0% | 1.8594%
| PIEVERSEUSDT | SHORT | 2026-12-29 21:37 | 21 | 39 | 0 | 39 / 60 | 65.0% | 2.4235%
| PEPEUSDT | SHORT | 2026-12-27 20:42 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.0737%
| IDUSDT | LONG | 2026-12-27 07:37 | 38 | 16 | 6 | 38 / 60 | 63.33% | 0.4418%
| BLESSUSDT | LONG | 2026-12-27 06:21 | 38 | 21 | 1 | 38 / 60 | 63.33% | 4.8095%
| FRAXUSDT | LONG | 2026-12-28 22:10 | 38 | 22 | 0 | 38 / 60 | 63.33% | 5.8211%
| OUSDT | LONG | 2026-12-28 22:32 | 38 | 15 | 7 | 38 / 60 | 63.33% | 2.7632%
| FIGHTUSDT | SHORT | 2026-12-28 23:04 | 20 | 38 | 2 | 38 / 60 | 63.33% | 3.5895%
| ELSAUSDT | LONG | 2026-12-28 05:45 | 38 | 20 | 2 | 38 / 60 | 63.33% | 13.4632%
| PENDLEUSDT | LONG | 2026-12-28 21:05 | 38 | 20 | 2 | 38 / 60 | 63.33% | 2.2093%
| IDOLUSDT | SHORT | 2026-12-28 06:59 | 22 | 38 | 0 | 38 / 60 | 63.33% | 4.3548%
| FIGHTUSDT | SHORT | 2026-12-29 05:06 | 21 | 38 | 1 | 38 / 60 | 63.33% | -0.4726%
| FRAXUSDT | SHORT | 2026-12-29 23:30 | 22 | 38 | 0 | 38 / 60 | 63.33% | 2.6223%
| TRUSTUSDT | LONG | 2026-12-29 03:21 | 38 | 22 | 0 | 38 / 60 | 63.33% | 13.8835%
| PIEVERSEUSDT | SHORT | 2026-12-29 22:39 | 21 | 38 | 1 | 38 / 60 | 63.33% | 0.1868%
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
| SKYAIUSDT | SHORT | 2026-12-29 01:55 | 22 | 37 | 1 | 37 / 60 | 61.67% | 3.497%
| BANKUSDT | LONG | 2026-12-29 04:33 | 37 | 21 | 2 | 37 / 60 | 61.67% | 15.0574%
| BANKUSDT | LONG | 2026-12-29 14:06 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.9474%
| RIVERUSDT | LONG | 2026-12-29 13:03 | 37 | 21 | 2 | 37 / 60 | 61.67% | 8.2734%
| RIVERUSDT | LONG | 2026-12-29 21:52 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.5117%
| FIGHTUSDT | LONG | 2026-12-29 11:29 | 37 | 23 | 0 | 37 / 60 | 61.67% | 11.9526%
| POWERUSDT | SHORT | 2026-12-29 18:48 | 21 | 37 | 2 | 37 / 60 | 61.67% | 3.3311%
| TRUSTUSDT | SHORT | 2026-12-29 08:07 | 22 | 37 | 1 | 37 / 60 | 61.67% | 10.7974%
| PIEVERSEUSDT | LONG | 2026-12-29 14:42 | 37 | 23 | 0 | 37 / 60 | 61.67% | 4.8457%
| ARIAUSDT | SHORT | 2026-12-29 15:23 | 21 | 37 | 2 | 37 / 60 | 61.67% | 8.0012%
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
| ETHUSDT | SHORT | 2026-12-29 15:07 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.0719%
| BANKUSDT | SHORT | 2026-12-29 11:14 | 23 | 36 | 1 | 36 / 60 | 60.0% | 8.3961%
| ICNTUSDT | LONG | 2026-12-29 06:22 | 36 | 22 | 2 | 36 / 60 | 60.0% | 10.7047%
| BTWUSDT | SHORT | 2026-12-29 03:31 | 24 | 36 | 0 | 36 / 60 | 60.0% | 9.6961%
| FIGHTUSDT | SHORT | 2026-12-29 18:05 | 22 | 36 | 2 | 36 / 60 | 60.0% | 9.2605%
| STRKUSDT | SHORT | 2026-12-29 20:30 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.3453%
| TRUSTUSDT | SHORT | 2026-12-29 05:35 | 24 | 36 | 0 | 36 / 60 | 60.0% | 4.7542%
| TAOUSDT | SHORT | 2026-12-29 15:07 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.4018%
| BNBUSDT | SHORT | 2026-12-29 15:21 | 24 | 36 | 0 | 36 / 60 | 60.0% | -0.0984%
| BANUSDT | LONG | 2026-12-29 09:33 | 36 | 22 | 2 | 36 / 60 | 60.0% | -0.9942%
| PENGUUSDT | LONG | 2026-12-29 11:08 | 36 | 22 | 2 | 36 / 60 | 60.0% | 3.6733%
| FFUSDT | SHORT | 2026-12-29 10:01 | 21 | 36 | 3 | 36 / 60 | 60.0% | 4.4664%
| FOGOUSDT | LONG | 2026-12-29 12:32 | 36 | 22 | 2 | 36 / 60 | 60.0% | 7.0751%
| IDOLUSDT | SHORT | 2026-12-29 15:06 | 23 | 36 | 1 | 36 / 60 | 60.0% | 0.3243%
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

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 32 | RED | 11 | No |
| 1000000MOGUSDT | 28 | GREEN | 2 | No |
| 1000BONKUSDT | 86 | GREEN | 13 | No |
| 1000SATSUSDT | 46 | GREEN | 3 | No |
| 1000XECUSDT | 10 | GREEN | 9 | No |
| 1MBABYDOGEUSDT | 5 | GREEN | 4 | No |
| 1MCHEEMSUSDT | 4 | RED | 13 | No |
| 2ZUSDT | 10 | RED | 5 | No |
| AAVEUSDT | 86 | GREEN | 29 | Yes |
| ACEUSDT | 1 | GREEN | 16 | No |
| ACHUSDT | 15 | GREEN | 15 | No |
| ACTUSDT | 21 | GREEN | 20 | No |
| ACUUSDT | 1 | RED | 12 | No |
| ADAUSDT | 86 | GREEN | 15 | No |
| AEONUSDT | 46 | GREEN | 8 | No |
| AEROUSDT | 86 | GREEN | 16 | No |
| AEVOUSDT | 31 | GREEN | 12 | No |
| AGLDUSDT | 3 | RED | 9 | No |
| AIOUSDT | 20 | GREEN | 29 | No |
| AIXBTUSDT | 10 | GREEN | 6 | No |
| AKEUSDT | 86 | GREEN | 20 | No |
| AKTUSDT | 15 | RED | 17 | No |
| ALGOUSDT | 86 | RED | 34 | No |
| ALLOUSDT | 86 | RED | 20 | No |
| ALTUSDT | 13 | RED | 8 | No |
| AMDLUSDT | 47 | GREEN | 16 | No |
| ANIMEUSDT | 14 | RED | 7 | No |
| APEUSDT | 26 | RED | 10 | No |
| API3USDT | 16 | RED | 10 | No |
| APRUSDT | 72 | RED | 30 | No |
| APTUSDT | 86 | GREEN | 20 | No |
| ARBUSDT | 86 | RED | 26 | Yes |
| ARCUSDT | 12 | GREEN | 11 | No |
| ARIAUSDT | 41 | RED | 22 | No |
| ARKUSDT | 29 | RED | 6 | No |
| ARPAUSDT | 15 | RED | 9 | No |
| ARTYUSDT | 28 | GREEN | 2 | Yes |
| ARUSDT | 81 | GREEN | 15 | No |
| ARXUSDT | 66 | GREEN | 29 | No |
| ASTERUSDT | 86 | GREEN | 11 | No |
| ATHUSDT | 10 | GREEN | 5 | No |
| ATOMUSDT | 86 | GREEN | 24 | No |
| ATUSDT | 84 | GREEN | 5 | No |
| AUCTIONUSDT | 20 | GREEN | 2 | No |
| AUSDT | 3 | GREEN | 8 | No |
| AVAXUSDT | 86 | GREEN | 20 | No |
| AVNTUSDT | 15 | GREEN | 22 | No |
| AWEUSDT | 23 | GREEN | 11 | No |
| AXISUSDT | 75 | GREEN | 14 | No |
| AXLUSDT | 27 | GREEN | 14 | No |
| AXSUSDT | 25 | GREEN | 2 | No |
| AZTECUSDT | 3 | GREEN | 6 | No |
| B2USDT | 40 | GREEN | 6 | No |
| BABYUSDT | 49 | GREEN | 8 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANANAUSDT | 15 | GREEN | 30 | No |
| BANKUSDT | 75 | GREEN | 30 | No |
| BANUSDT | 64 | GREEN | 27 | No |
| BARDUSDT | 84 | GREEN | 30 | No |
| BASEDUSDT | 77 | RED | 26 | No |
| BATUSDT | 64 | GREEN | 14 | No |
| BBUSDT | 16 | GREEN | 10 | No |
| BCHUSDT | 86 | RED | 24 | No |
| BEAMUSDT | 74 | GREEN | 6 | No |
| BEATUSDT | 79 | RED | 22 | No |
| BERAUSDT | 58 | RED | 7 | No |
| BGBUSDT | 86 | GREEN | 7 | No |
| BICOUSDT | 10 | GREEN | 6 | No |
| BIGTIMEUSDT | 53 | GREEN | 17 | No |
| BILLUSDT | 71 | GREEN | 7 | No |
| BIOUSDT | 68 | GREEN | 12 | No |
| BIRBUSDT | 82 | RED | 13 | No |
| BLESSUSDT | 86 | GREEN | 29 | No |
| BLURUSDT | 23 | GREEN | 3 | No |
| BNBUSDT | 86 | GREEN | 31 | No |
| BOMEUSDT | 40 | GREEN | 14 | No |
| BREVUSDT | 32 | RED | 16 | No |
| BRUSDT | 67 | GREEN | 4 | No |
| BSBUSDT | 71 | GREEN | 3 | No |
| BSVUSDT | 34 | GREEN | 3 | No |
| BTCUSDT | 86 | GREEN | 33 | No |
| BTWUSDT | 86 | RED | 37 | Yes |
| CAKEUSDT | 12 | RED | 4 | No |
| CAPUSDT | 86 | GREEN | 11 | Yes |
| CARVUSDT | 5 | RED | 9 | No |
| CATIUSDT | 35 | GREEN | 17 | No |
| CCUSDT | 46 | GREEN | 16 | No |
| CELOUSDT | 10 | RED | 9 | No |
| CETUSUSDT | 10 | RED | 24 | No |
| CFGUSDT | 80 | GREEN | 15 | No |
| CFXUSDT | 77 | RED | 14 | No |
| CHILLGUYUSDT | 6 | RED | 10 | No |
| CHIPUSDT | 84 | GREEN | 7 | No |
| CHZUSDT | 30 | GREEN | 3 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 86 | RED | 13 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 30 | RED | 8 | No |
| COAIUSDT | 24 | RED | 5 | No |
| COMPUSDT | 65 | GREEN | 13 | No |
| COOKIEUSDT | 14 | GREEN | 4 | No |
| COWUSDT | 15 | GREEN | 4 | No |
| CPUSDT | 43 | GREEN | 7 | No |
| CROSSUSDT | 10 | RED | 17 | No |
| CROUSDT | 47 | RED | 10 | No |
| CRVUSDT | 86 | GREEN | 14 | No |
| CTRUSDT | 32 | GREEN | 3 | No |
| CTUSDT | 86 | GREEN | 11 | No |
| CVCUSDT | 10 | GREEN | 3 | No |
| CYBERUSDT | 15 | RED | 7 | No |
| CYSUSDT | 72 | GREEN | 17 | No |
| DASHUSDT | 86 | RED | 12 | No |
| DATAUSDT | 48 | GREEN | 6 | No |
| DEEPUSDT | 8 | RED | 6 | No |
| DEXEUSDT | 25 | GREEN | 7 | No |
| DGAIUSDT | 28 | GREEN | 7 | No |
| DIAUSDT | 40 | GREEN | 27 | No |
| DOGEUSDT | 86 | RED | 26 | No |
| DOGSUSDT | 15 | GREEN | 6 | No |
| DOODUSDT | 23 | RED | 8 | No |
| DOSUSDT | 42 | GREEN | 12 | No |
| DOTUSDT | 86 | GREEN | 10 | No |
| DRIFTUSDT | 10 | GREEN | 6 | No |
| DYMUSDT | 62 | RED | 6 | No |
| EDGEUSDT | 81 | RED | 13 | No |
| EGLDUSDT | 70 | GREEN | 19 | No |
| EIDOUSDT | 10 | GREEN | 6 | No |
| EIGENUSDT | 74 | GREEN | 5 | No |
| ELICEUSDT | 25 | GREEN | 3 | No |
| ELSAUSDT | 61 | GREEN | 18 | No |
| ENAUSDT | 86 | GREEN | 33 | No |
| ENSOUSDT | 20 | RED | 8 | No |
| ENSUSDT | 58 | RED | 6 | No |
| ERAUSDT | 46 | GREEN | 9 | No |
| ESPUSDT | 24 | GREEN | 3 | No |
| ETCUSDT | 86 | RED | 10 | No |
| ETHFIUSDT | 86 | GREEN | 18 | No |
| ETHUSDT | 86 | GREEN | 33 | No |
| EULUSDT | 71 | RED | 11 | No |
| EVAAUSDT | 86 | GREEN | 28 | No |
| FARTCOINUSDT | 86 | GREEN | 15 | No |
| FETUSDT | 86 | GREEN | 12 | No |
| FFUSDT | 86 | RED | 32 | No |
| FIDAUSDT | 1 | GREEN | 12 | No |
| FIGHTUSDT | 86 | GREEN | 30 | No |
| FILUSDT | 86 | GREEN | 28 | No |
| FLOCKUSDT | 12 | GREEN | 3 | No |
| FLOKIUSDT | 76 | GREEN | 17 | No |
| FLUIDUSDT | 20 | GREEN | 3 | No |
| FLUXUSDT | 20 | GREEN | 8 | No |
| FOGOUSDT | 52 | GREEN | 11 | No |
| FOLKSUSDT | 38 | GREEN | 15 | No |
| FORMUSDT | 49 | RED | 14 | No |
| FRAXUSDT | 75 | GREEN | 30 | No |
| FUSDT | 10 | GREEN | 9 | No |
| GALAUSDT | 86 | GREEN | 8 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 50 | RED | 20 | No |
| GIGGLEUSDT | 44 | GREEN | 2 | No |
| GMTUSDT | 8 | RED | 5 | No |
| GPSUSDT | 53 | GREEN | 18 | No |
| GRAMUSDT | 86 | RED | 22 | No |
| GRASSUSDT | 86 | GREEN | 26 | No |
| GRIFFAINUSDT | 47 | GREEN | 17 | No |
| GRTUSDT | 25 | RED | 14 | No |
| GRVTUSDT | 57 | GREEN | 12 | No |
| GUSDT | 31 | RED | 9 | No |
| GWEIUSDT | 79 | GREEN | 13 | No |
| HAEDALUSDT | 42 | RED | 27 | No |
| HBARUSDT | 86 | RED | 20 | No |
| HOLOUSDT | 20 | RED | 21 | No |
| HOMEUSDT | 52 | GREEN | 32 | No |
| HUMAUSDT | 31 | GREEN | 26 | No |
| HUSDT | 37 | RED | 9 | No |
| HYPERUSDT | 20 | GREEN | 24 | No |
| HYPEUSDT | 86 | GREEN | 35 | No |
| ICNTUSDT | 86 | RED | 33 | No |
| ICPUSDT | 86 | GREEN | 12 | No |
| IDOLUSDT | 86 | GREEN | 16 | No |
| IDUSDT | 25 | GREEN | 29 | No |
| ILVUSDT | 5 | GREEN | 1 | No |
| IMXUSDT | 33 | RED | 9 | No |
| INFYUSDT | 16 | RED | 7 | No |
| INITUSDT | 86 | GREEN | 31 | Yes |
| INJUSDT | 86 | GREEN | 28 | No |
| INUSDT | 33 | GREEN | 23 | No |
| INXUSDT | 5 | RED | 4 | No |
| IOSTUSDT | 10 | GREEN | 16 | No |
| IOTAUSDT | 11 | GREEN | 16 | No |
| IOTXUSDT | 56 | GREEN | 14 | No |
| IOUSDT | 15 | RED | 7 | No |
| IRYSUSDT | 61 | GREEN | 18 | No |
| JASMYUSDT | 64 | RED | 12 | No |
| JCTUSDT | 81 | GREEN | 10 | No |
| JOEUSDT | 49 | RED | 11 | No |
| JSTUSDT | 56 | RED | 13 | No |
| JTOUSDT | 86 | GREEN | 17 | No |
| JUPUSDT | 86 | GREEN | 16 | No |
| KAIAUSDT | 83 | GREEN | 4 | No |
| KAITOUSDT | 65 | GREEN | 7 | No |
| KASUSDT | 86 | RED | 14 | No |
| KATUSDT | 34 | GREEN | 14 | No |
| KAVAUSDT | 40 | GREEN | 5 | No |
| KBFGUSDT | 10 | RED | 2 | No |
| KERNELUSDT | 7 | GREEN | 3 | No |
| KGENUSDT | 50 | RED | 14 | No |
| KITEUSDT | 86 | GREEN | 8 | No |
| KMNOUSDT | 40 | RED | 12 | No |
| KUAISHOUUSDT | 10 | RED | 8 | No |
| LABUSDT | 81 | RED | 11 | No |
| LAUSDT | 21 | GREEN | 13 | No |
| LAYERUSDT | 15 | GREEN | 13 | No |
| LDOUSDT | 86 | GREEN | 9 | No |
| LINEAUSDT | 8 | RED | 7 | No |
| LINKUSDT | 86 | RED | 27 | No |
| LISTAUSDT | 57 | RED | 4 | No |
| LITUSDT | 86 | GREEN | 21 | No |
| LPTUSDT | 37 | GREEN | 11 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 78 | GREEN | 8 | No |
| LTCUSDT | 86 | RED | 23 | No |
| LUMIAUSDT | 49 | RED | 9 | No |
| LUNAUSDT | 20 | GREEN | 9 | No |
| LUNCUSDT | 15 | GREEN | 13 | No |
| LYNUSDT | 3 | GREEN | 31 | No |
| MAGICUSDT | 30 | GREEN | 4 | No |
| MAGMAUSDT | 78 | GREEN | 34 | No |
| MANTAUSDT | 10 | RED | 11 | No |
| MANTRAUSDT | 85 | RED | 9 | No |
| MARSCOINUSDT | 86 | GREEN | 20 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MAVUSDT | 10 | GREEN | 0 | No |
| MEGAUSDT | 70 | GREEN | 4 | No |
| MEMEUSDT | 74 | GREEN | 28 | No |
| METISUSDT | 15 | GREEN | 14 | No |
| METUSDT | 55 | RED | 15 | No |
| MEUSDT | 37 | GREEN | 12 | No |
| MEWUSDT | 15 | RED | 23 | No |
| MINAUSDT | 21 | RED | 6 | No |
| MIRAUSDT | 68 | GREEN | 15 | No |
| MMTUSDT | 86 | RED | 23 | No |
| MOCAUSDT | 10 | GREEN | 3 | No |
| MONUSDT | 86 | RED | 12 | No |
| MOODENGUSDT | 8 | GREEN | 12 | No |
| MORPHOUSDT | 86 | GREEN | 8 | No |
| MOVEUSDT | 47 | RED | 23 | No |
| MOVRUSDT | 7 | RED | 20 | No |
| MUBARAKUSDT | 83 | RED | 14 | No |
| MUSDT | 29 | RED | 9 | No |
| MYXUSDT | 18 | GREEN | 5 | No |
| NAORISUSDT | 50 | GREEN | 7 | No |
| NEARUSDT | 86 | GREEN | 30 | No |
| NEMUSDT | 55 | GREEN | 2 | No |
| NEOUSDT | 15 | GREEN | 6 | No |
| NIGHTUSDT | 83 | GREEN | 20 | No |
| NILUSDT | 12 | GREEN | 18 | No |
| NMRUSDT | 47 | GREEN | 11 | No |
| NOTUSDT | 74 | GREEN | 16 | No |
| NTSKUSDT | 38 | GREEN | 5 | No |
| OGNUSDT | 10 | GREEN | 2 | No |
| OGUSDT | 15 | GREEN | 6 | No |
| ONDOUSDT | 86 | RED | 20 | No |
| ONEUSDT | 15 | GREEN | 32 | No |
| ONGUSDT | 12 | GREEN | 16 | No |
| OPENUSDT | 5 | GREEN | 5 | No |
| OPGUSDT | 82 | GREEN | 2 | No |
| OPNUSDT | 17 | RED | 22 | No |
| OPUSDT | 86 | GREEN | 28 | No |
| ORCAUSDT | 15 | GREEN | 6 | No |
| ORDERUSDT | 27 | RED | 10 | No |
| ORDIUSDT | 76 | RED | 5 | No |
| OUSDT | 86 | RED | 26 | Yes |
| PARTIUSDT | 63 | RED | 12 | No |
| PBRUSDT | 20 | GREEN | 4 | No |
| PENDLEUSDT | 83 | GREEN | 25 | No |
| PENGUUSDT | 86 | RED | 31 | No |
| PEOPLEUSDT | 45 | RED | 11 | No |
| PEPEUSDT | 86 | GREEN | 30 | No |
| PHAUSDT | 46 | GREEN | 11 | No |
| PIEVERSEUSDT | 86 | GREEN | 31 | No |
| PIPPINUSDT | 15 | RED | 15 | No |
| PIUSDT | 86 | GREEN | 19 | No |
| PIXELUSDT | 30 | GREEN | 2 | No |
| PLUMEUSDT | 61 | GREEN | 9 | No |
| PNUTUSDT | 7 | RED | 28 | No |
| POLUSDT | 83 | GREEN | 7 | No |
| POLYXUSDT | 10 | RED | 13 | No |
| PONSUSDT | 86 | RED | 30 | No |
| POWERUSDT | 86 | RED | 31 | No |
| POWRUSDT | 30 | RED | 28 | No |
| PRLUSDT | 37 | RED | 7 | No |
| PROMUSDT | 85 | GREEN | 10 | No |
| PROSUSDT | 70 | RED | 10 | No |
| PROVEUSDT | 10 | GREEN | 1 | No |
| PUMPUSDT | 86 | GREEN | 26 | No |
| PYTHUSDT | 86 | GREEN | 6 | No |
| QNTUSDT | 86 | GREEN | 12 | No |
| QUSDT | 64 | RED | 9 | No |
| RAREUSDT | 20 | RED | 4 | No |
| RAVEUSDT | 75 | GREEN | 12 | No |
| RAYUSDT | 86 | GREEN | 14 | No |
| RECALLUSDT | 42 | GREEN | 21 | No |
| REDUSDT | 35 | RED | 3 | No |
| RENDERUSDT | 86 | GREEN | 16 | No |
| RESOLVUSDT | 55 | RED | 14 | No |
| REUSDT | 56 | RED | 14 | No |
| REZUSDT | 22 | GREEN | 15 | No |
| RIVERUSDT | 86 | GREEN | 30 | No |
| ROBOUSDT | 65 | GREEN | 13 | No |
| RUNEUSDT | 86 | GREEN | 20 | No |
| RVNUSDT | 35 | GREEN | 5 | No |
| SAHARAUSDT | 36 | RED | 26 | No |
| SANDUSDT | 76 | RED | 27 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 84 | RED | 3 | No |
| SEIUSDT | 86 | GREEN | 13 | No |
| SENTUSDT | 81 | RED | 14 | No |
| SHELLUSDT | 65 | GREEN | 16 | No |
| SHIBUSDT | 86 | GREEN | 18 | No |
| SIRENUSDT | 67 | RED | 10 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKRUSDT | 25 | RED | 6 | No |
| SKYAIUSDT | 86 | GREEN | 33 | No |
| SKYUSDT | 75 | RED | 17 | No |
| SLXUSDT | 8 | GREEN | 10 | No |
| SOLUSDT | 86 | GREEN | 30 | No |
| SOMIUSDT | 42 | RED | 10 | No |
| SONICUSDT | 17 | GREEN | 6 | No |
| SOONUSDT | 42 | GREEN | 5 | No |
| SPACEUSDT | 40 | GREEN | 6 | No |
| SPKUSDT | 56 | GREEN | 22 | No |
| SPXUSDT | 30 | GREEN | 5 | No |
| SQDUSDT | 21 | RED | 5 | No |
| SSVUSDT | 7 | GREEN | 8 | No |
| STABLEUSDT | 5 | GREEN | 17 | No |
| STONKUSDT | 78 | RED | 13 | No |
| STOUSDT | 10 | GREEN | 9 | No |
| STRKUSDT | 86 | RED | 32 | Yes |
| STXUSDT | 86 | GREEN | 17 | No |
| SUIUSDT | 86 | RED | 29 | No |
| SUPERUSDT | 20 | RED | 19 | No |
| SUSDT | 11 | GREEN | 21 | No |
| SUSHIUSDT | 15 | RED | 8 | No |
| SYNUSDT | 65 | RED | 15 | No |
| SYRUPUSDT | 35 | GREEN | 3 | No |
| TAGUSDT | 60 | GREEN | 5 | No |
| TAIKOUSDT | 34 | GREEN | 6 | No |
| TAOUSDT | 86 | GREEN | 32 | No |
| THETAUSDT | 12 | GREEN | 9 | No |
| THEUSDT | 15 | RED | 13 | No |
| TIAUSDT | 86 | RED | 10 | No |
| TLMUSDT | 20 | RED | 9 | No |
| TNSRUSDT | 39 | RED | 18 | No |
| TOSHIUSDT | 15 | RED | 3 | No |
| TOWNSUSDT | 37 | GREEN | 1 | No |
| TRBUSDT | 64 | GREEN | 11 | No |
| TREEUSDT | 5 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 7 | No |
| TRUMPUSDT | 86 | GREEN | 22 | No |
| TRUSTUSDT | 86 | RED | 35 | No |
| TRXUSDT | 86 | RED | 15 | No |
| TUSDT | 15 | RED | 5 | No |
| TUTUSDT | 10 | RED | 5 | No |
| UAIUSDT | 62 | RED | 6 | No |
| UBUSDT | 50 | RED | 19 | No |
| UMAUSDT | 21 | RED | 9 | No |
| UNITASUSDT | 86 | GREEN | 10 | No |
| UNIUSDT | 86 | GREEN | 33 | No |
| USDBRLUSDT | 1 | RED | 4 | No |
| USDJPYUSDT | 32 | GREEN | 3 | No |
| USELESSUSDT | 86 | GREEN | 20 | No |
| USUALUSDT | 25 | RED | 7 | No |
| USUSDT | 12 | RED | 24 | No |
| VANAUSDT | 71 | RED | 8 | No |
| VELVETUSDT | 29 | RED | 33 | No |
| VETUSDT | 55 | GREEN | 8 | No |
| VIRTUALUSDT | 86 | GREEN | 7 | No |
| VTHOUSDT | 45 | RED | 10 | No |
| VVVUSDT | 86 | GREEN | 30 | No |
| WAXPUSDT | 11 | RED | 5 | No |
| WCTUSDT | 5 | GREEN | 6 | No |
| WETUSDT | 57 | RED | 11 | No |
| WIFUSDT | 86 | RED | 24 | No |
| WLDUSDT | 86 | RED | 27 | No |
| WLFIUSDT | 86 | GREEN | 8 | No |
| WOOUSDT | 41 | RED | 18 | No |
| WUSDT | 77 | GREEN | 28 | No |
| XAIUSDT | 10 | RED | 24 | No |
| XANUSDT | 28 | GREEN | 5 | No |
| XLMUSDT | 86 | RED | 27 | No |
| XMRUSDT | 86 | GREEN | 26 | No |
| XPINUSDT | 13 | GREEN | 12 | No |
| XPLUSDT | 86 | GREEN | 22 | No |
| XRPUSDT | 86 | GREEN | 26 | No |
| XTZUSDT | 35 | RED | 18 | No |
| XVGUSDT | 15 | RED | 5 | No |
| YBUSDT | 10 | GREEN | 17 | No |
| ZAMAUSDT | 61 | GREEN | 27 | No |
| ZBTUSDT | 34 | RED | 2 | No |
| ZECUSDT | 86 | RED | 31 | No |
| ZENUSDT | 55 | GREEN | 6 | No |
| ZESTUSDT | 39 | RED | 10 | No |
| ZETAUSDT | 86 | GREEN | 14 | No |
| ZILUSDT | 65 | GREEN | 14 | No |
| ZKCUSDT | 25 | RED | 4 | No |
| ZKPUSDT | 7 | RED | 2 | No |
| ZKUSDT | 86 | GREEN | 20 | No |
| ZORAUSDT | 11 | RED | 14 | No |
| ZROUSDT | 86 | RED | 24 | No |
| ZRXUSDT | 10 | GREEN | 27 | No |
| 牛来USDT | 77 | GREEN | 14 | No |
| 龙虾USDT | 82 | RED | 3 | Yes |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4894 |
| $1m–$10m 24h futures turnover | 50 | 5000 |
| $10m–$100m 24h futures turnover | 15 | 1408 |
| $100m+ 24h futures turnover | 4 | 400 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 4931; negative outcomes: 18354; flat: 0
- Win rate among scored outcomes: 21.2%
- Gross positive outcomes: 22042.291517 USDT
- Gross negative outcomes: 59293.673053 USDT
- Total estimated net after trading fees: -37251.381536 USDT
- Profit factor (gross gains / gross losses): 0.372
- Average winning outcome: 4.470146 USDT
- Average losing outcome: -3.230559 USDT
- Mean estimated net result: -28.14 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3951 | 760 | 3191 | -32.99 |
| breakout | 2331 | 436 | 1895 | -44.65 |
| ema_volume | 17003 | 3735 | 13268 | -24.76 |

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
