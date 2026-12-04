const OWNER = "chimeremezewisdom6";
const REPO = "Bitget-bot";
const WORKFLOW = "daily-futures-research.yml";
const MAX_AGE_MS = 9 * 60 * 1000;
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
    "X-GitHub-Api-Version": "2022-11-28"
  };
  const listed = await fetch("https://api.github.com/app/installations", { headers });
  if (!listed.ok) throw new Error(`GitHub App installations ${listed.status}`);
  const installations = await listed.json();
  const installation =
    installations.find(item => item.account && item.account.login === OWNER) || installations[0];
  if (!installation) throw new Error("GitHub App is not installed on the repository owner");

  const created = await fetch(
    `https://api.github.com/app/installations/${installation.id}/access_tokens`,
    { method: "POST", headers }
  );
  if (!created.ok) throw new Error(`GitHub App token ${created.status}`);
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
      ...(options.headers || {})
    }
  });
  const body = await response.text();
  if (!response.ok) throw new Error(`GitHub API ${response.status}: ${body.slice(0, 500)}`);
  return body ? JSON.parse(body) : {};
}

async function watchdog(env, scheduledTime) {
  const data = await github(`actions/workflows/${WORKFLOW}/runs?per_page=20`, env);
  const runs = data.workflow_runs || [];
  const active = runs.filter(run =>
    ["queued", "in_progress", "waiting", "requested"].includes(run.status)
  );

  if (active.length) {
    return { action: "skip_active_run", active_runs: active.length };
  }

  const latestCompleted = runs
    .filter(run => run.status === "completed")
    .sort((a, b) => Date.parse(b.updated_at || b.run_started_at || b.created_at) -
                    Date.parse(a.updated_at || a.run_started_at || a.created_at))[0];

  const latestMs = latestCompleted
    ? Date.parse(latestCompleted.updated_at || latestCompleted.run_started_at || latestCompleted.created_at)
    : 0;
  const ageMs = latestMs ? Date.now() - latestMs : Number.POSITIVE_INFINITY;
  const latestSucceeded = latestCompleted && latestCompleted.conclusion === "success";

  if (latestSucceeded && ageMs < MAX_AGE_MS) {
    return {
      action: "healthy",
      latest_success_utc: new Date(latestMs).toISOString(),
      age_seconds: Math.round(ageMs / 1000)
    };
  }

  await github(`actions/workflows/${WORKFLOW}/dispatches`, env, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ref: "main",
      inputs: { action: "collect" }
    })
  });

  return {
    action: "recovery_dispatched",
    latest_success_utc: latestMs ? new Date(latestMs).toISOString() : null,
    age_seconds: Number.isFinite(ageMs) ? Math.round(ageMs / 1000) : null,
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
