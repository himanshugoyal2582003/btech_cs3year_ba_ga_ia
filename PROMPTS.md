# PROMPTS.md — Key Build Prompts & Outputs

1. **Architecture & Backend Scaffold**
   - *Goal*: Set up a separate `backend/` (Express + Mongoose + Zod + JWT + Helmet + Rate Limit) and `frontend/` (Next.js 15 App Router + Tailwind + Framer Motion).
   - *Output*: Created `backend/src/models/`, `backend/src/routes/`, `backend/src/middlewares/`, and `backend/src/seed/seed.js`.

2. **Angaari Design System & Tokens**
   - *Goal*: Implement `#0C0A09` charcoal base, `#1A1614` surface, `#F2660A` ember primary, `#FF8A1E` flame, `#FACC15` gold spark, `Space Grotesk` + `Inter` fonts, plus dark/light mode toggle.
   - *Output*: `frontend/tailwind.config.ts`, `frontend/src/app/globals.css`, `Button`, `SectionHeading`, `Reveal`, `AngaarLogo`, `Navbar`, and `Footer`.

3. **Signature Hero & Home Sections**
   - *Goal*: Full-viewport 60fps canvas-ember Hero with word-by-word Framer Motion reveal, infinite marquee, services preview, industries grid, featured work, animated counters, 4-step process, sample testimonial, and CTA band.
   - *Output*: `frontend/src/components/sections/Hero.tsx`, `HomeSections.tsx`, and `frontend/src/app/page.tsx`.

4. **Inner Pages, Case Studies & Contact Flow**
   - *Goal*: Build `/about`, `/story`, `/services`, filterable `/work`, `/work/[slug]` case study detail, `/contact` with Zod validation, and `/admin` CMS dashboard.
   - *Output*: All required App Router pages, `WorkGridClient.tsx`, `ContactFormClient.tsx`, `admin/page.tsx`, `not-found.tsx`, `sitemap.ts`, and `robots.ts`.
