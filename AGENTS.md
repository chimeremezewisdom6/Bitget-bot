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

## Never let model output reach `main` directly

`autonomous-chatgpt-agent.yml` runs on a schedule and reads untrusted web
content, so its output is treated as a proposal, not a change.

- The workflow pushes to `automation/agent-research` and opens a pull request.
- It must never push to `main`; a human merge is the only path to the default
  branch.
- Keep the workflow permissions at `contents: write` plus `pull-requests: write`.
  Do not add `actions`, `packages`, or `write-all`.

## Research schedule watchdog

`cloudflare/research-watchdog` is a Cloudflare Worker with a `*/5` cron and is
the primary scheduler: it dispatches `daily-futures-research.yml` when the last
run started more than four minutes fifteen seconds ago, and never while a run
is queued or in flight. That yields one collection per five-minute slot with no
duplicates. It is deployed only by `deploy-cloudflare-watchdog.yml`.

`research-schedule-watchdog.yml` is the backup: it recovers when the committed
heartbeat is older than eight minutes. The scanner also keeps a `*/5` cron as a
second safety net; GitHub drops most of those events, so it is dense on purpose
and the Worker's active-run guard prevents duplicates.

- Deployed at `https://bitget-research-watchdog.chimeremezewisdom6.workers.dev`;
  `GET /health` runs one watchdog pass and reports `credential`, `action`,
  `elapsed_seconds`, and `target_seconds`.
- The Workers runtime sends no `User-Agent`, and GitHub rejects such requests
  with `403 Request forbidden by administrative rules`. Node adds one
  automatically, so this only fails after deployment. Keep the explicit
  `USER_AGENT` header on every GitHub call.
- Prefer a GitHub App installation token: set repository secrets
  `APP_ID` and `APP_PRIVATE_KEY` (the `GITHUB_` prefixed names still resolve as
  a fallback). The Worker mints a one-hour token from an RS256 JWT and
  refreshes it itself.
- `GITHUB_DISPATCH_TOKEN` is the fallback: a fine-grained PAT limited to
  Actions read/write on this repository.
- Do not deploy the Worker from the Cloudflare dashboard; a second deployment
  path causes the two to overwrite each other.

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

- `prune_reports()` runs at the end of every `collect`. It used to be reachable
  only through the explicit `prune` action, so the caps never applied and
  `trend_ignition.jsonl` reached 98 MB, after which every push was rejected by
  the pre-receive hook and every five-minute cycle failed (2026-12-05, 05:10).
  If retention is ever refactored, keep the call inside the collect path.
- Row caps are not enough on their own: a `trend_ignition.jsonl` row is ~5 KB,
  so 20k rows is ~100 MB. `RETENTION_BYTES` sets the binding budget (12 MB for
  `trend_ignition`, `MAX_LOG_BYTES` 32 MB for the rest) and row caps trim
  within it.
- Add new high-volume logs to `RETENTION_ROWS` in `daily_research.py` so they
  are trimmed each cycle. `movement_mechanics_snapshots.jsonl` is capped there
  because its own 3-day window can reach ~69 MB.
- Never commit a raw per-minute archive. Keep a cumulative counter in
  `session.json` instead, the way `candle_records_total` works.
- When a metric is derived from a trimmed log, label it as a retained-window
  metric rather than a lifetime total.

## Credentials

Bitget keys live only in GitHub Actions secrets and are used for signed GET
requests to account endpoints. Never print, log, commit or transmit them, and
never pass them to the autonomous agent.
