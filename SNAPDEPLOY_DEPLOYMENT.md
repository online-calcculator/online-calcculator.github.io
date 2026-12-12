# Snagbox on SnapDeploy (single-container layout)

This package is adapted for SnapDeploy's free Small container. One container runs
the private NestJS API and the public gateway together, so internal requests do not
need to wake a second sleeping service. PostgreSQL must be external; the container
filesystem is ephemeral.

## 1. Create an external PostgreSQL database

Create a PostgreSQL database (Neon is one option). Copy its PostgreSQL connection
string and store it in SnapDeploy as `DATABASE_URL`. Use the direct PostgreSQL
endpoint for the initial Prisma migration. SnapDeploy permits outbound TCP to the
standard PostgreSQL port 5432. Never commit this URL or any password to GitHub.

## 2. Deploy this repository

1. Push this folder to a GitHub repository.
2. In SnapDeploy choose **+ Deploy → GitHub repository**.
3. Select the repository and branch; the root directory is the repository root.
4. SnapDeploy should detect the existing Dockerfile. Keep the Small/free size for
   the initial smoke test.
5. Add the runtime variables below before deploying.

## 3. Required environment variables

Set these in SnapDeploy's container environment settings (not in the repository):

| Variable | Value |
|---|---|
| `NODE_ENV` | `production` |
| `DATABASE_URL` | Your external PostgreSQL connection URL |
| `ALLOWED_ORIGIN` | `https://online-calcculator.github.io` |
| `ALLOWED_ORIGINS` | `https://online-calcculator.github.io` |
| `FRONTEND_SECRET` | A new random secret (at least 32 bytes) |
| `SNAGBOX_FRONTEND_KEY` | The exact same value as `FRONTEND_SECRET` |
| `SNAGBOX_API_URL` | `http://127.0.0.1:3001` |
| `API_INTERNAL_PORT` | `3001` |
| `BETTER_AUTH_SECRET` | A separate new random secret |
| `BETTER_AUTH_URL` | `https://online-calcculator.github.io` |
| `AUTH_DISABLED` | `false` |
| `SWAGGER_ENABLED` | `false` |
| `MAX_CONCURRENT_JOBS` | `1` |
| `YTDLP_CONCURRENT_FRAGMENTS` | `1` |
| `MAX_DURATION_SECONDS` | `900` |
| `STORAGE_DRIVER` | `local` (temporary testing only) |
| `LOG_LEVEL` | `info` |

`PORT` is owned by SnapDeploy. Do not set or override it. The gateway reads that
platform-provided value; the internal API stays on port 3001.

If the live frontend uses a different origin, replace both `ALLOWED_ORIGIN` and
`ALLOWED_ORIGINS` with that exact origin, without a trailing slash.

## 4. Frontend API base URL

Use the SnapDeploy-assigned HTTPS container URL with `/api` appended as the API base,
for example `https://YOUR-CONTAINER.containers.snapdeploy.app/api`. The exact hostname
is shown by SnapDeploy after the first successful deploy. Do not put either secret
in frontend JavaScript, HTML, or GitHub Pages files.

## 5. Important free-tier limits

- SnapDeploy free tier has 100 container-hours per account per month, shared by all
  containers, with a 512 MB / 0.25 vCPU Small container.
- The free container sleeps after about 15 minutes idle and may take about 60–90
  seconds to wake. A first browser request can therefore be slow.
- The filesystem is wiped on restart, wake, and redeploy. `STORAGE_DRIVER=local` is
  only for a quick test; generated downloads and their links will not survive a restart.
- SnapDeploy does not include a free managed database. Keep PostgreSQL external.
- Custom domains and WebSockets require Always-On. Use the SnapDeploy-assigned
  `containers.snapdeploy.app` hostname on the free tier.
- 512 MB RAM is tight for yt-dlp/FFmpeg. This is a smoke-test configuration, not a
  guarantee of reliable large-video conversions or production traffic.

## 6. Persistent downloads

For links that must survive restarts and redeploys, configure Cloudflare R2 (or another
S3-compatible object store) and set `STORAGE_DRIVER=r2`, `R2_ACCOUNT_ID`,
`R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, and optionally `R2_ENDPOINT`.
Keep all credentials in SnapDeploy's secret environment variables.

## 7. Test after deployment

1. Open `https://YOUR-CONTAINER.containers.snapdeploy.app/healthz` and expect a gateway
   health response.
2. Open `https://YOUR-CONTAINER.containers.snapdeploy.app/api/health` and expect the
   NestJS liveness JSON response.
3. Test a supported public URL from the frontend.
4. Check SnapDeploy runtime logs for database migration, database connection, gateway
   startup, and any yt-dlp/FFmpeg errors.

This package has not been deployed to a live SnapDeploy account. A successful container
build and live end-to-end video download still need to be verified in your account.
