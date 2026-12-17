# 24-Hour Bitget USDT Perpetual Research Report

- Session started UTC: 2026-12-17T17:30:52.075445+00:00
- Session ended UTC: not recorded
- Collector cycles: 3
- Distinct symbols observed: 222
- Current Bitget turnover-watchlist contracts: 118
- Market observation rows: 20000
- Candidate signals eligible for entry evaluation: 2608
- Watch-only RSI conditions (no entry): 3674
- Two-snapshot order-book shadow outcomes: 23718
- Legacy ticker-reference outcomes: 0
- Outcomes unavailable: 0
- Collection error records: 40
- 60-minute same-colour candle checks: 12191
- Checks meeting 40+ same-colour candles: 12

## Previous 24-hour trend-start candle-colour backtest

- Symbols with completed historical backtests: 813
- Breakout-based trend starts found: 12679 (LONG: 6481; SHORT: 6198)
- Average direction-matching candle share in first hour: 27.9%
- Complete exports: [all 216 coin summaries](trend_coin_summary.csv) and [all trend events with 5/10/15/20/30/60-minute candle/continuation detail](trend_event_details.csv). These files are regenerated whenever this report runs.

A trend start is defined as a fully closed 1m candle closing above the previous 60 candles' highest high (LONG) or below their lowest low (SHORT). The first hour is the breakout candle plus the next 59 fully closed 1m candles. Green, red and doji candles are counted separately. This is a consistent breakout proxy, not a universal definition of every trend.

## Early-trend candle windows (separate experiment)

- Symbols with early-window backtests: 813
- Complete trend events with early-window measurements: 12679

For each detected trend, this compares the first 5, 10, 15, 20, 30 and 60 candles. The continuation column is the direction-adjusted price change from that window's closing price to the end of the first hour. Positive means price continued in the trend direction; negative means it reversed. The 60-minute row has no candles remaining after its close, so its continuation-to-hour-end is not scored and is excluded from that metric. These are descriptive historical samples, not proof that early candle colour predicts future returns.

| First minutes | Events with window data | Avg direction-matching candles % | Positive continuation (scored events) | Avg continuation after window % |
|---:|---:|---:|---:|---:|
| 5 | 12679 | 42.1% | 6002/12679 (47.3%) | -0.0123% |
| 10 | 12679 | 34.4% | 6101/12679 (48.1%) | 0.0000% |
| 15 | 12679 | 31.9% | 6035/12679 (47.6%) | -0.0002% |
| 20 | 12679 | 30.7% | 5996/12679 (47.3%) | 0.0018% |
| 30 | 12679 | 29.2% | 6114/12679 (48.2%) | 0.0055% |
| 60 | 12679 | 27.9% | — | — |

## Current trend-ignition radar (latest Bitget scan per coin)

- Coins with usable candle/OI analysis: 202
- LONG/SHORT ignition candidates (score at least 4/7): 22
- This radar ranks developing movement using 1m price/candle structure and volume, plus Bitget 5m historical aggregate open interest. OI is not long/short-specific.

