# Snagbox gateway

This Node gateway is bundled into the same SnapDeploy container as the NestJS API.
It listens on the platform-provided `PORT`, forwards approved frontend requests to
`http://127.0.0.1:3001`, and adds the server-side `X-Frontend-Key` secret.

See `SNAPDEPLOY_DEPLOYMENT.md` for the required environment variables.
