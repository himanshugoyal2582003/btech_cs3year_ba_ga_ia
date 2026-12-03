# 04. Design System & UI Guidelines ("Angaari")

The visual language of **The Angaar Labs** is built around an **"angaari"** theme—high-contrast dark surfaces paired with ember orange and flame accents.

## Color Tokens

Defined in `frontend/src/app/globals.css` (CSS variables) and `frontend/tailwind.config.ts`:

### Theme Surface & Text Variables

| Token | Tailwind Class | Dark Mode (`:root`) | Light Mode (`html.light`) |
| --- | --- | --- | --- |
| `--bg-base` | `bg-base` | `#0c0a09` | `#faf8f6` |
| `--bg-surface` | `bg-surface` | `#1a1614` | `#ffffff` |
| `--bg-surface-elevated` | `bg-surface-elevated` | `#241e1b` | `#f3efec` |
| `--text-primary` | `text-ink` | `#f5f5f4` | `#14110f` |
| `--text-secondary` | `text-ash` | `#a8a29e` | `#57534e` |
| `--border-color` | `border-border` | `rgba(255, 255, 255, 0.09)` | `rgba(20, 17, 15, 0.1)` |

### Brand Ember Palette (`tailwind.config.ts`)

| Token | Hex Value | Usage |
| --- | --- | --- |
| `ember.DEFAULT` | `#F2660A` | Primary brand accent, borders, highlights, selection color |
| `ember.flame` | `#FF8A1E` | Interactive hover states, badges, active text accents |
| `ember.gold` | `#FACC15` | Gradient highlights |
| `ember.glow` | `#7C2D12` | Subtle background glow gradients |

Custom shadows (`shadow-ember`, `shadow-ember-lg`, `shadow-card`) and background utilities (`bg-ember-gradient`, `bg-ember-radial`) are also defined in `frontend/tailwind.config.ts`.

## Typography

Loaded via `next/font/google` in `frontend/src/app/layout.tsx`:
- **Display Font (`font-display`)**: `Space Grotesk` (weights `500`, `600`, `700`), mapped to `--font-display`.
- **Body Font (`font-sans`)**: `Inter` (weights `400`, `500`, `600`, `700`), mapped to `--font-sans`.

## Light / Dark Theme Toggle

- `darkMode: 'class'` is enabled in `tailwind.config.ts`.
- Dark mode is the default (`:root` variables).
- Toggling light mode in `Navbar.tsx` adds or removes the `light` class on `document.documentElement` (`html.light`).

## Hero Stage & Motion

- Custom CSS classes in `globals.css` (`.hero-stage`, `.hero-grid`, `.hero-ambient`, `.hero-planet`, `.hero-orbits`, `.hero-planet-sphere`) render the landing hero stage, grid backdrop, ambient radial glow, and responsive mobile layout (`@media (max-width: 700px)`).
- A 32-second horizontal marquee animation (`@keyframes marquee` / `.animate-marquee`) drives the studio capability ticker.

## Accessibility & Reduced Motion

- `globals.css` includes a `@media (prefers-reduced-motion: reduce)` rule that resets `scroll-behavior: auto` and forces `animation-duration`, `animation-iteration-count`, and `transition-duration` to minimal values across all elements.
- Interactive controls in `Navbar.tsx` include explicit `aria-label` attributes and `focus-visible:ring-2 focus-visible:ring-ember` focus rings.
