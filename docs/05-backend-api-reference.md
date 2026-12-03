# 05. Backend REST API Reference

Base URL: `/api/v1` (default local server: `http://localhost:5000/api/v1`).

## Standard Response Envelope (`backend/src/utils/apiResponse.js`)

**Success:**
```json
{
  "success": true,
  "data": {},
  "message": "Optional status message"
}
```

**Error (`backend/src/middlewares/errorHandler.js`):**
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error description",
    "details": [{ "path": "field", "message": "Validation detail" }]
  }
}
```

Handled error codes include `VALIDATION_ERROR` (400), `INVALID_ID` (400), `UNAUTHENTICATED` (401), `INVALID_TOKEN` (401), `INVALID_CREDENTIALS` (401), `FORBIDDEN` (403), `NOT_FOUND` (404), `CONFLICT` (409), `ALREADY_SUBSCRIBED` (409), `RATE_LIMITED` (429), and `INTERNAL_ERROR` (500).

---

## Endpoints

### 1. Health Check
- **`GET /api/v1/health`** (Public)
- Returns `{ status: "ok", service: "angaar-labs-api", timestamp }`.

### 2. Authentication (`/api/v1/auth`)
- **`POST /api/v1/auth/login`** (Public, rate-limited: 20 requests / 15 min)
  - Body: `{ email: string (email), password: string (min 6) }`
  - Returns `200` with `{ accessToken, user: { id, name, email, role } }`.
- **`GET /api/v1/auth/me`** (Authenticated)
  - Header: `Authorization: Bearer <token>`
  - Returns `200` with `{ id, name, email, role }`.

### 3. Projects (`/api/v1/projects`)
- **`GET /api/v1/projects`** (Public; optional auth for unpublished items)
  - Query params:
    - `page` (default `1`), `limit` (1–50, default `20`)
    - `sort` (comma-separated fields, e.g. `order,-createdAt`)
    - `industry` (`REAL_ESTATE | CAFE | CLOTHING | HEALTHCARE | CRM | ECOMMERCE | OTHER`)
    - `featured` (`true` to filter featured projects)
    - `search` (case-insensitive regex across `title`, `summary`, `clientName`, `techStack`)
    - `includeUnpublished` (`true`, honored only when authenticated as `ADMIN`)
  - Returns `{ items, page, limit, total, totalPages }`.
- **`GET /api/v1/projects/:slug`** (Public; optional auth for unpublished items)
  - Returns project object plus `nextProject` (`{ title, slug, industry, coverImage }` or `null`).
- **`POST /api/v1/projects`** (Admin only)
  - Validates body via `createProjectSchema`; auto-generates `slug` from `title` if omitted. Returns `201`.
- **`PATCH /api/v1/projects/:id`** (Admin only)
  - Validates partial update via `updateProjectSchema`. Returns `200`.
- **`DELETE /api/v1/projects/:id`** (Admin only)
  - Deletes project by MongoDB `_id` and returns `{ id }`.

### 4. Contact Enquiry (`/api/v1/contact`)
- **`POST /api/v1/contact`** (Public, rate-limited: 10 requests / 15 min)
  - Body:
    - `name`: string (2–100 chars)
    - `email`: valid email
    - `company`: optional string (max 120, default `""`)
    - `budget`: string (2–60 chars)
    - `service`: string (2–100 chars)
    - `timing`: optional string (max 80, default `"Flexible"`)
    - `message`: string (10–2000 chars)
  - Persists `Enquiry`, sends fire-and-forget Brevo email notification, and returns `201` with `{ id }`.

### 5. Enquiries CRM (`/api/v1/enquiries`)
- **`GET /api/v1/enquiries`** (Admin only)
  - Query params: `page` (default `1`), `limit` (1–50, default `20`), `status` (`NEW | READ | REPLIED | ARCHIVED`), `search` (matches `name`, `email`, `company`, `service`).
- **`PATCH /api/v1/enquiries/:id`** (Admin only)
  - Body: `{ status: "NEW" | "READ" | "REPLIED" | "ARCHIVED" }`. Returns updated enquiry.

### 6. Newsletter (`/api/v1/newsletter`)
- **`POST /api/v1/newsletter`** (Public, rate-limited: 15 requests / 15 min)
  - Body: `{ email: string (email) }`
  - Returns `201` with `{ id }` or `409 ALREADY_SUBSCRIBED` if already registered.

### 7. AI Concierge (`/api/v1/ai`)
- **`POST /api/v1/ai/chat`** (Public, rate-limited: 40 requests / 15 min)
  - Body: `{ messages: Array<{ role: "user" | "model", text: string (1–2000) }> (1–20 items) }`
  - Returns `200` with `{ reply, actionsTaken, suggestBookingForm }`.
