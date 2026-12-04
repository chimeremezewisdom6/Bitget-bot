"""Guard the retention rule that keeps every committed log below GitHub's limit."""
import importlib
import json
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class RetentionTest(unittest.TestCase):
    def setUp(self):
        self.module = importlib.import_module("daily_research")
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.saved_root = self.module.R
        self.module.R = self.root
        self.addCleanup(setattr, self.module, "R", self.saved_root)

    def write_rows(self, name, count):
        path = self.root / name
        path.write_text("".join(json.dumps({"i": i}) + "\n" for i in range(count)), encoding="utf-8")
        return path

    def test_every_configured_log_is_trimmed_to_its_cap(self):
        for name, cap in self.module.RETENTION_ROWS.items():
            with self.subTest(log=name):
                path = self.write_rows(name, cap + 7)
                self.module.prune_reports()
                rows = path.read_text().splitlines()
                self.assertEqual(len(rows), cap)
                # the newest row must survive, the oldest must be dropped
                self.assertEqual(json.loads(rows[-1])["i"], cap + 6)
                self.assertEqual(json.loads(rows[0])["i"], 7)

    def test_logs_below_the_cap_are_untouched(self):
        path = self.write_rows("trend_ignition.jsonl", 3)
        before = path.read_text()
        self.module.prune_reports()
        self.assertEqual(path.read_text(), before)

    def test_missing_logs_do_not_fail_the_cycle(self):
        self.assertEqual(list(self.root.iterdir()), [])
        self.module.prune_reports()
        self.assertEqual(list(self.root.iterdir()), [])

    def test_candle_archive_is_not_committed(self):
        ignored = (ROOT / ".gitignore").read_text(encoding="utf-8").splitlines()
        self.assertIn("reports/daily_research/candles_1m.jsonl", ignored)

    def test_session_carries_the_candle_total(self):
        session = self.root / "session.json"
        session.write_text(json.dumps({"candle_records_total": 1234}), encoding="utf-8")
        report = importlib.import_module("research_report")
        report.build_report(self.root)
        status = json.loads((self.root / "research_status.json").read_text(encoding="utf-8"))
        self.assertEqual(status["coverage"]["one_minute_candle_records"], 1234)


if __name__ == "__main__":
    unittest.main()
