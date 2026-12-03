# The Angaar Labs Website — PS 15

## Architecture
The repository contains a backend and two frontend applications:
- **`frontend/`**: Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, Lucide Icons.
- **`k_frontend/`**: Imported standalone React/Vite frontend connected to the same API.
- **`backend/`**: Node.js, Express, MongoDB (Mongoose), Zod validation, JWT authentication, bcryptjs, Helmet, CORS, Express Rate Limit, and Nodemailer.

## Tech Stack
- **Frontend**: Next.js 15 and React/Vite, React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide React, Zod
- **Backend**: Node.js, Express 4, Mongoose 8, Zod, bcryptjs, jsonwebtoken, helmet, cors, express-rate-limit, nodemailer
- **Database**: MongoDB (Local or MongoDB Atlas)

## Features
- [x] Dark-first **"angaari"** design system (`#0C0A09`, `#1A1614`, `#F2660A`, `#FF8A1E`, `#FACC15`) + Light/Dark theme toggle
- [x] Signature full-viewport Hero with interactive 60fps HTML5 canvas embers & word-by-word Framer Motion reveal
- [x] Complete Information Architecture: `/`, `/about`, `/story`, `/work`, `/work/[slug]`, `/services`, `/contact`, `/admin`, plus custom `404`, `sitemap.xml`, and `robots.txt`
- [x] Filterable portfolio grid by industry + live search + full case study pages
- [x] Working Contact Enquiry form with client + server Zod validation, rate-limiting, MongoDB persistence, and Nodemailer notification
- [x] Admin CMS (`/admin`) with JWT authentication to create/publish/feature/delete projects and manage enquiries
- [x] Newsletter signup (`POST /api/v1/newsletter`) in the footer

## Design Note
The visual language embodies "angaari" — fiery, bold, high-contrast, and premium. We paired a deep charcoal base (`#0C0A09`) and warm surface (`#1A1614`) with glowing ember accents (`#F2660A` / `#FF8A1E`) and `Space Grotesk` + `Inter` typography. Motion is restricted to `transform` and `opacity` at 60fps with full `prefers-reduced-motion` support.

## Local Setup
1. **Backend setup**
   ```bash
   cd backend
   npm install
   cp .env.example .env   # Configure MONGODB_URI and JWT_SECRET
   npm run seed           # Seeds admin user + 7 sample projects + sample enquiries
   npm run dev            # Starts API at http://localhost:5000/api/v1
   ```
2. **Frontend setup**
   ```bash
   cd frontend
   npm install
   cp .env.example .env.local
   npm run dev            # Starts Next.js at http://localhost:3000
   ```
3. **Imported Vite frontend (`k_frontend/`)**
   ```bash
   npm ci --prefix k_frontend
   npm run dev --prefix k_frontend  # Starts Vite at http://localhost:5173
   ```
   Vite proxies API requests to the backend at `http://localhost:5000`. For deployment, set `VITE_API_URL` to the backend API base URL ending in `/api/v1` and allow the deployed frontend origin in `backend/.env` via `CORS_ORIGIN`.

## Test Credentials
- **Admin CMS (`/admin`)**: `admin@demo.com` / `Admin@123` (role: `ADMIN`)

## API Endpoints (`/api/v1`)
| Method | Endpoint | Access | Purpose |
|--------|----------|--------|---------|
| GET | `/health` | Public | Health check |
| POST | `/contact` | Public (rate-limited) | Validate, store enquiry, send email |
| GET | `/projects` | Public | List projects with industry/featured/search/pagination |
| GET | `/projects/:slug` | Public | Single case study + next project |
| POST | `/auth/login` | Public (rate-limited) | Admin login returning JWT |
| GET | `/auth/me` | Admin | Verify current admin session |
| POST | `/projects` | Admin | Create project |
| PATCH | `/projects/:id` | Admin | Update / publish / feature project |
| DELETE | `/projects/:id` | Admin | Delete project |
| GET | `/enquiries` | Admin | List enquiries with status filter |
| PATCH | `/enquiries/:id` | Admin | Update enquiry status (`NEW \| READ \| REPLIED \| ARCHIVED`) |
| POST | `/newsletter` | Public (rate-limited) | Subscribe email to newsletter |

## Known Limitations
- Local MongoDB must be running (or `MONGODB_URI` pointed to MongoDB Atlas) for database persistence and `/admin` CMS writes; if the database is offline, public portfolio pages gracefully fall back to the built-in sample dataset.
- Email notifications log to the server console in development unless `SMTP_HOST`, `SMTP_USER`, and `SMTP_PASS` are configured in `backend/.env`.
