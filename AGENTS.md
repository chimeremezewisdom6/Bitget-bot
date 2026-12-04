# Repository notes for AI agents

## What this repo is

A read-only Bitget USDT-perpetual research scanner. It never places, amends or
cancels orders, never changes leverage or margin, and never reads a trading key
with write permission. Keep it that way: do not add order, transfer, withdrawal
or position-mutation code.

## Entry points

- `main.py` — single entry point. `start`, `collect`, `ping`, `status`, `stop`.
  `ping` is what the five-minute cron calls; it starts a session if none is live.
- `daily_research.py` — the collector. `collect` appends evidence, `prune`
  trims the logs, `status` prints session state.
- `research_report.py` — builds `daily_research_summary.md` and
  `research_status.json`.
- `autonomous_research_agent.py` — optional LLM agent. It may only edit the
  paths in `EDITABLE_EXACT` and only after `pytest` passes.

## Build and test

```bash
pip install -r requirements.txt
python -m unittest discover -s tests -v
```

`aiohttp` is the only runtime dependency. `validate.yml` compiles every module
and runs the suite on each push and pull request.

## Data retention rule (important)

Every scanner cycle commits the report directory, so each append-only JSONL
must stay far below GitHub's 100 MB per-file push limit. `candles_1m.jsonl`
already broke the build once at 103.91 MB and stopped the scanner for eight
days.

- Add new high-volume logs to `RETENTION_ROWS` in `daily_research.py` so they
  are trimmed each cycle.
- Never commit a raw per-minute archive. Keep a cumulative counter in
  `session.json` instead, the way `candle_records_total` works.
- When a metric is derived from a trimmed log, label it as a retained-window
  metric rather than a lifetime total.

## Credentials

Bitget keys live only in GitHub Actions secrets and are used for signed GET
requests to account endpoints. Never print, log, commit or transmit them, and
never pass them to the autonomous agent.
