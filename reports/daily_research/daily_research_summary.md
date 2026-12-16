# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-16T17:00:41.346633+00:00
- Session ended UTC: not recorded
- Collector cycles: 4
- Distinct symbols observed: 285
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2705
- Watch-only RSI conditions (no entry): 3288
- Two-snapshot order-book shadow outcomes: 24007
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 0
- 60-minute same-colour candle checks: 11204
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 818
- Breakout-based trend starts found: 12685 (LONG: 6024; SHORT: 6661)
- Average direction-matching candle share in first hour: 27.0%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 818
- Complete trend events with early-window measurements: 12685

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12685 | 41.6% | 5960/12685 (47.0%) | -0.0083% |
| 10 | 12685 | 33.7% | 6042/12685 (47.6%) | 0.0007% |
| 15 | 12685 | 31.0% | 5998/12685 (47.3%) | 0.0001% |
| 20 | 12685 | 29.7% | 5982/12685 (47.2%) | 0.0055% |
| 30 | 12685 | 28.3% | 5981/12685 (47.2%) | 0.0037% |
| 60 | 12685 | 27.0% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 201
- LONG/SHORT ignition candidates (score at least 4/7): 44
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| PEPEUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.2115% | -0.6821% | -0.5445% | 2.021x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| HBARUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.1361% | -0.4298% | -0.3358% | 2.598x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| SKYAIUSDT | LONG | 6 / 7 | IGNITION_CANDIDATE | 0.7279% | 1.2602% | 1.4528% | 0.375x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| XPLUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.5229% | -0.9115% | -0.2836% | 3.769x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| MMTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4608% | -0.8264% | -0.9991% | 0.713x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| ETCUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3836% | -0.4285% | -0.5518% | 1.303x | 0/5 | NO_CLEAR_OI_CONFIRMATION |
| SANDUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2286% | -0.4939% | -0.1939% | 0.505x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ALLOUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4638% | -0.4017% | 1.1865% | 0.393x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| PENGUUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5491% | -0.6133% | -0.6145% | 0.636x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| RENDERUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.1889% | -0.2622% | -0.2508% | 0.439x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ZESTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -1.2026% | -0.795% | -0.6546% | 6.178x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ZBTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5545% | -0.8193% | -0.8766% | 3.394x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| BRUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 2.5146% | 3.5734% | 3.4734% | 0.414x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| LSKUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7377% | 0.9031% | 0.3008% | 0.209x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PONSUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.5072% | -0.7479% | -0.4067% | 0.56x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| AVAXUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.2549% | -0.2549% | -0.2155% | 0.466x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| KAIAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.6553% | -0.5466% | -0.8529% | 4.998x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| INJUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.3187% | -0.5723% | -0.7173% | 0.214x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| MANTRAUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.745% | -1.2356% | -0.929% | 0.691x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| UAIUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.8067% | -0.952% | -1.014% | 0.642x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| LITUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1397% | 1.0808% | 1.0618% | 0.084x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PENDLEUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4435% | -0.7978% | -0.605% | 0.138x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| WOOUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -1.5686% | -1.4914% | 0.0578% | 0.891x | 1/3 | NEW_POSITION_BUILDING_AGGREGATE |
| SEIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4613% | -0.2844% | 0.2732% | 0.255x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| ARIAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4539% | -0.7819% | -0.5778% | 0.505x | 1/2 | NO_CLEAR_OI_CONFIRMATION |
| RVNUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3534% | -4.8904% | 0.8948% | 0.198x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ELSAUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.5758% | 2.0196% | 1.6101% | 1.14x | 2/2 | NEW_POSITION_BUILDING_AGGREGATE |
| 1000BONKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.8357% | -0.6142% | 0.3139% | 3.107x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| IOSTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3634% | -0.2022% | 0.3865% | 0.745x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| FRAXUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -2.078% | -1.3597% | 0.5783% | 1.585x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| SUIUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2705% | -0.1741% | -0.0407% | 0.915x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| STRKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3561% | -0.8943% | -1.1523% | 0.22x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| FIGHTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 1.0329% | 1.1489% | 1.0788% | 2.386x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| ICNTUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.3388% | 0.4977% | 0.9457% | 2.772x | 4/0 | NEW_POSITION_BUILDING_AGGREGATE |
| BARDUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6394% | -0.2567% | -1.082% | 0.325x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ARBUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.297% | -0.3277% | -0.6612% | 0.774x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| FARTCOINUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2657% | -0.7109% | -0.5625% | 0.948x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| FILUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.3151% | -0.5502% | -0.7179% | 0.417x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| XLMUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.257% | -0.1154% | -0.1143% | 0.256x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| GRVTUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.7576% | -2.1827% | 1.18% | 0.881x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ARTYUSDT | SHORT | 2026-12-15 01:00 | 13 | 44 | 3 | 44 / 60 | 73.33% | 10.8874%
| INITUSDT | LONG | 2026-12-13 13:39 | 41 | 19 | 0 | 41 / 60 | 68.33% | 18.1201%
| BTWUSDT | SHORT | 2026-12-13 21:09 | 19 | 41 | 0 | 41 / 60 | 68.33% | 3.9293%
| BRUSDT | LONG | 2026-12-16 15:34 | 41 | 18 | 1 | 41 / 60 | 68.33% | 5.7974%
| ARIAUSDT | SHORT | 2026-12-12 17:28 | 17 | 40 | 3 | 40 / 60 | 66.67% | 3.5372%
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
| OUSDT | LONG | 2026-12-12 05:37 | 35 | 24 | 1 | 35 / 60 | 58.33% | -0.5712%
| ARIAUSDT | LONG | 2026-12-12 14:42 | 35 | 23 | 2 | 35 / 60 | 58.33% | 10.1081%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 17 | GREEN | 7 | No |
| 1000BONKUSDT | 52 | GREEN | 17 | No |
| 1000SATSUSDT | 42 | GREEN | 14 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 52 | RED | 29 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 40 | GREEN | 22 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 52 | RED | 24 | No |
| AEONUSDT | 21 | RED | 8 | No |
| AEROUSDT | 52 | GREEN | 20 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 52 | GREEN | 32 | No |
| ALGOUSDT | 52 | GREEN | 30 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 52 | RED | 27 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 49 | GREEN | 22 | No |
| APEUSDT | 40 | GREEN | 13 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 39 | GREEN | 20 | No |
| APTUSDT | 52 | RED | 27 | No |
| ARBUSDT | 52 | GREEN | 31 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 52 | RED | 19 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 13 | GREEN | 30 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 43 | RED | 6 | No |
| ARXUSDT | 42 | RED | 15 | No |
| ASTERUSDT | 52 | GREEN | 20 | No |
| ATOMUSDT | 52 | GREEN | 24 | No |
| ATUSDT | 30 | RED | 20 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 52 | RED | 29 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 16 | GREEN | 18 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 18 | GREEN | 28 | No |
| BABYUSDT | 41 | GREEN | 6 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 31 | RED | 21 | No |
| BANUSDT | 26 | RED | 5 | No |
| BARDUSDT | 29 | RED | 26 | No |
| BASEDUSDT | 16 | GREEN | 34 | No |
| BATUSDT | 21 | GREEN | 11 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 52 | RED | 34 | No |
| BEAMUSDT | 45 | GREEN | 15 | No |
| BEATUSDT | 50 | GREEN | 16 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 52 | GREEN | 19 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 30 | RED | 18 | No |
| BIOUSDT | 9 | RED | 13 | No |
| BIRBUSDT | 31 | RED | 19 | No |
| BLESSUSDT | 52 | GREEN | 32 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 52 | GREEN | 30 | No |
| BOMEUSDT | 22 | RED | 13 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 36 | GREEN | 38 | No |
| BSBUSDT | 40 | GREEN | 12 | No |
| BSVUSDT | 20 | RED | 4 | No |
| BTCUSDT | 52 | GREEN | 30 | Yes |
| BTWUSDT | 52 | RED | 38 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 33 | RED | 25 | No |
| CCUSDT | 6 | GREEN | 15 | No |
| CFGUSDT | 46 | RED | 23 | No |
| CFXUSDT | 29 | GREEN | 28 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 50 | RED | 20 | No |
| CIBRUSDT | 9 | GREEN | 5 | No |
| CKBUSDT | 40 | GREEN | 26 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 28 | GREEN | 11 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 30 | RED | 10 | No |
| COOKIEUSDT | 7 | RED | 4 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 39 | RED | 14 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 15 | RED | 9 | No |
| CRVUSDT | 52 | RED | 21 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 52 | RED | 14 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 33 | RED | 26 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 47 | GREEN | 17 | No |
| DATAUSDT | 17 | GREEN | 6 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 31 | GREEN | 13 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 52 | GREEN | 27 | No |
| DOGSUSDT | 10 | RED | 8 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 52 | GREEN | 15 | No |
| DYMUSDT | 16 | RED | 10 | No |
| EDGEUSDT | 25 | RED | 30 | No |
| EGLDUSDT | 21 | GREEN | 20 | No |
| EIGENUSDT | 31 | GREEN | 11 | No |
| ELICEUSDT | 19 | RED | 4 | No |
| ELSAUSDT | 51 | GREEN | 29 | Yes |
| ENAUSDT | 52 | RED | 32 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 47 | RED | 13 | No |
| ERAUSDT | 48 | RED | 24 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 52 | GREEN | 24 | No |
| ETHFIUSDT | 52 | RED | 18 | No |
| ETHUSDT | 52 | RED | 30 | No |
| EULUSDT | 31 | RED | 10 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 52 | RED | 31 | No |
| FARTCOINUSDT | 52 | RED | 34 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 52 | GREEN | 19 | No |
| FFUSDT | 45 | RED | 31 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 40 | GREEN | 30 | No |
| FILUSDT | 52 | GREEN | 28 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 47 | GREEN | 35 | No |
| FLUIDUSDT | 12 | RED | 5 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 23 | RED | 5 | No |
| FORMUSDT | 2 | RED | 5 | No |
| FRAXUSDT | 9 | RED | 33 | No |
| GALAUSDT | 52 | GREEN | 23 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GIGGLEUSDT | 18 | GREEN | 22 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 28 | RED | 4 | No |
| GRAMUSDT | 52 | GREEN | 31 | No |
| GRASSUSDT | 52 | RED | 21 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 48 | GREEN | 31 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 47 | RED | 6 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 52 | RED | 28 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 41 | GREEN | 20 | No |
| HYPEUSDT | 52 | GREEN | 31 | No |
| ICNTUSDT | 52 | GREEN | 31 | No |
| ICPUSDT | 52 | GREEN | 25 | No |
| IDOLUSDT | 52 | GREEN | 28 | No |
| IMXUSDT | 9 | RED | 16 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 52 | RED | 31 | Yes |
| INJUSDT | 52 | RED | 27 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 29 | GREEN | 18 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 21 | GREEN | 27 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 22 | GREEN | 3 | No |
| JCTUSDT | 52 | GREEN | 14 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 19 | GREEN | 12 | No |
| JSTUSDT | 21 | GREEN | 11 | No |
| JTOUSDT | 51 | RED | 25 | No |
| JUPUSDT | 52 | RED | 29 | No |
| KAIAUSDT | 28 | RED | 26 | No |
| KAITOUSDT | 51 | GREEN | 15 | No |
| KASUSDT | 52 | GREEN | 21 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 27 | RED | 11 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 42 | GREEN | 24 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 52 | GREEN | 21 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 52 | RED | 16 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 52 | GREEN | 27 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 52 | GREEN | 26 | No |
| LPTUSDT | 16 | RED | 3 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 39 | GREEN | 29 | No |
| LTCUSDT | 52 | RED | 30 | No |
| LUMIAUSDT | 13 | RED | 28 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 46 | RED | 25 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 36 | RED | 24 | No |
| MARSCOINUSDT | 52 | RED | 15 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 41 | RED | 15 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 32 | GREEN | 26 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 39 | RED | 13 | No |
| MEUSDT | 32 | GREEN | 15 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 12 | RED | 30 | No |
| MMTUSDT | 52 | GREEN | 21 | No |
| MONUSDT | 52 | GREEN | 22 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 48 | GREEN | 24 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 48 | GREEN | 12 | No |
| MUSDT | 35 | RED | 14 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 42 | GREEN | 4 | No |
| NEARUSDT | 52 | GREEN | 33 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 37 | GREEN | 9 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 48 | RED | 9 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 16 | GREEN | 18 | No |
| NOTUSDT | 4 | GREEN | 8 | No |
| NTSKUSDT | 3 | GREEN | 3 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 3 | GREEN | 3 | No |
| ONDOUSDT | 52 | GREEN | 27 | No |
| ONEUSDT | 20 | GREEN | 18 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 46 | RED | 21 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 52 | RED | 22 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 42 | GREEN | 17 | No |
| OUSDT | 43 | GREEN | 35 | No |
| PARTIUSDT | 27 | RED | 19 | No |
| PBRUSDT | 19 | GREEN | 11 | No |
| PENDLEUSDT | 49 | RED | 28 | No |
| PENGUUSDT | 52 | GREEN | 21 | No |
| PEOPLEUSDT | 31 | RED | 13 | No |
| PEPEUSDT | 52 | RED | 34 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 52 | GREEN | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 52 | GREEN | 24 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 39 | GREEN | 15 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 49 | RED | 18 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 52 | RED | 31 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 50 | GREEN | 32 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 49 | RED | 22 | No |
| PROSUSDT | 38 | GREEN | 26 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 52 | RED | 29 | No |
| PYTHUSDT | 52 | GREEN | 22 | No |
| QNTUSDT | 52 | RED | 25 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 26 | GREEN | 18 | No |
| RAVEUSDT | 48 | RED | 19 | No |
| RAYUSDT | 52 | RED | 16 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 9 | GREEN | 13 | No |
| RENDERUSDT | 52 | GREEN | 27 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 22 | GREEN | 12 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 52 | RED | 27 | No |
| ROBOUSDT | 5 | RED | 5 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 45 | GREEN | 18 | No |
| RVNUSDT | 9 | RED | 32 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 52 | RED | 27 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 37 | RED | 28 | No |
| SEIUSDT | 52 | RED | 21 | No |
| SENTUSDT | 39 | RED | 28 | No |
| SHELLUSDT | 23 | RED | 20 | No |
| SHIBUSDT | 52 | RED | 23 | No |
| SIRENUSDT | 23 | RED | 5 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 52 | GREEN | 23 | No |
| SKYUSDT | 38 | RED | 16 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 52 | RED | 35 | No |
| SOMIUSDT | 15 | GREEN | 13 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 18 | RED | 8 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 45 | RED | 25 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 40 | GREEN | 25 | No |
| STRKUSDT | 52 | RED | 31 | No |
| STXUSDT | 52 | RED | 20 | No |
| SUIUSDT | 52 | GREEN | 27 | No |
| SUSDT | 23 | GREEN | 7 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 36 | RED | 30 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 34 | GREEN | 13 | No |
| TAIKOUSDT | 13 | GREEN | 29 | No |
| TAOUSDT | 52 | GREEN | 31 | No |
| THETAUSDT | 18 | RED | 4 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 52 | GREEN | 24 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 11 | RED | 14 | No |
| TRBUSDT | 34 | GREEN | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 52 | RED | 32 | No |
| TRUSTUSDT | 23 | GREEN | 29 | No |
| TRXUSDT | 52 | GREEN | 20 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 48 | GREEN | 19 | No |
| UBUSDT | 42 | GREEN | 19 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 46 | GREEN | 21 | No |
| UNIUSDT | 52 | GREEN | 27 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 18 | GREEN | 1 | No |
| USELESSUSDT | 52 | GREEN | 27 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 40 | RED | 11 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 52 | GREEN | 22 | No |
| VTHOUSDT | 9 | GREEN | 30 | No |
| VVVUSDT | 52 | GREEN | 30 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 52 | GREEN | 24 | No |
| WLDUSDT | 52 | GREEN | 37 | No |
| WLFIUSDT | 52 | GREEN | 17 | No |
| WOOUSDT | 30 | GREEN | 20 | No |
| WUSDT | 23 | GREEN | 17 | No |
| XANUSDT | 23 | GREEN | 11 | No |
| XLMUSDT | 52 | RED | 33 | No |
| XMRUSDT | 52 | RED | 34 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 52 | RED | 25 | No |
| XRPUSDT | 52 | RED | 30 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 27 | RED | 16 | No |
| ZBTUSDT | 15 | GREEN | 12 | No |
| ZECUSDT | 52 | RED | 31 | No |
| ZENUSDT | 37 | RED | 14 | No |
| ZESTUSDT | 21 | RED | 13 | No |
| ZETAUSDT | 40 | RED | 31 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 45 | GREEN | 13 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 52 | GREEN | 26 | No |
| 牛来USDT | 44 | RED | 10 | No |
| 龙虾USDT | 52 | GREEN | 9 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4431 |
| $1m–$10m 24h futures turnover | 50 | 4821 |
| $10m–$100m 24h futures turnover | 14 | 1670 |
| $100m+ 24h futures turnover | 4 | 390 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 7541; negative outcomes: 16466; flat: 0
- Win rate among scored outcomes: 31.4%
- Gross positive outcomes: 30107.944443 USDT
- Gross negative outcomes: 64897.163961 USDT
- Total estimated net after trading fees: -34789.219518 USDT
- Profit factor (gross gains / gross losses): 0.464
- Average winning outcome: 3.992567 USDT
- Average losing outcome: -3.941283 USDT
- Mean estimated net result: -25.45 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 3534 | 1214 | 2320 | -18.32 |
| breakout | 2406 | 610 | 1796 | -30.41 |
| ema_volume | 18067 | 5717 | 12350 | -26.19 |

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
