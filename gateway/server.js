import http from "node:http";
import { Readable } from "node:stream";

const PORT = Number(process.env.PORT || 10000);
const rawApiUrl = (process.env.SNAGBOX_API_URL || "").trim();
const API_URL = rawApiUrl
  ? new URL(rawApiUrl.includes("://") ? rawApiUrl : `https://${rawApiUrl}`)
  : null;
const FRONTEND_KEY = (process.env.SNAGBOX_FRONTEND_KEY || "").trim();
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGIN || "")
  .split(",").map((value) => value.trim()).filter(Boolean);

const MAX_BODY_BYTES = 1024 * 1024;
const ALLOWED_PATHS = [
  /^\/api\/health$/i,
  /^\/v2\/media\/(?:info|playlist|collection|platforms)$/,
  /^\/v2\/downloads$/,
  /^\/v2\/downloads\/batch$/,
  /^\/v2\/downloads\/[A-Za-z0-9_-]+(?:\/events)?$/,
  /^\/v2\/files\/[A-Za-z0-9_-]+$/,
];

function setCors(req, res) {
  const origin = req.headers.origin;
  if (!origin) return true; // server-to-server / command-line request
  if (!ALLOWED_ORIGINS.includes(origin)) return false;
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept, Range");
  res.setHeader("Access-Control-Expose-Headers", "Content-Disposition, Content-Range, Accept-Ranges");
  res.setHeader("Access-Control-Max-Age", "3600");
  return true;
}

function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(body));
}

async function readBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) throw Object.assign(new Error("Request body too large"), { status: 413 });
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

const server = http.createServer(async (req, res) => {
  if (!setCors(req, res)) return sendJson(res, 403, { error: "Origin not allowed" });
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  const requestUrl = new URL(req.url || "/", "http://gateway.local");
  if (requestUrl.pathname === "/healthz") return sendJson(res, 200, { status: "ok", service: "snagbox-gateway" });

  if (!API_URL || !FRONTEND_KEY) {
    return sendJson(res, 503, { error: "Gateway is not configured. Set SNAGBOX_API_URL and SNAGBOX_FRONTEND_KEY." });
  }

  if (!["GET", "POST", "DELETE"].includes(req.method || "")) {
    return sendJson(res, 405, { error: "Method not allowed" });
  }

  const apiPath = requestUrl.pathname === "/api/health"
    ? "/api/health"
    : requestUrl.pathname.startsWith("/api/")
      ? requestUrl.pathname.slice(4)
      : "";
  if (!apiPath || !ALLOWED_PATHS.some((pattern) => pattern.test(apiPath))) {
    return sendJson(res, 404, { error: "API route not found" });
  }

  const controller = new AbortController();
  req.on("aborted", () => controller.abort());
  res.on("close", () => { if (!res.writableEnded) controller.abort(); });

  try {
    const body = req.method === "POST" ? await readBody(req) : undefined;
    const target = new URL(apiPath + requestUrl.search, API_URL);
    const headers = {
      "X-Frontend-Key": FRONTEND_KEY,
      "Accept": req.headers.accept || "application/json",
    };
    if (req.headers["content-type"]) headers["Content-Type"] = req.headers["content-type"];
    if (req.headers.range) headers["Range"] = req.headers.range;

    const upstream = await fetch(target, {
      method: req.method,
      headers,
      body,
      signal: controller.signal,
      redirect: "manual",
    });

    const forwardHeaders = {};
    for (const name of [
      "content-type", "content-length", "content-disposition", "content-range",
      "accept-ranges", "cache-control", "etag", "last-modified", "retry-after"
    ]) {
      const value = upstream.headers.get(name);
      if (value) forwardHeaders[name] = value;
    }
    if (apiPath.endsWith("/events")) {
      forwardHeaders["cache-control"] = "no-cache, no-transform";
      forwardHeaders["x-accel-buffering"] = "no";
    }
    res.writeHead(upstream.status, forwardHeaders);
    if (!upstream.body) return res.end();
    Readable.fromWeb(upstream.body).pipe(res);
  } catch (error) {
    if (res.headersSent) return res.destroy();
    if (error?.name === "AbortError") return;
    sendJson(res, error?.status || 502, {
      error: error?.status === 413 ? error.message : "Could not reach the Snagbox API",
    });
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Snagbox gateway listening on 0.0.0.0:${PORT}`);
});
