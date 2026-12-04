"""Exercise provider retry and model fallback against a real local HTTP server."""
import importlib
import json
import os
import threading
import unittest
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

OK_BODY = json.dumps({
    "output_text": json.dumps({"summary": "ok", "report_markdown": "", "changes": []})
})


class StubProvider:
    """Scripted OpenAI-compatible endpoint that records the model of each request."""

    def __init__(self, script):
        self.script = list(script)
        self.requests = []
        outer = self

        class Handler(BaseHTTPRequestHandler):
            def do_POST(self):
                length = int(self.headers.get("Content-Length", 0))
                payload = json.loads(self.rfile.read(length) or b"{}")
                outer.requests.append(payload.get("model"))
                status, headers, body = outer.script.pop(0) if outer.script else (500, {}, "{}")
                self.send_response(status)
                for name, value in headers.items():
                    self.send_header(name, value)
                self.send_header("Content-Type", "application/json")
                self.send_header("Content-Length", str(len(body.encode())))
                self.end_headers()
                self.wfile.write(body.encode())

            def log_message(self, *args):
                pass

        self.server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()

    @property
    def url(self):
        return f"http://127.0.0.1:{self.server.server_address[1]}/v1/responses"

    def close(self):
        self.server.shutdown()
        self.server.server_close()


class PollinationsRetryTest(unittest.TestCase):
    def setUp(self):
        self.saved = {k: os.environ.get(k) for k in (
            "POLLINATIONS_API_URL", "POLLINATIONS_API_KEY", "POLLINATIONS_MAX_ATTEMPTS",
            "POLLINATIONS_MODEL", "POLLINATIONS_MODEL_FALLBACKS",
        )}
        os.environ["POLLINATIONS_API_KEY"] = "test-key"

    def tearDown(self):
        for name, value in self.saved.items():
            if value is None:
                os.environ.pop(name, None)
            else:
                os.environ[name] = value

    def load(self, url, attempts="3", model="model-a", fallbacks=""):
        os.environ["POLLINATIONS_API_URL"] = url
        os.environ["POLLINATIONS_MAX_ATTEMPTS"] = attempts
        os.environ["POLLINATIONS_MODEL"] = model
        os.environ["POLLINATIONS_MODEL_FALLBACKS"] = fallbacks
        module = importlib.import_module("autonomous_research_agent")
        return importlib.reload(module)

    def test_retries_rate_limit_then_succeeds(self):
        stub = StubProvider([(429, {"Retry-After": "0"}, "{}"), (200, {}, OK_BODY)])
        self.addCleanup(stub.close)
        module = self.load(stub.url)
        self.assertEqual(module.call_model("context")["summary"], "ok")
        self.assertEqual(stub.requests, ["model-a", "model-a"])

    def test_auth_error_is_not_retried(self):
        stub = StubProvider([(401, {}, '{"error":"bad key"}')])
        self.addCleanup(stub.close)
        module = self.load(stub.url)
        with self.assertRaises(module.ProviderError) as caught:
            module.call_model("context")
        self.assertEqual(caught.exception.status, 401)
        self.assertEqual(len(stub.requests), 1)

    def test_exhausted_retries_raise(self):
        stub = StubProvider([(503, {"Retry-After": "0"}, "{}"), (503, {"Retry-After": "0"}, "{}")])
        self.addCleanup(stub.close)
        module = self.load(stub.url, attempts="2")
        with self.assertRaises(module.ProviderError):
            module.call_model("context")
        self.assertEqual(len(stub.requests), 2)

    def test_falls_back_to_second_model_after_exhaustion(self):
        stub = StubProvider([
            (429, {"Retry-After": "0"}, "{}"),
            (429, {"Retry-After": "0"}, "{}"),
            (200, {}, OK_BODY),
        ])
        self.addCleanup(stub.close)
        module = self.load(stub.url, attempts="2", model="model-a", fallbacks="model-b")
        self.assertEqual(module.call_model("context")["summary"], "ok")
        self.assertEqual(stub.requests, ["model-a", "model-a", "model-b"])


if __name__ == "__main__":
    unittest.main()
