# NobleCut — Barber Shop Landing Page

## Overview
Award-winning dark luxury barber shop landing page in Bahasa Indonesia with IDR pricing.
Built with React 18, TypeScript, Vite, Tailwind CSS, Lucide icons. All content in Indonesian. Brand: NobleCut, Jakarta, est. 2012.

## Architecture
- **Frontend**: React 18 + TypeScript (no backend needed)
- **Build Tool**: Vite (port 5000, host `0.0.0.0`, `allowedHosts: true`)
- **Styling**: Tailwind CSS + PostCSS + custom animation system in `index.css`
- **Icons**: Lucide React

## Design System
- Dark luxury: `#050505` background + amber `#f59e0b` accent
- Custom cursor (desktop pointer devices only)
- Scroll progress bar (amber, 2px, fixed top)
- `data-reveal` scroll animation system (IntersectionObserver, threshold 0.12)
- `hero-line` CSS animations with staggered delays
- `prefers-reduced-motion: reduce` → all animations bypassed, content always visible
- Noise grain overlay on `body::before`
- `text-gradient` class: amber gradient with background-clip text
- `glass-card` class: frosted glass card style

## Components
| File | Role |
|---|---|
| `src/App.tsx` | Root — scroll progress bar, custom cursor, assembles all sections |
| `src/components/Navbar.tsx` | Fixed top nav, scrolled blur effect, mobile dropdown |
| `src/components/Hero.tsx` | Full-screen hero: parallax bg, solid panel desktop, gradient overlay mobile, staggered text animations. Scroll indicator desktop-only (lg:flex). Mobile stats at bottom-10. |
| `src/components/MarqueeStrip.tsx` | Amber marquee strip between hero and services |
| `src/components/Services.tsx` | 4 service cards (1→2→4 col), amber highlight for feature card |
| `src/components/About.tsx` | 5-col grid: image fills left 2 cols (absolute, desktop) / fixed-height (mobile). No horizontal reveal animation. |
| `src/components/Gallery.tsx` | Mosaic desktop, 3-col tablet, 2-col dense mobile |
| `src/components/Testimonials.tsx` | 3 testimonial cards (center amber), 4-stat strip |
| `src/components/Booking.tsx` | Booking form with client-side state, success screen |
| `src/components/Footer.tsx` | 2-col mobile / 4-col desktop grid, CTA strip |
| `src/hooks/useScrollReveal.ts` | IntersectionObserver at 0.12 threshold |
| `src/components/Cursor.tsx` | Custom cursor dot + ring (desktop only) |

## CSS Custom Classes (index.css)
- `data-reveal` — scroll reveal (translateY 40px → 0, opacity 0→1)
- `data-delay="50/100/150/200/250/300/400/500/600/700"` — stagger delays
- `hero-line`, `.hero-line-1` through `.hero-social` — hero stagger animation
- `text-gradient` — animated amber gradient via background-clip:text
- `glass-card` — frosted glass
- `card-glow` — box-shadow hover (no transform, avoids overflow)
- `btn-shimmer` — button shimmer sweep on hover
- `img-zoom` — scale-on-hover image container
- `border-accent` — bottom amber gradient line
- `scroll-indicator-line` — animated scroll indicator
- `text-display`, `text-heading`, `text-subheading` — responsive display utilities

## Key Layout Rules (preserve these)
- **Hero**: `min-h-screen flex flex-col justify-center` outer div, scroll indicator `hidden lg:flex` only, mobile stats `absolute bottom-10 lg:hidden`
- **About desktop image**: `hidden lg:block absolute inset-0` fills column stretched by CSS grid (items-stretch default)
- **About mobile image**: `relative overflow-hidden h-64 sm:h-80 md:h-96 lg:hidden` — fixed height, NO horizontal reveal
- **Footer mobile**: `grid-cols-2 lg:grid-cols-4`, brand spans `col-span-2 lg:col-span-1` (first row full width mobile)
- **Gallery mobile**: `[grid-auto-flow:dense]` fills gaps from wide image

## Admin Panel
| Route | Description |
|---|---|
| `/admin/login` | Admin login page |
| `/admin/dashboard` | Stats + recent bookings |
| `/admin/bookings` | Full booking management (confirm/complete/cancel/delete) |

### Demo Admin Credentials
- **Email:** admin@noblecut.id
- **Password:** NobleCut@Admin2024!

### Auth
Supabase Auth — any authenticated user can access admin. Protected via `ProtectedRoute` component.

## Database (Supabase)
- **Project:** wwekewkwsihdywgocakq.supabase.co
- **Region:** ap-southeast-2 (Sydney)
- **Pooler:** aws-0-ap-southeast-2.pooler.supabase.com:6543
- **Migration:** `migrations/001_initial.sql`
- **Seeder:** `node scripts/seed.mjs` (requires `SUPABASE_SERVICE_ROLE_KEY` env)

### Tables
- `public.bookings` — name, phone, service, barber, date, time, status, notes, created_at
  - RLS: public INSERT (booking form), authenticated SELECT/UPDATE/DELETE (admin)

### Environment Variables
| Key | Type | Description |
|---|---|---|
| `VITE_SUPABASE_URL` | env var | Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | env var | Supabase anon/publishable key |
| `SUPABASE_SERVICE_ROLE_KEY` | secret | Service role key (seeder only) |

## Running the App
Via "Start application" workflow:
```
npm run dev
```

### Run Seeder
```
SUPABASE_SERVICE_ROLE_KEY=<key> node scripts/seed.mjs
```
