# 07. Authentication & Security

Security controls in the backend API span transport headers, origin restrictions, rate limiting, schema validation, password hashing, and role-based JWT authorization.

## 1. Authentication & JWT Flow (`backend/src/routes/auth.routes.js`, `middlewares/auth.js`)

- **Password Hashing**: Passwords are stored as `bcryptjs` hashes (`bcrypt.hash(password, 10)` in `seed.js`) and verified with `bcrypt.compare(password, user.passwordHash)`.
- **Token Issuance (`POST /api/v1/auth/login`)**:
  - Signs a JWT containing `{ sub, email, role, name }` using `process.env.JWT_SECRET` (dev fallback: `'dev-angaar-secret-change-me'`).
  - Expiration is controlled by `process.env.JWT_EXPIRES_IN` (default `'7d'`).
- **Middleware (`backend/src/middlewares/auth.js`)**:
  - `authenticate`: Requires `Authorization: Bearer <token>`. Missing headers trigger `401 UNAUTHENTICATED`; invalid/expired tokens trigger `401 INVALID_TOKEN`.
  - `optionalAuthenticate`: Attempts to verify a Bearer token if present and attaches `req.user` without failing public routes if missing or invalid (used on `GET /api/v1/projects` and `GET /api/v1/projects/:slug` so admins can inspect unpublished projects).
  - `requireRole(...roles)`: Enforces role membership on `req.user.role` (returns `403 FORBIDDEN` if unauthorized). Protected CMS endpoints require `requireRole('ADMIN')`.

## 2. HTTP Security Headers & CORS (`backend/src/app.js`)

- **Helmet**: `app.use(helmet())` sets secure HTTP response headers.
- **CORS Allowlist**: Reads `process.env.CORS_ORIGIN` (comma-separated list, defaulting to `http://localhost:3000`) with `credentials: true`. Requests from unlisted origins are rejected by the CORS origin callback.
- **Payload Limits**: `express.json({ limit: '1mb' })` prevents oversized JSON bodies.

## 3. Input Validation (`backend/src/middlewares/validate.js`)

- `validateBody(schema)` parses `req.body` through a **Zod** schema and attaches the sanitized output to `req.validatedBody`.
- Validation failures forward a `ZodError` to `errorHandler.js`, which responds with HTTP `400 VALIDATION_ERROR` and structured field-level `details`.

## 4. Rate Limiting (`express-rate-limit`)

All public write and AI endpoints enforce sliding-window rate limits per IP (15-minute window, `standardHeaders: true`, `legacyHeaders: false`):

| Route | Limiter | Window | Max Requests |
| --- | --- | --- | --- |
| `POST /api/v1/auth/login` | `authLimiter` | 15 min | 20 |
| `POST /api/v1/contact` | `contactLimiter` | 15 min | 10 |
| `POST /api/v1/newsletter` | `newsletterLimiter` | 15 min | 15 |
| `POST /api/v1/ai/chat` | `aiLimiter` | 15 min | 40 |

## 5. Error Handling Hygiene

- `errorHandler.js` maps known `ZodError`, `AppError`, Mongoose duplicate-key (`11000` -> `409 CONFLICT`), and `CastError` (`400 INVALID_ID`) errors to clean JSON envelopes.
- Unexpected errors log internally and return a generic `500 INTERNAL_ERROR` response without leaking stack traces.
