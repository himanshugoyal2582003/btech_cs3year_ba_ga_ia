# 03. Frontend Architecture

The frontend is built with **Next.js 15 (App Router)**, **React 19**, and **TypeScript**, located under `frontend/src/`.

## App Router Routes

| Route | File | Rendering | Purpose |
| --- | --- | --- | --- |
| `/` | `src/app/page.tsx` | Dynamic (`force-dynamic`) | Hero, marquee, services preview, industries grid, featured projects, why-us counters, 4-step process, testimonial, CTA band |
| `/about` | `src/app/about/page.tsx` | Static / App Router | Studio overview and capabilities |
| `/story` | `src/app/story/page.tsx` | Static / App Router | Founders' journey and studio narrative |
| `/services` | `src/app/services/page.tsx` | Static / App Router | Detailed service offerings, deliverables, and timelines |
| `/work` | `src/app/work/page.tsx` | Dynamic (`force-dynamic`) | Filterable portfolio grid by industry (`?industry=...`) + live search |
| `/work/[slug]` | `src/app/work/[slug]/page.tsx` | Dynamic (`force-dynamic`) | Case study detail page (Problem, Solution, Result, Tech Stack, Gallery, Next Project link) |
| `/contact` | `src/app/contact/page.tsx` | App Router | Project enquiry form with client-side Zod validation |
| `/admin` | `src/app/admin/page.tsx` | Client Component | JWT-authenticated Admin CMS for projects and enquiries |
| `*` (404) | `src/app/not-found.tsx` | App Router | Custom not-found page |
| `/robots.txt` | `src/app/robots.ts` | MetadataRoute | Allows `/` and disallows `/admin`; points to `/sitemap.xml` |
| `/sitemap.xml` | `src/app/sitemap.ts` | MetadataRoute | Generates entries for core static pages and fallback project slugs |

## Global Layout (`src/app/layout.tsx`)

The root layout wraps every page with:
- Google Fonts: `Space_Grotesk` (`--font-display`) and `Inter` (`--font-sans`)
- `<ScrollProgress />` and `<CustomCursor />` (`src/components/ui/ScrollProgress.tsx`)
- `<Navbar />` (`src/components/layout/Navbar.tsx`)
- `<main className="min-h-screen">{children}</main>`
- `<Footer />` (`src/components/layout/Footer.tsx`)
- `<AiConcierge />` (`src/components/ui/AiConcierge.tsx`) floating assistant & quick booking drawer

## Component Organization

- `src/components/layout/`: `Navbar.tsx` (fixed header, active pill animation, mobile full-screen drawer, light/dark toggle) and `Footer.tsx` (navigation + newsletter signup).
- `src/components/sections/`: `Hero.tsx` and `HomeSections.tsx`.
- `src/components/work/`: `WorkGridClient.tsx` (client-side industry filter tabs and search input).
- `src/components/contact/`: `ContactFormClient.tsx` (validated contact form calling `submitContact`).
- `src/components/ui/`: Reusable UI primitives including `AiConcierge.tsx`, `AngaarLogo.tsx`, `Button.tsx`, `Marquee.tsx`, `ProjectCard.tsx`, `Reveal.tsx`, `ScrollProgress.tsx`, `SectionHeading.tsx`, and `StatCounter.tsx`.

## API Client & Offline Fallback (`src/lib/api.ts`)

All HTTP communication with the backend flows through `frontend/src/lib/api.ts` using `NEXT_PUBLIC_API_URL` (default `http://localhost:5000/api/v1`) and `cache: 'no-store'`.

- **Error handling**: Non-OK responses or `{ success: false }` payloads throw an `ApiError` carrying `status`, `code`, `message`, and optional `details`.
- **Resilient reads**: `fetchProjects` and `fetchProjectBySlug` catch network/API errors and automatically fall back to `FALLBACK_PROJECTS` in `src/content/studioData.ts`, applying industry, featured, search, and `nextProject` logic locally so public portfolio routes remain browsable even if MongoDB or the backend is offline.

## Image Allowlisting (`frontend/next.config.ts`)

`next/image` is configured with `images.remotePatterns` permitting HTTPS images from:
- `images.unsplash.com`
- `res.cloudinary.com`