| Coin | Side | Score / 7 | Stage | Price 5m | Price 15m | OI 15m | Volume x | 5m candle colour | Positioning context |
|---|---|---:|---|---:|---:|---:|---:|---|---|
| USELESSUSDT | LONG | 7 / 7 | IGNITION_CANDIDATE | 1.8422% | 4.2485% | 4.4244% | 4.425x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| GRVTUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -0.2096% | -0.4338% | 1.3835% | 3.609x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| SIRENUSDT | SHORT | 6 / 7 | IGNITION_CANDIDATE | -7.5382% | -15.2231% | -9.0821% | 2.177x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| PROMUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.7524% | 0.6654% | 0.7272% | 5.468x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| PUMPUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 0.4231% | 1.5558% | 1.474% | 1.979x | 4/1 | NEW_POSITION_BUILDING_AGGREGATE |
| SENTUSDT | SHORT | 5 / 7 | IGNITION_CANDIDATE | -0.4277% | -0.4986% | -0.2322% | 2.947x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| LABUSDT | LONG | 5 / 7 | IGNITION_CANDIDATE | 1.1634% | 1.5572% | 1.2877% | 0.649x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |
| CFGUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4681% | -0.2886% | -3.3159% | 2.811x | 0/3 | NO_CLEAR_OI_CONFIRMATION |
| ZENUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.2397% | 0.3599% | -0.0595% | 0.293x | 3/1 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| MONUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4932% | 3.5578% | 3.4026% | 1.01x | 2/3 | NEW_POSITION_BUILDING_AGGREGATE |
| MANTRAUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2377% | -0.1586% | 0.4209% | 5.615x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| EULUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4184% | -0.5571% | 0.8893% | 24.158x | 0/2 | NEW_POSITION_BUILDING_AGGREGATE |
| GENIUSUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.1866% | 0.1866% | 0.3322% | 2.342x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BIRBUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4475% | 0.3115% | 0.4512% | 3.063x | 3/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CLSUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2317% | -0.3073% | 5.4943% | 11.182x | 1/1 | NEW_POSITION_BUILDING_AGGREGATE |
| BEATUSDT | LONG | 4 / 7 | IGNITION_CANDIDATE | 0.4728% | 2.7314% | -0.2059% | 1.692x | 3/2 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| LINKUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.1178% | -0.3787% | 0.086% | 0.234x | 1/4 | NEW_POSITION_BUILDING_AGGREGATE |
| LTCUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.2887% | -0.7187% | -0.7607% | 0.393x | 2/3 | NO_CLEAR_OI_CONFIRMATION |
| INJUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4358% | -0.2778% | -0.01% | 2.222x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ZROUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.6463% | -0.6748% | -1.1412% | 0.327x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ATUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.9747% | -1.1673% | -0.5553% | 3.111x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| SYNUSDT | SHORT | 4 / 7 | IGNITION_CANDIDATE | -0.4363% | -0.2443% | 0.3366% | 4.007x | 0/4 | NEW_POSITION_BUILDING_AGGREGATE |
| GWEIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3941% | -0.8824% | -0.8696% | 3.055x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| REDUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2535% | 0.2535% | 1.7436% | 0.499x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| CKBUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3802% | -0.607% | -0.9254% | 0.946x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| ELICEUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1098% | -0.1798% | -0.0467% | 2.101x | 0/1 | NO_CLEAR_OI_CONFIRMATION |
| ORDIUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1319% | 1.245% | 2.7785% | 3.226x | 2/0 | NEW_POSITION_BUILDING_AGGREGATE |
| SOONUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2727% | -0.589% | 0.0414% | 0.13x | 0/3 | NEW_POSITION_BUILDING_AGGREGATE |
| ZESTUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1879% | 0.6713% | 3.1311% | 0.33x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| ETHFIUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.3414% | -0.5242% | -0.5196% | 0.05x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| REUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2077% | 0.0807% | -0.2744% | 10.536x | 1/0 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| POLUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.1158% | -0.478% | -1.1141% | 6.995x | 0/2 | NO_CLEAR_OI_CONFIRMATION |
| ROBOUSDT | LONG | 3 / 7 | EARLY_PRESSURE | -0.0818% | 0.1641% | 4.1677% | 4.22x | 1/2 | NEW_POSITION_BUILDING_AGGREGATE |
| WUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.5626% | -0.4225% | -0.4456% | 16.796x | 1/3 | NO_CLEAR_OI_CONFIRMATION |
| EIGENUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -1.6349% | -3.0872% | -0.8865% | 0.388x | 0/4 | NO_CLEAR_OI_CONFIRMATION |
| UBUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.6271% | 1.4221% | 1.4013% | 0.713x | 1/0 | NEW_POSITION_BUILDING_AGGREGATE |
| METUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.1933% | 0.5821% | 1.0525% | 0.597x | 2/1 | NEW_POSITION_BUILDING_AGGREGATE |
| ARUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.4024% | 0.4024% | -0.8028% | 8.222x | 1/3 | POSSIBLE_POSITION_CLOSING_OR_SHORT_COVERING |
| ETHUSDT | SHORT | 3 / 7 | EARLY_PRESSURE | -0.2652% | -0.4594% | -0.5263% | 1.195x | 1/4 | NO_CLEAR_OI_CONFIRMATION |
| ZECUSDT | LONG | 3 / 7 | EARLY_PRESSURE | 0.2271% | 0.5637% | 0.7684% | 1.449x | 3/2 | NEW_POSITION_BUILDING_AGGREGATE |

Scoring checks: aligned 5m/15m price acceleration, rising 15m OI, 5m turnover surge versus the prior 20m, directional candle pressure with real candle bodies, 20m breakout, 60m breakout, and higher-high/lower-low structure. Scores are evidence counts, not probabilities. A high score is a research watch candidate, not a buy/sell instruction. Rising aggregate OI means total outstanding positions increased; it does not reveal whether longs or shorts initiated them.

