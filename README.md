# Landing Analyzer Pro

Full-stack landing page inspector: **Puppeteer** captures the live DOM (no CORS limits), **Express** exposes `POST /analyze`, and a **React + Vite** dashboard surfaces CTAs, scripts, and tracker heuristics.

## Requirements

- Node.js 18+
- npm 7+ (workspaces)

## Install

From the project root:

```bash
cd landing-analyzer-pro
npm install
```

This installs root tooling plus `server` and `client` workspace dependencies (including Puppeteer’s Chromium download).

## Run (development)

```bash
npm run dev
```

- **API:** [http://localhost:3001](http://localhost:3001) — `POST /analyze` with body `{ "url": "https://..." }`
- **UI:** [http://localhost:5173](http://localhost:5173) — Vite proxies `/api/*` to the API

Health check: `GET http://localhost:3001/health`

## Production build (client only)

```bash
npm run build
```

Static files are emitted to `client/dist`. Serve them behind any static host and point API calls to your deployed server, or use a single-origin reverse proxy.

## Environment

| Variable         | Default | Description                |
|------------------|---------|----------------------------|
| `PORT`           | `3001`  | API port                   |
| `NAV_TIMEOUT_MS` | `60000` | Puppeteer navigation timeout |

## API contract

**Request:** `POST /analyze`  
`Content-Type: application/json`  
Body: `{ "url": "https://example.com" }`

**Success:** `200` — `{ ok: true, url, ctas, scripts, trackers, meta }`

**Errors:** `400` (bad URL), `502` / `504` (fetch or timeout)
