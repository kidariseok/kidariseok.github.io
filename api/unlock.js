const crypto = require("node:crypto");

const ALLOWED_ORIGINS = new Set([
  "https://jinseok-portfolio.vercel.app",
  "https://kidariseok.github.io",
  "http://localhost:8000",
  "http://127.0.0.1:8000",
  "http://localhost:3000",
  "http://127.0.0.1:3000"
]);

// Best-effort per-instance brute-force throttle
const attempts = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILS = 15;

function setCors(req, res) {
  const origin = req.headers.origin || "";
  if (ALLOWED_ORIGINS.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Cache-Control", "no-store");
}

function clientKey(req) {
  const fwd = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return fwd || req.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec) return false;
  if (now > rec.resetAt) {
    attempts.delete(ip);
    return false;
  }
  return rec.fails >= MAX_FAILS;
}

function recordFail(ip) {
  const now = Date.now();
  const rec = attempts.get(ip);
  if (!rec || now > rec.resetAt) {
    attempts.set(ip, { fails: 1, resetAt: now + WINDOW_MS });
  } else {
    rec.fails += 1;
  }
}

function sha256(str) {
  return crypto.createHash("sha256").update(String(str), "utf8").digest();
}

function matchesAnyPin(input, allowedList) {
  const a = sha256(input);
  let matched = false;
  for (const candidate of allowedList) {
    const b = sha256(candidate);
    if (crypto.timingSafeEqual(a, b)) matched = true;
  }
  return matched;
}

function readAllowedPins() {
  const raw = process.env.PORTFOLIO_RECRUITER_PINS || process.env.PORTFOLIO_RECRUITER_PIN || "";
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function readPrivatePayload() {
  if (process.env.PORTFOLIO_PRIVATE_PAYLOAD_B64) {
    const decoded = Buffer.from(process.env.PORTFOLIO_PRIVATE_PAYLOAD_B64, "base64").toString("utf8");
    return JSON.parse(decoded);
  }
  if (process.env.PORTFOLIO_PRIVATE_PAYLOAD) {
    return JSON.parse(process.env.PORTFOLIO_PRIVATE_PAYLOAD);
  }
  return null;
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  return raw ? JSON.parse(raw) : {};
}

module.exports = async function handler(req, res) {
  setCors(req, res);

  if (req.method === "OPTIONS") {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: false, error: "method_not_allowed" }));
    return;
  }

  const ip = clientKey(req);
  if (isRateLimited(ip)) {
    res.statusCode = 429;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: false, error: "too_many_attempts" }));
    return;
  }

  const pins = readAllowedPins();
  let payload = null;
  try {
    payload = readPrivatePayload();
  } catch {
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: false, error: "invalid_server_payload" }));
    return;
  }

  if (!pins.length || !payload) {
    res.statusCode = 503;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: false, error: "not_configured" }));
    return;
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    res.statusCode = 400;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: false, error: "invalid_json" }));
    return;
  }

  const pin = typeof body?.pin === "string" ? body.pin.trim() : "";
  if (!pin || pin.length > 64 || !matchesAnyPin(pin, pins)) {
    recordFail(ip);
    res.statusCode = 401;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ ok: false, error: "invalid_pin" }));
    return;
  }

  attempts.delete(ip);
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify({ ok: true, payload }));
}
