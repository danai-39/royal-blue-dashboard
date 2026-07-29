# Royal Blue Workspace

Next.js frontend for the Thai fabric shop. Talks to **royal-blue-api** (Mongo + auth live there).

## Setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

UI: **http://localhost:3000**  
API must be running: **http://localhost:4000**

## Architecture

- Auth: browser → `/api/auth/*` (Next rewrite) → royal-blue-api Better Auth
- Data: server actions → `API_URL` REST (`/api/fabrics`, `/api/sales`, …)

## Run both

```bash
# Terminal 1
cd ../royal-blue-api && npm run dev

# Terminal 2
cd ../royal-blue-workspace && npm run dev
```
