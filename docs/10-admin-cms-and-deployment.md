# 10. Admin CMS & Production Deployment

## Admin CMS (`/admin`)

The built-in Admin CMS (`frontend/src/app/admin/page.tsx`) provides authenticated management for portfolio projects and incoming client enquiries. Note that `/admin` is disallowed from search indexing in `frontend/src/app/robots.ts`.

### Sign-In & Session Handling
- Unauthenticated visitors see the **Admin Sign In** view (`POST /api/v1/auth/login`).
- On successful login, the returned JWT is persisted in `localStorage` under the key `angaar_admin_token`.
- If a dashboard request returns an auth/token error, the stored token is cleared and the user is returned to the sign-in screen.
- Seeded demo credentials (from `backend/src/seed/seed.js`): `admin@demo.com` / `Admin@123`.

### Dashboard Capabilities
1. **Projects Tab**:
   - Loads up to 50 projects including unpublished drafts (`fetchProjects({ limit: 50, token, includeUnpublished: true })`).
   - **Create Project**: Submits `POST /api/v1/projects` with `title`, `industry`, `summary`, `problem`, `solution`, `result`, `coverImage`, comma-separated `techStack`, `clientName`, `featured`, and `isPublished`.
   - **Toggle Featured / Published**: Calls `PATCH /api/v1/projects/:id` to toggle `featured` or `isPublished`.
   - **Delete Project**: Calls `DELETE /api/v1/projects/:id`.
2. **Enquiries Tab**:
   - Loads enquiries via `GET /api/v1/enquiries`.
   - Updates lead lifecycle status (`NEW`, `READ`, `REPLIED`, `ARCHIVED`) via `PATCH /api/v1/enquiries/:id`.

---

## Production Deployment Checklist

### Backend (`backend/`)
- Set `NODE_ENV=production` and configure a dedicated `PORT`.
- Point `MONGODB_URI` to a managed **MongoDB Atlas** cluster (avoid local MongoDB URIs in production).
- Replace `JWT_SECRET` with a strong, randomly generated secret (do not rely on the development fallback `'dev-angaar-secret-change-me'`).
- Set `CORS_ORIGIN` to a comma-separated list of your exact production frontend domain(s) (e.g., `https://theangaarlabs.com,https://www.theangaarlabs.com`).
- Configure `BREVO_API_KEY`, `BREVO_FROM_EMAIL` (verified sender in Brevo), and `STUDIO_EMAIL` for live transactional emails.
- Add `GEMINI_API_KEY` for live Gemini 2.5 Flash AI Concierge responses, and optionally `TELEGRAM_BOT_TOKEN` if running the Telegram bot polling worker.
- Run `npm run seed` once against the production database (and change the seeded admin password immediately after first setup).

### Frontend (`frontend/`)
- Set `NEXT_PUBLIC_API_URL` to your deployed backend URL including `/api/v1` (e.g., `https://api.theangaarlabs.com/api/v1`).
- Set `NEXT_PUBLIC_SITE_URL` to your canonical frontend origin (used by `robots.ts` and `sitemap.ts`).
- Build and start with:
  ```bash
  npm run build
  npm run start
  ```
- Note: If adding external image hosts beyond `images.unsplash.com` and `res.cloudinary.com`, update `images.remotePatterns` in `frontend/next.config.ts`.