| Symbol | Direction | Trend start (UTC) | Green | Red | Doji | Matching candles | Matching % | First-hour follow-through % |
|---|---|---|---:|---:|---:|---:|---:|---:|
| ARTYUSDT | SHORT | 2026-12-15 01:00 | 13 | 44 | 3 | 44 / 60 | 73.33% | 10.8874%
| BRUSDT | LONG | 2026-12-16 15:34 | 41 | 18 | 1 | 41 / 60 | 68.33% | 5.7974%
| AKEUSDT | LONG | 2026-12-17 14:54 | 41 | 17 | 2 | 41 / 60 | 68.33% | 4.5082%
| BRUSDT | LONG | 2026-12-14 17:50 | 40 | 20 | 0 | 40 / 60 | 66.67% | 11.1666%
| BTCUSDT | SHORT | 2026-12-16 05:35 | 20 | 40 | 0 | 40 / 60 | 66.67% | 1.3127%
| HYPEUSDT | SHORT | 2026-12-16 12:49 | 19 | 40 | 1 | 40 / 60 | 66.67% | 2.5417%
| PIEVERSEUSDT | SHORT | 2026-12-17 01:29 | 20 | 40 | 0 | 40 / 60 | 66.67% | 3.8974%
| ARXUSDT | LONG | 2026-12-17 11:08 | 40 | 20 | 0 | 40 / 60 | 66.67% | 3.9338%
| POWERUSDT | LONG | 2026-12-15 09:45 | 39 | 20 | 1 | 39 / 60 | 65.0% | 2.9797%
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
| STRKUSDT | SHORT | 2026-12-17 00:21 | 22 | 38 | 0 | 38 / 60 | 63.33% | 1.4503%
| GRVTUSDT | SHORT | 2026-12-17 00:08 | 22 | 38 | 0 | 38 / 60 | 63.33% | 11.1465%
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
| ZECUSDT | SHORT | 2026-12-17 08:01 | 23 | 37 | 0 | 37 / 60 | 61.67% | -0.147%
| OUSDT | SHORT | 2026-12-17 03:40 | 23 | 37 | 0 | 37 / 60 | 61.67% | 10.6024%
| OUSDT | SHORT | 2026-12-17 14:58 | 23 | 37 | 0 | 37 / 60 | 61.67% | 6.7571%
| INITUSDT | LONG | 2026-12-17 04:06 | 37 | 23 | 0 | 37 / 60 | 61.67% | 5.6275%
| CAPUSDT | SHORT | 2026-12-17 11:41 | 23 | 37 | 0 | 37 / 60 | 61.67% | 7.2283%
| STRKUSDT | LONG | 2026-12-17 05:39 | 37 | 22 | 1 | 37 / 60 | 61.67% | 1.0601%
| VVVUSDT | LONG | 2026-12-16 18:36 | 37 | 20 | 3 | 37 / 60 | 61.67% | 3.4368%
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
| ETHUSDT | SHORT | 2026-12-14 20:09 | 25 | 35 | 0 | 35 / 60 | 58.33% | 1.5063%

## Mandatory 60-minute same-colour candle experiment

Each eligible symbol is checked up to five separate times. Every check uses the latest 60 fully closed one-minute candles; green and red candles are counted separately, doji candles count toward neither colour, and a result qualifies when either colour reaches at least 40. This is a research filter, not a trade instruction.

