# 01. Overview & Architecture

**The Angaar Labs Website (PS 15)** is a full-stack web studio platform, portfolio showcase, lead-capture system, AI concierge, and Admin CMS built for **The Angaar Labs**.

## High-Level Architecture

The repository is organized as two decoupled applications communicating over a versioned REST API (`/api/v1`):

```text
btech_cs3year_ba_ga_ia/
├── backend/                 # Express.js + Mongoose + Zod + JWT + Gemini + Telegram Bot
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── app.js           # Express middleware, CORS, Helmet, route mounting, 404 & error handler
│       ├── server.js        # Entry point: connects MongoDB, starts HTTP server & Telegram bot
│       ├── bot/             # Telegram polling bot integration
│       ├── config/          # Database connection (Mongoose)
│       ├── middlewares/     # JWT auth, role guard, Zod validation, global error handler
│       ├── models/          # Mongoose schemas: User, Project, Enquiry, Newsletter
│       ├── routes/          # REST endpoints under /api/v1/*
│       ├── seed/            # Idempotent DB seeder (admin user, sample projects & enquiries)
│       ├── services/        # Angaar AI Concierge (Gemini 2.5 Flash + tool calling + fallback)
│       └── utils/           # Response helpers (AppError, sendSuccess) & Brevo mailer
└── frontend/                # Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS
    ├── .env.example
    ├── next.config.ts
    ├── tailwind.config.ts
    └── src/
        ├── app/             # App Router pages, layout, global styles, robots.ts, sitemap.ts
        ├── components/      # Layout, Hero, sections, contact, work grid, and UI primitives
        ├── content/         # Studio copy & offline fallback portfolio dataset
        └── lib/             # Typed API client with fallback handling, shared TS types, cn helper
```

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | Next.js `15.1.7` (App Router), React `19.0.0`, TypeScript `5.7.3`, Tailwind CSS `3.4.17`, Framer Motion `12.4.7`, Lucide React `0.475.0`, Zod `3.24.2`, `clsx`, `tailwind-merge` |
| **Backend** | Node.js, Express `4.21.2`, Mongoose `8.10.1`, Zod `3.24.2`, `jsonwebtoken` `9.0.2`, `bcryptjs` `2.4.3`, Helmet `8.0.0`, CORS `2.8.5`, `express-rate-limit` `7.5.0`, `dotenv` `16.4.7` |
| **Database** | MongoDB (local instance or MongoDB Atlas) |
| **AI & Messaging** | Google Gemini API (`gemini-2.5-flash` via `fetch`), Telegram Bot API (long polling), Brevo Transactional Email API (`v3/smtp/email`) |

## Core System Flows

1. **Public Portfolio & Case Studies**:
   - Next.js server components (`src/app/page.tsx`, `src/app/work/page.tsx`, `src/app/work/[slug]/page.tsx`) fetch projects from `GET /api/v1/projects` and `GET /api/v1/projects/:slug` via `frontend/src/lib/api.ts`.
   - If the backend API or MongoDB is unreachable, `fetchProjects` and `fetchProjectBySlug` gracefully fall back to `FALLBACK_PROJECTS` in `frontend/src/content/studioData.ts`.
2. **Contact & Lead Capture**:
   - Visitors submit enquiries via `/contact` or the embedded booking tab inside the floating `AiConcierge` drawer.
   - `POST /api/v1/contact` validates payloads with Zod, saves an `Enquiry` document in MongoDB, and triggers `sendEnquiryNotification` (Brevo API) asynchronously.
3. **AI Concierge & Telegram Bot**:
   - Both the web chat drawer (`POST /api/v1/ai/chat`) and the Telegram bot (`backend/src/bot/telegramBot.js`) share `runAiConcierge` (`backend/src/services/aiConcierge.js`).
   - Gemini function calling executes server-side tools (`book_project_enquiry`, `subscribe_newsletter`, `list_case_studies`), with a deterministic keyword fallback when `GEMINI_API_KEY` is missing or an upstream call fails.
4. **Admin CMS (`/admin`)**:
   - Authenticates via `POST /api/v1/auth/login`, stores a JWT in `localStorage` (`angaar_admin_token`), and manages projects (create, publish/unpublish, feature, delete) and enquiries (list, filter, update status).
