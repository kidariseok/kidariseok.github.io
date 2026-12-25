#!/usr/bin/env node
/**
 * Local dev server that serves static portfolio files AND mounts /api/unlock.
 * Reads .env.local (if present) and falls back to private/recruiter-payload.local.json
 * when PORTFOLIO_LOCAL_TEST_PIN is set in the environment.
 */
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const unlockHandler = require("../api/unlock.js");

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = Number(process.env.PORT || 8000);

// Load .env.local if present
const envFile = path.join(ROOT, ".env.local");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

// Convenience for local testing with private/recruiter-payload.local.json
const localPayloadPath = path.join(ROOT, "private", "recruiter-payload.local.json");
if (!process.env.PORTFOLIO_PRIVATE_PAYLOAD_B64 && !process.env.PORTFOLIO_PRIVATE_PAYLOAD && fs.existsSync(localPayloadPath)) {
  process.env.PORTFOLIO_PRIVATE_PAYLOAD = fs.readFileSync(localPayloadPath, "utf8");
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".mp4": "video/mp4",
  ".pdf": "application/pdf",
  ".ico": "image/x-icon"
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://127.0.0.1:${PORT}`);
  if (url.pathname === "/api/unlock") {
    await unlockHandler(req, res);
    return;
  }

  const rel = decodeURIComponent(url.pathname === "/" ? "/index.html" : url.pathname);
  const safePath = path.normalize(path.join(ROOT, rel));
  if (!safePath.startsWith(ROOT) || !fs.existsSync(safePath) || fs.statSync(safePath).isDirectory()) {
    res.statusCode = 404;
    res.end("Not found");
    return;
  }
  // Never serve private/ or .env files over HTTP
  const relFromRoot = path.relative(ROOT, safePath);
  if (relFromRoot.startsWith("private") || relFromRoot.startsWith(".env") || relFromRoot.startsWith(".git")) {
    res.statusCode = 403;
    res.end("Forbidden");
    return;
  }

  const ext = path.extname(safePath).toLowerCase();
  res.setHeader("Content-Type", MIME[ext] || "application/octet-stream");
  fs.createReadStream(safePath).pipe(res);
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Portfolio dev server running at http://127.0.0.1:${PORT}`);
});