| Symbol | Checks recorded | Latest colour | Same-colour count | Qualified |
|---|---:|---|---:|---|
| 0GUSDT | 13 | GREEN | 12 | No |
| 1000000MOGUSDT | 18 | GREEN | 8 | No |
| 1000BONKUSDT | 56 | GREEN | 19 | No |
| 1000SATSUSDT | 43 | GREEN | 13 | No |
| 1000XECUSDT | 11 | RED | 22 | No |
| 1MBABYDOGEUSDT | 10 | RED | 9 | No |
| 1MCHEEMSUSDT | 13 | RED | 13 | No |
| 2ZUSDT | 6 | GREEN | 10 | No |
| AAVEUSDT | 56 | RED | 28 | No |
| ACEUSDT | 28 | GREEN | 16 | No |
| ACTUSDT | 41 | GREEN | 20 | No |
| ACUUSDT | 10 | RED | 12 | No |
| ADAUSDT | 56 | GREEN | 20 | No |
| AEONUSDT | 29 | RED | 32 | No |
| AEROUSDT | 56 | GREEN | 18 | No |
| AEVOUSDT | 11 | RED | 7 | No |
| AGLDUSDT | 4 | RED | 9 | No |
| AIOUSDT | 5 | GREEN | 9 | No |
| AIXBTUSDT | 3 | GREEN | 15 | No |
| AKEUSDT | 56 | GREEN | 33 | No |
| AKTUSDT | 8 | GREEN | 11 | No |
| ALGOUSDT | 56 | GREEN | 33 | No |
| ALICEUSDT | 4 | RED | 9 | No |
| ALLOUSDT | 56 | GREEN | 24 | No |
| ALTUSDT | 7 | RED | 8 | No |
| AMDLUSDT | 50 | GREEN | 19 | No |
| APEUSDT | 41 | RED | 14 | No |
| API3USDT | 4 | RED | 5 | No |
| APRUSDT | 39 | GREEN | 20 | No |
| APTUSDT | 56 | GREEN | 30 | No |
| ARBUSDT | 56 | GREEN | 33 | Yes |
| ARCUSDT | 16 | GREEN | 6 | No |
| ARIAUSDT | 53 | RED | 20 | No |
| ARKMUSDT | 5 | RED | 4 | No |
| ARKUSDT | 17 | GREEN | 16 | No |
| ARTYUSDT | 22 | RED | 9 | Yes |
| ARUSDT | 48 | GREEN | 13 | No |
| ARXUSDT | 46 | GREEN | 28 | No |
| ASTERUSDT | 56 | GREEN | 24 | No |
| ATOMUSDT | 56 | RED | 28 | No |
| ATUSDT | 34 | GREEN | 19 | No |
| AUCTIONUSDT | 2 | GREEN | 17 | No |
| AUSDT | 10 | GREEN | 8 | No |
| AVAXUSDT | 56 | GREEN | 28 | No |
| AWEUSDT | 1 | GREEN | 20 | No |
| AXISUSDT | 26 | RED | 15 | No |
| AXLUSDT | 17 | RED | 20 | No |
| AXSUSDT | 10 | RED | 11 | No |
| AZTECUSDT | 18 | GREEN | 6 | No |
| B2USDT | 22 | RED | 19 | No |
| BABYUSDT | 42 | RED | 7 | No |
| BANANAS31USDT | 9 | GREEN | 2 | No |
| BANKUSDT | 35 | GREEN | 20 | No |
| BANUSDT | 27 | RED | 5 | No |
| BARDUSDT | 33 | GREEN | 15 | No |
| BASEDUSDT | 20 | RED | 28 | No |
| BATUSDT | 29 | GREEN | 20 | No |
| BBUSDT | 15 | RED | 6 | No |
| BCHUSDT | 56 | RED | 27 | No |
| BEAMUSDT | 46 | RED | 13 | No |
| BEATUSDT | 54 | GREEN | 34 | No |
| BERAUSDT | 30 | RED | 11 | No |
| BGBUSDT | 56 | GREEN | 14 | No |
| BICOUSDT | 8 | RED | 7 | No |
| BIGTIMEUSDT | 31 | RED | 14 | No |
| BILLUSDT | 34 | GREEN | 21 | No |
| BIOUSDT | 17 | GREEN | 18 | No |
| BIRBUSDT | 35 | GREEN | 19 | No |
| BLESSUSDT | 56 | GREEN | 27 | No |
| BLURUSDT | 15 | GREEN | 2 | No |
| BNBUSDT | 56 | GREEN | 33 | No |
| BOMEUSDT | 30 | GREEN | 28 | No |
| BREVUSDT | 18 | RED | 16 | No |
| BRUSDT | 40 | RED | 29 | No |
| BSBUSDT | 44 | GREEN | 16 | No |
| BSVUSDT | 20 | RED | 4 | No |
| BTCUSDT | 56 | GREEN | 36 | Yes |
| BTWUSDT | 56 | GREEN | 30 | Yes |
| BUSDT | 21 | GREEN | 6 | No |
| CAKEUSDT | 20 | RED | 10 | No |
| CAPUSDT | 37 | RED | 37 | No |
| CCUSDT | 11 | GREEN | 7 | No |
| CFGUSDT | 50 | GREEN | 16 | No |
| CFXUSDT | 33 | GREEN | 27 | No |
| CHILLGUYUSDT | 7 | RED | 10 | No |
| CHIPUSDT | 54 | GREEN | 24 | No |
| CIBRUSDT | 10 | GREEN | 5 | No |
| CKBUSDT | 44 | RED | 18 | No |
| CLANKERUSDT | 4 | GREEN | 8 | No |
| CLSUSDT | 32 | RED | 10 | No |
| COAIUSDT | 15 | RED | 5 | No |
| COMPUSDT | 30 | RED | 10 | No |
| COOKIEUSDT | 15 | GREEN | 5 | No |
| COWUSDT | 2 | RED | 10 | No |
| CPUSDT | 44 | RED | 23 | No |
| CROSSUSDT | 12 | GREEN | 17 | No |
| CROUSDT | 21 | GREEN | 24 | No |
| CRVUSDT | 56 | GREEN | 31 | No |
| CSTOCKUSDT | 5 | GREEN | 10 | No |
| CTRUSDT | 2 | GREEN | 5 | No |
| CTUSDT | 56 | GREEN | 17 | No |
| CUSDT | 4 | RED | 14 | No |
| CYBERUSDT | 12 | GREEN | 14 | No |
| CYSUSDT | 37 | GREEN | 19 | No |
| DASHSTOCKUSDT | 1 | GREEN | 4 | No |
| DASHUSDT | 51 | GREEN | 25 | No |
| DATAUSDT | 18 | GREEN | 6 | No |
| DEEPUSDT | 15 | RED | 7 | No |
| DEXEUSDT | 35 | GREEN | 12 | No |
| DGAIUSDT | 15 | RED | 6 | No |
| DOGEUSDT | 56 | GREEN | 30 | No |
| DOGSUSDT | 18 | GREEN | 12 | No |
| DOODUSDT | 16 | GREEN | 18 | No |
| DOSUSDT | 26 | GREEN | 7 | No |
| DOTUSDT | 56 | RED | 14 | No |
| DYMUSDT | 17 | RED | 11 | No |
| EDGEUSDT | 29 | RED | 19 | No |
| EGLDUSDT | 29 | GREEN | 29 | No |
| EIGENUSDT | 39 | GREEN | 26 | No |
| ELICEUSDT | 27 | RED | 7 | No |
| ELSAUSDT | 55 | GREEN | 24 | Yes |
| ENAUSDT | 56 | GREEN | 34 | No |
| ENSOUSDT | 12 | GREEN | 15 | No |
| ENSUSDT | 51 | GREEN | 15 | No |
| ERAUSDT | 49 | RED | 24 | No |
| ESPUSDT | 29 | GREEN | 15 | No |
| ETCUSDT | 56 | RED | 25 | No |
| ETHFIUSDT | 56 | GREEN | 29 | No |
| ETHUSDT | 56 | GREEN | 37 | No |
| EULUSDT | 39 | RED | 8 | No |
| EURUSDUSDT | 18 | RED | 7 | No |
| EVAAUSDT | 56 | GREEN | 29 | No |
| FARTCOINUSDT | 56 | GREEN | 30 | No |
| FCXUSDT | 10 | GREEN | 5 | No |
| FETUSDT | 56 | RED | 28 | No |
| FFUSDT | 49 | GREEN | 26 | No |
| FIDAUSDT | 2 | GREEN | 12 | No |
| FIGHTUSDT | 44 | GREEN | 35 | No |
| FILUSDT | 56 | GREEN | 34 | No |
| FLOCKUSDT | 10 | GREEN | 9 | No |
| FLOKIUSDT | 51 | GREEN | 25 | No |
| FLUIDUSDT | 13 | RED | 5 | No |
| FLUXUSDT | 5 | GREEN | 6 | No |
| FOGOUSDT | 2 | GREEN | 17 | No |
| FOLKSUSDT | 31 | RED | 20 | No |
| FORMUSDT | 2 | RED | 5 | No |
| FRAXUSDT | 13 | RED | 34 | No |
| GALAUSDT | 56 | GREEN | 25 | No |
| GASUSDT | 5 | GREEN | 24 | No |
| GBPUSDUSDT | 1 | RED | 4 | No |
| GENIUSUSDT | 8 | GREEN | 7 | No |
| GIGGLEUSDT | 22 | RED | 23 | No |
| GMTUSDT | 3 | RED | 10 | No |
| GMXUSDT | 10 | GREEN | 5 | No |
| GPSUSDT | 29 | RED | 4 | No |
| GRAMUSDT | 56 | GREEN | 26 | No |
| GRASSUSDT | 56 | GREEN | 19 | No |
| GRTUSDT | 16 | RED | 2 | No |
| GRVTUSDT | 52 | RED | 30 | No |
| GUSDT | 21 | GREEN | 12 | No |
| GWEIUSDT | 51 | GREEN | 6 | No |
| HAEDALUSDT | 13 | RED | 11 | No |
| HBARUSDT | 56 | GREEN | 28 | No |
| HOLOUSDT | 2 | RED | 8 | No |
| HOMEUSDT | 21 | RED | 8 | No |
| HOTUSDT | 10 | GREEN | 4 | No |
| HPQUSDT | 5 | RED | 2 | No |
| HUMAUSDT | 23 | GREEN | 4 | No |
| HUSDT | 45 | GREEN | 16 | No |
| HYPEUSDT | 56 | GREEN | 33 | No |
| ICNTUSDT | 56 | RED | 35 | No |
| ICPUSDT | 56 | GREEN | 28 | No |
| IDOLUSDT | 56 | GREEN | 30 | No |
| IMXUSDT | 13 | GREEN | 11 | No |
| INFYUSDT | 14 | GREEN | 5 | No |
| INITUSDT | 56 | GREEN | 33 | Yes |
| INJUSDT | 56 | GREEN | 29 | No |
| INUSDT | 15 | GREEN | 8 | No |
| INXUSDT | 20 | RED | 6 | No |
| IOSTUSDT | 30 | GREEN | 16 | No |
| IOTAUSDT | 13 | GREEN | 11 | No |
| IOTXUSDT | 25 | GREEN | 15 | No |
| IRYSUSDT | 30 | RED | 5 | No |
| JASMYUSDT | 30 | GREEN | 24 | No |
| JCTUSDT | 53 | GREEN | 13 | No |
| JIOUSDT | 1 | GREEN | 6 | No |
| JNJUSDT | 9 | RED | 4 | No |
| JOEUSDT | 23 | GREEN | 6 | No |
| JSTUSDT | 25 | GREEN | 8 | No |
| JTOUSDT | 55 | GREEN | 26 | No |
| JUPUSDT | 56 | GREEN | 27 | No |
| KAIAUSDT | 32 | GREEN | 17 | No |
| KAITOUSDT | 55 | RED | 24 | No |
| KASUSDT | 56 | GREEN | 22 | No |
| KATUSDT | 6 | RED | 6 | No |
| KAVAUSDT | 35 | GREEN | 12 | No |
| KBFGUSDT | 8 | RED | 3 | No |
| KERNELUSDT | 12 | GREEN | 13 | No |
| KGENUSDT | 14 | RED | 19 | No |
| KITEUSDT | 46 | GREEN | 19 | No |
| KUAISHOUUSDT | 12 | GREEN | 17 | No |
| LABUSDT | 56 | GREEN | 29 | No |
| LAUSDT | 14 | GREEN | 4 | No |
| LAYERUSDT | 2 | GREEN | 28 | No |
| LDOUSDT | 56 | RED | 23 | No |
| LINEAUSDT | 23 | RED | 7 | No |
| LINKUSDT | 56 | GREEN | 33 | No |
| LISTAUSDT | 24 | GREEN | 5 | No |
| LITUSDT | 56 | GREEN | 27 | No |
| LPTUSDT | 24 | GREEN | 6 | No |
| LQTYUSDT | 4 | GREEN | 2 | No |
| LSKUSDT | 43 | GREEN | 28 | No |
| LTCUSDT | 56 | RED | 31 | No |
| LUMIAUSDT | 17 | RED | 32 | No |
| LUNCUSDT | 22 | RED | 3 | No |
| LYNUSDT | 18 | GREEN | 31 | No |
| MAGICUSDT | 31 | RED | 18 | No |
| MAGMAUSDT | 50 | RED | 13 | No |
| MANTAUSDT | 4 | RED | 4 | No |
| MANTRAUSDT | 40 | GREEN | 16 | No |
| MARSCOINUSDT | 56 | RED | 19 | No |
| MASKUSDT | 2 | GREEN | 4 | No |
| MDTUSDT | 2 | GREEN | 3 | No |
| MEGAUSDT | 42 | RED | 15 | No |
| MELANIAUSDT | 5 | GREEN | 3 | No |
| MEMEUSDT | 36 | RED | 26 | No |
| MERLUSDT | 15 | GREEN | 10 | No |
| METISUSDT | 2 | GREEN | 6 | No |
| METUSDT | 43 | GREEN | 25 | No |
| MEUSDT | 37 | GREEN | 15 | No |
| MINAUSDT | 12 | GREEN | 6 | No |
| MIRAUSDT | 16 | GREEN | 19 | No |
| MMTUSDT | 56 | GREEN | 27 | No |
| MONUSDT | 56 | GREEN | 30 | No |
| MOODENGUSDT | 29 | GREEN | 12 | No |
| MORPHOUSDT | 52 | GREEN | 14 | No |
| MOVEUSDT | 13 | RED | 1 | No |
| MOVRUSDT | 24 | RED | 20 | No |
| MSUSDT | 7 | RED | 6 | No |
| MUBARAKUSDT | 52 | GREEN | 22 | No |
| MUSDT | 39 | RED | 12 | No |
| MYXUSDT | 36 | GREEN | 5 | No |
| NAORISUSDT | 42 | GREEN | 4 | No |
| NEARUSDT | 56 | GREEN | 37 | No |
| NEIROCTOUSDT | 10 | RED | 13 | No |
| NEMUSDT | 38 | GREEN | 10 | No |
| NEOUSDT | 10 | GREEN | 20 | No |
| NIGHTUSDT | 52 | GREEN | 12 | No |
| NILUSDT | 13 | RED | 11 | No |
| NMRUSDT | 24 | GREEN | 33 | No |
| NOTUSDT | 12 | RED | 31 | No |
| NTSKUSDT | 11 | GREEN | 8 | No |
| NUUSDT | 5 | GREEN | 7 | No |
| OGUSDT | 11 | GREEN | 7 | No |
| ONDOUSDT | 56 | GREEN | 28 | No |
| ONEUSDT | 25 | GREEN | 10 | No |
| ONGUSDT | 23 | RED | 15 | No |
| OPGUSDT | 50 | GREEN | 17 | No |
| OPNUSDT | 2 | RED | 12 | No |
| OPUSDT | 56 | GREEN | 21 | No |
| ORCAUSDT | 11 | GREEN | 14 | No |
| ORDERUSDT | 7 | GREEN | 4 | No |
| ORDIUSDT | 46 | GREEN | 22 | No |
| OUSDT | 47 | GREEN | 37 | No |
| PARTIUSDT | 28 | RED | 20 | No |
| PBRUSDT | 20 | GREEN | 10 | No |
| PENDLEUSDT | 53 | GREEN | 28 | No |
| PENGUUSDT | 56 | GREEN | 25 | No |
| PEOPLEUSDT | 39 | GREEN | 20 | No |
| PEPEUSDT | 56 | GREEN | 32 | Yes |
| PHAUSDT | 8 | GREEN | 21 | No |
| PIEVERSEUSDT | 56 | GREEN | 30 | No |
| PIPPINUSDT | 27 | RED | 14 | No |
| PIUSDT | 56 | GREEN | 25 | No |
| PIXELUSDT | 10 | RED | 7 | No |
| PLUMEUSDT | 43 | GREEN | 12 | No |
| PNUTUSDT | 21 | RED | 28 | No |
| POLUSDT | 53 | GREEN | 20 | No |
| POLYXUSDT | 10 | GREEN | 7 | No |
| PONSUSDT | 56 | GREEN | 34 | No |
| POPCATUSDT | 12 | RED | 28 | No |
| POWERUSDT | 54 | RED | 36 | No |
| POWRUSDT | 5 | RED | 8 | No |
| PRLUSDT | 2 | GREEN | 3 | No |
| PROMUSDT | 53 | GREEN | 11 | No |
| PROSUSDT | 42 | RED | 19 | No |
| PROVEUSDT | 7 | RED | 4 | No |
| PUMPUSDT | 56 | GREEN | 28 | No |
| PYTHUSDT | 56 | GREEN | 28 | No |
| QNTUSDT | 56 | RED | 24 | No |
| QUSDT | 38 | GREEN | 13 | No |
| RAREUSDT | 27 | GREEN | 17 | No |
| RAVEUSDT | 49 | RED | 18 | No |
| RAYUSDT | 56 | GREEN | 20 | No |
| RECALLUSDT | 2 | GREEN | 8 | No |
| REDUSDT | 13 | GREEN | 8 | No |
| RENDERUSDT | 56 | GREEN | 28 | No |
| RESOLVUSDT | 19 | GREEN | 12 | No |
| REUSDT | 26 | GREEN | 8 | No |
| REZUSDT | 5 | GREEN | 10 | No |
| RIVERUSDT | 56 | GREEN | 28 | No |
| ROBOUSDT | 13 | GREEN | 17 | No |
| RPLUSDT | 10 | RED | 5 | No |
| RUNEUSDT | 49 | GREEN | 19 | No |
| RVNUSDT | 10 | RED | 33 | No |
| SAHARAUSDT | 28 | RED | 2 | No |
| SANDUSDT | 56 | GREEN | 26 | No |
| SANTOSUSDT | 2 | GREEN | 3 | No |
| SAPIENUSDT | 41 | GREEN | 12 | No |
| SEIUSDT | 56 | GREEN | 25 | No |
| SENTUSDT | 43 | RED | 28 | No |
| SHELLUSDT | 27 | GREEN | 27 | No |
| SHIBUSDT | 56 | GREEN | 27 | No |
| SIRENUSDT | 31 | RED | 31 | No |
| SKLUSDT | 2 | GREEN | 5 | No |
| SKYAIUSDT | 56 | RED | 15 | No |
| SKYUSDT | 46 | GREEN | 20 | No |
| SLXUSDT | 12 | RED | 4 | No |
| SNXUSDT | 5 | GREEN | 7 | No |
| SOLUSDT | 56 | GREEN | 30 | No |
| SOMIUSDT | 16 | GREEN | 12 | No |
| SONICUSDT | 4 | GREEN | 3 | No |
| SOONUSDT | 26 | RED | 21 | No |
| SOPHUSDT | 9 | RED | 8 | No |
| SPACEUSDT | 32 | GREEN | 6 | No |
| SPKUSDT | 46 | RED | 27 | No |
| SPXUSDT | 20 | GREEN | 3 | No |
| SQDUSDT | 20 | RED | 17 | No |
| SSVUSDT | 19 | RED | 9 | No |
| STABLEUSDT | 22 | GREEN | 17 | No |
| STONKUSDT | 44 | GREEN | 24 | No |
| STRKUSDT | 56 | GREEN | 30 | No |
| STXUSDT | 56 | RED | 19 | No |
| SUIUSDT | 56 | GREEN | 31 | No |
| SUSDT | 28 | GREEN | 21 | No |
| SUSHIUSDT | 20 | RED | 3 | No |
| SYNUSDT | 40 | RED | 22 | No |
| SYRUPUSDT | 1 | GREEN | 10 | No |
| TAGUSDT | 35 | RED | 13 | No |
| TAIKOUSDT | 17 | GREEN | 20 | No |
| TAOUSDT | 56 | GREEN | 34 | No |
| THETAUSDT | 21 | RED | 7 | No |
| THEUSDT | 6 | RED | 14 | No |
| TIAUSDT | 56 | GREEN | 27 | No |
| TLMUSDT | 12 | GREEN | 5 | No |
| TNSRUSDT | 9 | GREEN | 13 | No |
| TOWNSUSDT | 12 | RED | 16 | No |
| TRBUSDT | 34 | GREEN | 7 | No |
| TREEUSDT | 6 | GREEN | 20 | No |
| TRIAUSDT | 10 | RED | 14 | No |
| TRUMPUSDT | 56 | GREEN | 30 | No |
| TRUSTUSDT | 27 | GREEN | 13 | No |
| TRXUSDT | 56 | GREEN | 14 | No |
| TSTOCKUSDT | 2 | RED | 3 | No |
| TUSDT | 2 | GREEN | 10 | No |
| TUTUSDT | 21 | RED | 9 | No |
| UAIUSDT | 52 | GREEN | 21 | No |
| UBUSDT | 46 | GREEN | 20 | No |
| UMAUSDT | 11 | RED | 7 | No |
| UNITASUSDT | 50 | GREEN | 13 | No |
| UNIUSDT | 56 | GREEN | 30 | No |
| USDBRLUSDT | 32 | RED | 4 | No |
| USDJPYUSDT | 19 | RED | 4 | No |
| USELESSUSDT | 56 | GREEN | 35 | No |
| USUALUSDT | 12 | GREEN | 8 | No |
| USUSDT | 6 | RED | 9 | No |
| VANAUSDT | 41 | RED | 12 | No |
| VELVETUSDT | 35 | RED | 15 | No |
| VETUSDT | 15 | RED | 9 | No |
| VIRTUALUSDT | 56 | GREEN | 25 | No |
| VTHOUSDT | 13 | GREEN | 22 | No |
| VVVUSDT | 56 | RED | 28 | No |
| WAXPUSDT | 5 | GREEN | 16 | No |
| WETUSDT | 8 | RED | 5 | No |
| WIFUSDT | 56 | GREEN | 28 | No |
| WLDUSDT | 56 | RED | 32 | No |
| WLFIUSDT | 56 | GREEN | 15 | No |
| WOOUSDT | 34 | GREEN | 20 | No |
| WUSDT | 27 | GREEN | 22 | No |
| XANUSDT | 31 | GREEN | 11 | No |
| XLMUSDT | 56 | GREEN | 30 | No |
| XMRUSDT | 56 | GREEN | 33 | No |
| XPINUSDT | 11 | GREEN | 10 | No |
| XPLUSDT | 56 | GREEN | 31 | No |
| XRPUSDT | 56 | GREEN | 31 | Yes |
| XTZUSDT | 1 | GREEN | 20 | No |
| XVGUSDT | 15 | RED | 17 | No |
| YBUSDT | 5 | RED | 31 | No |
| ZAMAUSDT | 35 | GREEN | 25 | No |
| ZBTUSDT | 16 | RED | 14 | No |
| ZECUSDT | 56 | GREEN | 30 | No |
| ZENUSDT | 45 | GREEN | 18 | No |
| ZESTUSDT | 25 | GREEN | 20 | No |
| ZETAUSDT | 44 | GREEN | 30 | No |
| ZKCUSDT | 5 | GREEN | 3 | No |
| ZKPUSDT | 8 | RED | 7 | No |
| ZKUSDT | 49 | GREEN | 14 | No |
| ZORAUSDT | 5 | RED | 2 | No |
| ZROUSDT | 56 | GREEN | 29 | No |
| 牛来USDT | 52 | GREEN | 13 | No |
| 龙虾USDT | 56 | RED | 11 | No |

