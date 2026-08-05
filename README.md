# WanderVista Travels

A premium, conversion-focused travel agency website built with Next.js 15, TypeScript, Tailwind CSS v4, Framer Motion, and shadcn/ui.

> **Tagline:** Explore The World Beyond Imagination

## Tech Stack

- **Next.js 15** (App Router, Turbopack)
- **TypeScript** — strict mode, type-safe data layer
- **Tailwind CSS v4** — CSS-first design tokens, Aurora UI design system
- **Framer Motion** — scroll reveals, hero entrances, page transitions, micro-interactions
- **shadcn/ui** + Radix primitives — Button, Card, Dialog, Tabs, Select, Form components
- **react-hook-form + zod** — robust booking form validation
- **next-themes** — dark/light mode
- **sonner** — toast notifications

## Design System

The design was generated using the `ui-ux-pro-max` skill (Aurora UI style):

- **Palette:** Sky blue (#0EA5E9) primary + adventure orange (#EA580C) accent, inspired by nature, oceans, and mountains
- **Typography:** Bodoni Moda (display headings) + Jost (body)
- **Motion:** Stagger scroll reveals, standard tier (300–450ms, spring easing)
- **Full spec:** see `design-system/wandervista-travels/MASTER.md`

## Pages

| Route | Description |
|-------|-------------|
| `/` | Cinematic hero, popular destinations, featured packages, stats counters, why-choose-us, testimonials, newsletter |
| `/destinations` | Search + category filters (beaches, mountains, adventure, luxury, cultural) |
| `/packages` | Package cards with pricing, discounts, ratings, tab filtering |
| `/about` | Company story, mission & vision, journey timeline, team |
| `/contact` | Full booking form with validation, contact info, map placeholder |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev       # start dev server (Turbopack)
npm run build     # production build
npm run start     # serve production build
npm run lint      # ESLint
```

## Project Structure

```
app/               # App Router pages, layout, metadata, sitemap/robots
components/
  ui/              # shadcn/ui primitives (button, card, dialog, tabs…)
  layout/          # Navbar, Footer, ThemeToggle
  sections/        # Page sections (Hero, PopularDestinations, BookingForm…)
  cards/           # DestinationCard, PackageCard, TestimonialCard
  shared/          # AnimatedSection, SectionHeading, PageTransition, PageHeader
lib/               # utils, types, data
design-system/     # ui-ux-pro-max persisted design system
```

## Accessibility & UX

- WCAG AA contrast in both light and dark modes
- `prefers-reduced-motion` respected globally
- Visible focus rings for keyboard navigation
- Form labels, inline errors with `role="alert"`, `aria-live` feedback
- Responsive from 375px to 1440px+, no horizontal scroll
