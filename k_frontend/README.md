# k_frontend

This is the imported React/Vite frontend. Its API requests use the Express backend in `../backend`.

## Local development

1. Configure `backend/.env` and start the API with `npm run dev --prefix backend`.
2. In another terminal, install dependencies with `npm ci --prefix k_frontend`.
3. Start this frontend with `npm run dev --prefix k_frontend` and open the Vite URL (usually `http://localhost:5173`).
4. Run `npm test --prefix k_frontend` and `npm run build --prefix k_frontend` to validate it.

Vite proxies `/api/*` requests to `http://localhost:5000`, so the backend's API routes are available without changing the app's same-origin requests. For a separately hosted frontend, set `VITE_API_URL` at build time to the backend API base URL, including `/api/v1` (for example, `https://api.example.com/api/v1`), and configure the backend's `CORS_ORIGIN` to allow the frontend's origin.

The contact form, newsletter signup, portfolio, and admin dashboard use the routes implemented by this repository's backend.
