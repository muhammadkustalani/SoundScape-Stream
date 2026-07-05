---
name: YouTube data fetching from Replit servers
description: Which YouTube data sources work from Replit server-side vs browser, and the winning strategy.
---

# YouTube Data Fetching on Replit

## The problem
Replit server IPs are blocked or rate-limited by YouTube scraping libraries and alternative frontends.

## What FAILS from Replit server
- `ytsr` / `yt-search` — HTML scraping; blocked
- Invidious public instances (`inv.nadeko.net`, `invidious.privacydev.net`, etc.) — return "Endpoint disabled" or timeout from server IPs
- PipedAPI — either 502 or "has shutdown"
- Invidious from the browser (localhost) — CORS blocked (`no Access-Control-Allow-Origin`)

## What WORKS
- **YouTube's internal `youtubei/v1` API** — works from Replit server. This is YouTube's own web client API used by youtube.com.
  - Endpoint: `POST https://www.youtube.com/youtubei/v1/search?key=AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8`
  - Body: `{ context: { client: { clientName: "WEB", clientVersion: "2.20240101.00.00", hl: "id", gl: "ID" } }, query: "..." }`
  - Required headers: `Content-Type: application/json`, `User-Agent: Mozilla/5.0 ...`, `Origin: https://www.youtube.com`, `X-YouTube-Client-Name: 1`
  - Results path: `contents.twoColumnSearchResultsRenderer.primaryContents.sectionListRenderer.contents[0].itemSectionRenderer.contents[*].videoRenderer`
- **YouTube oEmbed API** — works from server, per-video only, no search capability
- **YouTube thumbnail CDN** (`i.ytimg.com`) — always works from browsers

## Response parsing notes
- `videoRenderer.title.runs[0].text` — title
- `videoRenderer.ownerText.runs[0].text` — channel name  
- `videoRenderer.lengthText.simpleText` — duration (uses `.` not `:`, e.g. "3.51" means 3:51)
- `videoRenderer.viewCountText.simpleText` — view count string
- Thumbnail: construct directly as `https://i.ytimg.com/vi/{videoId}/hqdefault.jpg`

## Trending
- `POST /youtubei/v1/browse` with `{ browseId: "FEtrending", params: "4gINGgt5dG1hX2NoYXJ0cw==" }` for music tab
- If that returns no videos, fall back to search for trending queries
- Static curated list as final fallback

**Why:** Replit server IPs are treated as datacenter traffic and blocked by anti-bot measures on scraping-based YouTube frontends. YouTube's own internal API trusts the API key and User-Agent combination.

**How to apply:** Always proxy YouTube data through the Express backend using `youtubei/v1`. Never fetch from Invidious/Piped directly (neither server-side nor browser-side from localhost).