## Bitget futures-turnover activity-group coverage

| Group | Watchlist candidates | Observation rows |
|---|---:|---:|
| Under $1m 24h futures turnover | 50 | 4453 |
| $1m–$10m 24h futures turnover | 50 | 4955 |
| $10m–$100m 24h futures turnover | 15 | 1403 |
| $100m+ 24h futures turnover | 3 | 397 |

## Profit-versus-loss summary (hypothetical book-walk outcomes)

- Positive outcomes: 6820; negative outcomes: 16898; flat: 0
- Win rate among scored outcomes: 28.8%
- Gross positive outcomes: 26170.615251 USDT
- Gross negative outcomes: 64622.370967 USDT
- Total estimated net after trading fees: -38451.755716 USDT
- Profit factor (gross gains / gross losses): 0.405
- Average winning outcome: 3.837334 USDT
- Average losing outcome: -3.824262 USDT
- Mean estimated net result: -28.77 bps

These estimates walk the visible entry book and a later visible exit book, deducting the authenticated account-specific Bitget taker fee when available, otherwise instrument metadata; missing fees are not assumed to be zero. They are not executable fills and may omit queue position, latency, hidden liquidity, book changes between snapshots and funding. The same signal is evaluated at multiple sizes and horizons, so these rows are correlated and must not be treated as independent trades. A completed simulation is not proof of profitability.

- Ticker-only reference outcomes (separate, not executable): 0

## Strategy breakdown

| Strategy | Outcomes | Positive | Negative | Mean estimated net (bps) |
|---|---:|---:|---:|---:|
| breakdown | 2613 | 561 | 2052 | -39.73 |
| breakout | 3540 | 1070 | 2470 | -29.90 |
| ema_volume | 17565 | 5189 | 12376 | -26.91 |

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
