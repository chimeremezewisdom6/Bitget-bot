const OWNER = "chimeremezewisdom6";
const REPO = "Bitget-bot";
const WORKFLOW = "daily-futures-research.yml";

// A collection every five minutes. The cron fires at :00, :05, :10 and so on,
// so the elapsed time since the previous start is a whole multiple of the
// interval; the slack absorbs scheduler jitter without doubling the rate.
const TARGET_INTERVAL_MS = 5 * 60 * 1000;
const SCHEDULE_SLACK_MS = 45 * 1000;
// Never dispatch twice inside a minute, even if the cron fires irregularly.
const MIN_GAP_MS = 60 * 1000;
const ACTIVE_STATUSES = ["queued", "in_progress", "waiting", "requested", "pending"];
// The Workers runtime sends no User-Agent, and GitHub rejects requests without
// one as "forbidden by administrative rules".
const USER_AGENT = "bitget-research-watchdog/1.0";
const REFRESH_MARGIN_MS = 5 * 60 * 1000;

// Installation tokens last one hour; keep one per isolate and refresh early.
let credential = { token: null, expiresAt: 0, mode: null };

function base64url(value) {
  const bytes = value instanceof Uint8Array ? value : new TextEncoder().encode(value);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function pemToDer(pem) {
  const body = pem
    .replace(/-----BEGIN [^-]+-----/g, "")
    .replace(/-----END [^-]+-----/g, "")
    .replace(/\s+/g, "");
  const binary = atob(body);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

// GitHub accepts a JWT signed with the App private key, valid for at most ten
// minutes, as the credential for minting a short-lived installation token.
async function appJwt(env) {
  const now = Math.floor(Date.now() / 1000);
  const header = base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64url(JSON.stringify({ iat: now - 60, exp: now + 540, iss: env.GH_APP_ID }));
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemToDer(env.GH_APP_PRIVATE_KEY),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    new TextEncoder().encode(`${header}.${payload}`)
  );
  return `${header}.${payload}.${base64url(new Uint8Array(signature))}`;
}

async function installationToken(env) {
  const jwt = await appJwt(env);
  const headers = {
    Accept: "application/vnd.github+json",
    Authorization: `Bearer ${jwt}`,
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": USER_AGENT
  };
  const listed = await fetch("https://api.github.com/app/installations", { headers });
  if (!listed.ok) {
    const detail = (await listed.text()).slice(0, 300);
    throw new Error(`GitHub App installations ${listed.status}: ${detail}`);
  }
  const installations = await listed.json();
  const installation =
    installations.find(item => item.account && item.account.login === OWNER) || installations[0];
  if (!installation) {
    throw new Error(
      "GitHub App has no installations: install it on the repository owner and grant Actions read/write"
    );
  }

  const created = await fetch(
    `https://api.github.com/app/installations/${installation.id}/access_tokens`,
    { method: "POST", headers }
  );
  if (!created.ok) {
    const detail = (await created.text()).slice(0, 300);
    throw new Error(`GitHub App token ${created.status}: ${detail}`);
  }
  const body = await created.json();
  return { token: body.token, expiresAt: Date.parse(body.expires_at) };
}

async function githubCredential(env) {
  if (credential.token && Date.now() < credential.expiresAt - REFRESH_MARGIN_MS) return credential;

  if (env.GH_APP_ID && env.GH_APP_PRIVATE_KEY) {
    const issued = await installationToken(env);
    credential = { token: issued.token, expiresAt: issued.expiresAt, mode: "app" };
  } else if (env.GH_TOKEN) {
    credential = { token: env.GH_TOKEN, expiresAt: Number.MAX_SAFE_INTEGER, mode: "token" };
  } else {
    throw new Error(
      "Missing GitHub credential: set the GH_APP_ID and GH_APP_PRIVATE_KEY worker secrets, or GH_TOKEN"
    );
  }
  return credential;
}

async function github(path, env, options = {}) {
  const auth = await githubCredential(env);
  const response = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/${path}`, {
    ...options,
    headers: {
      "Accept": "application/vnd.github+json",
      "Authorization": `Bearer ${auth.token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": USER_AGENT,
      ...(options.headers || {})
    }
  });
  const body = await response.text();
  if (!response.ok) throw new Error(`GitHub API ${response.status}: ${body.slice(0, 500)}`);
  return body ? JSON.parse(body) : {};
}

function startedAt(run) {
  return Date.parse(run.run_started_at || run.created_at || run.updated_at);
}

async function watchdog(env, scheduledTime) {
  const data = await github(`actions/workflows/${WORKFLOW}/runs?per_page=20`, env);
  const runs = data.workflow_runs || [];

  // An in-flight run means the collection is already happening; a second
  // dispatch would only queue behind it and double the commit rate.
  const active = runs.filter(run => ACTIVE_STATUSES.includes(run.status));
  if (active.length) {
    return { action: "skip_active_run", active_runs: active.length };
  }

  const latest = runs.slice().sort((a, b) => startedAt(b) - startedAt(a))[0];
  const elapsedMs = latest ? Date.now() - startedAt(latest) : Number.POSITIVE_INFINITY;
  const elapsed = Number.isFinite(elapsedMs) ? Math.round(elapsedMs / 1000) : null;

  if (latest && latest.status === "completed" && latest.conclusion === "success" &&
      elapsedMs < TARGET_INTERVAL_MS - SCHEDULE_SLACK_MS) {
    return {
      action: "healthy",
      latest_started_utc: new Date(startedAt(latest)).toISOString(),
      elapsed_seconds: elapsed,
      target_seconds: TARGET_INTERVAL_MS / 1000
    };
  }

  if (elapsedMs < MIN_GAP_MS) {
    return { action: "skip_recent_run", elapsed_seconds: elapsed };
  }

  await github(`actions/workflows/${WORKFLOW}/dispatches`, env, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ref: "main", inputs: { action: "collect" } })
  });

  return {
    action: latest ? "dispatched" : "dispatched_no_history",
    latest_started_utc: latest ? new Date(startedAt(latest)).toISOString() : null,
    elapsed_seconds: elapsed,
    scheduled_time: scheduledTime || null
  };
}

export default {
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(
      watchdog(env, new Date(controller.scheduledTime).toISOString())
        .then(result => console.log(JSON.stringify({ watchdog: result })))
        .catch(error => console.error("Research watchdog failed:", error.message))
    );
  },

  async fetch(request, env) {
    if (request.method !== "GET") {
      return new Response("Method not allowed", { status: 405 });
    }
    const url = new URL(request.url);
    if (url.pathname !== "/health") {
      return Response.json({ service: "bitget-research-watchdog", status: "online" });
    }
    try {
      const result = await watchdog(env, "manual-health-check");
      const auth = await githubCredential(env);
      return Response.json({
        service: "bitget-research-watchdog",
        status: "ok",
        credential: auth.mode,
        ...result
      });
    } catch (error) {
      return Response.json(
        { service: "bitget-research-watchdog", status: "error", message: error.message },
        { status: 500 }
      );
    }
  }
};
