# Snagbox — Render deployment package

This repository contains the Snagbox NestJS API plus a small credential-hiding gateway for your static GitHub Pages frontend.

## Your current frontend origin

`https://online-calcculator.github.io`

That is a GitHub Pages site URL, **not a custom domain you can attach to the Render API**. Keep it as the allowed browser origin. Render will issue separate service URLs ending in `onrender.com`.

## Deploy both services

1. Upload this repository to a GitHub repository you control. Do **not** upload `.env`, cookies, API keys, or passwords. The supplied `.gitignore` excludes `.env`; `.env` from the ZIP has been removed from this prepared package.
2. In Render, choose **New → Blueprint** and connect this GitHub repository. Render reads `render.yaml`.
3. The Blueprint creates:
   - `online-calcculator-snagbox-api` — Docker/NestJS API with yt-dlp and FFmpeg.
   - `online-calcculator-snagbox-gateway` — public browser gateway; the secret stays server-side.
   - `online-calcculator-snagbox-db` — PostgreSQL database.
4. Render will ask for two unsynced secret values. Generate a long random secret (at least 32 random bytes) and enter the **same value** for:
   - API service: `FRONTEND_SECRET`
   - Gateway service: `SNAGBOX_FRONTEND_KEY`
   These values must match exactly. Do not put either secret in GitHub Pages JavaScript.
5. Wait for both services to deploy. Check:
   - API liveness: `https://online-calcculator-snagbox-api.onrender.com/api/health`
   - Detailed API health: `https://online-calcculator-snagbox-api.onrender.com/v2/health`
   - Gateway: `https://online-calcculator-snagbox-gateway.onrender.com/healthz`
6. In the GitHub Pages frontend JavaScript, set the API base URL to:
   `https://online-calcculator-snagbox-gateway.onrender.com/api`
   All API calls should use that base URL, e.g. `/v2/media/info` becomes `https://online-calcculator-snagbox-gateway.onrender.com/api/v2/media/info`.
   Do not call the API service directly from the browser and do not add the secret to frontend code.

## Important free-tier limitations

- Render free web services sleep after 15 minutes without inbound traffic and can take about a minute to wake up.
- Free Render Postgres expires after 30 days. This is suitable for a trial, not durable production storage.
- Free web services have ephemeral filesystems. With `STORAGE_DRIVER=local`, finished downloads and signed file links can disappear after a restart, redeploy, or spin-down.
- The API and gateway are separate free services. They may both sleep; first request can be slow.
- Render free instances are not suitable for sustained heavy download traffic. The configuration starts with one concurrent job to reduce memory pressure.
- For stable production use, move the database to a durable paid/external PostgreSQL plan and set `STORAGE_DRIVER=r2` with a persistent S3-compatible bucket (for example Cloudflare R2). Do not assume a free Render disk exists; free web services do not support persistent disks.

## Security defaults

- `AUTH_DISABLED=false`; public browser requests are authenticated by the gateway's server-side `X-Frontend-Key`.
- CORS is restricted to `https://online-calcculator.github.io`.
- The gateway only forwards the required Snagbox API routes and limits request bodies.
- `SWAGGER_ENABLED=false` on the public API.
- Never commit `.env`, cookies.txt, `COOKIES_B64`, or any generated secrets. If a secret was previously committed or shared, rotate it.

## Legal / platform note

Use the service only for media you own or are authorized to download. Public URLs can still fail because platform access, regional restrictions, authentication, and extractor support change. No deployment can guarantee every video URL will work.

## What was changed in this package

- Removed the uploaded `.env` file so credentials are not copied into the deployment repository.
- Added a Render Blueprint for API, gateway, and PostgreSQL.
- Added a CORS-restricted gateway that hides the frontend shared secret and proxies SSE and signed file downloads.
- Configured the API to bind to `0.0.0.0`.
- Added conservative free-tier concurrency and request limits.

This package has not been deployed to your Render account and has not been end-to-end tested against a live platform URL. Render account connection, secret entry, deployment, and a real test download are still required.
