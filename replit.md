# Barber Shop Landing Page

## Overview
A modern barber shop landing page built with React, TypeScript, Vite, and Tailwind CSS. Features sections for navigation, hero, services, about, gallery, testimonials, booking form, and footer.

## Architecture
- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite (served on port 5000)
- **Styling**: Tailwind CSS + PostCSS
- **Icons**: Lucide React
- **Optional Backend**: @supabase/supabase-js is installed (for future integration)

## Project Structure
```
src/
  App.tsx               # Root component — assembles all sections
  main.tsx              # Entry point
  index.css             # Global styles
  components/
    Navbar.tsx
    Hero.tsx
    Services.tsx
    About.tsx
    Gallery.tsx
    Testimonials.tsx
    Booking.tsx          # Booking form with client-side state
    Footer.tsx
```

## Running the App
The app runs via the "Start application" workflow:
```
npm run dev
```
Vite serves on `0.0.0.0:5000` with `allowedHosts: true` for Replit proxy compatibility.

## Deployment
Configured for static deployment — `npm run build` outputs to `dist/`.

## Notes
- No environment variables are currently required
- Supabase is installed but not yet wired up — add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` env vars if needed
