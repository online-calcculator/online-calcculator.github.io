# ChronoAtlas V2 — Vanilla HTML, CSS & JavaScript

A static, browser-first world time and date tools project. No Python, React, Next.js, Node backend or build step is required to run the website.

## Run locally
Because the app loads `data/cities.json` with `fetch`, serve this folder over HTTP rather than opening `index.html` as a `file://` URL. Examples:
- VS Code Live Server
- `npx serve .` (optional local static server)
- Any static hosting provider such as GitHub Pages, Netlify or Cloudflare Pages

## Included tools
- Home page with local clock and popular city clocks
- Multi-city world clock (add/remove curated cities)
- Time-zone converter using browser Intl/IANA zones
- Meeting planner with hourly UTC overlap grid for selected local work hours
- Monthly calendar with optional Nager.Date holiday lookup
- Public holiday search by country/year
- Sunrise/sunset/solar noon/day length via sunrise-sunset.org
- Date difference and add/subtract days
- Stopwatch and countdown timer (browser-tab based)
- Curated cities directory and country directory
- Browser-supported IANA time-zone directory
- Interactive city-marker map using Leaflet + OpenStreetMap tiles
- Time difference calculator
- Compact international calling code reference
- Embeddable clock widget generator + `widget.html`
- About and privacy starter pages

## Important limitations — do not misrepresent these as complete
1. `data/cities.json` is a curated sample of major cities, not a full GeoNames-scale gazetteer.
2. The map plots city markers only. It does not draw official IANA time-zone boundaries.
3. The meeting planner uses hourly UTC cells and a simple same-hours-for-every-city business-hours model. It is not a booking/calendar integration.
4. The local-time-to-UTC converter iterates browser Intl offsets, but cannot distinguish both instances of a repeated local time during autumn DST overlap, and spring-forward nonexistent times require user verification.
5. Holiday and solar tools call third-party services and need internet access. Holiday coverage and API availability are not guaranteed.
6. Stopwatch/countdown run in the active browser tab. Background tab throttling may affect display refresh; elapsed time is recalculated from system timestamps.
7. Area calling codes are a compact starter list, not a complete numbering plan.

## Data and services
- IANA Time Zone Database: https://www.iana.org/time-zones (public-domain tz database; browser/runtime supplies its current data)
- Nager.Date public holiday API: https://date.nager.at/
- Sunrise-Sunset API: https://sunrise-sunset.org/api
- Leaflet: https://leafletjs.com/
- OpenStreetMap tiles: https://www.openstreetmap.org/copyright

## Production work still required
- Replace curated cities with a licensed, maintained global dataset (e.g. GeoNames with required attribution; review the current license and distribution terms).
- Add build-time validation and a documented tzdb/browser support policy.
- Add DST gap/overlap disambiguation for critical scheduling.
- Add official time-zone boundary polygons and a geographic lookup service.
- Expand country dialing codes and public holiday coverage; add source timestamps and verification links.
- Add tests for date-line changes, half-hour/quarter-hour offsets, historical dates, DST transitions, leap years and polar daylight.
- Replace example.com canonical URL and create production sitemap/robots metadata for your actual domain.
- Add privacy/cookie disclosures for hosting, analytics, ads and external APIs before launch.

## SEO note
The included pages are tool pages and directory shells. Do not programmatically index thin or duplicate city/country/time-zone pages. Add unique, verified content and canonical URLs before creating large-scale programmatic SEO pages.
