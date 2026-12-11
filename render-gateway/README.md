# Snagbox Render Gateway

A small server-side proxy for a static frontend on GitHub Pages. It keeps `SNAGBOX_FRONTEND_KEY` on the server and never exposes it to browser JavaScript.

Browser API base URL: `https://online-calcculator-snagbox-gateway.onrender.com/api`

The proxy permits only the Snagbox media, download, event-stream, and signed-file endpoints. Set the exact GitHub Pages origin in `ALLOWED_ORIGIN`.
