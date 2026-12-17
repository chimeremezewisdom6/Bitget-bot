# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-16T17:00:41.346633+00:00
- Session ended UTC: not recorded
- Collector cycles: 286
- Distinct symbols observed: 221
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2650
- Watch-only RSI conditions (no entry): 3763
- Two-snapshot order-book shadow outcomes: 23587
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 11583
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 818
- Breakout-based trend starts found: 12684 (LONG: 6030; SHORT: 6654)
- Average direction-matching candle share in first hour: 26.6%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 818
- Complete trend events with early-window measurements: 12684

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12684 | 41.2% | 5958/12684 (47.0%) | -0.0058% |
| 10 | 12684 | 33.4% | 6048/12684 (47.7%) | 0.0033% |
| 15 | 12684 | 30.7% | 6009/12684 (47.4%) | 0.0047% |
| 20 | 12684 | 29.3% | 5988/12684 (47.2%) | 0.0086% |
| 30 | 12684 | 27.9% | 6006/12684 (47.4%) | 0.0086% |
| 60 | 12684 | 26.6% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 57
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| MONUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.455% | 1.7241% | 1.6362% | 18.752x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ONDOUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 0.4677% | 1.0824% | 1.0297% | 2.077x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| FILUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.0567% | 2.5169% | 6.4183% | 14.305x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BILLUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.6071% | 2.2018% | -1.0077% | 1.032x | 5/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| BEATUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7617% | 1.8629% | 1.5592% | 0.276x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ARBUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.6267% | 0.895% | 0.501% | 0.433x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| WIFUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 1.0471% | 2.2968% | 2.631% | 0.937x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CRVUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7541% | 1.3657% | 0.4986% | 0.022x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KITEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5916% | 1.6777% | 3.7474% | 53.335x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| VTHOUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.6027% | -0.9285% | 0.5179% | 7.811x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| ARKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4458% | 0.5204% | 0.863% | 0.448x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ELSAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.6229% | -1.0193% | -1.0755% | 1.705x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| MEMEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.2022% | 0.4343% | 0.4405% | 0.065x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| HUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.8889% | 1.1136% | 1.0409% | 0.268x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| DOGEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4909% | 0.7705% | 0.8284% | 3.999x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SUIUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3335% | 0.9357% | 0.8268% | 1.614x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LINKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.1325% | 0.2919% | 0.4677% | 6.704x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PIEVERSEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.3122% | 1.549% | 1.9389% | 5.162x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| XLMUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5193% | 1.3426% | 1.2839% | 5.938x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GRAMUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3138% | 0.9074% | 1.368% | 0.293x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.2705% | 2.0309% | 2.0365% | 4.758x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XPLUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7203% | 0.7606% | 0.5647% | 4.031x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| LUMIAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.6209% | -1.8126% | -1.8413% | 3.813x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| CHIPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.5181% | 1.7483% | 0.9023% | 2.071x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ATOMUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.3088% | 1.1379% | 1.1246% | 1.248x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4891% | 0.5562% | 0.5527% | 1.559x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ZETAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.0% | 1.0% | 0.3483% | 5.391x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MARSCOINUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1637% | 0.5476% | 0.3387% | 0.732x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| OPUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3035% | 0.6088% | 0.5785% | 4.168x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| KASUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.314% | 0.9481% | 0.8355% | 0.776x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| MUBARAKUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4887% | 0.4132% | 1.4579% | 12.168x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| MANTRAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4792% | 0.5596% | -0.5726% | 12.102x | 4/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| RVNUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5008% | 0.3333% | 0.9694% | 1.999x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| XANUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.91% | 0.7954% | 0.4596% | 17.009x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| AKEUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.5485% | 2.7175% | 1.3335% | 1.428x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FOLKSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2924% | 0.6082% | 0.7691% | 1.213x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GENIUSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4778% | 0.2153% | 0.5027% | 9.153x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| GALAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5305% | 1.0667% | 0.5698% | 1.875x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| POLUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2005% | 0.6547% | 2.3676% | 47.833x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| BSBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.6467% | 1.6467% | 1.2611% | 59.316x | 3/0 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ARTYUSDT | SHORT | 2026-12-15 01:00 | 13 | 44 | 3 | 44 / 60 | 73.33% | 10.8874%
| INITUSDT | LONG | 2026-12-13 13:39 | 41 | 19 | 0 | 41 / 60 | 68.33% | 18.1201%
| BTWUSDT | SHORT | 2026-12-13 21:09 | 19 | 41 | 0 | 41 / 60 | 68.33% | 3.9293%
| BRUSDT | LONG | 2026-12-16 15:34 | 41 | 18 | 1 | 41 / 60 | 68.33% | 5.7974%
| INITUSDT | SHORT | 2026-12-14 02:44 | 20 | 40 | 0 | 40 / 60 | 66.67% | 16.2409%
| STRKUSDT | LONG | 2026-12-14 02:07 | 40 | 20 | 0 | 40 / 60 | 66.67% | 4.5535%
| SKYAIUSDT | LONG | 2026-12-13 14:25 | 40 | 19 | 1 | 40 / 60 | 66.67% | 9.5991%
| BRUSDT | LONG | 2026-12-14 17:50 | 40 | 20 | 0 | 40 / 60 | 66.67% | 11.1666%
| BTCUSDT | SHORT | 2026-12-16 05:35 | 20 | 40 | 0 | 40 / 60 | 66.67% | 1.3127%
| HYPEUSDT | SHORT | 2026-12-16 12:49 | 19 | 40 | 1 | 40 / 60 | 66.67% | 2.5417%
| INITUSDT | LONG | 2026-12-13 11:12 | 39 | 20 | 1 | 39 / 60 | 65.0% | 4.1267%
| POWERUSDT | LONG | 2026-12-15 09:45 | 39 | 20 | 1 | 39 / 60 | 65.0% | 2.9797%
| BTCUSDT | SHORT | 2026-12-14 03:20 | 22 | 38 | 0 | 38 / 60 | 63.33% | 0.3155%
| INITUSDT | SHORT | 2026-12-14 01:08 | 22 | 38 | 0 | 38 / 60 | 63.33% | 6.7659%
| SKYAIUSDT | SHORT | 2026-12-13 07:33 | 20 | 38 | 2 | 38 / 60 | 63.33% | 4.3586%
| BRUSDT | LONG | 2026-12-14 16:07 | 38 | 22 | 0 | 38 / 60 | 63.33% | 2.3783%
| STRKUSDT | LONG | 2026-12-14 17:41 | 38 | 21 | 1 | 38 / 60 | 63.33% | 5.082%
| FIGHTUSDT | LONG | 2026-12-14 21:08 | 38 | 21 | 1 | 38 / 60 | 63.33% | 1.8057%
| ARBUSDT | SHORT | 2026-12-14 22:09 | 19 | 38 | 3 | 38 / 60 | 63.33% | 3.3361%
| IDOLUSDT | SHORT | 2026-12-15 13:35 | 22 | 38 | 0 | 38 / 60 | 63.33% | 7.4126%
| USELESSUSDT | LONG | 2026-12-15 08:39 | 38 | 17 | 5 | 38 / 60 | 63.33% | 5.5979%
| ZECUSDT | SHORT | 2026-12-16 06:54 | 21 | 38 | 1 | 38 / 60 | 63.33% | 1.0966%
| OUSDT | SHORT | 2026-12-16 08:03 | 22 | 38 | 0 | 38 / 60 | 63.33% | 10.4742%
| ENAUSDT | SHORT | 2026-12-16 15:38 | 20 | 38 | 2 | 38 / 60 | 63.33% | 3.3208%
| SUIUSDT | SHORT | 2026-12-16 05:32 | 15 | 38 | 7 | 38 / 60 | 63.33% | 1.1549%
| CFXUSDT | LONG | 2026-12-16 13:00 | 38 | 22 | 0 | 38 / 60 | 63.33% | -1.2279%
| BLESSUSDT | SHORT | 2026-12-16 13:41 | 19 | 38 | 3 | 38 / 60 | 63.33% | 6.9144%
| ETHUSDT | SHORT | 2026-12-14 03:23 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.1675%
| INITUSDT | LONG | 2026-12-13 12:39 | 37 | 23 | 0 | 37 / 60 | 61.67% | 7.0699%
| NEARUSDT | SHORT | 2026-12-13 06:22 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.1748%
| ENAUSDT | LONG | 2026-12-14 01:41 | 37 | 21 | 2 | 37 / 60 | 61.67% | 3.0125%
| SKYAIUSDT | LONG | 2026-12-14 02:18 | 37 | 17 | 6 | 37 / 60 | 61.67% | 2.0838%
| SAPIENUSDT | LONG | 2026-12-14 02:15 | 37 | 22 | 1 | 37 / 60 | 61.67% | 4.4427%
| OUSDT | LONG | 2026-12-14 20:36 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.7236%
| STRKUSDT | SHORT | 2026-12-15 09:02 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.4143%
| STRKUSDT | LONG | 2026-12-15 15:00 | 37 | 22 | 1 | 37 / 60 | 61.67% | -2.0523%
| BNBUSDT | SHORT | 2026-12-15 01:56 | 21 | 37 | 2 | 37 / 60 | 61.67% | -0.0714%
| BNBUSDT | SHORT | 2026-12-15 05:35 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.0158%
| CFGUSDT | LONG | 2026-12-15 10:47 | 37 | 22 | 1 | 37 / 60 | 61.67% | 0.7615%
| TRUMPUSDT | LONG | 2026-12-15 08:33 | 37 | 23 | 0 | 37 / 60 | 61.67% | 3.2325%
| BCHUSDT | SHORT | 2026-12-15 05:20 | 22 | 37 | 1 | 37 / 60 | 61.67% | 0.5835%
| CAPUSDT | LONG | 2026-12-15 14:01 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.8006%
| ZESTUSDT | LONG | 2026-12-15 09:13 | 37 | 21 | 2 | 37 / 60 | 61.67% | 1.793%
| ETHUSDT | SHORT | 2026-12-16 05:52 | 22 | 37 | 1 | 37 / 60 | 61.67% | 1.0%
| FRAXUSDT | SHORT | 2026-12-16 03:37 | 23 | 37 | 0 | 37 / 60 | 61.67% | 3.9167%
| ZECUSDT | SHORT | 2026-12-15 23:19 | 23 | 37 | 0 | 37 / 60 | 61.67% | 1.6609%
| HYPEUSDT | LONG | 2026-12-16 03:03 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.4322%
| HYPEUSDT | SHORT | 2026-12-16 06:09 | 23 | 37 | 0 | 37 / 60 | 61.67% | 0.7283%
| TAOUSDT | LONG | 2026-12-16 02:36 | 37 | 22 | 1 | 37 / 60 | 61.67% | 3.7206%
| IDOLUSDT | LONG | 2026-12-16 10:58 | 37 | 23 | 0 | 37 / 60 | 61.67% | 9.7395%
| XMRUSDT | LONG | 2026-12-16 02:05 | 37 | 23 | 0 | 37 / 60 | 61.67% | 1.926%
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
| BRUSDT | LONG | 2026-12-14 17:08 | 36 | 24 | 0 | 36 / 60 | 60.0% | 8.6658%
| BIGTIMEUSDT | LONG | 2026-12-15 00:01 | 36 | 21 | 3 | 36 / 60 | 60.0% | 7.4016%
| ETHUSDT | SHORT | 2026-12-15 02:41 | 24 | 36 | 0 | 36 / 60 | 60.0% | 0.4267%
| STRKUSDT | LONG | 2026-12-15 07:09 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.2247%
| BANKUSDT | SHORT | 2026-12-15 07:49 | 17 | 36 | 7 | 36 / 60 | 60.0% | 3.1373%
| BANKUSDT | LONG | 2026-12-15 09:02 | 36 | 22 | 2 | 36 / 60 | 60.0% | 23.7595%
| ENAUSDT | LONG | 2026-12-15 08:48 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.6212%
| ENAUSDT | SHORT | 2026-12-15 14:43 | 21 | 36 | 3 | 36 / 60 | 60.0% | 1.5663%
| INITUSDT | SHORT | 2026-12-14 21:10 | 24 | 36 | 0 | 36 / 60 | 60.0% | 5.3908%
| POWERUSDT | LONG | 2026-12-15 01:24 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.8274%
| MANTRAUSDT | LONG | 2026-12-14 21:47 | 36 | 22 | 2 | 36 / 60 | 60.0% | 4.3816%
| MANTRAUSDT | LONG | 2026-12-15 01:12 | 36 | 20 | 4 | 36 / 60 | 60.0% | 6.1712%
| FIGHTUSDT | SHORT | 2026-12-15 15:03 | 24 | 36 | 0 | 36 / 60 | 60.0% | 4.0312%
| SKYAIUSDT | SHORT | 2026-12-15 14:23 | 24 | 36 | 0 | 36 / 60 | 60.0% | -2.3507%
| ARBUSDT | LONG | 2026-12-15 11:18 | 36 | 24 | 0 | 36 / 60 | 60.0% | 1.6914%
| INJUSDT | LONG | 2026-12-15 04:13 | 36 | 23 | 1 | 36 / 60 | 60.0% | 2.7255%
| PONSUSDT | LONG | 2026-12-15 12:29 | 36 | 24 | 0 | 36 / 60 | 60.0% | 2.3638%
| IDOLUSDT | SHORT | 2026-12-15 12:24 | 24 | 36 | 0 | 36 / 60 | 60.0% | 14.6113%
| SYNUSDT | SHORT | 2026-12-15 11:32 | 22 | 36 | 2 | 36 / 60 | 60.0% | 2.7322%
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
| ZECUSDT | SHORT | 2026-12-13 21:30 | 25 | 35 | 0 | 35 / 60 | 58.33% | 1.0421%
| BTWUSDT | LONG | 2026-12-13 18:44 | 35 | 25 | 0 | 35 / 60 | 58.33% | 2.6177%
| ICNTUSDT | LONG | 2026-12-13 06:34 | 35 | 25 | 0 | 35 / 60 | 58.33% | 17.6998%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 18 | GREEN | 8 | No |
| 1000BONKUSDT | 53 | GREEN | 16 | No |
| 1000SATSUSDT | 43 | GREEN | 13 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 53 | RED | 28 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 53 | RED | 23 | No |
| AEONUSDT | 26 | RED | 20 | No |
| AEROUSDT | 53 | GREEN | 21 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 53 | GREEN | 30 | No |
| AKTUSDT | 5 | GREEN | 20 | No |
| ALGOUSDT | 53 | GREEN | 28 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 53 | RED | 29 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 50 | GREEN | 19 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 39 | GREEN | 20 | No |
| APTUSDT | 53 | RED | 28 | No |
| ARBUSDT | 53 | GREEN | 30 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 53 | RED | 20 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 14 | RED | 30 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 48 | GREEN | 13 | No |
| ARXUSDT | 43 | RED | 17 | No |
| ASTERUSDT | 53 | RED | 19 | No |
| ATOMUSDT | 53 | GREEN | 22 | No |
| ATUSDT | 31 | RED | 20 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 53 | RED | 30 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 19 | GREEN | 28 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 32 | RED | 22 | No |
| BANUSDT | 27 | RED | 5 | No |
| BARDUSDT | 30 | RED | 26 | No |
| BASEDUSDT | 17 | GREEN | 35 | No |
| BATUSDT | 26 | GREEN | 11 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 53 | RED | 35 | No |
| BEAMUSDT | 46 | RED | 13 | No |
| BEATUSDT | 51 | RED | 15 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 53 | GREEN | 19 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 31 | RED | 19 | No |
| BIOUSDT | 14 | GREEN | 21 | No |
| BIRBUSDT | 32 | GREEN | 18 | No |
| BLESSUSDT | 53 | GREEN | 32 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 53 | GREEN | 30 | No |
| BOMEUSDT | 27 | RED | 27 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 37 | GREEN | 38 | No |
| BSBUSDT | 41 | GREEN | 11 | No |
| BSVUSDT | 20 | RED | 4 | No |
| BTCUSDT | 53 | GREEN | 30 | Yes |
| BTWUSDT | 53 | RED | 37 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 34 | RED | 24 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 47 | GREEN | 22 | No |
| CFXUSDT | 30 | RED | 28 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 51 | RED | 20 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 41 | GREEN | 24 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 29 | GREEN | 10 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 30 | RED | 10 | No |
| COOKIEUSDT | 12 | RED | 31 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 44 | RED | 23 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 15 | RED | 9 | No |
| CRVUSDT | 53 | RED | 22 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 53 | RED | 14 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 34 | RED | 24 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 48 | RED | 18 | No |
| DATAUSDT | 18 | GREEN | 6 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 32 | GREEN | 11 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 53 | GREEN | 27 | No |
| DOGSUSDT | 15 | RED | 12 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 53 | GREEN | 15 | No |
| DYMUSDT | 17 | RED | 11 | No |
| EDGEUSDT | 26 | RED | 28 | No |
| EGLDUSDT | 26 | RED | 14 | No |
| EIGENUSDT | 31 | GREEN | 11 | No |
| ELICEUSDT | 24 | RED | 14 | No |
| ELSAUSDT | 52 | GREEN | 30 | Yes |
| ENAUSDT | 53 | RED | 31 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 48 | RED | 13 | No |
| ERAUSDT | 49 | RED | 24 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 53 | RED | 24 | No |
| ETHFIUSDT | 53 | RED | 19 | No |
| ETHUSDT | 53 | RED | 32 | No |
| EULUSDT | 36 | GREEN | 14 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 53 | RED | 30 | No |
| FARTCOINUSDT | 53 | RED | 35 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 53 | GREEN | 17 | No |
| FFUSDT | 46 | RED | 32 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 41 | GREEN | 32 | No |
| FILUSDT | 53 | RED | 28 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 48 | GREEN | 33 | No |
| FLUIDUSDT | 13 | RED | 5 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 28 | RED | 20 | No |
| FORMUSDT | 2 | RED | 5 | No |
| FRAXUSDT | 10 | RED | 33 | No |
| GALAUSDT | 53 | GREEN | 21 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 5 | GREEN | 14 | No |
| GIGGLEUSDT | 19 | RED | 21 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 29 | RED | 4 | No |
| GRAMUSDT | 53 | GREEN | 29 | No |
| GRASSUSDT | 53 | RED | 23 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 49 | GREEN | 31 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 48 | RED | 6 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 53 | RED | 27 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 42 | RED | 20 | No |
| HYPEUSDT | 53 | GREEN | 30 | No |
| ICNTUSDT | 53 | GREEN | 31 | No |
| ICPUSDT | 53 | GREEN | 23 | No |
| IDOLUSDT | 53 | GREEN | 29 | No |
| IMXUSDT | 10 | RED | 18 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 53 | RED | 32 | Yes |
| INJUSDT | 53 | RED | 29 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 22 | GREEN | 26 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 27 | RED | 9 | No |
| JCTUSDT | 53 | GREEN | 13 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 20 | GREEN | 13 | No |
| JSTUSDT | 25 | GREEN | 8 | No |
| JTOUSDT | 52 | RED | 25 | No |
| JUPUSDT | 53 | RED | 29 | No |
| KAIAUSDT | 29 | RED | 27 | No |
| KAITOUSDT | 52 | RED | 17 | No |
| KASUSDT | 53 | GREEN | 20 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 32 | RED | 13 | No |
| KBFGUSDT | 5 | RED | 4 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 43 | GREEN | 21 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 53 | GREEN | 20 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 53 | RED | 17 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 53 | GREEN | 28 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 53 | GREEN | 24 | No |
| LPTUSDT | 21 | GREEN | 12 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 40 | GREEN | 29 | No |
| LTCUSDT | 53 | RED | 29 | No |
| LUMIAUSDT | 14 | GREEN | 30 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 47 | RED | 26 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 37 | RED | 24 | No |
| MARSCOINUSDT | 53 | RED | 15 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 42 | RED | 15 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 33 | RED | 26 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 40 | RED | 14 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 13 | RED | 31 | No |
| MMTUSDT | 53 | RED | 23 | No |
| MONUSDT | 53 | GREEN | 19 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 49 | GREEN | 23 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 49 | GREEN | 12 | No |
| MUSDT | 36 | RED | 17 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 42 | GREEN | 4 | No |
| NEARUSDT | 53 | GREEN | 32 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 38 | GREEN | 10 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 49 | RED | 10 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 21 | GREEN | 32 | No |
| NOTUSDT | 9 | GREEN | 16 | No |
| NTSKUSDT | 8 | RED | 14 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 8 | RED | 18 | No |
| ONDOUSDT | 53 | GREEN | 25 | No |
| ONEUSDT | 25 | GREEN | 10 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 47 | RED | 19 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 53 | RED | 23 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 43 | RED | 19 | No |
| OUSDT | 44 | GREEN | 36 | No |
| PARTIUSDT | 28 | RED | 20 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 50 | RED | 29 | No |
| PENGUUSDT | 53 | GREEN | 21 | No |
| PEOPLEUSDT | 36 | GREEN | 14 | No |
| PEPEUSDT | 53 | RED | 33 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 53 | RED | 31 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 53 | GREEN | 23 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 40 | RED | 16 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 50 | RED | 20 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 53 | RED | 34 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 51 | GREEN | 31 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 50 | GREEN | 22 | No |
| PROSUSDT | 39 | GREEN | 24 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 53 | RED | 30 | No |
| PYTHUSDT | 53 | GREEN | 20 | No |
| QNTUSDT | 53 | RED | 25 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 49 | RED | 18 | No |
| RAYUSDT | 53 | RED | 18 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 10 | GREEN | 11 | No |
| RENDERUSDT | 53 | RED | 29 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 23 | GREEN | 9 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 53 | RED | 27 | No |
| ROBOUSDT | 10 | RED | 15 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 46 | GREEN | 18 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 53 | RED | 29 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 38 | RED | 28 | No |
| SEIUSDT | 53 | RED | 24 | No |
| SENTUSDT | 40 | RED | 30 | No |
| SHELLUSDT | 24 | RED | 22 | No |
| SHIBUSDT | 53 | RED | 23 | No |
| SIRENUSDT | 28 | GREEN | 21 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 53 | GREEN | 27 | No |
| SKYUSDT | 43 | GREEN | 21 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 53 | RED | 35 | No |
| SOMIUSDT | 16 | GREEN | 12 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 23 | RED | 32 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 46 | RED | 27 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 41 | GREEN | 25 | No |
| STRKUSDT | 53 | RED | 32 | No |
| STXUSDT | 53 | RED | 21 | No |
| SUIUSDT | 53 | RED | 28 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 37 | RED | 30 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 35 | RED | 13 | No |
| TAIKOUSDT | 14 | GREEN | 27 | No |
| TAOUSDT | 53 | RED | 31 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 53 | GREEN | 23 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 34 | GREEN | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 53 | RED | 34 | No |
| TRUSTUSDT | 24 | GREEN | 26 | No |
| TRXUSDT | 53 | RED | 20 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 49 | RED | 21 | No |
| UBUSDT | 43 | GREEN | 17 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 47 | RED | 22 | No |
| UNIUSDT | 53 | RED | 26 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 19 | RED | 4 | No |
| USELESSUSDT | 53 | GREEN | 27 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 41 | RED | 12 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 53 | RED | 23 | No |
| VTHOUSDT | 10 | GREEN | 28 | No |
| VVVUSDT | 53 | GREEN | 30 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 53 | GREEN | 22 | No |
| WLDUSDT | 53 | GREEN | 36 | No |
| WLFIUSDT | 53 | RED | 20 | No |
| WOOUSDT | 31 | RED | 22 | No |
| WUSDT | 24 | RED | 17 | No |
| XANUSDT | 28 | RED | 19 | No |
| XLMUSDT | 53 | RED | 33 | No |
| XMRUSDT | 53 | RED | 36 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 53 | RED | 26 | No |
| XRPUSDT | 53 | RED | 29 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 32 | RED | 20 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 53 | RED | 34 | No |
| ZENUSDT | 42 | GREEN | 14 | No |
| ZESTUSDT | 22 | GREEN | 13 | No |
| ZETAUSDT | 41 | RED | 33 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 46 | RED | 15 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 53 | GREEN | 25 | No |
| 牛来USDT | 49 | GREEN | 7 | No |
| 龙虾USDT | 53 | RED | 12 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4504 |
| $1m–$10m 24h futures turnover | 50 | 4963 |
| $10m–$100m 24h futures turnover | 14 | 1400 |
| $100m+ 24h futures turnover | 4 | 400 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6284; negative outcomes: 17303; flat: 0
- Win rate among scored outcomes: 26.6%
- Gross positive outcomes: 22917.143300 USDT
- Gross negative outcomes: 65930.362019 USDT
- Total estimated net after trading fees: -43013.218718 USDT
- Profit factor (gross gains / gross losses): 0.348
- Average winning outcome: 3.646904 USDT
- Average losing outcome: -3.810343 USDT
- Mean estimated net result: -32.53 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2616 | 554 | 2062 | -38.17 |
| breakout | 3504 | 942 | 2562 | -37.23 |
| ema_volume | 17467 | 4788 | 12679 | -30.74 |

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
