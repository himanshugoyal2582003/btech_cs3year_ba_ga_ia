# 02. Local Setup & Environment Configuration

This guide covers everything required to run both the backend API and the Next.js frontend locally.

## Prerequisites

- **Node.js** (v18+ recommended for native `fetch` used by the Brevo mailer, Gemini client, and Telegram bot)
- **npm**
- **MongoDB** (local `mongodb://127.0.0.1:27017/angaar_labs` or a MongoDB Atlas connection URI)

## 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env` with your local configuration, then seed the database and start the dev server:

```bash
npm run seed   # Seeds admin user, 7 portfolio projects, and 2 sample enquiries
npm run dev    # Runs nodemon src/server.js on http://localhost:5000/api/v1
```

### Available Backend Scripts (`backend/package.json`)

| Script | Command | Purpose |
| --- | --- | --- |
| `start` | `node src/server.js` | Run production API server |
| `dev` | `nodemon src/server.js` | Run API server with auto-reload |
| `seed` | `node src/seed/seed.js` | Populate admin account, sample projects, and sample enquiries |

### Backend Environment Variables (`backend/.env.example`)

| Variable | Default / Example | Required | Description |
| --- | --- | --- | --- |
| `PORT` | `5000` | No | HTTP port for the Express server |
| `NODE_ENV` | `development` | No | Runtime mode (`development` or `production`) |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/angaar_labs` (fallback in `db.js`) | Recommended | MongoDB connection string |
| `JWT_SECRET` | `dev-angaar-secret-change-me` (dev fallback) | Yes in prod | Secret key used to sign/verify JWT tokens |
| `JWT_EXPIRES_IN` | `7d` | No | Token lifetime passed to `jsonwebtoken` |
| `CORS_ORIGIN` | `http://localhost:3000` | No | Comma-separated list of allowed frontend origins |
| `BREVO_API_KEY` | — | Optional | Brevo transactional email API key; logs to console if omitted |
| `BREVO_FROM_NAME` | `The Angaar Labs` | No | Sender display name for Brevo emails |
| `BREVO_FROM_EMAIL` | — | Optional | Verified Brevo sender email address |
| `STUDIO_EMAIL` | `hello@theangaarlabs.com` | No | Recipient email for incoming enquiry alerts |
| `GEMINI_API_KEY` | — | Optional | Google Gemini API key for AI Concierge (`gemini-2.5-flash`); activates fallback responses if missing |
| `TELEGRAM_BOT_TOKEN` | — | Optional | BotFather token (`<bot_id>:<secret>`); bot polling is disabled when unset |

> Note: `backend/src/bot/telegramBot.js` also checks `process.env.Telegram_bot` as a fallback env var name for `TELEGRAM_BOT_TOKEN`.

## 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev    # Starts Next.js dev server at http://localhost:3000
```

### Available Frontend Scripts (`frontend/package.json`)

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `next dev` | Start local development server |
| `build` | `next build` | Build production bundle |
| `start` | `next start` | Serve built production app |
| `lint` | `next lint` | Run ESLint checks |

### Frontend Environment Variables (`frontend/.env.example`)

| Variable | Default | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:5000/api/v1` | Base URL of the backend API (must include `/api/v1`) |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical base URL used by `robots.ts` and `sitemap.ts` |

## 3. Verifying Local Setup

1. Health check: `GET http://localhost:5000/api/v1/health` returns `{ "success": true, "data": { "status": "ok", "service": "angaar-labs-api", ... } }`.
2. Open `http://localhost:3000` to view the home page and featured projects.
3. Visit `http://localhost:3000/admin` and sign in with the seeded admin credentials (`admin@demo.com` / `Admin@123`).
