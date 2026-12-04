# The Angaar Labs Website — PS 15

> Flagship studio website, portfolio CMS, Brevo email pipeline, Gemini AI Concierge, and `@AngaarLabsBot` Telegram assistant for **The Angaar Labs**.

## Team
| Name | Roll No. | GitHub | Primary responsibility |
|------|----------|--------|------------------------|
| Himanshu Goyal | 2415000685 | [@himanshugoyal2582003](https://github.com/himanshugoyal2582003) | Full-Stack Architecture, UI/Motion, Backend, AI & Bot |

## Live Links
- **Frontend**: `http://localhost:3000` (deploy on Vercel / Netlify)
- **Backend API**: `http://localhost:5000/api/v1` (deploy on Render / Railway)
- **Telegram Bot**: [`t.me/AngaarLabsBot`](https://t.me/AngaarLabsBot)
- **Repository**: [btech_cs3year_ba_ga_ia](https://github.com/himanshugoyal2582003/btech_cs3year_ba_ga_ia)
- **Figma**: [Project UI Design](https://www.figma.com/design/nUDNcstJiofjTRdmgMN0rj/Untitled?node-id=0-1&t=W6OeS25VQZUnPkSE-0)
---

## Tech Stack
- **Frontend (`frontend/`)**: Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide React, Zod
- **Backend (`backend/`)**: Node.js, Express 4, Mongoose 8, Zod, bcryptjs, jsonwebtoken, Helmet, CORS, Express Rate Limit
- **Database**: MongoDB Atlas
- **Integrations**:
  - **Brevo REST API** (`https://api.brevo.com/v3/smtp/email`) for studio lead alerts & client auto-replies
  - **Google Gemini (`gemini-3.5-flash-lite`)** (`generativelanguage.googleapis.com`) with Function Calling + resilient fallback
  - **Telegram Bot API** (`@AngaarLabsBot`) via long-polling

---

## Features
- [x] Dark-first **"angaari"** design system (`#0C0A09`, `#1A1614`, `#F2660A`, `#FF8A1E`, `#FACC15`) + Light/Dark theme toggle
- [x] Full-viewport Hero with 60fps HTML5 canvas embers & word-by-word Framer Motion reveal
- [x] Complete Information Architecture: `/`, `/about`, `/story`, `/work`, `/work/[slug]`, `/services`, `/contact`, `/admin`, custom `404`, `sitemap.xml`, and `robots.txt`
- [x] Filterable portfolio grid by industry (`REAL_ESTATE`, `CAFE`, `CLOTHING`, `HEALTHCARE`, `CRM`, `ECOMMERCE`, `OTHER`) + search + full case study detail pages
- [x] Working Contact Enquiry form with client + server Zod validation, rate limiting, MongoDB persistence, and Brevo email notifications (including **Preferred Timing** & **Requirements**)
- [x] Floating **Angaar AI Concierge** widget (`Ask Angaar AI`) with **AI Chat** and embedded **Book / Contact** form
- [x] **Telegram Bot (`@AngaarLabsBot`)** connected to the same Gemini AI + MongoDB + Brevo pipeline
- [x] **Admin CMS (`/admin`)** with JWT authentication to create, publish/unpublish, feature, and delete projects, plus review/update enquiry statuses
- [x] Newsletter signup (`POST /api/v1/newsletter`) in the footer

---

## Design Note
The visual language embodies **"angaari"** — fiery, bold, high-contrast, and premium. We paired a deep charcoal base (`#0C0A09`) and warm surface (`#1A1614`) with glowing ember accents (`#F2660A` / `#FF8A1E`) and `Space Grotesk` + `Inter` typography. Motion animates only `transform` and `opacity` at 60fps and respects `prefers-reduced-motion`.

| Token | Hex | Role |
|-------|-----|------|
| Base | `#0C0A09` | Charcoal page background (dark-first) |
| Surface | `#1A1614` | Cards, panels, elevated sections |
| Ember | `#F2660A` | Primary accent, CTAs, highlights |
| Flame | `#FF8A1E` | Secondary accent, gradients |
| Gold Spark | `#FACC15` | Micro-accents, hover glow |
| Smoke White | `#F5F5F4` | Primary text on dark |
| Ash | `#A8A29E` | Secondary text |

---

## Architecture
```text
paper/
├── docs/                      # 10 detailed architecture, API, AI, and deployment guides
├── frontend/                  # Next.js 15 App Router (port 3000)
│   ├── src/app/               # /, /about, /story, /work, /work/[slug], /services, /contact, /admin
│   ├── src/components/        # Hero, HomeSections, Navbar, Footer, AiConcierge, ProjectCard, UI tokens
│   ├── src/content/           # Studio copy & fallback sample projects
│   ├── src/lib/               # Typed API client & types
│   └── figma-export/          # Standalone Vite app exported from Figma
├── k_frontend/                # Standalone React/Vite frontend (port 5173)
└── backend/                   # Express + MongoDB API (port 5000)
    └── src/
        ├── bot/               # Telegram bot (@AngaarLabsBot) long-polling handler
        ├── config/            # MongoDB connection
        ├── middlewares/       # JWT auth, role guard, Zod validator, central error handler
        ├── models/            # Project, Enquiry, User, Newsletter schemas
        ├── routes/            # /auth, /contact, /projects, /enquiries, /newsletter, /ai
        ├── seed/              # Database seeder (admin + 7 sample projects + sample enquiries)
        ├── services/          # Shared Gemini AI Concierge + function-calling tools
        └── utils/             # Brevo transactional mailer & API response helpers
```

---

## Local Setup

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env           # Fill MONGODB_URI, JWT_SECRET, BREVO_*, GEMINI_API_KEY, TELEGRAM_BOT_TOKEN
npm run seed                   # Seeds admin user + 7 sample projects + 2 sample enquiries
npm run dev                    # Starts API at http://localhost:5000/api/v1 and @AngaarLabsBot
```

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env.local     # NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
npm run dev                    # Starts Next.js at http://localhost:3000
```

### 3. Alternative React/Vite Frontend (`k_frontend/`)
```bash
cd k_frontend
npm install
npm run dev                    # Starts Vite dev server at http://localhost:5173
```

---

## Standalone Figma Export
`frontend/figma-export/` contains the complete React + Vite + TypeScript export. It remains an independent app alongside the production Next.js app in `frontend/`; it does not replace or modify that app or the backend.

```bash
cd frontend/figma-export
npx --yes pnpm@10.34.3 install --frozen-lockfile
npx --yes pnpm@10.34.3 dev
```

The Vite preview runs at `http://localhost:8443` by default. Its dependencies and lockfile are independent of the Next.js app, `k_frontend/`, and `backend/`.

## Test Credentials
- **Admin CMS (`/admin`)**: `admin@demo.com` / `Admin@123` (role: `ADMIN`)

---

## API Documentation (`/api/v1`)
| Method | Endpoint | Access | Purpose |
|--------|----------|--------|---------|
| `GET` | `/health` | Public | API health check |
| `POST` | `/contact` | Public (rate-limited) | Validate, store enquiry with timing, send Brevo email |
| `GET` | `/projects` | Public | List projects (`?industry=`, `?featured=`, `?search=`, `?page=`, `?limit=`) |
| `GET` | `/projects/:slug` | Public | Single case study + `nextProject` |
| `POST` | `/auth/login` | Public (rate-limited) | Admin login returning JWT |
| `GET` | `/auth/me` | Admin | Verify current admin session |
| `POST` | `/projects` | Admin | Create project |
| `PATCH` | `/projects/:id` | Admin | Update / publish / feature project |
| `DELETE` | `/projects/:id` | Admin | Delete project |
| `GET` | `/enquiries` | Admin | List enquiries (filter by `status` or `search`) |
| `PATCH` | `/enquiries/:id` | Admin | Update enquiry status (`NEW \| READ \| REPLIED \| ARCHIVED`) |
| `POST` | `/newsletter` | Public (rate-limited) | Subscribe email to newsletter |
| `POST` | `/ai/chat` | Public (rate-limited) | Gemini AI Concierge with booking & portfolio tools |

---

## Telegram Bot (`@AngaarLabsBot`)
Start the backend (`npm run dev`), then open [`t.me/AngaarLabsBot`](https://t.me/AngaarLabsBot) in Telegram:
- `/start` or `/help` — Welcome & command menu
- `/services` — View studio services & starting prices
- `/work` — Browse featured case studies from MongoDB
- `/book` — Start a project booking (saved to MongoDB + triggers Brevo email)
- `/reset` — Clear conversation history

---

## Database Design (MongoDB)
| Collection | Key Fields |
|------------|------------|
| `projects` | `title`, `slug` (unique, indexed), `industry` (`REAL_ESTATE \| CAFE \| CLOTHING \| HEALTHCARE \| CRM \| ECOMMERCE \| OTHER`), `summary`, `problem`, `solution`, `result`, `coverImage`, `gallery[]`, `techStack[]`, `liveUrl`, `clientName`, `year`, `featured`, `isPublished`, `isSample`, `order` |
| `enquiries` | `name`, `email`, `company`, `budget`, `service`, `timing`, `message`, `status` (`NEW \| READ \| REPLIED \| ARCHIVED`), `createdAt` |
| `users` | `name`, `email` (unique), `passwordHash` (bcrypt), `role` (`ADMIN`) |
| `newsletters` | `email` (unique), `createdAt` |

---

## Documentation (`docs/`)
- [01 — Overview & Architecture](docs/01-overview-and-architecture.md)
- [02 — Local Setup & Environment](docs/02-local-setup-and-environment.md)
- [03 — Frontend Architecture](docs/03-frontend-architecture.md)
- [04 — Design System & UI](docs/04-design-system-and-ui.md)
- [05 — Backend API Reference](docs/05-backend-api-reference.md)
- [06 — Database Models & Seeding](docs/06-database-models-and-seeding.md)
- [07 — Authentication & Security](docs/07-authentication-and-security.md)
- [08 — AI Concierge & Telegram Bot](docs/08-ai-concierge-and-telegram-bot.md)
- [09 — Email Notifications (Brevo)](docs/09-email-notifications-brevo.md)
- [10 — Admin CMS & Deployment](docs/10-admin-cms-and-deployment.md)

---

## Known Limitations
- **Brevo IP Whitelisting**: If Brevo's Authorized IPs security setting is enabled on your Brevo account, your server's IP must be whitelisted at `app.brevo.com/security/authorised_ips` for live transactional emails to deliver.
- **Offline Fallback**: If MongoDB is unreachable during local testing, public portfolio pages fall back to built-in sample data, while `/admin` CMS and `/contact` persistence require an active MongoDB connection.
